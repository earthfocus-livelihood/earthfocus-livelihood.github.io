/* Livelihood site: language for the RG and NBL Planning pages (same choice as the Patch report header).
   hl = Hinglish (as written), en = English, hi = Hindi (Google Translate through the Apps Script API, cached). */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbw_VGrkTUQ1nfjJMBo3VA7gM-xwd39XF5Y4JMSmsB57KRkAmPzlAH5hTSBU8a0y69fu/exec';
  function getLang() {
    try { var q = new URLSearchParams(location.search).get('lang'); if (q) return q; } catch (e) {}
    try { var m = (JSON.parse(localStorage.getItem('lpr-f') || '{}') || {}).mlang; return !m || m === 'mix' ? 'hl' : m; } catch (e) { return 'hl'; }
  }
  var LANG = window.LANG = getLang();
  window.T = function (hl, en) { return LANG === 'hl' ? hl : en; };
  document.documentElement.lang = LANG === 'hi' ? 'hi' : 'en';

  // language changed in the Patch report header → reload this page in the new language
  window.addEventListener('storage', function (e) { if (e.key === 'lpr-f' && getLang() !== LANG) location.reload(); });

  if (LANG !== 'hi') return;
  var TRH = {}; try { TRH = JSON.parse(localStorage.getItem('lpr-trh') || '{}') || {}; } catch (e) {}
  for (var k0 in TRH) if (TRH[k0] === k0 && /[A-Za-z]{3}/.test(k0)) delete TRH[k0];   // English hi laut aaya anuvaad dobara maango
  var SKIP = /^(?:FY ?\d{2,4}(?:-\d{2})?|[\s\d₹%.,:;·|()+\-–—\/&=▲▼▾▴↗×#*'"’“”…]|FY)*$/;
  var KEEP = /^(RG|FY|NBL|EFF|SBM|MNREGA|LTM|BGM|ATE|SG Analytics|360 One|Rotary|Astral|KML|ID|HH|INR|Earth Focus|Drip|Shikra|WhatsApp)$/;
  // tay Hindi shabd (Rajesh, 21 Dec): RG aur FY har bhasha me waise hi; kisan / staff / gaon / patch ke naam English me
  var UIW = new Set("account accountant activity add agroforestry all alsi amount and anyone april as asset assets assistant assumptions august average back balance bamboo bar based baseline basin bed beds beneficiaries beneficiary bin borewell both break by cancel cannot cattle chain chainlink charged charges checks chilly clear click close closed cluster collapse collection common completed compost construction control copy cost cow creator crops cultivator culture daily dal dashboard data date daughter day deepened delete deleted details digging done donor donors download draft drip drive drums dug duplicate each earned earthworm edit electric empty end english equipment error every everything excel exp expense expenses farm farmer farmers feed fence fencing filling filter flax for fuel fund funds gate gates general ginger given gobaar gobbar gol google grafted grand grandchild grant green harvest head horticulture household how husk if in include income irrigation is issue issues jali jan july jun keep key kulthi kutki labour land lantana lavelling law leave lined lining list liv live loading lock locked madhiya maintance malching mango mar march material materials may medicine mission money monitoring month monthly more mulching native natural nepier new next no not note notes nothing november of open other others outreach outstanding overdue paid patch patches payment pending per period pest pipe pipes pit pits planning plant plantation planting plants plastic plowing poles pond ponds preparation prepration previous price prices procurement progress project proof pump raagi rajma rate rates receipt received recoverable recovery refresh registration remarks removal removed repair repayment repayments report reset responsible restore restoring results return returned review role round running saplings save saved scenario scenarios scene search seed seeds set setting shared shed sheet show showing site so solar son spouse spray sprinkler staff start state status step structure sub summary survey survival system tank target task tasks team thala the then these this tick to today tomato tool toor total totals transport transportation tubewells turmeric under units unlock unlocked upload uploaded used value values vermi versions view village warning water watershed weeding week well what where whole work write written year years yellow yes you".split(" "));
  // naam / code wali string (kisan, staff, gaon, patch, AAA_ ID): anuvaad nahi, English me hi rahe
  function isNameStr(t) {
    var w = String(t).match(/[A-Za-z][A-Za-z0-9_]*/g); if (!w) return false;
    for (var i = 0; i < w.length; i++) {
      var x = w[i];
      if (/^AAA_/.test(x) || (/^[A-Z]{1,5}\d*[A-Za-z]?$/.test(x) && !/^[A-Z][a-z]/.test(x))) continue;
      if (/^(bai|ji)$/i.test(x)) continue;
      if (/^[A-Z][a-z]+$/.test(x) && !UIW.has(x.toLowerCase())) continue;
      return false;
    }
    return true;
  }
  // tay anuvaad (Rajesh, 21 Dec)
  var HI_FIX = { 'RG given': 'दिया गया RG', 'RG returned': 'लौटाया गया RG', 'Outstanding': 'बकाया राशि', 'Written off': 'माफ़ किया गया', 'Written off:': 'माफ़ किया गया:', 'Balance': 'बकाया राशि',
    'Recovery rate': 'वसूली दर', 'Recovery': 'वसूली', 'Given': 'दिया गया', 'Returned': 'लौटाया गया', 'Returned %': 'लौटाया %', 'Patch-wise': 'पैच-वार',
    'Activity-wise': 'गतिविधि-वार', 'Farmer-wise': 'किसान-वार', 'By activity': 'गतिविधि-वार', 'By farmer': 'किसान-वार', 'By patch': 'पैच-वार', 'All farmers': 'सभी किसान', 'All patches': 'सभी पैच', 'All years': 'सभी साल',
    'Outstanding by patch': 'पैच-वार बकाया राशि', 'Returned vs outstanding, by grant year': 'लौटाया गया बनाम बकाया राशि, RG के साल के अनुसार', 'Grant year': 'RG का साल', 'Grant year for the sections below': 'नीचे के हिस्सों के लिए RG का साल',
    'Repayments by month': 'महीने-वार वापसी', 'Repayment entries (receipts)': 'वापसी की एंट्री (रसीदें)', 'Farmer': 'किसान', 'Farmers': 'किसान', 'Activity': 'गतिविधि', 'Amount': 'राशि', 'Date': 'तारीख',
    'Pits digging for mango plantation': 'आम के पौधों के लिए गड्ढा खोदना', 'Pit digging for mango': 'आम का गड्ढा खोदना', 'Mango pit digging': 'आम का गड्ढा खोदना',
    'Patches with the most balance first. Click a patch to see its activity-wise figures.': 'सबसे ज़्यादा बकाया राशि वाले पैच ऊपर। किसी पैच पर क्लिक करें तो उसका गतिविधि-वार हिसाब खुलेगा।',
    'is still outstanding across': 'अब भी बकाया है, कुल पैच:', 'Include RG given and returned': 'दिया गया और लौटाया गया RG भी जोड़ें', 'Open sheet ↗': 'शीट खोलें ↗', 'Is browser me saved.': 'इसी ब्राउज़र में सेव है।',
    'Key': 'संकेत', 'Checks': 'जाँच', 'Clear': 'हटाएँ', 'Restore': 'वापस लाएँ', 'Assumptions': 'अनुमान', 'Common assumptions': 'साझा अनुमान', 'the assumptions': 'अनुमान', 'What these numbers assume': 'ये आंकड़े किन अनुमानों पर हैं',
    'Donors': 'डोनर', 'Donors / funders': 'डोनर / फंडर', 'no donor': 'कोई डोनर नहीं', 'Add a funder': 'फंडर जोड़ें', 'All patches and farmers': 'सभी पैच और किसान', 'One patch': 'एक पैच',
    'Download Excel: all patches': 'Excel डाउनलोड करें: सभी पैच', 'farmers in patches': 'पैच में किसान', 'land in patches': 'पैच में ज़मीन', 'in a patch': 'पैच में', 'Fence the patch': 'पैच की फेंसिंग',
    'No effect on this patch.': 'इस पैच पर कोई असर नहीं।', 'Nothing unusual found in this patch.': 'इस पैच में कुछ असामान्य नहीं मिला।', 'Shared by all farmers in the patch by their acres.': 'पैच के सभी किसानों में उनके एकड़ के हिसाब से बँटता है।',
    'Fuel Expenses For Patches': 'पैच के लिए ईंधन का खर्च', 'Fuel Expenses for Patches': 'पैच के लिए ईंधन का खर्च', 'NBL planning tool: farmers, patches and recoverable grants': 'NBL प्लानिंग टूल: किसान, पैच और RG',
    '(Head)': '(मुखिया)', '(Daughter In Law)': '(बहू)', '(Daughter)': '(बेटी)', '(Son)': '(बेटा)', '(Spouse)': '(पति/पत्नी)', '(Grandchild)': '(पोता/पोती)',
    'Plantation labour': 'पौधारोपण मज़दूरी', 'Cultivator': 'कल्टीवेटर', 'Cultivator charges': 'कल्टीवेटर का खर्च', 'Ponds lined': 'लाइनिंग वाले तालाब', 'Set-up': 'सेट-अप', 'Patch set-up': 'पैच सेट-अप',
    'Where the farmers are': 'किसान किस स्थिति में हैं', 'farmers set up': 'किसान जोड़े गए', 'bar = all farmers set up': 'पूरी पट्टी = जोड़े गए सभी किसान', 'is given minus returned.': '= दिया गया − लौटाया गया।',
    'Break-even': 'लागत वसूली', 'Break-even by farmer': 'किसान-वार लागत वसूली', 'Return': 'कमाई', 'Staff': 'Staff', 'Scenario': 'स्थिति', 'Draft': 'ड्राफ्ट' };
  function preHi(o) {
    var m;
    if (HI_FIX[o]) return HI_FIX[o];
    if ((m = o.match(/^([\d.]+) ac$/))) return m[1] + ' एकड़';
    if ((m = o.match(/^Year (\d+)$/))) return 'साल ' + m[1];
    if ((m = o.match(/^([\d.]+)% returned$/))) return m[1] + '% लौटाया';
    if ((m = o.match(/^Scene (\d+) - (.+)$/))) return 'दृश्य ' + m[1] + ' - ' + m[2];
    if ((m = o.match(/^(.+?) Patch((?: · .+)?)$/)) && isNameStr(m[1]) && (!m[2] || isNameStr(m[2]))) return m[1] + ' पैच' + m[2];
    return '';
  }
  function fixHi(s) {
    return String(s).replace(/आर\.?\s?जी\.?/g, 'RG').replace(/(?:एमवाई|एम वाई|ऍमव्हाई|एफवाई|माय|एफ\.?\s?वाई\.?|वित्तीय वर्ष|वित्त वर्ष)(?=\s*\d)/g, 'FY')
      .replace(/[भब]ट्टे\s*-?\s*खाते में डाल[ाीे]? ?(?:गया|गई|गए)?/g, 'माफ़ किया गया').replace(/असाधारण|बकाया(?! राशि)/g, 'बकाया राशि')
      .replace(/पैबंदों|पैबन्दों/g,'पैच').replace(/पैबंद|पैबन्द|थिगली/g,'पैच').replace(/कक्षा (\d+)/g, 'साल $1').replace(/360 वन/g, '360 One').replace(/एसजी एनालिटिक्स/g, 'SG Analytics').replace(/आम की गुठली/g, 'आम का गड्ढा').replace(/गुठलियों/g, 'गड्ढों').replace(/गुठली/g, 'गड्ढा');
  }
  // Hindi mode: anuvaad ke baad bache English shabd (kharch ke naam, Sheet, survival, mahine…) ko tay Hindi shabdon se badalna (Rajesh, 21 Dec: poori site ek bhasha me)
  var HGL={expenses:"खर्च",expense:"खर्च",exp:"खर्च",pest:"कीट",control:"नियंत्रण",medicine:"दवा",medicines:"दवाएँ",compost:"खाद",gobaar:"गोबर",gobbar:"गोबर",husk:"भूसा",vermi:"वर्मी",fencing:"फेंसिंग",fence:"बाड़",poles:"खंभे",pole:"खंभा",cattle:"मवेशी",shed:"शेड",structure:"ढाँचा",materials:"सामग्री",material:"सामग्री",labour:"मज़दूरी",labor:"मज़दूरी",charges:"शुल्क",charge:"शुल्क",project:"प्रोजेक्ट",pits:"गड्ढे",pit:"गड्ढा",digging:"खुदाई",plantation:"पौधारोपण",chain:"चेन",link:"लिंक",jali:"जाली",spray:"स्प्रे",pump:"पंप",pumps:"पंप",water:"पानी",equipment:"उपकरण",and:"और",others:"अन्य",other:"अन्य",proof:"प्रूफ़",gates:"गेट",gate:"गेट",cultivator:"कल्टीवेटर",land:"ज़मीन",preparation:"तैयारी",prepration:"तैयारी",cow:"गाय",cows:"गायें",pond:"तालाब",ponds:"तालाब",lining:"लाइनिंग",drip:"ड्रिप",system:"सिस्टम",sheet:"शीट",sheets:"शीटें",survival:"जीवित दर",baseline:"बेसलाइन",workbook:"वर्कबुक",summary:"सारांश",patch:"पैच",patches:"पैच",live:"लाइव",map:"मैप",report:"रिपोर्ट",reports:"रिपोर्ट",monthly:"मासिक",dashboard:"डैशबोर्ड",cell:"सेल",acres:"एकड़",acre:"एकड़",entries:"एंट्री",entry:"एंट्री",filter:"फ़िल्टर",target:"लक्ष्य",done:"पूरा",overdue:"समय से पीछे",donor:"डोनर",donors:"डोनर",cluster:"क्लस्टर",planning:"प्लानिंग",all:"सभी",tab:"टैब",total:"कुल",income:"आय",item:"मद",items:"मद",assistant:"सहायक",accountant:"लेखाकार",transport:"ढुलाई",transportation:"ढुलाई",seeds:"बीज",seed:"बीज",plants:"पौधे",plant:"पौधा",saplings:"पौधे",sapling:"पौधा",mango:"आम",bamboo:"बांस",native:"देसी",tank:"टंकी",pipe:"पाइप",pipes:"पाइप",solar:"सोलर",well:"कुआँ",wells:"कुएँ",borewell:"बोरवेल",repair:"मरम्मत",maintenance:"रखरखाव",maintance:"रखरखाव",fuel:"ईंधन",diesel:"डीज़ल",tractor:"ट्रैक्टर",ploughing:"जुताई",plowing:"जुताई",mulching:"मल्चिंग",malching:"मल्चिंग",weeding:"निराई",irrigation:"सिंचाई",training:"प्रशिक्षण",meeting:"बैठक",photo:"फ़ोटो",photos:"फ़ोटो",notcam:"NoteCam",notecam:"NoteCam",
  january:"जनवरी",february:"फ़रवरी",march:"मार्च",april:"अप्रैल",may:"मई",june:"जून",july:"जुलाई",august:"अगस्त",september:"सितंबर",october:"अक्टूबर",november:"नवंबर",december:"दिसंबर",jan:"जन",feb:"फ़र",mar:"मार्च",apr:"अप्रै",jun:"जून",jul:"जुल",aug:"अग",sep:"सित",sept:"सित",oct:"अक्टू",nov:"नव",dec:"दिस"};
  var HKEEP=/^(English|Hinglish|Shikra|WhatsApp|Earth|Focus|Foundation|RG|FY|NBL|EFF|SBM|MNREGA|LTM|BGM|ATE|SG|Analytics|One|Rotary|Astral|Religare|KML|KMZ|ID|HH|INR|Excel|PDF|CSV|DAP|NPK|LIV|HDPE|JCB|kg|Kg|KG|ml|ac|Google|Zoho|Creator|Datasee|Esri|Nature|Based|Livelihoods|Kanha|Baihar|Balaghat|NoteCam|AAA_\w+)$/;
  var HEX={"Map":"मैप","Donor":"डोनर","Cluster":"क्लस्टर","Sheet":"शीट","Village":"गाँव","Period":"समय","Patch":"पैच"};
  function hiGloss(s){s=String(s);if(!/[A-Za-z]{2}/.test(s))return s;var tr=s.trim();if(HEX[tr])return s.replace(tr,HEX[tr]);s=s.replace(/Donor nahi mila/g,"डोनर नहीं मिला").replace(/nahi mila/g,"नहीं मिला").replace(/\bsurvival rate\b/gi,"जीवित दर");
    if(typeof isNameStr==="function"&&isNameStr(s.trim()))return s;
    return s.split(/(“[^”]*”|"[^"]*")/).map(function(seg,i){if(i%2&&!/[\u0900-\u097F]/.test(seg))return seg;
      // "X for Y" (sirf English) → "Y के लिए X"
      seg=seg.replace(/^(\s*)([A-Za-z][A-Za-z &.\-()]*?) for ([A-Za-z][A-Za-z &.\-]*?)(\s*)$/,function(m,a,x,y,b){return a+y+" के लिए "+x+b});
      var isDate=/\b(\d{1,4})\b/.test(seg)&&/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\b/i.test(seg);
      if(isDate)seg=seg.replace(/\bto\b/g,"से");
      seg=seg.replace(/ & /g," और ");return seg.replace(/\b[A-Za-z][A-Za-z]+\b\.?/g,function(w){var b=w.replace(/\.$/,""),dot=w.length>b.length?".":"";if(HKEEP.test(b))return w;var h=HGL[b.toLowerCase()];if(!h)return w;if(/^[a-z]{3}$/i.test(b)&&!isDate&&/^(jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)$/i.test(b))return w;return h+(dot&&!HGL[b.toLowerCase()]?dot:"")})}).join("")}
  
  var seen = new WeakMap(), pending = {}, busy = false, fail = false, timer = null;
  function want(t) { t = t.trim(); return t && !SKIP.test(t) && /[A-Za-z]{2,}/.test(t) && !KEEP.test(t) && !isNameStr(t) && !/^[A-Z]{1,3}\d{0,2}( & [A-Z]{1,3}\d{0,2})?$/.test(t) && t.length < 600; }
  function nodes(root) {
    var out = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentElement; if (!p || p.closest('script,style,textarea,code,[data-notr],[contenteditable]')) return NodeFilter.FILTER_REJECT;
      return want(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; } });
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  function apply() {
    timer = null;
    var list = nodes(document.body);
    list.forEach(function (n) {
      var s = seen.get(n), v = n.nodeValue;
      if (s && v === s.tr) return;                          // already ours
      var o = v.trim(), t = preHi(o) || TRH[o], pe = n.parentElement;
      if (pe && pe.tagName === 'OPTION' && !pe.hasAttribute('value')) pe.setAttribute('value', pe.textContent);   // value na badle
      if (t) { var nv = v.replace(o, hiGloss(fixHi(t))); seen.set(n, { tr: nv }); if (nv !== v) n.nodeValue = nv; }
      else pending[o] = 1;
    });
    document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(function (i) {
      var o = i.getAttribute('data-ph-o') || i.placeholder; if (!want(o)) return;
      i.setAttribute('data-ph-o', o); var ph = preHi(o.trim()) || TRH[o.trim()]; if (ph) i.placeholder = hiGloss(fixHi(ph)); else pending[o.trim()] = 1;
    });
    fetchPending();
  }
  function fetchPending() {
    if (busy || fail) return;
    var list = Object.keys(pending).filter(function (k) { return !TRH[k]; }).slice(0, 300);
    pending = {};
    if (!list.length) return;
    busy = true;
    var chunks = [], cur = [], len = 0;
    list.forEach(function (t) { var l = encodeURIComponent(t).length; if (len + l > 5200 && cur.length) { chunks.push(cur); cur = []; len = 0; } cur.push(t); len += l + 6; });
    if (cur.length) chunks.push(cur);
    var go = function (i) {
      if (i >= chunks.length) { busy = false; try { localStorage.setItem('lpr-trh', JSON.stringify(TRH)); } catch (e) {} schedule(); return; }
      fetch(API + '?api=1&path=tr&to=hi&q=' + encodeURIComponent(JSON.stringify(chunks[i]))).then(function (r) { return r.json(); })
        .then(function (d) { if (!d || !d.out) throw new Error('tr'); for (var k in d.out) if (d.out[k] && !HI_FIX[k]) TRH[k] = d.out[k]; go(i + 1); })
        .catch(function () { fail = true; busy = false; });
    };
    go(0);
  }
  function schedule() { if (!timer) timer = setTimeout(apply, 350); }
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (ms[i].type === 'characterData') { var s = seen.get(t); if (s && t.nodeValue === s.tr) continue; } schedule(); return; }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  document.addEventListener('DOMContentLoaded', schedule);
  schedule();
})();
/* ⓘ nishaan (info.js) — RG, NBL aur Map page par bhi */
(function () { if (window.__INFO) return; var s = document.createElement('script'); s.src = (window.AUTH ? AUTH.root : '/') + 'info.js'; s.defer = true; (document.head || document.documentElement).appendChild(s); })();
