/* Livelihood app: login ke bina kuch nahi khulta. Har page ki sabse pehli script.
   - Data ki har request (Apps Script aur map/NBL/pcost ki files) login ke saath naye server par jaati hai.
   - Server hi tay karta hai ki kisko kaunsa patch milega; yahan sirf tab chhupte hain. */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbwFWuGxpYTtNHcPMEGyyQCRbAZ2sw3GSDCay5UO-aXxIDQ_5sRaohax2yLbf3JLNN33/exec', ROOT = new URL('.', document.currentScript.src).href, TK = 'lh-token', ME = 'lh-me';
  var OLD = /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec/, realFetch = window.fetch.bind(window);
  var DATA = /^(?:lh2-|map-ps-lh2)/;
  if (ROOT === location.origin + '/') {      // live: bina login wale purane app ka rakha hua data is phone/computer se hatao
    try { Object.keys(localStorage).forEach(function (k) { if (/^(?:lpr-cache-v1|rg-cache-v1|rgf-cache-|map-ps-v2)/.test(k)) localStorage.removeItem(k); }); } catch (e) {}
    try { indexedDB.deleteDatabase('lpr-fast'); } catch (e) {}
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function me() { try { return JSON.parse(get(ME) || 'null'); } catch (e) { return null; } }
  function wipe() {      // is phone/computer par rakha hua sheet ka data hatao
    try { Object.keys(localStorage).forEach(function (k) { if (DATA.test(k)) localStorage.removeItem(k); }); } catch (e) {}
    try { indexedDB.deleteDatabase('lh2-fast'); } catch (e) {}
  }
  function toLogin() {
    try { localStorage.removeItem(TK); localStorage.removeItem(ME); } catch (e) {}
    wipe();
    var h = ''; try { h = top.location.hash; } catch (e) {}
    try { top.location.replace(ROOT + 'login.html' + h); } catch (e) { location.replace(ROOT + 'login.html'); }
  }
  function call(body) {
    body.token = get(TK) || '';
    return realFetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) { if (d && d.error === 'login') { toLogin(); throw new Error('login'); } return d; });
  }
  function dev() {       // login record ke liye sirf phone/computer ka prakar
    var u = navigator.userAgent;
    return (/iPhone|iPad/.test(u) ? 'iPhone/iPad' : /Android/.test(u) ? 'Android phone' : /Windows/.test(u) ? 'Windows computer' : /Mac/.test(u) ? 'Mac' : 'Anya')
      + (/EdgA?\//.test(u) ? ', Edge' : /SamsungBrowser/.test(u) ? ', Samsung' : /Firefox/.test(u) ? ', Firefox' : /Chrome/.test(u) ? ', Chrome' : /Safari/.test(u) ? ', Safari' : '');
  }
  // map/NBL jaisi files IndexedDB me: rakhi hui turant milti hai, 30 minute se purani ho to peeche se nayi aati hai
  var dbp = null, flying = {};
  function store(mode, run) {
    dbp = dbp || new Promise(function (ok) { try { var r = indexedDB.open('lh2-fast', 1); r.onupgradeneeded = function () { r.result.createObjectStore('docs'); }; r.onsuccess = function () { r.result.onversionchange = function () { r.result.close(); }; ok(r.result); }; r.onerror = function () { ok(null); }; } catch (e) { ok(null); } });
    return dbp.then(function (d) { return d && new Promise(function (ok) { try { var q = run(d.transaction('docs', mode).objectStore('docs')); q.onsuccess = function () { ok(q.result); }; q.onerror = function () { ok(null); }; } catch (e) { ok(null); } }); });
  }
  function file(f) {
    if (flying[f]) return flying[f];
    var m = me(), k = 'file:' + (m && m.scope) + ':' + f;
    function net() { return call({ path: 'file', f: f }).then(function (d) { if (!d || d.error) throw new Error((d && d.error) || 'file'); if (!/\.kmz$/.test(f)) store('readwrite', function (s) { return s.put({ t: Date.now(), s: JSON.stringify(d) }, k); }); return d; }); }
    var p = store('readonly', function (s) { return s.get(k); }).then(function (c) { if (!c || !c.s) return net(); if (Date.now() - c.t > 1800000) net().catch(function () {}); return JSON.parse(c.s); });
    flying[f] = p; function end() { delete flying[f]; } p.then(end, end); return p;
  }
  window.AUTH = {
    api: API, root: ROOT, call: call, dev: dev, me: me, wipe: wipe, logout: toLogin,
    file: file,
    save: function (r) {
      var o = me(), d = r.data; if (!o || o.name !== r.me.name || o.scope !== r.me.scope) wipe(); set(TK, r.token); set(ME, JSON.stringify(r.me));
      if (d && d.docs) try { localStorage.setItem('lh2-cache', JSON.stringify({ t: Date.now(), docs: d.docs })); localStorage.setItem('lh2-h', d.h || ''); } catch (e) { try { localStorage.removeItem('lh2-cache'); } catch (x) {} }
    }
  };
  ['https://script.google.com', 'https://script.googleusercontent.com'].forEach(function (h) { var l = document.createElement('link'); l.rel = 'preconnect'; l.href = h; l.crossOrigin = 'anonymous'; document.head.appendChild(l); });
  if (/\/login\.html$/.test(location.pathname)) return;
  if (!get(TK) || !me()) { try { window.stop(); } catch (e) {} toLogin(); return; }

  var FILES = /^(?:nbl\/data\.json|pcost\/data\.json|map\/fence\/all\.json|map\/(?:drone|3d)\/[A-Za-z0-9.]+\.json)$/;
  function json(d, st) { return new Response(JSON.stringify(d), { status: st, headers: { 'Content-Type': 'application/json' } }); }
  function synced(at, n) { if (window.__lprSync) window.__lprSync(at); else if (n < 40) setTimeout(function () { synced(at, n + 1); }, 250); }      // data wahi hai: sirf samay badlo, page dobara nahi banta
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || String(input), abs = new URL(url, location.href), body = null;
    if (OLD.test(abs.href)) { body = {}; abs.searchParams.forEach(function (v, k) { if (k !== 'api' && k !== 't') body[k] = v; }); }
    else if (abs.href.indexOf(ROOT) === 0) { var rel = abs.href.slice(ROOT.length).split(/[?#]/)[0]; if (FILES.test(rel)) body = { path: 'file', f: rel }; }
    if (!body) return realFetch(input, init);
    if (body.path === 'file') return file(body.f).then(function (d) { return json(d, 200); }, function (e) { if (e.message === 'login') throw e; return json({ error: e.message }, 403); });
    if (body.path === 'bundle' && get('lh2-cache')) body.h = get('lh2-h') || '';
    return call(body).then(function (d) {
      if (body.path === 'bundle' && d) { if (d.same) { synced(d.at, 0); d = { docs: {} }; } else set('lh2-h', d.h || ''); }
      return json(d, 200);
    });
  };

  /* bhasha: app ke Hinglish / English / हिंदी button wali hi (lpr-f.mlang) */
  var LI = { hl: 0, en: 1, hi: 2 }, now = '';
  function lang() { if (now) return now; try { var m = (JSON.parse(get('lpr-f') || '{}') || {}).mlang; return m in LI ? m : 'hl'; } catch (e) { return 'hl'; } }
  function setLang(l) { now = l; var o; try { o = JSON.parse(get('lpr-f') || '{}') || {}; } catch (e) { o = {}; } o.mlang = l; set('lpr-f', JSON.stringify(o)); }
  function say(T, k, a) { var s = T[k][LI[lang()]]; (a || []).forEach(function (v, i) { s = s.split('{' + i + '}').join(v); }); return s; }
  var T = {
    rep: ['Roz ki report', 'Daily report', 'रोज़ की रिपोर्ट'], out: ['Logout', 'Log out', 'लॉग आउट'],
    due: ['Aaj ki report baaki hai', 'Today’s report is pending', 'आज की रिपोर्ट बाकी है'], back: ['Report wapas aayi hai, sudhaar kar bhejein', 'Your report was returned. Please correct and resend it', 'रिपोर्ट वापस आई है, सुधार कर भेजें'],
    part: ['{0} me se {1} patch ki report update ho gayi', '{1} of {0} patch reports updated', '{0} में से {1} पैच की रिपोर्ट अपडेट हो गई'],
    done: ['Shabaash! Aapne aaj ki report safalta se update kar di hai', 'Well done! You have successfully updated today’s report', 'शाबाश! आपने आज की रिपोर्ट सफलता से अपडेट कर दी है'], wait: ['Cluster incharge ka dekhna baaki hai', 'Waiting for the cluster incharge to check it', 'क्लस्टर इंचार्ज का देखना बाकी है'], okd: ['Cluster incharge ne theek hai kar diya', 'Approved by the cluster incharge', 'क्लस्टर इंचार्ज ने ठीक है कर दिया'],
    came: ['Aaj ki report: {0} me se {1} patch ki aa gayi', 'Today’s reports: {1} of {0} patches received', 'आज की रिपोर्ट: {0} में से {1} पैच की आ गई'], all: ['Bahut badhiya! Aaj sabhi {0} patch ki report aa gayi', 'Excellent! All {0} patch reports are in today', 'बहुत बढ़िया! आज सभी {0} पैच की रिपोर्ट आ गई'],
    see: ['{0} report dekhni baaki hai', '{0} waiting for your check', '{0} रिपोर्ट देखनी बाकी है'], left: ['{0} patch baaki', '{0} patches pending', '{0} पैच बाकी'],
    m0: ['Report baaki: {0}', 'Report pending: {0}', 'रिपोर्ट बाकी: {0}'], m1: ['Report wapas aayi: {0}', 'Report returned: {0}', 'रिपोर्ट वापस आई: {0}'], m2: ['Shabaash! Aaj ki report safalta se update ho gayi', 'Well done! Today’s report is successfully updated', 'शाबाश! आज की रिपोर्ट सफलता से अपडेट हो गई'],
    m3: ['Aaj ki report: {1} / {0} patch', 'Today’s reports: {1} / {0} patches', 'आज की रिपोर्ट: {1} / {0} पैच'], mf: ['Bharein', 'Fill', 'भरें'], mv: ['Dekhein', 'View', 'देखें'],
    tak: ['WhatsApp ki report {0} tak ki judi hai', 'WhatsApp reports included up to {0}', 'WhatsApp की रिपोर्ट {0} तक की जुड़ी है'], wa: ['Report WhatsApp se aa gayi', 'Report received on WhatsApp', 'रिपोर्ट WhatsApp से आ गई'],
    no: ['Report nahi aayi ({0}):', 'Not received ({0}):', 'रिपोर्ट नहीं आई ({0}):'],
    cb: ['baaki', 'pending', 'बाकी'], cw: ['wapas', 'returned', 'वापस']
  };
  var CEN = { 'गुदमा': 'Gudma', 'गढ़ी': 'Garhi', 'परसामऊ': 'Parsamau', 'करेली': 'Kareli', 'खजरा': 'Khajra', 'मुक्की': 'Mukki', 'धनवार': 'Dhanvaar' };
  var CSS = '#tabs [data-t=work],#tabs [data-t=daily],#tabs [data-t=issues]{display:none!important}body:not([data-tab=report]) #lh-st,body.app-other #lh-st{display:none}#lh-rep.dot{position:relative}#lh-rep.dot::after{content:"";position:absolute;top:-4px;right:-4px;width:10px;height:10px;border-radius:50%;background:var(--amber,#c98a12)}#lh-st{max-width:1400px;margin:0 auto}.lh-st{--k:var(--amber,#c98a12);display:grid;gap:8px;margin:6px 0;padding:10px 12px;background:var(--bg,#fff);color:var(--ink,#383838);border:1px solid var(--line,#e3e8de);border-left:4px solid var(--k);border-radius:12px;font-size:14px;line-height:1.4}.lh-st.done{--k:var(--leaf,#3f7f22)}.lh-st.back{--k:var(--bad,#b3362b)}'
    + '.lh-top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.lh-ic{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--k);color:var(--bg,#fff);font-weight:700}.lh-tx{flex:1 1 180px;min-width:0}.lh-tx b{display:block;font-size:15px}.lh-st.mini{padding:4px 6px 4px 10px;border-left-width:3px;border-radius:10px}.mini .lh-top{gap:8px;flex-wrap:nowrap}.mini .lh-ic,.mini .lh-tick{width:22px;height:22px;font-size:13px}.mini .lh-tx{flex:1 1 0}.mini .lh-tx b{font-size:14px;line-height:1.3}.mini .lh-tx span{display:block;font-size:12px;line-height:1.3}.mini .lh-go{padding:4px 12px;min-height:36px;font-size:13px;white-space:nowrap}.lh-tx span{color:var(--muted,#6a6f68)}.mini .lh-tx .lh-no{font-size:13px;line-height:1.45;color:var(--ink,#383838)}.mini .lh-no b{display:inline;font-size:13px;color:var(--bad,#b3362b)}@media(min-width:901px){.mini .lh-tx>b,.mini .lh-tx .lh-in{display:inline}.mini .lh-in{margin-left:10px}}@media(max-width:600px){.mini .lh-tx .lh-no{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}}'
    + '.lh-go{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:10px;background:var(--leaf,#3f7f22);color:var(--on,#fff)!important;font-weight:600;text-decoration:none}.lh-go:focus-visible{outline:3px solid var(--leaf,#3f7f22);outline-offset:2px}.lh-bar{height:6px;border-radius:3px;background:var(--line,#e3e8de);overflow:hidden}.lh-bar i{display:block;height:100%;background:var(--leaf,#3f7f22)}'
    + '.lh-tick{flex:none;width:32px;height:32px}.lh-tick circle{fill:var(--leaf,#3f7f22)}.lh-tick path{fill:none;stroke:var(--on,#fff);stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40}@media(prefers-reduced-motion:no-preference){.lh-tick{animation:lhp .45s cubic-bezier(.3,1.6,.6,1) both}.lh-tick path{animation:lhd .4s .3s ease-out both}}@keyframes lhp{from{transform:scale(0)}}@keyframes lhd{from{stroke-dashoffset:40}}'
    + '.lh-cs{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.lh-cs>b{flex:1 0 100%;font-size:13px}.lh-c{padding:3px 10px;border-radius:999px;border:1px solid var(--line,#e3e8de);font-size:13px;white-space:nowrap}.lh-c.y{background:var(--leaf2,#ebf5e1);border-color:transparent}.lh-c.w{border-color:var(--bad,#b3362b);color:var(--bad,#b3362b)}';
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function tick() {      // hara gola, sahi ka nishan khinchta hua
    var N = 'http://www.w3.org/2000/svg', v = document.createElementNS(N, 'svg'), c = document.createElementNS(N, 'circle'), p = document.createElementNS(N, 'path');
    v.setAttribute('viewBox', '0 0 52 52'); v.setAttribute('class', 'lh-tick'); v.setAttribute('aria-hidden', 'true');
    c.setAttribute('cx', 26); c.setAttribute('cy', 26); c.setAttribute('r', 25); p.setAttribute('d', 'M15 27l8 8 15-17'); v.append(c, p); return v;
  }
  function tak(a) {      // '2026-12-24 19:44' -> '24 Dec 7:44 PM'
    var m = /^\d{4}-(\d\d)-(\d\d)(?: (\d\d):(\d\d))?/.exec(a.tak || ''); if (!m) return '';
    return say(T, 'tak', [+m[2] + ' ' + (lang() === 'hi' ? 'जन फ़र मार्च अप्रै मई जून जुला अग सित अक्टू नव दिस' : 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ')[m[1] - 1] + (m[3] ? ' ' + clock(a.tak) : '')]);
  }
  function clock(s) { var h = +s.slice(11, 13); return (h % 12 || 12) + s.slice(13, 16) + (h < 12 ? ' AM' : ' PM'); }
  // aaj ki report ka card: app ke upar aur report page par (page = true) ek hi
  function card(a, page) {
    var m = me(), boss = !!m && (m.all || Object.keys(a.cl).length > 0), y = a.filled.length, n = y + a.due.length, t = function (k, v) { return say(T, k, v); };
    if (!n) return null;
    var done = !a.due.length, back = !boss && a.back.length > 0, wait = a.filled.filter(function (f) { return f.st !== 'Theek hai'; }).length;
    if (!page) {           // app par sirf ek patli patti
      var mc = mk('section', 'lh-st mini' + (done ? ' done' : back ? ' back' : '')), mt = mk('div', 'lh-top'), mi = done ? tick() : mk('span', 'lh-ic', '!'), mx = mk('div', 'lh-tx'), mg = mk('a', 'lh-go', t(boss || done ? 'mv' : 'mf'));
      mc.setAttribute('data-notr', ''); mi.setAttribute('aria-hidden', 'true'); mg.href = ROOT + 'report.html' + (boss || done ? '#list' : '');
      mx.append(mk('b', '', boss ? t(done ? 'all' : 'm3', [n, y]) : done ? t('m2') : t(back ? 'm1' : 'm0', [(back ? a.back : a.due).join(', ')])));
      if (!done && tak(a)) mx.append(mk('span', 'lh-in', tak(a)));
      if (boss && !done) {      // kis kis patch ki report nahi aayi, cluster ke hisaab se
        var L = {}; a.due.forEach(function (p) { var k = a.cl[p] || ''; (L[k] = L[k] || []).push(p); });
        var ks = Object.keys(L), mb = mk('span', 'lh-no'); mb.append(mk('b', '', t('no', [a.due.length]) + ' '));
        ks.forEach(function (k, i) { mb.append((i ? ' · ' : '') + (ks.length > 1 && k ? (lang() === 'hi' ? k : CEN[k] || k) + ': ' : '') + L[k].join(', ')); }); mx.append(mb);
      }
      mt.append(mi, mx, mg); mc.append(mt); return mc;
    }
    var c = mk('section', 'lh-st' + (done ? ' done' : back ? ' back' : '')), top = mk('div', 'lh-top'), tx = mk('div', 'lh-tx'), sub;
    c.setAttribute('data-notr', '');
    if (boss) sub = [done ? '' : t('left', [a.due.length]), wait ? t('see', [wait]) : ''].filter(Boolean).join(', ');
    else sub = done ? t(wait ? 'wait' : a.filled.every(function (f) { return f.wa; }) ? 'wa' : 'okd') : y ? t('part', [n, y]) : '';
    tx.append(mk('b', '', boss ? t(done ? 'all' : 'came', [n, y]) : t(done ? 'done' : back ? 'back' : 'due'))); if (!done && tak(a)) sub += (sub ? '. ' : '') + tak(a); if (sub) tx.append(mk('span', '', sub));
    var ic = done ? tick() : mk('span', 'lh-ic', '!'); ic.setAttribute('aria-hidden', 'true'); top.append(ic, tx);
    c.append(top);
    if (boss) { var br = mk('div', 'lh-bar'), i = mk('i'); i.style.width = y / n * 100 + '%'; br.append(i); c.append(br); }
    var got = {}; a.filled.forEach(function (f) { got[f.p] = f; });
    var ps = Object.keys(got).concat(a.due).sort(), G = {}; ps.forEach(function (p) { var k = a.cl[p] || ''; (G[k] = G[k] || []).push(p); });
    Object.keys(G).forEach(function (k, _, ks) {
      var r = mk('div', 'lh-cs'); if (ks.length > 1 && k) r.append(mk('b', '', lang() === 'hi' ? k : CEN[k] || k));
      G[k].forEach(function (p) { var f = got[p], w = !f && a.back.indexOf(p) >= 0, x = mk('span', 'lh-c' + (f ? ' y' : w ? ' w' : ''), f ? '✓ ' + p + ' ' + (f.wa ? 'WhatsApp' : clock(f.at)) : p + ' ' + t(w ? 'cw' : 'cb')); if (f) x.title = f.by; r.append(x); });
      c.append(r);
    });
    return c;
  }
  var AAJ = 'lh2-aaj';     // pichhli haalat turant dikhe; logout par mit jaati hai
  function aajSet(a) { set(AAJ, JSON.stringify(a)); }
  function aajGet() { try { var a = JSON.parse(get(AAJ)); return a && a.today === new Date(Date.now() + 19800000).toISOString().slice(0, 10) ? a : null; } catch (e) { return null; } }
  window.AUTH.lang = lang; window.AUTH.setLang = setLang; window.AUTH.say = say; window.AUTH.card = card; window.AUTH.tick = tick; window.AUTH.aajSet = aajSet;

  // Work progress, Daily data, Issues: peeche ka data, kisi ko nahi dikhte; pichhli baar wahi khula tha to Dashboard kholo
  try { var F = JSON.parse(get('lpr-f') || '{}') || {}; if (/^(work|daily|issues)$/.test(F.tab)) { F.tab = 'donor'; set('lpr-f', JSON.stringify(F)); } } catch (e) {}

  var M = me(), full = !!M.all, st = document.createElement('style');
  st.textContent = '.top.pad,#tabs.pad,.filters.pad{padding-left:max(4vw,16px,calc((100% - 1400px)/2 + 4vw));padding-right:max(4vw,16px,calc((100% - 1400px)/2 + 4vw))}#langmsg:empty{display:none}@media(min-width:901px){.lh-hd{flex:1 1 0;flex-wrap:wrap;justify-content:flex-end;row-gap:6px!important}.lh-hd .lh-who{order:-1;flex:0 0 100%;justify-content:flex-start;flex-direction:row-reverse;min-height:34px;box-sizing:border-box}}.lh-who{display:inline-flex;align-items:center;gap:8px;font-size:13px;white-space:nowrap}.top{position:relative}#lh-out{position:absolute;top:8px;right:max(4vw,16px,calc((100% - 1400px)/2 + 4vw));z-index:7;font-size:13px;white-space:nowrap}.lh-who button,#lh-out{font-family:inherit;font-size:13px;padding:4px 10px;border:1px solid var(--line,#ccc);border-radius:8px;background:none;color:inherit;cursor:pointer}@media(max-width:600px){#lh-out{top:5px;padding:3px 10px}.top .brandcol h1{min-height:28px}}'
    + CSS
    + (full ? '' : '[data-app="nbl"],[data-app="pcost"],a[href$=".kmz"]{display:none!important}')
    + (M.fund ? '' : '#fund{display:none!important}');
  document.head.appendChild(st);
  if (!full && /^(nbl|pcost)\//.test(location.href.slice(ROOT.length))) { try { window.stop(); } catch (e) {} location.replace(ROOT); return; }
  if (!full && /^#(nbl|pcost)$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);

  // map: data files login ke saath laakar phir map ki script chalti hai
  window.AUTH.run = function (id, files) {
    Promise.all(Object.keys(files).map(function (k) { return window.AUTH.file(files[k]).then(function (d) { window[k] = d; }); })).then(function () {
      var s = document.createElement('script'); s.textContent = document.getElementById(id).textContent; document.body.appendChild(s);
    }).catch(function (e) { if (e.message === 'login') return; var p = document.createElement('p'); p.style.cssText = 'padding:20px'; p.textContent = 'Map ka data nahi aaya. Page dobara kholein.'; document.body.prepend(p); });
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$=".kmz"]'); if (!a) return; e.preventDefault();
    window.AUTH.file('map/Patch-Farmer-Datasee.kmz').then(function (d) {
      var u = Uint8Array.from(atob(d.b64), function (c) { return c.charCodeAt(0); }), l = document.createElement('a');
      l.href = URL.createObjectURL(new Blob([u], { type: 'application/vnd.google-earth.kmz' })); l.download = 'Patch-Farmer-Datasee.kmz'; l.click();
    }).catch(function () { alert('KMZ nahi aayi. Thodi der baad phir koshish karein.'); });
  }, true);

  if (window.top !== window) return;
  function bar() {         // aaj ki report ki patti: sirf Report tab me, filter ke neeche (chhupana CSS se)
    var v = document.getElementById('view'); if (!v || !document.getElementById('sync')) return;
    var old = document.getElementById('lh-st'), a = aajGet(), c = a && card(a), g = document.getElementById('lh-rep'); if (old) old.remove(); if (!c) return;
    var w = mk('div', 'pad no-print'); w.id = 'lh-st'; w.append(c); v.before(w);
    if (g) g.classList.toggle('dot', !full && (a.late && a.due.length > 0 || a.back.length > 0) && !Object.keys(a.cl).length);      // captain ko har tab par chhota nishan
  }
  function names() { var g = document.getElementById('lh-rep'), b = document.getElementById('lh-out'); if (g) g.textContent = say(T, 'rep'); if (b) b.textContent = say(T, 'out'); }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    var h = document.getElementById('sync'); if (!h) return;
    var w = mk('span', 'lh-who'), g = mk('button'), b = mk('button'); w.setAttribute('data-notr', ''); g.type = b.type = 'button'; g.id = 'lh-rep'; b.id = 'lh-out';
    g.addEventListener('click', function () { location.href = ROOT + 'report.html'; }); b.addEventListener('click', toLogin);
    w.append(g, mk('span', '', M.name)); h.parentNode.appendChild(w); b.setAttribute('data-notr', ''); (h.closest('.top') || h.parentNode).appendChild(b); names(); bar();
    var tp = h.closest('.top'), gp = h.parentNode, br = tp && tp.querySelector('.brandrow'); gp.classList.add('lh-hd');
    function place() {     // Logout hamesha daayein kone me; computer par naam + Roz ki report ki line me, bhasha uske neeche
      if (!br) return; var big = innerWidth > 900; w.style.paddingRight = big ? b.offsetWidth + 10 + 'px' : ''; b.style.top = '';
      if (big) { var r = w.getBoundingClientRect(); b.style.top = r.top - tp.getBoundingClientRect().top + (r.height - b.offsetHeight) / 2 + 'px'; }
    }
    place(); if (window.ResizeObserver) { var ro = new ResizeObserver(place); ro.observe(tp); ro.observe(gp); ro.observe(b); } else addEventListener('resize', place);
    document.addEventListener('click', function (e) { var l = e.target.closest && e.target.closest('[data-lang]'); if (!l) return; now = l.dataset.lang; names(); bar(); });
  });
  // permission badli ho to purana rakha data hata kar page naya kholo
  function check() {
    call({ path: 'me', dev: dev() }).then(function (d) {
      if (!d || d.error) return;
      if (d.token) { set(TK, d.token); delete d.token; }
      var a = d.aaj; delete d.aaj;
      if (d.scope !== M.scope || d.name !== M.name) { wipe(); set(ME, JSON.stringify(d)); location.reload(); return; }
      if (a) { aajSet(a); ready(bar); }
    }).catch(function () {});
  }
  check();
  addEventListener('pageshow', function (e) { if (e.persisted) { bar(); check(); } });      // report bharkar "wapas" aane par
})();
