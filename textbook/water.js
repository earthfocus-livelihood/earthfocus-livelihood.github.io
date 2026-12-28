const WB={s:{name:'BP1',acres:19.94,rain:1100,scen:'Normal',soil:'Loam',slope:'Gentle',mulch:'No',year:1,bare:0,graze:0,forest:0,
 plants:[['Bamboo',8365,'Drip',0.9],['Mixed fruit',1200,'Drip',0.85],['Native trees',336,'Drip',0.7]],
 crops:[['Kodo','Kharif',3,'Rainfed'],['Kutki','Kharif',2,'Rainfed'],['Alsi / Linseed','Rabi',1,'Sprinkler']],
 pond:4146750,bore:0,well:0,people:0,cows:0,goats:0},
 SC:{Normal:{short:0,fill:1,days:120,yld:1,loss:.35,hi:'सामान्य वर्ष'},'Moderate El Niño':{short:.2,fill:.8,days:135,yld:.8,loss:.38,hi:'मध्यम अल नीनो'},'Super El Niño':{short:.35,fill:.6,days:150,yld:.6,loss:.42,hi:'सुपर अल नीनो'}},
 SOIL:{Sandy:.2,Loam:.3,Clay:.35},SLOPE:{Flat:1,Gentle:.9,Steep:.75},
 IRR:{Drip:[.6,1],Sprinkler:[.8,1.2],'Pot / hand':[1,1.4],'Flood':[1,1.6],Rainfed:[1,0]},
 PL:{'Bamboo':[.88,1111,[1.5,1,.5]],'Mango':[1.4,400,[3,5,7]],'Guava':[1.5,400,[3,5,7]],'Mixed fruit':[1.4,800,[3,5,7]],'Lemon / citrus':[1,400,[3,4,6]],'Jackfruit':[1.2,156,[3,5,7]],'Amla':[.9,156,[2,3,4]],'Custard apple':[.8,400,[2,3,4]],'Moringa':[.8,1111,[2,2,2]],'Native trees':[.88,1111,[1.5,1,.5]]},
 CR:{'Kodo':.6,'Kutki':.6,'Madiya / Ragi':.6,'Bajra':.33,'Maize':.45,'Moong / Urad':.3,'Soybean':.4,'Groundnut':.5,'Kulthi':.3,'Tomato':.65,'Tuar / Arhar':.6,'Turmeric':1,'Ginger':1,'Napier grass':1.5,'Wheat':.52,'Gram / Chana':.35,'Alsi / Linseed':.35,'Mustard':.4,'Onion':.65,'Fodder':.8,'Summer vegetables':.7},
 SEA:{Kharif:0,Rabi:.7,Zaid:1,'Kharif + Rabi':.5,'Year-round':.6},STAGE:[.35,.55,.75]};
function wbCalc(s){const S=WB.SC[s.scen],ha=s.acres*0.404686,mulch=s.mulch==='Yes'?.85:1;
 const rain=ha*s.rain*(1-S.short)/1000*100,soil=rain*WB.SOIL[s.soil]*WB.SLOPE[s.slope],gw=rain*.1;
 const cap=s.pond/1e5,pondY=cap*S.fill*.5,pumpY=(s.bore*2500*4*150+s.well*1500*3*120)*S.yld/1e5;
 const avail=soil+gw+pondY+pumpY;
 const users=(s.people*55+s.cows*35+s.goats*5)*365/1e5,evap=(s.bare*50+s.graze*200+s.forest*800)*.404686/10;
 const left=avail-users-evap;let per=0,dryP=0,occ=0;
 s.plants.forEach(([t,n,irr,sv])=>{const P=WB.PL[t];if(!P||!n)return;const I=WB.IRR[irr];occ+=n/P[1]*2.471;
  per+=n*sv/P[1]*P[0]*100*WB.STAGE[s.year-1]*I[0]*mulch;dryP+=n*sv*P[2][s.year-1]*S.days*I[1]*mulch/1e5});
 let kh=0,rb=0,dryC=0;s.crops.forEach(([c,sea,ac,irr])=>{if(!ac)return;const need=ac*.404686*(WB.CR[c]||0)*100*WB.IRR[irr][0];
  if(sea==='Rabi'||sea==='Zaid')rb+=need;else kh+=need;if(irr!=='Rainfed')dryC+=need*WB.SEA[sea]});
 const khNeed=per+kh,wui1=left>0?khNeed/left:Infinity,bal1=left-khNeed,wui2=bal1>0?rb/bal1:null,bal2=bal1-rb;
 const dryNeed=dryP+dryC,pondD=cap*(1-S.loss)*S.fill,pumpD=(s.bore*2500*4+s.well*1500*3)*S.days*S.yld/1e5,stored=pondD+pumpD;
 const perFill=cap*(1-S.loss),fromPond=Math.max(0,dryNeed-pumpD),refills=cap?Math.max(0,Math.ceil(fromPond/perFill-S.fill-1e-9)):null,short=Math.max(0,dryNeed-stored);
 return {S,rain,soil,gw,pondY,pumpY,avail,users,evap,left,per,kh,khNeed,wui1,bal1,rb,wui2,bal2,occ,dryNeed,stored,cover:dryNeed?stored/dryNeed:Infinity,short,refills,tank:Math.ceil(short*1e5/5000),safe:wui1<1&&(wui2===null?bal1>=0&&rb===0:wui2<1)}}
