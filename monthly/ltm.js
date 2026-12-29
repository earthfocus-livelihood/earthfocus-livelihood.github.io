/* Monthly tab ka naya roop: abhi sirf LTM, har time period (mahina, hafta, timahi, saal, shuru se), aur poori permission wale login ke liye.
   Is file me koi data nahi hai: likhawat aur photo login ke baad server se aati hai. Baaki sab ke liye purana tab chalta hai.
   Likhawat ka dhaancha: har vaakya { h: hindi, e: english }. Hinglish mode me hindi hi Roman lipi me dikhti hai. */
(function () {
  'use strict';
  var A = window.__lpr, DONORS = ['LTM'];
  if (!A || !window.AUTH) return;
  var st = A.state, esc = A.esc;
  var BOX = {};              // 'LTM|2026-12' ya 'LTM|2026-10-01_2026-12-31' -> { load, err, base, doc, rev, by, at, edit, dirty, msg }
  var PIC = {}, SAM = {}, ORIG = {};      // SAM: Word/PDF ke liye sab photo ek naap (4:3)
    // photo: 'id|kaat' -> kati hui photo; id -> poori photo ka wada
  var view = 'month', chip = '', purana = false, cur = 0, pick = null;

  /* ---------- shabd: [hinglish, english, hindi] ---------- */
  var T = {
    month: ['Is mahine', 'This month', 'इस महीने'], all: ['Shuru se ab tak', 'Since the start', 'शुरू से अब तक'],
    copy: ['LTM ke liye English me copy karein', 'Copy for LTM in English', 'LTM के लिए English में कॉपी करें'], word: ['Word (English)', 'Word (English)', 'Word (English)'], pdf: ['PDF (English)', 'PDF (English)', 'PDF (English)'],
    copied: ['Copy ho gaya', 'Copied', 'कॉपी हो गया'], nocopy: ['Copy nahi ho paya', 'Could not copy', 'कॉपी नहीं हो पाया'],
    edit: ['Likhein / badlein', 'Write / edit', 'लिखें / बदलें'], save: ['Save karein', 'Save', 'सेव करें'], cancel: ['Chhod dein', 'Discard', 'छोड़ दें'], saving: ['Save ho raha hai…', 'Saving…', 'सेव हो रहा है…'], saved: ['Save ho gaya', 'Saved', 'सेव हो गया'],
    nosave: ['Save nahi ho paya. Aapka likha yahin hai, dobara Save dabayein.', 'Could not save. Your text is still here, press Save again.', 'सेव नहीं हो पाया। आपका लिखा यहीं है, दोबारा सेव दबाएँ।'],
    clash: ['{0} ne {1} par ise badla hai, isliye save nahi hua. Apna likha copy karke rakhein, phir page dobara kholein.', '{0} changed this at {1}, so it was not saved. Copy your text, then reopen the page.', '{0} ने {1} पर इसे बदला है, इसलिए सेव नहीं हुआ। अपना लिखा कॉपी करके रखें, फिर पेज दोबारा खोलें।'],
    sure: ['Jo badla hai wo save nahi hua. Chhod dein?', 'Your changes are not saved. Discard them?', 'जो बदला है वह सेव नहीं हुआ। छोड़ दें?'],
    by: ['Aakhri baar {0} ne {1} par likha', 'Last written by {0} at {1}', 'आख़िरी बार {0} ने {1} पर लिखा'],
    draft: ['Ye kachcha roop reports se apne aap bana hai. "Kaise hua" aur "Aage kya" likhkar Save karein.', 'This draft was made from the reports. Write "how" and "next", then save.', 'यह कच्चा रूप रिपोर्ट से अपने आप बना है। "कैसे हुआ" और "आगे क्या" लिखकर सेव करें।'],
    drW: ['Ye is hafte ki reports se apne aap bana hai. Likhna ho to "Likhein" dabayein.', 'Made from this week’s reports. Use "Write" to add to it.', 'यह इस हफ़्ते की रिपोर्ट से अपने आप बना है। लिखना हो तो "लिखें" दबाएँ।'], drR: ['Ye har mahine ki likhi report jodkar apne aap banta hai. Mahina badlega to ye bhi badlega.', 'Built from the monthly reports. It changes when a month changes.', 'यह हर महीने की लिखी रिपोर्ट जोड़कर अपने आप बनता है। महीना बदलेगा तो यह भी बदलेगा।'],
    thw: ['Is samay', 'This period', 'इस समय'], redo: ['Mahino se dobara banayein', 'Rebuild from the months', 'महीनों से दोबारा बनाएँ'], redoQ: ['Yahan ka likha hatkar report mahino se dobara banegi. Save dabane par hi pakka hoga.', 'What is written here will be replaced from the months. It is kept only when you save.', 'यहाँ का लिखा हटकर रिपोर्ट महीनों से दोबारा बनेगी। सेव दबाने पर ही पक्का होगा।'],
    nil: ['Is samay ki koi report darj nahi hai.', 'No reports are recorded for this period.', 'इस समय की कोई रिपोर्ट दर्ज नहीं है।'], ln: ['Kis patch me kya hua', 'Patch by patch', 'किस पैच में क्या हुआ'], turn: ['Ghumayein', 'Rotate', 'घुमाएँ'], dw: ['English ban rahi hai…', 'Preparing the English…', 'English बन रही है…'],
    rn: ['Reports me darj nahi', 'Nothing recorded in the reports.', 'रिपोर्ट में दर्ज नहीं'],
    old: ['Purana roop dekhein', 'See the old layout', 'पुराना रूप देखें'], nw: ['Naya roop dekhein', 'See the new layout', 'नया रूप देखें'],
    fail: ['Naya roop abhi nahi khula, isliye purana dikh raha hai.', 'The new layout did not open, so the old one is shown.', 'नया रूप अभी नहीं खुला, इसलिए पुराना दिख रहा है।'], again: ['Dobara kholein', 'Try again', 'दोबारा खोलें'], load: ['Report khul rahi hai…', 'Opening the report…', 'रिपोर्ट खुल रही है…'],
    hb: ['b) Key Indicators: kitna hua', 'b) Key Indicators', 'b) Key Indicators: कितना हुआ'], nb1: ['Har kaam ka lakshya uski apni ikai me hai. Peela khana matlab lakshya abhi tay nahi hai.', 'Each target is in its own unit. A yellow box means no target is set yet.', 'हर काम का लक्ष्य उसकी अपनी इकाई में है। पीला खाना मतलब लक्ष्य अभी तय नहीं है।'], nb2: ['Pariyojana ki shuruaat se ab tak.', 'Since the project began.', 'परियोजना की शुरुआत से अब तक।'],
    hc: ['c) Activities: kya hua, kaise hua, aage kya', 'c) Activities: what, how and next', 'c) Activities: क्या हुआ, कैसे हुआ, आगे क्या'], nc: ['Patch chunne par sirf usi patch ki report, photo aur dikkatein dikhengi.', 'Choose a patch to see only its reports, photos and challenges.', 'पैच चुनने पर सिर्फ उसी पैच की रिपोर्ट, फोटो और दिक्कतें दिखेंगी।'],
    hd: ['d) Qualitative: kya badla', 'd) Qualitative achievements', 'd) Qualitative: क्या बदला'], he: ['e) Key Highlights', 'e) Key highlights', 'e) Key Highlights'], hf: ['f) Challenges: dikkat aur uska hal', 'f) Challenges and mitigation', 'f) Challenges: दिक्कत और उसका हल'],
    hp: ['g) Picture Gallery', 'g) Picture gallery', 'g) Picture Gallery'], np: ['Photo dabane par badi dikhegi. LTM ko bhejne se pehle har photo ki likhit anumati dekhni hai.', 'Select a photo to enlarge it. Check written consent for each photo before sending.', 'फोटो दबाने पर बड़ी दिखेगी। LTM को भेजने से पहले हर फोटो की लिखित अनुमति देखनी है।'],
    hg: ['Report poori karne ke liye kya chahiye', 'What the report still needs', 'रिपोर्ट पूरी करने के लिए क्या चाहिए'], ng: ['Ye sirf team ke liye hai, LTM wali copy me nahi jaata.', 'For the team only. This is not in the LTM copy.', 'यह सिर्फ टीम के लिए है, LTM वाली कॉपी में नहीं जाता।'],
    ti: ['Kaam', 'Indicator', 'काम'], tt: ['Lakshya', 'Target', 'लक्ष्य'], ta: ['Hua', 'Achieved', 'हुआ'], tu: ['Ikai', 'Unit', 'इकाई'], set: ['Lakshya tay nahi', 'No target yet', 'लक्ष्य तय नहीं'],
    w: ['Kya hua', 'What happened', 'क्या हुआ'], h: ['Kaise hua', 'How it happened', 'कैसे हुआ'], nx: ['Aage kya', 'What comes next', 'आगे क्या'], todo: ['Likhna baaki', 'To be written', 'लिखना बाकी'],
    ch: ['Dikkat', 'Challenge', 'दिक्कत'], mi: ['Kya kiya', 'What was done', 'क्या किया'], mb: ['Hal likhna baaki', 'Fix not recorded', 'हल लिखना बाकी'], ev: ['Kis report se aaya', 'Reports behind this', 'किस रिपोर्ट से आया'], ap: ['Sabhi patch', 'All patches', 'सभी पैच'],
    none: ['Is patch se isme kuch darj nahi hai.', 'Nothing recorded for this patch.', 'इस पैच से इसमें कुछ दर्ज नहीं है।'], prev: ['Pichhli', 'Previous', 'पिछली'], next: ['Agli', 'Next', 'अगली'], close: ['Band karein', 'Close', 'बंद करें'],
    s3: ['Pehle hua', 'Earlier in the period', 'पहले हुआ'], s0: ['Ongoing', 'Ongoing', 'Ongoing'], s1: ['Completed', 'Completed', 'Completed'], s2: ['Delayed', 'Delayed', 'Delayed'],
    addj: ['Kaam jodein', 'Add an activity', 'काम जोड़ें'], addr: ['Row jodein', 'Add a row', 'पंक्ति जोड़ें'], del: ['Hatayein', 'Remove', 'हटाएँ'], adde: ['Report ki line jodein', 'Add a report line', 'रिपोर्ट की लाइन जोड़ें'], up: ['Upar karein', 'Move up', 'ऊपर करें'],
    title: ['Kaam ka naam', 'Activity title', 'काम का नाम'], sum: ['Mahine ka saar', 'Summary of the month', 'महीने का सार'], state: ['Haalat', 'Status', 'हालत'], date: ['Tareekh', 'Date', 'तारीख'], who: ['Kisse chahiye', 'Who can give it', 'किससे चाहिए'], what: ['Kya chahiye', 'What is needed', 'क्या चाहिए'], num: ['Ank', 'Number', 'अंक'], of: ['Kul me se', 'Out of', 'कुल में से'], word1: ['Kya', 'What', 'क्या'],
    pjob: ['Is kaam ki photo', 'Photo for this activity', 'इस काम की फोटो'], addp: ['Folder se photo chunein', 'Choose photos from the folder', 'फोल्डर से फोटो चुनें'], hpick: ['{0} ki photo', 'Photos for {0}', '{0} की फोटो'], npick: ['Patti par likha patch dekhkar chunein. Pehli photo report me sabse upar lagti hai.', 'Read the patch on the stamp before choosing. The first photo goes at the top of the report.', 'पट्टी पर लिखा पैच देखकर चुनें। पहली फोटो रिपोर्ट में सबसे ऊपर लगती है।'],
    nopic: ['Is mahine ke folder me abhi photo nahi hai.', 'There are no photos in this month’s folder yet.', 'इस महीने के फोल्डर में अभी फोटो नहीं है।'], badpic: ['Photo nahi khuli', 'The photo did not open', 'फोटो नहीं खुली'], more: ['Aur photo dikhayein', 'Show more photos', 'और फोटो दिखाएँ'], chosen: ['Chuni hui', 'Chosen', 'चुनी हुई'],
    cut: ['Location wali patti kaatein', 'Crop out the location stamp', 'लोकेशन वाली पट्टी काटें'], cl: ['Baayein', 'Left', 'बाएँ'], ct: ['Upar', 'Top', 'ऊपर'], cr: ['Daayein', 'Right', 'दाएँ'], cb: ['Neeche', 'Bottom', 'नीचे'], cap: ['Photo me kya hai', 'What the photo shows', 'फोटो में क्या है'],
    g1: ['{0}: kaise hua ya aage kya likhna baaki', '{0}: how or next is not written', '{0}: कैसे हुआ या आगे क्या लिखना बाकी'], g2: ['Dikkat ka hal likhna baaki: {0}', 'Fix not recorded: {0}', 'दिक्कत का हल लिखना बाकी: {0}'], g3: ['Lakshya tay nahi: {0}', 'No target: {0}', 'लक्ष्य तय नहीं: {0}'], g4: ['Is mahine ki photo chunni hai', 'Photos for this month are not chosen', 'इस महीने की फोटो चुननी है'],    g6: ['{0} photo ka patch, tareekh ya naam likhna baaki', 'Patch, date or caption missing on {0} photos', '{0} फोटो का पैच, तारीख या नाम लिखना बाकी'], pch: ['Patch chunein', 'Choose patch', 'पैच चुनें'],
    g5: ['Likhne ke baad {0} nayi report aayi hain. Dekhkar report me jodein.', '{0} new reports have come since this was written. Check and add them.', 'लिखने के बाद {0} नई रिपोर्ट आई हैं। देखकर रिपोर्ट में जोड़ें।'], app: ['App me upar "Likhein" se', 'Use "Write" at the top', 'ऊपर "लिखें" से'],
    noen: ['English me ye likhawat abhi nahi hai. Ek baar Save karein, English apne aap ban jaayegi.', 'Some English text is missing. Save once and it will be written.', 'English में यह लिखावट अभी नहीं है। एक बार सेव करें, English अपने आप बन जाएगी।'],
    seen: ['Ye sab dekhkar report me jod di hain', 'I have checked and added these', 'ये सब देखकर रिपोर्ट में जोड़ दी हैं'],
    lang: ['Aap Hindi likhein, Save karne par English apne aap banegi. English bhejne se pehle ek baar padh lein.', 'You are editing the English text. Switch to Hindi to edit the Hindi text.', 'आप हिन्दी लिखें, सेव करने पर English अपने आप बनेगी। English भेजने से पहले एक बार पढ़ लें।'],
    b1: ['patch me kaam hua', 'patches with work', 'पैच में काम हुआ'], b2: ['baar kisan mile', 'farmer contacts', 'बार किसान मिले'], b3: ['Shikra ke lakshya poore', 'Shikra targets met', 'Shikra के लक्ष्य पूरे'], b4: ['patch-din, jab kisan nahi aaye ya vyast the', 'patch-days when farmers were absent or busy', 'पैच-दिन, जब किसान नहीं आए या व्यस्त थे']
  };
  var MH = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'], ME = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function lang() { return st.mlang === 'en' ? 'en' : st.mlang === 'hi' ? 'hi' : 'hl'; }
  function t(k, a) { var s = T[k][lang() === 'en' ? 1 : lang() === 'hi' ? 2 : 0]; (a || []).forEach(function (v, i) { s = s.replace('{' + i + '}', v); }); return s; }
  function rom(s) { return lang() === 'hl' ? A.hlText(String(s || '').replace(/\s*।/g, '.')) : String(s || ''); }
  function tx(o) { return !o ? '' : lang() === 'en' ? o.e || o.h || '' : rom(o.h || o.e || ''); }
  function L(o) { return esc(tx(o)).replace(/\n/g, '<br>'); }
  function X(h, e) { return { h: h || '', e: e || '' }; }
  function mm(ym, en) { var m = +ym.slice(5, 7) - 1; return en || lang() === 'en' ? ME[m] : rom(MH[m]); }
  /* samay ki chaabi: poora mahina 'YYYY-MM', baaki 's_e' */
  function pk0(p) { return ymOf(p) || p.s + '_' + p.e; }
  function span(k) { var a = k.split('_'); return a[1] ? { s: a[0], e: a[1] } : { s: k + '-01', e: k + '-31' }; }
  function kind0(k) { var p = span(k); return k.indexOf('_') < 0 ? 'm' : p.s < '2001' ? 'a' : (new Date(p.e) - new Date(p.s)) / 864e5 < 10 ? 'w' : (new Date(p.e) - new Date(p.s)) / 864e5 < 100 ? 'q' : 'y'; }
  function yms(k) { var p = span(k), o = [], f = firstLast(), a = p.s.slice(0, 7), z = p.e.slice(0, 7); if (kind0(k) !== 'm') { if (f[0] > a) a = f[0]; if (f[1] < z) z = f[1]; } for (var y = +a.slice(0, 4), m = +a.slice(5), c = a; c <= z; m++) { if (m > 12) { m = 1; y++; } c = y + '-' + ('0' + m).slice(-2); if (c <= z) o.push(c); } return o; }
  function firstLast() { var R = A.rowsIn({ s: '2000-01-01', e: '2100-01-01' }, { evening: true }); return R.length ? [R[0].d.slice(0, 7), R[R.length - 1].d.slice(0, 7)] : ['9999-12', '0000-01']; }
  function mon(k, en) {
    en = en || lang() === 'en'; var t0 = kind0(k), p = span(k), to = en ? ' to ' : rom(' से ');
    if (t0 === 'm') return mm(k, en) + ' ' + k.slice(0, 4);
    if (t0 === 'w') { var a = p.s, z = p.e; return a.slice(0, 7) === z.slice(0, 7) ? +a.slice(8) + to + +z.slice(8) + ' ' + mm(z, en) + ' ' + z.slice(0, 4) : +a.slice(8) + ' ' + mm(a, en) + (a.slice(0, 4) !== z.slice(0, 4) ? ' ' + a.slice(0, 4) : '') + to + +z.slice(8) + ' ' + mm(z, en) + ' ' + z.slice(0, 4); }
    if (t0 === 'q') return mm(p.s, en) + to + mm(p.e, en) + ' ' + p.e.slice(0, 4);
    if (t0 === 'y') return p.s.slice(0, 4) + '-' + p.e.slice(2, 4);
    return T.all[en ? 1 : lang() === 'hi' ? 2 : 0];
  }
  function dt(s) { return lang() === 'en' ? s : String(s || '').replace(/[A-Z][a-z]{2}/g, function (m) { var i = A.MO.indexOf(m); return i < 0 ? m : lang() === 'hi' ? MH[i] : m; }); }
  function n(v) { var x = parseFloat(String(v == null ? '' : v).replace(/[,\s₹]/g, '')); return isNaN(x) ? 0 : x; }
  function f(v) { return n(v).toLocaleString('en-IN'); }

  /* ---------- kab dikhana hai ---------- */
  function ymOf(p) { return p.s.slice(8) === '01' && p.s.slice(0, 7) === p.e.slice(0, 7) && +p.e.slice(8) >= 28 ? p.s.slice(0, 7) : ''; }
  function key() { return st.donor + '|' + pk0(A.period()); }
  function fits() { var m = window.AUTH.me && window.AUTH.me(); return !!(m && m.all && DONORS.indexOf(st.donor) >= 0); }
  function on() { var b = BOX[key()]; return fits() && !purana && !!(b && b.doc); }
  function ask(path, o) { o = o || {}; o.path = path; o.donor = st.donor; o.ym = o.ym || pk0(A.period()); return window.AUTH.call(o); }
  function get(k) {
    var b = BOX[k] = { load: true }, ym = k.split('|')[1];
    ask('monthly', { ym: ym }).then(function (d) {
      if (!d || d.error) throw new Error(d && d.error || 'server');
      b.rev = d.rev || 0; b.by = d.by; b.at = d.at; b.doc = d.doc || null; b.cu = d.cu || []; b.ms = d.months || {}; b.kachcha = !d.doc;
    }).catch(function (e) { b.err = e.message || 'net'; }).then(function () { b.load = false; if (key() === k && st.tab === 'monthly') A.render(); });
  }
  function view0(old) {      // app ka render() yahi bulata hai; old = purana tab
    if (!fits()) return old();
    var k = key(), b = BOX[k];
    if (purana) return '<div data-notr class="ltm-top"><button type="button" class="btn" data-l="new">' + esc(t('nw')) + '</button></div>' + old();
    if (!b) { get(k); b = BOX[k]; }
    if (b.err) return '<div data-notr class="ltm-top"><span class="note">' + esc(t('fail')) + '</span> <button type="button" class="btn" data-l="retry">' + esc(t('again')) + '</button></div>' + old();
    if (b.load) return '<div class="loading" data-notr>' + esc(t('load')) + '</div>';
    if (!b.doc) b.doc = make(k.split('|')[1], b);
    setTimeout(pics, 0);
    return '<div id="ltm" data-notr>' + body(b) + '</div>';
  }
  function redraw() { var r = document.getElementById('ltm'), b = BOX[key()]; if (!r || !b) return; r.innerHTML = body(b); pics(); }

  /* ---------- naye mahine ka kachcha roop, sirf report me likhi baaton se ---------- */
  var KN = { fence: ['फेंसिंग और खंभे', 'Fencing and poles'], mango: ['आम के गड्ढे और रोपण', 'Mango pits and planting'], bamboo: ['बाँस', 'Bamboo'], cow: ['गाय और पशुपालन', 'Cows and cattle care'], water: ['पानी और सिंचाई', 'Water and irrigation'], manure: ['खाद और जीवामृत', 'Manure and jeevamrit'], care: ['पौधों की देखभाल', 'Plant care'], crop: ['नेपियर और साथ की फ़सल', 'Napier and intercrops'], people: ['प्रशिक्षण और बैठक', 'Training and meetings'], paper: ['काग़ज़ और सरकारी काम', 'Papers and government links'], build: ['गोल घर और शेड', 'Round houses and sheds'] };
  var KR = [['cow', /गाय|पशु|टैग|बीमा|cow|cattle/i], ['build', /गोल घर|गोलघर|round/i], ['manure', /जीवामृत|वर्मी|खाद|नीमास्त्र|मल्च|jeevamrit|vermi|manure/i], ['water', /ड्रिप|पानी|सिंचाई|पौंड|पाइप|बोर|drip|water|irrigat/i], ['fence', /फेंसिंग|फैंसिंग|खंभ|पोल|fenc|pole/i], ['crop', /नेपियर|फ़सल|फसल|napier|crop/i], ['care', /पाले|कीड़|थाला|निराई|सफ़ाई|सफाई|छँटाई|छिड़काव|देखभाल|frost|pest|spray|basin|prun|weed|care/i], ['bamboo', /बाँस|बांस|bamboo/i], ['mango', /आम|रोप|mango|plant/i], ['people', /प्रशिक्षण|बैठक|training|meeting/i], ['paper', /काग़ज़|MoU|योजना|paper|scheme/i]];
  function kin(j) { if (j.k && KN[j.k]) return j.k; var s = j.t.h + ' ' + j.t.e, x = KR.find(function (r) { return r[1].test(s); }); return x ? x[0] : ''; }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function make(k, b) {      // upar ke patch/cluster filter se banawat na badle
    var o = [st.cluster, st.patch, st.syear], r0; st.cluster = A.ALL.c; st.patch = A.ALL.p; st.syear = A.ALL.y;
    try { r0 = make1(k, b); } finally { st.cluster = o[0]; st.patch = o[1]; st.syear = o[2]; } return r0;
  }
  function make1(k, b) {      // mahina: reports se. Hafta: reports + us hafte ki photo. Lamba samay: mahino ki likhawat jodkar
    var t0 = kind0(k), ms = b.ms || {}, l = yms(k), has = l.filter(function (y) { return ms[y]; });
    if (t0 === 'm') return draft(span(k), b.cu);
    var cu = has.length ? ms[has[has.length - 1]].cu : [];
    if (t0 !== 'w') return join(k, l, ms, cu);
    var d = draft(span(k), []), p = span(k); d.wk = 1;
    has.forEach(function (y) { ms[y].ph.forEach(function (q) { var n0 = parseInt(q.d, 10), z = y + '-' + ('0' + n0).slice(-2); if (!n0 || z < p.s || z > p.e) return; q = cp(q); q.m = y; d.ph.push(q); ms[y].jobs.forEach(function (j) { if (j.f.indexOf(q.id) >= 0) { var x = d.jobs.find(function (w) { return kin(w) === kin(j) && kin(j); }); if (x) x.f.push(q.id); } }); }); });
    return d;
  }
  function join(k, l, ms, cu) {
    var D = A.monthData(A.period()), two = l.length <= 3, S = {}, seq = [], mi = {}, miS = [], o = { v: 1, upto: '', sum: X(''), big: [], mi: [], cu: cp(cu || []), jobs: [], ch: [], q: [], hi: [], ph: [], gaps: [] };
    var docs = l.map(function (y) { return [y, ms[y] || (A.rowsIn(span(y), { evening: true }).length ? draft(span(y), []) : null)]; }).filter(function (x) { return x[1]; });
    var pre = function (y, v, s) { return v ? MH[+y.slice(5) - 1] + ': ' + v : ''; }, preE = function (y, v) { return v ? ME[+y.slice(5) - 1] + ': ' + v : ''; }, add = function (a, c) { return a && c ? a + '\n' + c : a || c; };
    var first = function (s, n0) { return (s.match(/[^।.]+(?:\.(?=\d)[^।.]+)*[।.]?/g) || []).map(function (x) { return x.trim(); }).filter(function (x) { return x && !/का काम।$|^Work in LTM/.test(x); }).slice(0, n0).join(' '); };
    docs.forEach(function (x) {
      var y = x[0], d = cp(x[1]), last = {};
      d.jobs.forEach(function (j) {
        var c = kin(j) || 'other', z = S[c]; if (!z) { z = S[c] = { k: c, s: 0, f: [], t: c === 'other' ? X('अन्य काम', 'Other work') : X(KN[c][0], KN[c][1]), w: X(''), h: X(''), n: X(''), ev: [], a: y }; seq.push(z); }
        var again = last[c]; last[c] = 1; z.z = y; z.s = again ? Math.min(z.s, +j.s) : +j.s; z.f = z.f.concat(j.f); z.ev = z.ev.concat(j.ev);
        ['w', 'h'].forEach(function (g) { if (!ms[y] && g === 'h') return; if (again) { z[g].h += j[g].h ? ' ' + j[g].h : ''; z[g].e += j[g].e ? ' ' + j[g].e : ''; } else { z[g].h = add(z[g].h, pre(y, j[g].h)); z[g].e = add(z[g].e, preE(y, j[g].e)); } });
        z.n = again ? X([z.n.h, j.n.h].filter(Boolean).join(' '), [z.n.e, j.n.e].filter(Boolean).join(' ')) : j.n;
      });
      d.mi.forEach(function (r) { if (!n(r.a) || r.l && !two) return; var q = r.t.h || r.t.e, z = mi[q]; if (!z) { z = mi[q] = cp(r); z.c = 1; miS.push(z); return; } z.c++; z.b = Math.max(z.b || 0, r.b || 0); if (/किसान|farmer/i.test(r.u.h + r.u.e)) { if (n(r.a) > n(z.a)) z.a = r.a; z.x = 1; } else { z.a = n(z.a) + n(r.a); } z.g = n(z.g) && n(r.g) ? Math.max(n(z.g), n(r.g)) : ''; });
      var cap0 = two ? 3 : 1; o.ch = o.ch.concat(d.ch.filter(function (c) { return two || c.m.h || c.m.e; }).slice(0, cap0)); o.q = o.q.concat(d.q.slice(0, cap0)); o.hi = o.hi.concat(d.hi.slice(0, cap0));
      d.ph.slice(0, two ? 3 : l.length < 7 ? 2 : 1).forEach(function (q) { q.m = y; o.ph.push(q); });
    });
    if (o.ph.length) { var z0 = docs.filter(function (x) { return x[1].ph.length; }).pop()[1].ph[0].id, i0 = o.ph.findIndex(function (q) { return q.id === z0; }); o.ph.unshift(o.ph.splice(i0, 1)[0]); }
    seq.forEach(function (z) { z.f = z.f.filter(function (id) { return o.ph.some(function (q) { return q.id === id; }); }).reverse(); });
    var last0 = docs.length ? docs[docs.length - 1] : null;
    o.jobs = seq.sort(function (a, c) { return a.a < c.a ? -1 : a.a > c.a ? 1 : 0; }).map(function (z) { if (last0 && z.z !== last0[0]) { z.n = X(''); if (z.s !== 1) z.s = 3; } return z; });
    o.mi = miS.map(function (r) { if (r.x) { r.t = X(r.t.h + ' (एक महीने में सबसे ज़्यादा)', (r.t.e || r.t.h) + ' (most in one month)'); } delete r.c; delete r.x; return r; });
    var star = o.mi.filter(function (r) { return r.b || /चरण की गाय/.test(r.t.h); }).sort(function (a, c) { return two ? /गाय/.test(c.t.h) - /गाय/.test(a.t.h) : (c.b || 0) - (a.b || 0); }).slice(0, 3);
    o.big = star.map(function (r) { return { n: f(r.a), m: n(r.g) ? f(r.g) : '', t: cp(r.t) }; }).concat([{ n: String(D.active), m: String(D.S.length), t: X(T.b1[2], T.b1[1]) }, { n: f(D.farmers), m: '', t: X(T.b2[2], T.b2[1]) }]).slice(0, 4);
    o.mi.forEach(function (r) { delete r.b; delete r.l; });
    if (two) docs.forEach(function (x) { o.sum.h = add(o.sum.h, pre(x[0], first(x[1].sum.h, 2))); o.sum.e = add(o.sum.e, preE(x[0], first(x[1].sum.e, 2))); });
    else if (seq.length) { var rg = function (z, en) { var M0 = en ? ME : MH, a = M0[+z.a.slice(5) - 1], c = M0[+z.z.slice(5) - 1]; return a === c ? a : a + (en ? ' to ' : ' से ') + c; }, big = seq.filter(function (z) { return z.k !== 'other'; }).slice(0, 7);
      o.sum = X('इस समय ' + D.active + ' पैच में काम हुआ। काम इस क्रम में बढ़ा: ' + big.map(function (z) { return z.t.h + ' (' + rg(z) + ')'; }).join(', ') + '।', 'Work was done in ' + D.active + ' patches in this period, in this order: ' + big.map(function (z) { return z.t.e.toLowerCase().replace('napier', 'Napier') + ' (' + rg(z, 1) + ')'; }).join(', ') + '.'); }
    seq.forEach(function (z) { delete z.a; delete z.z; if (!KN[z.k]) delete z.k; });
    o.upto = last0 && last0[1].upto || ''; return o;
  }
  function draft(pr, cu) {
    var D = A.monthData(pr), days = {}, bad = {}, dm = function (d) { return +d.slice(8) + ' ' + A.MO[+d.slice(5, 7) - 1]; };
    var evs = {}, M = A.amap();
    D.rows.forEach(function (r) {
      var ids = D.S.filter(function (x) { return x.rx.test(r.patch); }).map(function (x) { return x.id; });
      ids.forEach(function (i) { days[i + r.d] = 1; if (A.segs(r.iss).some(function (s) { return A.FARMER_RX.test(s); })) bad[i + r.d] = 1; });
      if (ids.length) A.segs(r.main).forEach(function (s) {
        var a = M.act.find(function (x) { return x.rx.test(s); }), th = a ? a.theme : 'अन्य'; if (th.charAt(0) === '—' || !a) return;
        var l = evs[th] = evs[th] || [];
        ids.forEach(function (i) { if (!l.some(function (q) { return q.p === i && q.t.h === s; })) l.push({ p: i, d: dm(r.d), t: X(s) }); });
      });
    });
    var up = D.rows.length ? D.rows[D.rows.length - 1].d : '', nd = Object.keys(days).length, nb = Object.keys(bad).length;
    var big = function (k, v, m) { return { n: String(v), m: m ? String(m) : '', t: X(T[k][2], T[k][1]) }; };
    var top = function (o, c) { return Object.keys(o).sort(function (a, b) { return o[b].size - o[a].size; }).slice(0, c); };
    var chN = Object.keys(D.chalN).sort(function (a, b) { return D.chalN[b] - D.chalN[a]; }).slice(0, 5);
    var uq = function (l) { var s = {}; return l.filter(function (x) { return !s[x[0]] && (s[x[0]] = 1); }).slice(0, 5).map(function (x) { return X(x[1].join(', ') + ': ' + x[0]); }); };
    return {
      v: 1, upto: up, sum: X(''),
      big: [big('b1', D.active, D.S.length), big('b2', D.farmers), big('b3', D.met, D.sk), big('b4', nb, nd)],
      mi: D.ind.filter(function (x) { return x.t || x.d; }).map(function (x) { return { t: X(x.name), g: x.t || '', a: x.d, u: X('') }; }), cu: JSON.parse(JSON.stringify(cu || [])),
      jobs: Object.keys(D.themes).filter(function (k) { return evs[k]; }).map(function (k) {
        return { s: 0, f: [], t: X(A.THEME_HI[k] || k, k === 'अन्य' ? 'Other' : k), w: X(top(D.themes[k], 4).map(function (x) { return x + ' (' + Array.from(D.themes[k][x]).sort().join(', ') + ')'; }).join('; ') + '।'), h: X(''), n: X(''), ev: evs[k].slice(-60) };
      }),
      ch: chN.map(function (k) { var ps = Array.from(D.chal[k]).sort(); return { p: ps.length === 1 ? ps[0] : '', c: X(k + ' (' + ps.join(', ') + ')'), m: X('') }; }),
      q: uq(D.qual), hi: uq(D.hi), ph: [], gaps: []
    };
  }

  /* ---------- dikhana ---------- */
  function pct(a, g) { return n(g) > 0 ? Math.round(n(a) / n(g) * 100) : null; }
  function bar(a, g) { var p = pct(a, g); return p === null ? '' : '<i><u style="width:' + Math.min(p, 100) + '%"></u></i>' + p + '%'; }
  function btn(k, a, c, x) { return '<button type="button" class="btn' + (c ? ' ' + c : '') + '" data-l="' + k + '"' + (x || '') + '>' + esc(a) + '</button>'; }
  function at(d, p) { return p.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, d); }
  function put(d, p, v) { var k = p.split('.'), l = k.pop(); at(d, k.join('.') || '')[l] = v; }
  at = (function (g) { return function (d, p) { return p === '' ? d : g(d, p); }; })(at);
  function slot() { return lang() === 'en' ? 'e' : 'h'; }
  // likhne ka khana: vaakya ({h,e}) ya seedha maan
  function box(b, p, lab, line) { var o = at(b.doc, p), v = o && typeof o === 'object' ? o[slot()] : o, q = o && typeof o === 'object' ? p + '.' + slot() : p, a = ' data-p="' + q + '" lang="' + (lang() === 'en' ? 'en' : 'hi') + '"'; return '<label class="lb"><span>' + esc(lab) + '</span>' + (line ? '<input' + a + ' value="' + esc(v == null ? '' : v) + '">' : '<textarea' + a + ' rows="3">' + esc(v || '') + '</textarea>') + '</label>'; }
  function sel(p, v, opt, lab) { return '<label class="lb s"><span>' + esc(lab) + '</span><select data-p="' + p + '">' + opt.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>'; }
  function patches() { return A.PATCHES().filter(function (p) { return p.donors.indexOf(st.donor) >= 0; }).map(function (p) { return p.id; }).sort(); }
  function shown() {      // upar ke filter + patch ki patti. null = sab
    var all = patches(), s = A.selPatches().map(function (p) { return p.id; });
    if (chip && s.indexOf(chip) >= 0) return [chip];
    return s.length === all.length ? null : s;
  }
  function inS(S, p) { return !S || S.indexOf(p) >= 0; }
  function cap(q) { return [esc(tx(q.t)), esc(q.p), esc(dt(q.d))].filter(Boolean).join(' · '); }
  function pk(q) { return q.id + '|' + q.c.join(',') + (q.r ? '|' + q.r : ''); }
  function pic(b, i) { var q = b.doc.ph[i], c = PIC[pk(q)]; return '<button type="button" class="ph" data-l="big" data-i="' + i + '" aria-label="' + cap(q) + '"><img alt="' + cap(q) + '" data-pk="' + esc(pk(q)) + '"' + (c && c !== 'x' ? ' src="' + c + '"' : '') + '>' + (c === 'x' ? '<span class="note">' + esc(t('badpic')) + '</span>' : '') + '</button>'; }
  function idx(b, id) { return b.doc.ph.findIndex(function (q) { return q.id === id; }); }

  function nowYm() { var x = new Date(); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2); }
  function body(b) {
    var d = b.doc, S = shown(), E = b.edit, ym = key().split('|')[1], m = view === 'month' || E || !d.cu.length || kind0(ym) === 'a', h = '';
    var ph = d.ph.map(function (q, i) { return i; }).filter(function (i) { return inS(S, d.ph[i].p); });
    h += '<div class="ltm-hero"><div class="top' + (d.ph.length ? '' : ' np') + '"><div><h2>' + esc(st.donor + ', ' + mon(ym)) + '</h2>' + (d.jobs.length || E ? '' : '<p>' + esc(t('nil')) + '</p>') + (E ? box(b, 'sum', t('sum')) : d.sum.h || d.sum.e ? '<p>' + L(d.sum) + '</p>' : d.jobs.length && !d.wk ? '<p class="todo">' + esc(t('sum') + ': ' + t('todo')) + '</p>' : '') + '</div>' + (d.ph.length ? '<figure>' + pic(b, 0) + '<figcaption>' + cap(d.ph[0]) + '</figcaption></figure>' : '') + '</div><div class="big">'
      + d.big.map(function (g, i) { return '<div>' + (E ? '<div class="n2">' + box(b, 'big.' + i + '.n', t('num'), 1) + box(b, 'big.' + i + '.m', t('of'), 1) + '</div>' + box(b, 'big.' + i + '.t', t('word1'), 1) : '<b>' + esc(g.n) + (g.m ? ' <small>/ ' + esc(g.m) + '</small>' : '') + '</b>' + (g.m ? '<i><u style="width:' + Math.min(100, pct(g.n, g.m) || 0) + '%"></u></i>' : '') + '<span>' + L(g.t) + '</span>') + '</div>'; }).join('') + '</div></div>';
    h += '<div class="ltm-tools">' + (E ? '<p class="note wide">' + esc(t('lang')) + '</p>' + btn('save', t('save'), 'go', b.busy ? ' disabled' : '') + btn('cancel', t('cancel'), '', b.busy ? ' disabled' : '') + (kind0(ym) === 'm' || b.kachcha ? '' : btn('redo', t('redo'), '', b.busy ? ' disabled' : ''))
      : (d.cu.length && kind0(ym) !== 'a' ? '<div class="sg" role="group">' + ['month', 'all'].map(function (k) { return '<button type="button" data-l="view" data-v="' + k + '" aria-pressed="' + (view === k) + '">' + esc(t(k === 'month' && ym !== nowYm() ? 'thw' : k)) + '</button>'; }).join('') + '</div>' : '') + btn('edit', t('edit'), 'go') + btn('copy', t('copy')) + '<button class="btn" id="m-doc" type="button">⬇ ' + esc(t('word')) + '</button><button class="btn" id="m-pdf" type="button">⬇ ' + esc(t('pdf')) + '</button>')
      + '<span class="note" id="m-msg" role="status">' + esc(b.msg || '') + '</span></div>'
      + '<p class="note by">' + esc(b.kachcha ? t({ m: 'draft', w: 'drW' }[kind0(ym)] || 'drR') : t('by', [b.by || '', b.at || ''])) + ' ' + (E ? '' : '<button type="button" class="lnk" data-l="old">' + esc(t('old')) + '</button>') + '</p>';
    var ind = function (nm) {
      var R = d[nm];
      if (E) return R.map(function (r, i) { var p = nm + '.' + i; return '<div class="er">' + box(b, p + '.t', t('ti'), 1) + box(b, p + '.g', t('tt'), 1) + box(b, p + '.a', t('ta'), 1) + box(b, p + '.u', t('tu'), 1) + btn('del', t('del'), 'x', ' data-a="' + nm + '" data-i="' + i + '"') + '</div>'; }).join('') + btn('add', t('addr'), '', ' data-a="' + nm + '"');
      return '<div class="ind"><div class="h"><span>' + esc(t('ti')) + '</span><span>' + esc(t('tt')) + '</span><span>' + esc(t('ta')) + '</span><span>%</span></div>' + R.map(function (r) { return '<div><span class="nm">' + L(r.t) + '</span><span><small>' + esc(t('tt')) + ' </small>' + (n(r.g) ? f(r.g) + ' ' + L(r.u) : '<em>' + esc(t('set')) + '</em>') + '</span><span><small>' + esc(t('ta')) + ' </small><b>' + f(r.a) + '</b> ' + L(r.u) + '</span><span class="ba">' + bar(r.a, r.g) + '</span></div>'; }).join('') + '</div>';
    };
    if (!d.jobs.length && !E) return h;
    h += '<section><h3>' + esc(t('hb')) + '</h3><p class="note">' + esc(t(m ? 'nb1' : 'nb2')) + '</p>' + ind(m ? 'mi' : 'cu') + (m && !E && kind0(ym) === 'a' && d.cu.length ? '<h4 style="margin-top:22px">' + esc(t('nb2')) + '</h4>' + ind('cu') : '') + (E ? '<h4>' + esc(t('all')) + '</h4>' + ind('cu') : '') + '</section>';
    if (m) {
      var chips = A.selPatches().map(function (p) { return p.id; }).sort();
      h += '<section><h3>' + esc(t('hc')) + '</h3>' + (E ? '' : '<p class="note">' + esc(t('nc')) + '</p><div class="chips" role="group">' + [''].concat(chips).map(function (p) { return '<button type="button" data-l="chip" data-v="' + esc(p) + '" aria-pressed="' + (p === (chips.indexOf(chip) >= 0 ? chip : '')) + '">' + esc(p || t('ap')) + '</button>'; }).join('') + '</div>');
      var jobs = d.jobs.map(function (j, i) { return E ? jobE(b, j, i) : job(b, j, S); }).join('');
      h += (jobs || '<p class="note">' + esc(t('none')) + '</p>') + (E ? btn('add', t('addj'), '', ' data-a="jobs"') : '') + '</section>';
      var list = function (a, k) { return '<div><h3>' + esc(t(k)) + '</h3>' + (E ? d[a].map(function (q, i) { return '<div class="er l">' + box(b, a + '.' + i, String(i + 1)) + btn('del', t('del'), 'x', ' data-a="' + a + '" data-i="' + i + '"') + '</div>'; }).join('') + btn('add', t('addr'), '', ' data-a="' + a + '"') : d[a].length ? '<ul>' + d[a].map(function (q) { return '<li>' + L(q) + '</li>'; }).join('') + '</ul>' : '<p' + (d.wk ? '' : ' class="todo"') + '>' + esc(t(d.wk ? 'rn' : 'todo')) + '</p>') + '</div>'; };
      h += '<section class="two">' + list('q', 'hd') + list('hi', 'he') + '</section>';
      var po = [['', t('ap')]].concat(patches().map(function (p) { return [p, p]; }));
      h += '<section><h3>' + esc(t('hf')) + '</h3>' + (d.ch.map(function (c, i) {
        if (E) return '<div class="er c">' + sel('ch.' + i + '.p', c.p, po, 'Patch') + box(b, 'ch.' + i + '.c', t('ch')) + box(b, 'ch.' + i + '.m', t('mi')) + btn('del', t('del'), 'x', ' data-a="ch" data-i="' + i + '"') + '</div>';
        if (S && c.p && !inS(S, c.p)) return '';
        return '<div class="pair"><p><b>' + esc(t('ch')) + '</b>' + L(c.c) + '</p>' + (tx(c.m) ? '<p><b>' + esc(t('mi')) + '</b>' + L(c.m) + '</p>' : '<p class="no"><b>' + esc(t('mb')) + '</b></p>') + '</div>';
      }).join('') || (E ? '' : '<p class="note">' + esc(t('none')) + '</p>')) + (E ? btn('add', t('addr'), '', ' data-a="ch"') : '') + '</section>';
      h += '<section><h3>' + esc(t('hp')) + '</h3><p class="note">' + esc(t('np')) + '</p>' + (E ? '<p style="margin:12px 0">' + btn('pick', t('addp'), 'go') + '</p>' : '') + '<div class="gal">' + (E ? d.ph.map(function (q, i) { return i; }) : ph).map(function (i) { return '<figure>' + pic(b, i) + '<figcaption>' + cap(d.ph[i]) + '</figcaption>' + (E ? '<div class="pb">' + btn('crop', t('cut'), '', ' data-i="' + i + '"') + (i ? btn('up', t('up'), '', ' data-i="' + i + '"') : '') + btn('del', t('del'), 'x', ' data-a="ph" data-i="' + i + '"') + '</div>' : '') + '</figure>'; }).join('') + '</div>' + (ph.length || E ? '' : '<p class="note">' + esc(d.ph.length ? t('none') : t('g4')) + '</p>') + '</section>';
      h += gaps(b);
    }
    return h;
  }
  function lines(d, j) { if (!d.wk || j.h.h || j.h.e || j.n.h || j.n.e) return null; var s = {}; return j.ev.slice().reverse().filter(function (r) { return !s[r.p] && (s[r.p] = 1); }).slice(0, 7).reverse(); }
  function job(b, j, S) {
    var e = S ? j.ev.filter(function (r) { return inS(S, r.p); }) : j.ev; if (S && !e.length) return '';
    var li = '<ul class="ev">' + e.map(function (r) { return '<li><b>' + esc(r.p) + '</b> · ' + esc(dt(r.d)) + ': ' + L(r.t) + '</li>'; }).join('') + '</ul>';
    var fi = j.f.map(function (id) { return idx(b, id); }).filter(function (i) { return i >= 0 && inS(S, b.doc.ph[i].p); })[0];
    var c = function (k, o) { return '<p' + (tx(o) ? '' : ' class="no"') + '><b>' + esc(t(k)) + '</b>' + (tx(o) ? L(o) : esc(t('todo'))) + '</p>'; };
    return '<div class="job' + (fi == null ? ' np' : '') + '">' + (fi == null ? '' : pic(b, fi)) + '<div><div class="t"><h4>' + L(j.t) + '</h4><span class="st s' + j.s + '">' + esc(t('s' + j.s)) + '</span></div>' + (S ? li : lines(b.doc, j) ? '<div class="three wk">' + c('w', j.w) + '<div><b>' + esc(t('ln')) + '</b><ul class="ev">' + lines(b.doc, j).map(function (r) { return '<li><b>' + esc(r.p) + '</b> · ' + esc(dt(r.d)) + ': ' + L(r.t) + '</li>'; }).join('') + '</ul></div></div>' : '<div class="three' + ((+j.s === 1 || +j.s === 3) && !tx(j.n) ? ' do' : '') + '">' + c('w', j.w) + c('h', j.h) + ((+j.s === 1 || +j.s === 3) && !tx(j.n) ? '' : c('nx', j.n)) + '</div>' + (e.length ? '<details><summary>' + esc(t('ev')) + ' (' + e.length + ')</summary>' + li + '</details>' : '')) + '</div></div>';
  }
  function jobE(b, j, i) {
    var p = 'jobs.' + i, po = patches().map(function (x) { return [x, x]; });
    return '<div class="job np"><div class="ej"><div class="er j">' + box(b, p + '.t', t('title'), 1) + sel(p + '.s', j.s, [0, 1, 2].concat(+j.s === 3 ? [3] : []).map(function (s) { return [s, t('s' + s)]; }), t('state')) + btn('del', t('del'), 'x', ' data-a="jobs" data-i="' + i + '"') + '</div><div class="three">' + box(b, p + '.w', t('w')) + box(b, p + '.h', t('h')) + box(b, p + '.n', t('nx')) + '</div>'
      + (b.doc.ph.length ? '<fieldset><legend>' + esc(t('pjob')) + '</legend>' + b.doc.ph.map(function (q, k) { return '<label class="ck"><input type="checkbox" data-l="jph" data-j="' + i + '" data-id="' + esc(q.id) + '"' + (j.f.indexOf(q.id) >= 0 ? ' checked' : '') + '><img alt="" data-pk="' + esc(pk(q)) + '"' + (PIC[pk(q)] && PIC[pk(q)] !== 'x' ? ' src="' + PIC[pk(q)] + '"' : '') + '><span>' + cap(q) + '</span></label>'; }).join('') + '</fieldset>' : '')
      + '<details' + (b.op === i ? ' open' : '') + ' data-op="' + i + '"><summary>' + esc(t('ev')) + ' (' + j.ev.length + ')</summary>' + j.ev.map(function (r, k) { var q = p + '.ev.' + k; return '<div class="er v">' + sel(q + '.p', r.p, po, 'Patch') + box(b, q + '.d', t('date'), 1) + box(b, q + '.t', t('w'), 1) + btn('dele', t('del'), 'x', ' data-j="' + i + '" data-i="' + k + '"') + '</div>'; }).join('') + btn('adde', t('adde'), '', ' data-j="' + i + '"') + '</details></div></div>';
  }
  function gaps(b) {
    var d = b.doc, o = [], E = b.edit, up = d.upto || '';
    if (!E) {
      if (!d.wk) d.jobs.forEach(function (j) { if (!tx(j.h) || !tx(j.n) && +j.s !== 1 && +j.s !== 3) o.push([t('g1', [tx(j.t)]), t('app')]); });
      d.ch.forEach(function (c) { if (!tx(c.m)) o.push([t('g2', [tx(c.c)]), t('app')]); });
      var no = d.mi.filter(function (r) { return !n(r.g); }).map(function (r) { return tx(r.t); }); if (no.length) o.push([t('g3', [no.join(', ')]), t('app')]);
      if (!d.ph.length && kind0(key().split('|')[1]) === 'm') o.push([t('g4'), t('app')]);
      var bp = d.ph.filter(function (q) { return !q.p || !q.d || !tx(q.t); }).length; if (bp) o.push([t('g6', [bp]), t('app')]);
    }
    var nw = A.rowsIn(A.period(), { evening: true }).filter(function (r) { return up && r.d > up; });
    var nwl = nw.length ? '<details class="nw"><summary>' + esc(t('g5', [nw.length])) + '</summary><ul class="ev">' + nw.map(function (r) { return '<li><b>' + esc(r.patch) + '</b> · ' + esc(dt(+r.d.slice(8) + ' ' + A.MO[+r.d.slice(5, 7) - 1])) + ': ' + esc(rom(r.main || r.iss)) + '</li>'; }).join('') + '</ul></details>' + (E ? '<label class="ck"><input type="checkbox" data-l="seen"' + (b.seen ? ' checked' : '') + '><span>' + esc(t('seen')) + '</span></label>' : '') : '';
    return '<section class="gap"><h3>' + esc(t('hg')) + '</h3><p class="note">' + esc(t('ng')) + '</p>' + nwl + (E ? d.gaps.map(function (g, i) { return '<div class="er g">' + box(b, 'gaps.' + i + '.t', t('what'), 1) + box(b, 'gaps.' + i + '.w', t('who'), 1) + btn('del', t('del'), 'x', ' data-a="gaps" data-i="' + i + '"') + '</div>'; }).join('') + btn('add', t('addr'), '', ' data-a="gaps"')
      : '<ul>' + o.concat(d.gaps.map(function (g) { return [tx(g.t), tx(g.w)]; })).map(function (g) { return '<li><span>' + esc(g[0]) + '</span><span class="note">' + esc(g[1]) + '</span></li>'; }).join('') + '</ul>') + '</section>';
  }

  /* ---------- photo: server se poori, yahan patti kaatkar ---------- */
  function full(id, ym) { return ORIG[id] || (ORIG[id] = ask('monthly/img', { id: id, ym: ym }).then(function (d) { if (!d || !d.img) throw new Error('photo'); return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = d.img; }); }).catch(function (e) { delete ORIG[id]; throw e; })); }
  function same(v) { var W = Math.min(v.width, v.height * 4 / 3), H = W * 3 / 4, o = document.createElement('canvas'); o.width = 960; o.height = 720; o.getContext('2d').drawImage(v, (v.width - W) / 2, (v.height - H) / 2, W, H, 0, 0, 960, 720); return o.toDataURL('image/jpeg', .86); }
  function turn(i, r) { if (!r) return i; var v = document.createElement('canvas'), W = i.naturalWidth, H = i.naturalHeight, g = r % 180 ? 1 : 0; v.width = g ? H : W; v.height = g ? W : H; var x = v.getContext('2d'); x.translate(v.width / 2, v.height / 2); x.rotate(r * Math.PI / 180); x.drawImage(i, -W / 2, -H / 2); return v; }
  function cutTo(i, c, w) { var W = i.naturalWidth || i.width, H = i.naturalHeight || i.height, sw = W * (1 - c[0] - c[2]), sh = H * (1 - c[1] - c[3]), k = Math.min(1, w / sw), v = document.createElement('canvas'); v.width = Math.round(sw * k); v.height = Math.round(sh * k); v.getContext('2d').drawImage(i, W * c[0], H * c[1], sw, sh, 0, 0, v.width, v.height); return v; }
  function pics() {
    var b = BOX[key()], r = document.getElementById('ltm'); if (!b || !b.doc || !r) return; if (b.kachcha && !b.edit && missing(b.doc)) fill(b);
    var ym = key().split('|')[1], left = 0;
    b.doc.ph.forEach(function (q) {
      var k = pk(q); if (PIC[k]) return; left++;
      full(q.id, q.m || ym).then(function (i) { var v = cutTo(turn(i, q.r), q.c, 1400); PIC[k] = v.toDataURL('image/jpeg', .86); SAM[k] = same(v); }, function () { PIC[k] = 'x'; }).then(function () { document.querySelectorAll('img[data-pk]').forEach(function (e) { if (e.dataset.pk === k && PIC[k] !== 'x') e.src = PIC[k]; }); ready(); });
    });
    ready();
  }
  function ready() { var b = BOX[key()], ok = b && b.doc && b.doc.ph.every(function (q) { return PIC[pk(q)]; }) && b.en !== 1 && b.doc.jobs.length; ['m-doc', 'm-pdf'].forEach(function (i) { var e = document.getElementById(i); if (e && document.getElementById('ltm') && e.closest('#ltm')) e.disabled = !ok; }); }
  function dlg() { var d = document.getElementById('ltm-dlg'); if (!d) { d = document.createElement('dialog'); d.id = 'ltm-dlg'; document.body.appendChild(d); d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); d.addEventListener('keydown', function (e) { if (d.className !== 'see') return; if (e.key === 'ArrowLeft') see(cur - 1); if (e.key === 'ArrowRight') see(cur + 1); }); } return d; }
  function open(c, h) { var d = dlg(); d.className = c; d.innerHTML = h; if (!d.open) d.showModal(); return d; }
  function see(i) { var P = BOX[key()].doc.ph; cur = (i + P.length) % P.length; var q = P[cur], s = PIC[pk(q)]; open('see', '<img alt="' + cap(q) + '" data-pk="' + esc(pk(q)) + '"' + (s && s !== 'x' ? ' src="' + s + '"' : '') + '><div class="dl"><p>' + cap(q) + '</p>' + btn('see', t('prev'), '', ' data-i="' + (cur - 1) + '"') + btn('see', t('next'), '', ' data-i="' + (cur + 1) + '"') + btn('close', t('close')) + '</div>'); }
  function picker() {
    var ym = key().split('|')[1]; open('pick', '<div class="in"><p>' + esc(t('load')) + '</p></div>');
    Promise.all(yms(ym).reverse().map(function (y) { return ask('monthly/photos', { fresh: 1, ym: y }).then(function (d) { if (!d || !d.rows) throw new Error('list'); return d.rows.map(function (r) { return [r[0], r[1], y]; }); }); })).then(function (a) { pick = { rows: [].concat.apply([], a), n: 0, ym: ym, th: {} }; grid(); }).catch(function () { open('pick', '<div class="in"><p>' + esc(t('badpic')) + '</p>' + btn('close', t('close')) + '</div>'); });
  }
  function grid() {
    var P = pick, b = BOX[key()], to = Math.min(P.rows.length, P.n + 12), need = {}; P.rows.slice(P.n, to).forEach(function (r) { (need[r[2]] = need[r[2]] || []).push(r[0]); }); P.n = to;
    var paint = function () { var d = dlg(); if (!d.open || d.className !== 'pick') return; var y = d.scrollTop; d.innerHTML = '<div class="in"><h3>' + esc(t('hpick', [mon(P.ym)])) + '</h3><p class="note">' + esc(P.rows.length ? t('npick') : t('nopic')) + '</p><div class="gr">' + P.rows.slice(0, P.n).map(function (r) { var c = idx(b, r[0]) >= 0; return '<button type="button" data-l="take" data-id="' + esc(r[0]) + '" aria-pressed="' + c + '">' + (P.th[r[0]] ? '<img alt="" src="' + P.th[r[0]] + '">' : '<i></i>') + '<span>' + esc((c ? '✓ ' + t('chosen') + ' · ' : '') + r[1].replace(/\.\w+$/, '')) + '</span></button>'; }).join('') + '</div><div class="ft">' + (P.n < P.rows.length ? btn('more', t('more')) : '') + btn('close', t('close'), 'go') + '</div></div>'; d.scrollTop = y; };
    P.paint = paint; paint();
    Object.keys(need).forEach(function (y) { ask('monthly/img', { thumb: 1, ids: need[y], ym: y }).then(function (d) { Object.assign(P.th, d && d.out || {}); paint(); }).catch(function () {}); });
  }
  function guess(name) { var p = (name.match(/^([A-Z]{1,3}\d{1,2})_/) || [])[1], d = name.match(/(\d{4})-(\d\d)-(\d\d)/); return { p: patches().indexOf(p) >= 0 ? p : '', d: d ? +d[3] + ' ' + A.MO[d[2] - 1] : '' }; }
  function crop(i) {      // patti kaatna, patch, tareekh aur naam
    var b = BOX[key()], q = b.doc.ph[i], ym = key().split('|')[1], po = [['', t('pch')]].concat(patches().map(function (x) { return [x, x]; }));
    var d = open('crop', '<div class="in"><h3>' + esc(t('cut')) + '</h3><div class="cv"><canvas></canvas></div><div class="sl">' + ['cl', 'ct', 'cr', 'cb'].map(function (k, z) { return '<label class="lb"><span>' + esc(t(k)) + '</span><input type="range" min="0" max="0.45" step="0.005" data-z="' + z + '" value="' + q.c[z] + '"></label>'; }).join('') + '</div><div class="er v">' + sel('ph.' + i + '.p', q.p, po, 'Patch') + box(b, 'ph.' + i + '.d', t('date'), 1) + box(b, 'ph.' + i + '.t', t('cap'), 1) + '</div><div class="ft"><button type="button" class="btn" data-turn>↻ ' + esc(t('turn')) + '</button>' + btn('close', t('close'), 'go') + '</div></div>');
    full(q.id, q.m || ym).then(function (img0) { var img = turn(img0, q.r);
      var v = d.querySelector('canvas'), draw = function () { if (!v) return; var c = cutTo(img, q.c, 900); v.width = c.width; v.height = c.height; v.getContext('2d').drawImage(c, 0, 0); }; draw();
      var tb = d.querySelector('[data-turn]'); if (tb) tb.onclick = function () { q.r = ((q.r || 0) + 90) % 360; if (!q.r) delete q.r; img = turn(img0, q.r); b.dirty = true; draw(); };
      d.querySelectorAll('[data-z]').forEach(function (e) { e.oninput = function () { q.c = q.c.slice(); q.c[+e.dataset.z] = +e.value; b.dirty = true; draw(); }; });
    }).catch(function () { var c = d.querySelector('.cv'); if (c) c.textContent = t('badpic'); });
    d.onclose = function () { d.onclose = null; if (pick && pick.back) { pick.back = false; open('pick', ''); pick.paint(); } redraw(); };
  }

  /* ---------- save: jis bhasha me badla, doosri bhasha uske hisaab se ---------- */
  function walk(o, z, fn) { if (!o || typeof o !== 'object') return; if (typeof o.h === 'string' && typeof o.e === 'string' && Object.keys(o).length === 2) return fn(o, z && typeof z === 'object' ? z : null); Object.keys(o).forEach(function (k) { walk(o[k], z && z[k], fn); }); }
  function enOf(d) { return { sum: d.sum, big: d.big, mi: d.mi, jobs: d.jobs.map(function (j) { return [j.t, j.w, j.h, j.n, (lines(d, j) || []).map(function (r) { return r.t; })]; }), q: d.q, hi: d.hi, ch: d.ch, ph: d.ph }; }
  function fill(b) {      // khud bani report ki English, bina save ke
    if (b.en) return; b.en = 1; var need = {}; walk(enOf(b.doc), null, function (o) { if (o.h && !o.e) (need[o.h] = need[o.h] || []).push(o); });
    var ks = Object.keys(need), p = []; for (var i = 0; i < ks.length; i += 40) p.push(window.AUTH.call({ path: 'tr', to: 'en', q: JSON.stringify(ks.slice(i, i + 40)) }).then(function (d) { var o = d && d.out || {}; Object.keys(o).forEach(function (h) { (need[h] || []).forEach(function (x) { if (!x.e) x.e = o[h]; }); }); }));
    Promise.all(p).catch(function () {}).then(function () { b.en = 2; if (BOX[key()] === b && !b.edit) { if (lang() === 'en') redraw(); else ready(); } });
  }
  function sanskrit(b) {      // jo badla ya khaali hai uska anuvaad. Purane vaakya se milaan likhe hue shabd se hota hai, jagah se nahi
    var was = {}, toE = {}, toH = {}; walk(JSON.parse(b.base), null, function (o) { was[o.h + '\u0001' + o.e] = 1; was['h' + o.h] = 1; was['e' + o.e] = 1; });
    var L1 = [], L2 = []; walk(b.doc, null, function (o) {
      o.h = o.h.trim(); o.e = o.e.trim(); if (was[o.h + '\u0001' + o.e] && o.h && o.e || !o.h && !o.e) return;
      if (o.h && (!o.e || !was['h' + o.h] && was['e' + o.e])) L1.push(o); else if (o.e && !o.h) L2.push(o);
    });
    L1.forEach(function (o) { toE[o.h] = 1; }); L2.forEach(function (o) { toH[o.e] = 1; });
    var go = function (list, to) { var ks = Object.keys(list), out = {}, p = Promise.resolve(); for (var i = 0; i < ks.length; i += 40) (function (c) { p = p.then(function () { return window.AUTH.call({ path: 'tr', to: to, q: JSON.stringify(c) }).then(function (d) { Object.assign(out, d && d.out || {}); }); }); })(ks.slice(i, i + 40)); return p.then(function () { return out; }, function () { return out; }); };
    return Promise.all([go(toE, 'en'), go(toH, 'hi')]).then(function (r) { L1.forEach(function (o) { o.e = r[0][o.h] || ''; }); L2.forEach(function (o) { o.h = r[1][o.e] || ''; }); });
  }
  function save(b) {
    b.busy = true; b.msg = t('saving'); redraw(); var k = key(), ym = k.split('|')[1], d = b.doc;
    var full0 = function (o) { return o.h || o.e; };
    sanskrit(b).then(function () {
      ['q', 'hi'].forEach(function (a) { d[a] = d[a].filter(full0); }); ['mi', 'cu', 'gaps', 'jobs'].forEach(function (a) { d[a] = d[a].filter(function (r) { return full0(r.t); }); }); d.ch = d.ch.filter(function (c) { return full0(c.c); });
      d.jobs.forEach(function (j) { j.s = +j.s; j.ev = j.ev.filter(function (e) { return full0(e.t); }); j.f = j.f.filter(function (id) { return idx(b, id) >= 0; }); });
      var R = A.rowsIn(span(ym), { evening: true }); if (b.seen && R.length) d.upto = R[R.length - 1].d;
      return ask('monthly/save', { ym: ym, rev: b.rev, doc: d });
    }).then(function (r) {
      if (r && r.error === 'badla') { b.msg = t('clash', [r.by, r.at]); return; }
      if (!r || !r.saved) throw new Error(r && r.error || 'save');
      b.rev = r.rev; b.by = r.by; b.at = r.at; b.kachcha = false; b.edit = b.dirty = false; b.msg = t('saved'); Object.keys(BOX).forEach(function (x) { if (x !== k && !BOX[x].edit && !BOX[x].load) delete BOX[x]; });      // doosre samay ki report nayi likhawat se dobara bane
    }).catch(function () { b.msg = t('nosave'); }).then(function () { b.busy = false; if (key() === k) redraw(); setTimeout(function () { if (b.msg === t('saved')) b.msg = ''; }, 5000); });
  }

  /* ---------- LTM ke liye English copy, Word aur PDF. Andar ki "kya chahiye" list isme nahi jaati ---------- */
  function eng(o) { return o.e || o.h || ''; }
  function missing(d) { var c = 0; walk(enOf(d), null, function (o) { if (o.h && !o.e) c++; }); return c; }
  function head() { var k = key().split('|')[1], z = kind0(k), l = yms(k); return st.donor + { m: ' Monthly Report, ', w: ' Weekly Report, ', q: ' Quarterly Report, ', y: ' Yearly Report, ', a: ' Progress Report, ' }[z] + (z === 'a' && l.length ? mm(l[0], 1) + ' ' + l[0].slice(0, 4) + ' to ' + mm(l[l.length - 1], 1) + ' ' + l[l.length - 1].slice(0, 4) : mon(k, 1)); }
  function br(s) { return esc(s).replace(/\n/g, '<br>'); }
  function goal(r) { return n(r.g) ? f(r.g) + ' ' + eng(r.u) : 'Pending'; }
  function text(d) {
    var o = [head(), '', eng(d.sum), '', 'b) Key Indicators'];
    d.mi.forEach(function (r) { var p = pct(r.a, r.g); o.push((eng(r.t) + ': target ' + goal(r).trim() + ', achieved ' + f(r.a) + ' ' + eng(r.u)).trim() + (p === null ? '' : ', ' + p + '%')); });
    o.push('', 'c) Activities'); d.jobs.forEach(function (j) { var ls = lines(d, j); o.push(eng(j.t) + ' (' + T['s' + j.s][1] + '). ' + [eng(j.w), eng(j.h), ls && ls.map(function (r) { return r.p + ', ' + r.d + ': ' + eng(r.t); }).join('\n'), eng(j.n) && 'Next: ' + eng(j.n)].filter(Boolean).join(/\n/.test(eng(j.w)) || ls ? '\n' : ' ')); });
    o.push('', 'd) Qualitative achievements'); d.q.forEach(function (q) { o.push(eng(q)); }); o.push('', 'e) Key highlights'); d.hi.forEach(function (q) { o.push(eng(q)); });
    o.push('', 'f) Challenges and mitigation'); d.ch.forEach(function (c) { o.push(eng(c.c) + ' Mitigation: ' + (eng(c.m) || 'pending')); });
    if (d.ph.length) { o.push('', 'g) Picture gallery'); d.ph.forEach(function (q) { o.push(eng(q.t) + ', ' + q.p + ', ' + q.d); }); }
    return o.join('\n');
  }
  function exportEl() {      // app ka Word/PDF banane wala isi ko leta hai
    var d = BOX[key()].doc, e = document.createElement('div'), S = 'border:0;', src = function (q) { return SAM[pk(q)] || PIC[pk(q)]; }, has = function (q) { return q && src(q) && src(q) !== 'x'; }, tt = function (k) { return esc(T[k][1]); }, G = '#3f7f22', M = '#666666';
    var pend = '<span style="background:#fcf1d9;color:#383838">&nbsp;' + esc(T.set[1]) + '&nbsp;</span>', h3 = function (x) { return '<h3 style="color:#222;border:0;font-size:16pt;margin:18pt 0 6pt">' + x + '</h3>'; };
    var bar = function (p, w, c, b) { return '<div data-bar="' + Math.min(100, Math.max(0, p)) + '" data-c="' + c + '" data-b="' + b + '" style="width:' + w + 'px;height:7px;background:' + b + ';border-radius:4px;margin:5px 0"><div style="width:' + Math.min(100, p) + '%;height:7px;background:' + c + ';border-radius:4px"></div></div>'; };
    var lab = function (x) { return '<div style="font-size:9pt;color:' + G + '">' + x + '</div>'; }, im = function (q, w) { return '<img src="' + src(q) + '" width="' + w + '" height="' + Math.round(w * .75) + '" style="display:block;width:' + w + 'px;height:' + Math.round(w * .75) + 'px">'; }, capE = function (q) { return esc([eng(q.t), q.p, q.d].filter(Boolean).join(' · ')); };
    var c0 = 'background:#383838;color:#dfe4da;border:0;', p0 = has(d.ph[0]) ? d.ph[0] : null, nb = Math.max(1, d.big.length), wd = Math.floor(100 / nb), half = Math.max(1, Math.floor(nb / 2)), dark = '<div style="border-radius:12px;overflow:hidden"><table data-pad="200" data-ln="d" style="border:0;border-spacing:0"><tr><td' + (p0 ? ' colspan="' + (nb > 1 ? half : 1) + '"' : ' colspan="' + nb + '"') + ' style="' + c0 + 'padding:18pt 12pt 8pt 18pt;vertical-align:middle"><div style="font-size:9.5pt;color:#cdd4c7">Earth Focus Foundation · Nature Based Livelihoods</div><h2 style="color:#ffffff;font-size:23pt;line-height:1.2;margin:6pt 0 8pt">' + esc(head()) + '</h2><div style="font-size:11pt;color:#dfe4da">' + (br(eng(d.sum)) || (d.wk ? '' : 'Pending')) + '</div>' + (p0 && nb < 2 ? '<br>' + im(p0, 320) : '') + '</td>'
      + (p0 && nb > 1 ? '<td colspan="' + (nb - half) + '" style="' + c0 + 'padding:18pt 18pt 8pt 6pt">' + im(p0, 312) + '<div style="font-size:9pt;color:#dfe4da;margin-top:4px">' + capE(p0) + '</div></td>' : '') + '</tr>'
      + (d.big.length ? '<tr>' + d.big.map(function (g, i) { var p = pct(g.n, g.m); return '<td style="' + c0 + 'width:' + wd + '%;padding:6pt 10pt 16pt ' + (i ? 6 : 18) + 'pt"><div style="font-size:23pt;line-height:1.15;color:#ffffff"><b>' + esc(g.n) + '</b>' + (g.m ? '<span style="font-size:12pt;color:#cdd4c7"> / ' + esc(g.m) + '</span>' : '') + '</div>' + (p === null ? '' : bar(p, 120, '#8fd14f', '#5f655a')) + '<div style="font-size:9pt;line-height:1.35;color:#dfe4da">' + esc(eng(g.t)) + '</div></td>'; }).join('') + '</tr>' : '') + '</table></div>';
    var ln = 'border:0;border-bottom:1px solid #dfe5d9;', cl = function (x, w, more) { return '<td style="' + ln + 'width:' + w + '%;padding:7pt 6pt;vertical-align:middle;' + (more || '') + '">' + x + '</td>'; };
    var ind = '<table data-ln="h" style="border:0"><tr>' + [['ti', 42], ['tt', 18], ['ta', 18]].map(function (a) { return cl(tt(a[0]), a[1], 'color:' + M + ';font-size:9.5pt'); }).join('') + cl('%', 22, 'color:' + M + ';font-size:9.5pt') + '</tr>' + d.mi.map(function (r) { var p = pct(r.a, r.g); return '<tr>' + cl(esc(eng(r.t)), 42) + cl(n(r.g) ? esc(f(r.g) + ' ' + eng(r.u)) : pend, 18) + cl('<b style="font-size:13pt">' + esc(f(r.a)) + '</b> ' + esc(eng(r.u)), 18) + cl(p === null ? '' : bar(p, 130, '#7cc242', '#e4eedb') + '<div style="font-size:9.5pt">' + p + '%</div>', 22) + '</tr>'; }).join('') + '</table>';
    var ST = ['#fcf1d9;color:#383838', '#ebf5e1;color:' + G, '#fbe6e3;color:#b3362b', '#eef1ea;color:#383838'], jobs = d.jobs.map(function (j) {
      var q = j.f.map(function (id) { return d.ph.filter(function (x) { return x.id === id; })[0]; }).filter(has)[0], w = q ? 25.5 : 33.3, ls = lines(d, j), one = function (k, o) { return '<td style="border:0;width:' + w + '%;padding:0 6pt 10pt;font-size:10pt">' + lab(tt(k)) + '<div>' + (eng(o) ? br(eng(o)) : pend) + '</div></td>'; };
      return '<table class="glance" data-saath="1" data-ln="t" style="border:0;border-top:1px solid #dfe5d9;margin-top:3px"><tr>' + (q ? '<td rowspan="2" style="border:0;width:23.5%;padding:10pt 8pt 10pt 0">' + im(q, 152) + '</td>' : '') + '<td colspan="3" style="border:0;padding:9pt 6pt 5pt"><h4 style="margin:0;font-size:13pt;color:#222">' + esc(eng(j.t)) + ' <span style="font-size:9pt;font-weight:400;background:' + ST[j.s] + '">&nbsp;' + tt('s' + j.s) + '&nbsp;</span></h4></td></tr><tr>' + (ls ? one('w', j.w) + '<td colspan="2" style="border:0;padding:0 6pt 10pt;font-size:10pt">' + lab(T.ln[1]) + ls.map(function (r) { return '<div>' + esc(r.p + ', ' + r.d + ': ' + eng(r.t)) + '</div>'; }).join('') + '</td>' : one('w', j.w) + ((+j.s === 1 || +j.s === 3) && !eng(j.n) ? one('h', j.h).replace('<td ', '<td colspan="2" ') : one('h', j.h) + one('nx', j.n))) + '</tr></table>';
    });
    var saath = function (a, b) { return '<div class="sec" style="border:0;padding:1px 0 0">' + a + b + '</div>'; };      // heading akeli page ke neeche na rahe
    var ul = function (l) { return l.length ? '<ul style="margin:0;padding-left:16px">' + l.map(function (q) { return '<li style="font-size:10.5pt;margin:0 0 4pt">' + esc(eng(q)) + '</li>'; }).join('') + '</ul>' : '<p>' + tt('rn') + '</p>'; }, two = function (k, l) { return '<td style="border:0;width:50%;padding:0 12pt 0 0">' + h3(tt(k)) + ul(l) + '</td>'; };
    var chT = function (l, jud) { return l.length ? '<table data-ln="h" data-saath="' + (d.ch.length < 9 ? 1 : '') + '"' + (jud ? ' data-jud="1"' : '') + ' style="border:0">' + l.map(function (c) { return '<tr>' + [['ch', c.c], ['mi', c.m]].map(function (a) { return '<td style="' + ln + 'width:50%;padding:7pt 10pt 7pt 0;font-size:10.5pt">' + lab(tt(a[0])) + '<div>' + (eng(a[1]) ? esc(eng(a[1])) : '<span style="background:#fcf1d9">&nbsp;Pending&nbsp;</span>') + '</div></td>'; }).join('') + '</tr>'; }).join('') + '</table>' : ''; };
    var ok = d.ph.filter(has), rows = ''; for (var i = 0; i < ok.length; i += 3) rows += '<tr>' + [0, 1, 2].map(function (k) { var q = ok[i + k]; return '<td style="border:0;width:33.3%;padding:0 10px 8pt 0">' + (q ? im(q, 224) + '<div style="font-size:9pt;color:' + M + ';margin-top:3px">' + capE(q) + '</div>' : '') + '</td>'; }).join('') + '</tr>';
    e.innerHTML = '<div data-app="1">' + dark + h3(tt('hb')) + ind + saath(h3(tt('hc')), jobs[0] || '') + jobs.slice(1).join('') + '<table class="glance" style="border:0"><tr>' + two('hd', d.q) + two('he', d.hi) + '</tr></table>' + saath(h3(tt('hf')), chT(d.ch.slice(0, 1)) || '<p>' + tt('rn') + '</p>') + chT(d.ch.slice(1), 1) + (rows ? '<div class="sec" style="border:0;padding:1px 0 0">' + h3(tt('hp')) + '<table style="border:0">' + rows + '</table></div>' : '') + '</div>';
    return e;
  }

  /* ---------- button aur khane ---------- */
  var NEW = { mi: function () { return { t: X(''), g: '', a: '', u: X('') }; }, jobs: function () { return { s: 0, f: [], t: X(''), w: X(''), h: X(''), n: X(''), ev: [] }; }, q: function () { return X(''); }, ch: function () { return { p: '', c: X(''), m: X('') }; }, gaps: function () { return { t: X(''), w: X('') }; } };
  NEW.cu = NEW.mi; NEW.hi = NEW.q;
  document.addEventListener('click', function (ev) {
    var e = ev.target.closest && ev.target.closest('[data-l]'); if (!e || !e.closest('#ltm,#ltm-dlg,.ltm-top')) return;
    var k = e.dataset.l, b = BOX[key()], i = +e.dataset.i, d = b && b.doc, ch = function () { b.dirty = true; redraw(); };
    if (k === 'new') { purana = false; A.render(); } else if (k === 'old') { purana = true; A.render(); } else if (k === 'retry') { delete BOX[key()]; A.render(); }
    else if (k === 'view') { view = e.dataset.v; redraw(); } else if (k === 'chip') { chip = e.dataset.v; redraw(); var c = document.querySelector('#ltm .chips [aria-pressed=true]'); if (c) c.focus(); }
    else if (k === 'edit') { b.base = JSON.stringify(d); b.edit = true; b.dirty = false; b.seen = false; b.msg = ''; redraw(); }
    else if (k === 'cancel') { if (b.dirty && !confirm(t('sure'))) return; b.doc = JSON.parse(b.base); b.edit = b.dirty = false; b.msg = ''; redraw(); }
    else if (k === 'redo') { if (!confirm(t('redoQ'))) return; b.doc = make(key().split('|')[1], b); ch(); }
    else if (k === 'save') save(b);
    else if (k === 'copy') { var no = missing(d), say = function (m) { b.msg = m; var x = document.getElementById('m-msg'); if (x) x.textContent = m; }; if (no) return say(t(b.en === 1 ? 'dw' : 'noen')); navigator.clipboard.writeText(text(d)).then(function () { say(t('copied')); }, function () { say(t('nocopy')); }); }
    else if (k === 'add') { d[e.dataset.a].push(NEW[e.dataset.a]()); ch(); } else if (k === 'del') { d[e.dataset.a].splice(i, 1); ch(); }
    else if (k === 'adde') { b.op = +e.dataset.j; d.jobs[b.op].ev.push({ p: patches()[0], d: '', t: X('') }); ch(); } else if (k === 'dele') { b.op = +e.dataset.j; d.jobs[b.op].ev.splice(i, 1); ch(); }
    else if (k === 'up') { d.ph.splice(i - 1, 0, d.ph.splice(i, 1)[0]); ch(); }
    else if (k === 'big' || k === 'see') see(i); else if (k === 'close') dlg().close();
    else if (k === 'pick') picker(); else if (k === 'more') grid(); else if (k === 'crop') crop(i);
    else if (k === 'take') { var z = idx(b, e.dataset.id); b.dirty = true; if (z >= 0) { d.ph.splice(z, 1); pick.paint(); redraw(); } else { var r = pick.rows.find(function (x) { return x[0] === e.dataset.id; }), g = guess(r[1]); var np = { id: r[0], p: g.p, d: g.d, t: X(''), c: [0, 0, 0, .2] }; if (key().split('|')[1] !== r[2]) np.m = r[2]; d.ph.push(np); pick.back = true; crop(d.ph.length - 1); } }
  });
  document.addEventListener('input', function (ev) {
    var e = ev.target, p = e.dataset && e.dataset.p, b = BOX[key()]; if (!b || !b.edit || !e.closest('#ltm,#ltm-dlg')) return;
    if (p) { put(b.doc, p, e.value); b.dirty = true; }
    else if (e.dataset.l === 'seen') { b.seen = e.checked; b.dirty = true; }
    else if (e.dataset.l === 'jph') { var j = b.doc.jobs[+e.dataset.j]; j.f = j.f.filter(function (x) { return x !== e.dataset.id; }); if (e.checked) j.f.unshift(e.dataset.id); b.dirty = true; }
  });
  window.addEventListener('beforeunload', function (e) { if (Object.keys(BOX).some(function (k) { return BOX[k].edit && BOX[k].dirty; })) { e.preventDefault(); e.returnValue = ''; } });

  var css = '#ltm{font-size:16px;line-height:1.5}#ltm *{box-sizing:border-box;min-width:0}#ltm h2,#ltm h3,#ltm h4,#ltm p,#ltm figure{margin:0}#ltm h2,#ltm h3,#ltm h4,#ltm b{border:0;font-weight:600;line-height:1.2}#ltm h3{font-size:23px;margin-bottom:6px;color:var(--ink);padding:0}#ltm h4{font-size:19px;color:var(--ink)}#ltm section{padding-top:34px}#ltm i,#ltm em{font-style:normal}'
    + '.ltm-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:flex-end;margin:0 0 12px}'
    + '.ltm-hero{background:var(--band);color:#fff;padding:clamp(18px,3vw,36px);border-radius:14px}#ltm .ltm-hero h2{font-size:clamp(26px,3.6vw,40px);color:#fff}.ltm-hero p{margin-top:10px!important;max-width:62ch;color:#dfe4da}.ltm-hero .top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:20px 36px;align-items:center}.ltm-hero .top.np{grid-template-columns:minmax(0,1fr)}.ltm-hero figcaption{color:#dfe4da}.ltm-hero .ph{aspect-ratio:16/9}.ltm-hero .lb>span{color:#dfe4da}.ltm-hero .todo{color:#ffd98a}'
    + '#ltm .big{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px 24px;margin-top:24px}#ltm .big b{display:block;font-size:clamp(28px,3.6vw,42px)}#ltm .big small{font-size:.5em;color:#cdd4c7}#ltm .big i{display:block;height:8px;border-radius:4px;background:#ffffff2e;margin:8px 0}#ltm .big i u{display:block;height:100%;border-radius:4px;background:#8fd14f}#ltm .big span{display:block;font-size:14px;line-height:1.35;color:#dfe4da}.n2{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '.ltm-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 0 8px}.ltm-tools:has([data-l=save]){position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}.ltm-tools .wide{flex:1 1 100%}#ltm .btn,#ltm-dlg .btn,.ltm-top .btn{min-height:44px;padding:8px 14px;font-size:15px}#ltm .btn.go,#ltm-dlg .btn.go{background:var(--leaf);border-color:var(--leaf);color:var(--on)}#ltm .btn.x{color:var(--bad)}#ltm .btn:disabled{opacity:.55}'
    + '.sg{display:flex}.sg button,.chips button{font:500 15px/1.2 inherit;font-family:inherit;min-height:44px;padding:8px 14px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}.sg button:first-child{border-radius:10px 0 0 10px}.sg button:last-child{border-radius:0 10px 10px 0;margin-left:-1px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 16px}.chips button{border-radius:10px;min-width:44px}.sg [aria-pressed=true],.chips [aria-pressed=true]{background:var(--leaf);border-color:var(--leaf);color:var(--on)}.lnk{border:0;background:none;color:var(--leaf);font:inherit;text-decoration:underline;cursor:pointer;min-height:36px;padding:0 4px}#ltm button:focus-visible,#ltm summary:focus-visible,#ltm-dlg button:focus-visible{outline:3px solid var(--brand);outline-offset:2px}'
    + '.ind{border-top:1px solid var(--line);margin-top:10px}.ind>div{display:grid;grid-template-columns:minmax(0,2.3fr) 150px 150px minmax(0,1.5fr);gap:4px 18px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.ind .h{color:var(--muted);font-size:14px;padding:6px 0}.ind small{display:none;color:var(--muted);font-size:14px}#ltm .ind b{font-size:20px}.ind i{display:block;height:9px;background:var(--leaf2);border-radius:5px;overflow:hidden}.ind i u{display:block;height:100%;background:var(--brand)}.ind em,.todo,.job .no,.pair .no{background:var(--amber2);border-radius:8px;padding:6px 10px;color:var(--ink)}.ind em{font-size:14px;display:inline-block}.ltm-hero .todo{background:none;padding:0}'
    + '.job{display:grid;grid-template-columns:200px minmax(0,1fr);gap:8px 26px;border-top:1px solid var(--line);padding:18px 0}.job.np{grid-template-columns:minmax(0,1fr)}.job .t{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;margin-bottom:10px}.job>.ph{aspect-ratio:4/3;align-self:start}#ltm .st{font-size:14px;font-weight:500;padding:2px 10px;border-radius:20px;background:var(--amber2);color:var(--ink)}#ltm .st.s1{background:var(--leaf2);color:var(--leaf)}#ltm .st.s3{background:var(--soft)}#ltm .st.s2{background:var(--bad2);color:var(--bad)}.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 26px}#ltm .three.do{grid-template-columns:minmax(0,1fr) minmax(0,2fr)}#ltm .three.wk{grid-template-columns:minmax(0,1fr) minmax(0,2fr)}#ltm .three>div>b,#ltm .three>p>b,#ltm .pair b{display:block;font-size:14px;font-weight:500;color:var(--leaf);margin-bottom:2px}#ltm summary{cursor:pointer;color:var(--muted);font-size:14px;min-height:40px;padding-top:10px}#ltm ul{margin:4px 0;padding-left:20px}#ltm li{margin:3px 0}#ltm .ev{font-size:15px}'
    + '.pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 26px;border-top:1px solid var(--line);padding:14px 0}#ltm .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:26px 40px}.gal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 20px;margin-top:14px}.gal .ph{aspect-ratio:4/3}#ltm .ph{padding:0;border:0;background:var(--soft);display:block;width:100%;min-height:0;border-radius:10px;overflow:hidden;cursor:pointer}#ltm .ph img{display:block;width:100%;height:100%;object-fit:cover}#ltm .ph img:not([src]){visibility:hidden}#ltm figcaption{font-size:14px;line-height:1.4;margin-top:6px}.pb{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}'
    + '#ltm .gap{background:var(--soft);margin-top:36px;padding:26px clamp(16px,2.5vw,28px);border-radius:14px}#ltm .gap>ul{list-style:none;padding:0;margin-top:10px}#ltm .gap>ul>li{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:2px 24px;padding:11px 0;margin:0;border-top:1px solid var(--line)}'
    + '.lb{display:block}.lb>span{display:block;font-size:14px;color:var(--muted);margin-bottom:2px}#ltm .lb input,#ltm .lb textarea,#ltm .lb select,#ltm-dlg .lb input:not([type=range]),#ltm-dlg .lb select{width:100%;min-height:44px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:16px/1.4 inherit;font-family:inherit}#ltm .lb textarea{resize:vertical;field-sizing:content;min-height:84px}.er{display:grid;grid-template-columns:minmax(0,2.4fr) 1fr 1fr 1fr auto;gap:8px 10px;align-items:end;margin:10px 0}.er.l{grid-template-columns:minmax(0,1fr) auto}.er.c{grid-template-columns:110px minmax(0,1fr) minmax(0,1fr) auto}.er.j{grid-template-columns:minmax(0,1fr) 150px auto}.er.v{grid-template-columns:100px 120px minmax(0,1fr) auto}.er.g{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) auto}#ltm fieldset{border:0;padding:0;margin:12px 0;display:flex;flex-wrap:wrap;gap:8px}#ltm legend{font-size:14px;color:var(--muted);margin-bottom:4px}.ck{display:flex;gap:8px;align-items:center;padding:6px 10px 6px 8px;border:1px solid var(--line);border-radius:10px;font-size:14px;max-width:300px}.ck input{width:20px;height:20px;flex:none;accent-color:var(--leaf)}.ck img{width:56px;height:42px;object-fit:cover;border-radius:6px;flex:none;background:var(--soft)}'
    + '#ltm-dlg{border:0;padding:0;border-radius:14px;width:min(1000px,94vw);max-width:none;max-height:92vh;overflow:auto;background:var(--bg);color:var(--ink)}#ltm-dlg::backdrop{background:#000c}#ltm-dlg.see{background:#141614;color:#f2f4f0;width:fit-content;max-width:min(1100px,94vw)}#ltm-dlg.see>img{display:block;max-width:100%;max-height:74vh;margin:auto}.dl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 16px}.dl p{flex:1 1 14em;margin:0;font-size:15px}#ltm-dlg.see .btn{background:#2e342c;color:#fff;border-color:#4a5247}#ltm-dlg .in{padding:20px}#ltm-dlg h3{margin:0 0 6px;font-size:21px}.gr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:14px 0}.gr button{padding:0;border:2px solid var(--line);border-radius:10px;background:var(--soft);color:var(--ink);overflow:hidden;cursor:pointer;text-align:left}.gr button[aria-pressed=true]{border-color:var(--leaf)}.gr img,.gr i{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}.gr span{display:block;padding:6px 8px;font-size:13px;overflow-wrap:anywhere}.cv{background:var(--soft);border-radius:10px;overflow:hidden;min-height:120px;text-align:center}.cv canvas{max-width:100%;max-height:48vh;vertical-align:top}.sl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px 16px;margin:12px 0}.sl input{width:100%;height:36px;accent-color:var(--leaf)}.ft{display:flex;gap:8px;justify-content:flex-end;position:sticky;bottom:0;background:var(--bg);padding:10px 0}'
    + '@media(max-width:760px){#ltm .three.wk,#ltm .three.do,.ltm-hero .top,#ltm .two,.three,.pair,.job,#ltm .gap>ul>li{grid-template-columns:minmax(0,1fr)}#ltm .big,.gal,.gr{grid-template-columns:1fr 1fr}.gal{gap:16px 12px}.ind .h{display:none}.ind>div{grid-template-columns:minmax(0,1fr) auto}.ind .nm,.ind .ba{grid-column:1/-1}.ind small{display:inline}.er,.er.c,.er.j,.er.v,.er.g{grid-template-columns:1fr 1fr}.er.l{grid-template-columns:minmax(0,1fr)}.er>.lb:first-child:not(.s),.er textarea{grid-column:1/-1}.sl{grid-template-columns:1fr 1fr}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  window.LTMM = { view: view0, on: on, exportEl: exportEl, name: head };
  if (st.tab === 'monthly') A.render();
})();
