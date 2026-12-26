/* Hindi likhawat ko Hinglish me badalna (computer wale app jaisa hi) */
const HL=(()=>{const DEV=/[ऀ-ॿ]/;
const HL_WORD={"नहीं":"nahi","नही":"nahi","में":"mein","है":"hai","हैं":"hain","और":"aur","का":"ka","की":"ki","के":"ke","से":"se","को":"ko","पर":"par","हुआ":"hua","हुई":"hui","हुए":"hue","व":"va","या":"ya","ने":"ne","तक":"tak","लिए":"liye","हेतु":"hetu","किसान":"kisan","किसानों":"kisano","पैच":"patch","आम":"aam","बांस":"baans","बाँस":"baans","देसी":"desi","सिंचाई":"sinchai","जीवामृत":"jeevamrit","वर्मी":"vermi","पौधे":"paudhe","पौधों":"paudhon","पौधा":"paudha","दवा":"dawa","थाला":"thala","ड्रिप":"drip","पाइप":"pipe","लाइन":"line","फ़िल्टर":"filter","फिल्टर":"filter","मोटर":"motor","फेंसिंग":"fencing","शीट":"sheet","रिपोर्ट":"report","डोनर":"donor","क्लस्टर":"cluster","सभी":"sabhi","इस":"is","महीने":"mahine","महीना":"mahina","हफ़्ते":"hafte","हफ़्ता":"hafta","साल":"saal","तिमाही":"timahi","कुल":"kul","आय":"aay","खर्च":"kharch","संपत्ति":"sampatti","काम":"kaam","दिक्कत":"dikkat","दिक्कतें":"dikkatein","बार":"baar","निगरानी":"nigrani","खुले":"khule","खुला":"khula","मुद्दे":"mudde","प्रगति":"pragati","लक्ष्य":"lakshya","एकड़":"acre","ज़मीन":"zameen","लाभार्थी":"labharthi","परिवार":"parivar","पानी":"paani","तालाब":"talab","बोरवेल":"borewell","पंप":"pump","सोलर":"solar","सहित":"sahit","मल्चिंग":"mulching","खाद":"khaad","गाय":"gaay","पशु":"pashu","बीमा":"beema","टैग":"tag","बैठक":"baithak","प्रशिक्षण":"prashikshan","भ्रमण":"bhraman","सफाई":"safai","सफ़ाई":"safai","खरपतवार":"kharpatwar","मिट्टी":"mitti","चढ़ाई":"chadhai","छिड़काव":"chhidkaav","बनाना":"banana","बनाया":"banaya","डाला":"daala","डालना":"daalna","लगाना":"lagana","लगाया":"lagaya","लगे":"lage","अब":"ab","अन्य":"anya","शुरू":"shuru","पिछला":"pichhla","पिछली":"pichhli","समय":"samay","रिपोर्टें":"reports","मुख्य":"mukhya","गाँव":"gaon","गांव":"gaon","सरकारी":"sarkari","योजनाएँ":"yojnaayein","बिक्री":"bikri","औसत":"ausat","प्रति":"prati","हर":"har","जानकारी":"jankari","बंद":"band","समीक्षा":"samiksha","पीछे":"peechhe","पूरा":"poora","शाम":"shaam","सुबह":"subah","कल":"kal","प्लान":"plan","लगभग":"lagbhag","जीवित":"jeevit","उपलब्धता":"uplabdhta","सहयोग":"sahyog","व्यस्त":"vyast","आए":"aaye","मिले":"mile","चर्चा":"charcha","निर्माण":"nirman","उपयोग":"upyog","स्थापित":"sthapit","भराई":"bharai","खुदाई":"khudai","गड्ढा":"gaddha","बिछाना":"bichhana","कीट":"keet","रोग":"rog","नियंत्रण":"niyantran","करोड़":"crore","लाख":"lakh","गेट":"gate","लेटरल":"lateral","ग्राफ्ट":"graft","सर्वे":"survey","लीटर":"litre","सिंह":"singh","ज्ञान":"gyan","बेड":"bed","शेड":"shed","विजिट":"visit","सेटअप":"setup","मशीन":"machine","बोर्ड":"board","पोल":"pole","टैंक":"tank","कनेक्शन":"connection","स्प्रे":"spray","प्रूनिंग":"pruning","जियो":"geo","ड्रोन":"drone","मैपिंग":"mapping","बड़े":"bade","बड़ी":"badi","बड़ा":"bada"};
const HV={"अ":"a","आ":"aa","इ":"i","ई":"ee","उ":"u","ऊ":"oo","ऋ":"ri","ए":"e","ऐ":"ai","ओ":"o","औ":"au","ऑ":"o","ऍ":"e"};
const HC={"क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"n","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"n","ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t","थ":"th","द":"d","ध":"dh","न":"n","प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ल":"l","व":"v","श":"sh","ष":"sh","स":"s","ह":"h","ळ":"l"};
const HN={"क":"q","ख":"kh","ग":"g","ज":"z","फ":"f","ड":"d","ढ":"dh"};
const HM={"ा":"a","ि":"i","ी":"ee","ु":"u","ू":"oo","ृ":"ri","े":"e","ै":"ai","ो":"o","ौ":"au","ॅ":"e","ॉ":"o"};
const HD="०१२३४५६७८९";
function hlWord(w){
  if(HL_WORD[w])return HL_WORD[w];
  const U=[];let i=0;const ch=[...w];const SCH="\u0001";
  while(i<ch.length){const c=ch[i];
    if(c==="ज"&&ch[i+1]==="्"&&ch[i+2]==="ञ"){const m=HM[ch[i+3]];U.push({c:"gy",v:m||SCH});i+=m?4:3;continue}
    if(HC[c]){let r=HC[c];if(ch[i+1]==="़"){r=HN[c]||r;i++}
      const u={c:r,v:SCH};const n=ch[i+1];
      if(n==="्"){u.v="";i++}else if(HM[n]){u.v=HM[n];i++}
      U.push(u)}
    else if(HV[c])U.push({c:"",v:HV[c]});
    else if(c==="ं"||c==="ँ"){if(U.length)U[U.length-1].n=1}
    else if(c==="ः"){if(U.length)U[U.length-1].v+="h"}
    else if(HD.includes(c))U.push({c:String(HD.indexOf(c)),v:"",raw:1});
    else if(c!=="़")U.push({c,v:"",raw:1});
    i++}
  const last=U.length-1;
  if(last>0&&U[last].v===SCH&&!U[last].n)U[last].v="";
  for(let k=1;k<U.length-1;k++){if(U[k].v===SCH&&!U[k].n&&U[k-1].v&&U[k+1].c&&U[k+1].v)U[k].v=""}
  let o="";U.forEach((u,k)=>{let v=u.v===SCH?"a":u.v;if(k===U.length-1&&!u.n&&v==="ee")v="i";o+=u.c+v;if(u.n){const nx=U[k+1];o+=nx&&/^[pbm]/.test(nx.c)?"m":nx&&/^h/.test(nx.c)?"ng":"n"}});
  return o}
function hlText(s){if(!DEV.test(s))return s;const out=s.replace(/[ऀ-ॿ]+/g,w=>hlWord(w));return out.replace(/(^|[.!?•\n]\s*)([a-z])/g,(m,a,b)=>a+b.toUpperCase())}
return hlText})();