function renderWater(app,from){
 const s=WB.s,f=v=>(Math.abs(v)>=10?v.toFixed(1):v.toFixed(2)),opt=(o,v)=>Object.keys(o).map(k=>`<option${k===v?' selected':''}>${k}</option>`).join(''),
  inp=(k,l,h,t='number')=>`<label class="wf"><span>${h}<small>${l}</small></span><input data-k="${k}" type="${t}" value="${esc(s[k])}" step="any"></label>`,
  sel=(k,l,h,o)=>`<label class="wf"><span>${h}<small>${l}</small></span><select data-k="${k}">${opt(o,s[k])}</select></label>`;
 const r=wbCalc(s),ok=b=>b?'<b class="wok">सुरक्षित · Safe</b>':'<b class="wbad">असुरक्षित · Unsafe</b>';
 const row=(hi,en,v,n='')=>`<tr><td>${hi}<small>${en}</small></td><td class="wn">${typeof v==='number'?f(v):v}</td><td class="wnote">${n}</td></tr>`;
 const prow=(p,i)=>`<tr data-p="${i}"><td><select data-c="0">${opt(WB.PL,p[0])}</select></td><td><input data-c="1" type="number" value="${p[1]}"></td><td><select data-c="2">${opt(WB.IRR,p[2])}</select></td><td><input data-c="3" type="number" step="0.01" value="${p[3]}"></td><td><button class="wx" data-del="p${i}">✕</button></td></tr>`;
 const crow=(c,i)=>`<tr data-c2="${i}"><td><select data-c="0">${opt(WB.CR,c[0])}</select></td><td><select data-c="1">${opt(WB.SEA,c[1])}</select></td><td><input data-c="2" type="number" step="any" value="${c[2]}"></td><td><select data-c="3">${opt(WB.IRR,c[3])}</select></td><td><button class="wx" data-del="c${i}">✕</button></td></tr>`;
 app.innerHTML=`<div class="cal wbt"><a class="bk" href="${from?'#sop-'+from:'#plate'}">← Back ${from?'to SOP-'+from:'to the plate'}</a>
 <h2>पानी का बजट</h2><div class="h2e">क्या यह पैच सामान्य साल और अल नीनो वाले सूखे साल में अपने पौधों को पानी दे पाएगा?<small style="display:block;font-size:12px">Water budgeting for a normal year and an El Niño year</small></div>
 <div class="note">Two methods in one tool. <b>1. WOTR water budget</b>: the yearly Kharif and Rabi Water Use Index from the WOTR worksheet (<a href="https://docs.google.com/spreadsheets/d/1LCsWuQA_p4_RymWZisRMVjtjWYdmBdoxvvCsYbuAKRM/edit" target="_blank" rel="noopener">WOTR sheet</a>). <b>2. EFF dry-season and El Niño check</b>: can stored water cover the plants from February to June, with pond refills and tankers (<a href="https://docs.google.com/spreadsheets/d/1ppHrOpA9cGrE1Oqy2fhF6XjdPj4J6KBg/edit" target="_blank" rel="noopener">EFF El Niño sheet</a>). Values in lakh litres. Example values are for BP1.</div>
 <div class="wcols"><div class="win">
 <h3>1. पैच · Patch</h3><div class="wgrid">${inp('name','Patch','पैच का नाम','text')}${inp('acres','Area (acres)','क्षेत्रफल (एकड़)')}${inp('rain','Normal rainfall (mm)','सामान्य वर्षा (मिमी)')}${sel('scen','Rainfall year','वर्षा का साल',WB.SC)}${sel('year','Plant age (year)','पौधों की उम्र (साल)',{1:1,2:1,3:1})}${sel('soil','Soil','मिट्टी',WB.SOIL)}${sel('slope','Slope','ढलान',WB.SLOPE)}${sel('mulch','Basins mulched?','मल्चिंग?',{No:1,Yes:1})}</div>
 <h3>2. पौधे · Plants</h3><div class="tw"><table class="wbtab"><tr><th>Plant</th><th>Number</th><th>Watering</th><th>Survival</th><th></th></tr>${s.plants.map(prow).join('')}</table></div><button class="wadd" data-add="p">+ Add plant</button>
 <h3>3. अंतरफसल · Intercrops</h3><div class="tw"><table class="wbtab"><tr><th>Crop</th><th>Season</th><th>Acres</th><th>Watering</th><th></th></tr>${s.crops.map(crow).join('')}</table></div><button class="wadd" data-add="c">+ Add crop</button>
 <h3>4. पानी के स्रोत · Water sources</h3><div class="wgrid">${inp('pond','Pond lining capacity (litres)','तालाब क्षमता (लीटर)')}${inp('bore','Borewells','बोरवेल')}${inp('well','Open wells','कुएँ')}</div>
 <h3>5. अन्य उपयोग · Other uses</h3><div class="wgrid">${inp('people','People drinking from patch','लोग')}${inp('cows','Cows, buffaloes','गाय, भैंस')}${inp('goats','Goats, sheep','बकरी, भेड़')}${inp('bare','Bare land (acres)','खाली ज़मीन (एकड़)')}${inp('graze','Grazing land (acres)','चराई (एकड़)')}${inp('forest','Forest (acres)','जंगल (एकड़)')}</div>
 </div><div class="wout">
 <div class="wcard"><h3>1. WOTR water budget · ${s.scen} (${Math.round(s.rain*(1-r.S.short))} mm)</h3><table class="wr">
 ${row('वर्षा से कुल पानी','Rain on the patch',r.rain)}${row('मिट्टी की नमी','Soil moisture',r.soil)}${row('भूजल','Groundwater recharge (10%)',r.gw)}${row('तालाब / संरचना','Pond and structures',r.pondY)}${row('बोरवेल / कुआँ','Borewell and well',r.pumpY)}${row('कुल उपलब्ध','Total available',r.avail)}${row('पीने / घरेलू, वाष्पीकरण','People, animals, evaporation',r.users+r.evap)}${row('खेती के लिए पानी','Left for plants and crops',r.left)}
 ${row('खरीफ + बारहमासी ज़रूरत','Kharif and perennial need',r.khNeed)}${row('खरीफ जल उपयोग सूचक','Kharif Water Use Index',isFinite(r.wui1)?r.wui1.toFixed(2):'–','Below 1 = safe')}${row('खरीफ के बाद संतुलन','Balance after Kharif',r.bal1)}${row('रबी + गर्मी ज़रूरत','Rabi and summer need',r.rb)}${row('रबी जल उपयोग सूचक','Rabi Water Use Index',r.wui2===null?(r.rb?'No water left':'–'):r.wui2.toFixed(2))}${row('बचा जल संतुलन','Final balance',r.bal2,r.bal2<0?'Find water or change the plan':'')}</table><p class="wv">${ok(r.safe)}</p></div>
 <div class="wcard"><h3>2. EFF dry-season check · ${r.S.days} days without rain</h3><table class="wr">
 ${row('सूखे मौसम में पानी की ज़रूरत','Water to give plants, Feb–June',r.dryNeed)}${row('जमा पानी','Stored water (pond + pumping)',r.stored)}${row('कवर','Cover (stored ÷ needed)',isFinite(r.cover)?r.cover.toFixed(2):'–','1 or more = can be maintained')}${row('तालाब कितनी बार भरना','Pond refills from a stream',r.refills===null?'No pond':r.refills)}${row('कमी','Shortfall to arrange',r.short)}${row('टैंकर (5,000 L)','Tanker loads if no refills',r.short?r.tank:0)}</table>
 <p class="wv">${r.cover>=1?'<b class="wok">संभव · Can be maintained</b>':'<b class="wbad">कमी · Short of water</b>'}</p>${r.occ>s.acres*1.2?`<p class="note">Plants take ${r.occ.toFixed(1)} acres of space, more than the patch. Check plant numbers.</p>`:''}</div>
 <div class="wcard wtip"><h3>अगर असुरक्षित हो · If unsafe</h3><p>Mulch every basin (saves 15%) · move hand-watered plants to drip · fill the pond from a stream in Feb and Mar · build or enlarge a pond lining · fewer or lower-water intercrops · agree water rules in the Gram Sabha.</p><p class="hint">Try "Super El Niño" above to test a dry year. Defaults come from the EFF sheet's Settings and Library; field data should replace them.</p></div>
 </div></div></div>`;
 document.title='Water budget · Textbook';
 const re=()=>{const y=scrollY;renderWater(app,from);scrollTo(0,y)};
 app.querySelectorAll('[data-k]').forEach(e=>e.addEventListener('change',()=>{const k=e.dataset.k;s[k]=e.type==='number'?(+e.value||0):(k==='year'?+e.value:e.value);re()}));
 app.querySelectorAll('tr[data-p]').forEach(tr=>tr.querySelectorAll('[data-c]').forEach(e=>e.addEventListener('change',()=>{const c=+e.dataset.c;s.plants[+tr.dataset.p][c]=c===1||c===3?(+e.value||0):e.value;re()})));
 app.querySelectorAll('tr[data-c2]').forEach(tr=>tr.querySelectorAll('[data-c]').forEach(e=>e.addEventListener('change',()=>{const c=+e.dataset.c;s.crops[+tr.dataset.c2][c]=c===2?(+e.value||0):e.value;re()})));
 app.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{b.dataset.add==='p'?s.plants.push(['Mango',0,'Drip',.85]):s.crops.push(['Kodo','Kharif',0,'Rainfed']);re()});
 app.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const d=b.dataset.del;(d[0]==='p'?s.plants:s.crops).splice(+d.slice(1),1);re()});
}
