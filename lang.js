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
  var SKIP = /^[\s\d₹%.,:;·|()+\-–—\/&=▲▼▾▴↗×#*'"’“”…]*$/;
  var KEEP = /^(RG|FY|NBL|EFF|SBM|MNREGA|LTM|BGM|ATE|SG Analytics|360 One|Rotary|Astral|KML|ID|HH|INR|Earth Focus|Drip|Shikra|WhatsApp)$/;
  var seen = new WeakMap(), pending = {}, busy = false, fail = false, timer = null;
  function want(t) { t = t.trim(); return t && !SKIP.test(t) && /[A-Za-z]{2,}/.test(t) && !KEEP.test(t) && !/^[A-Z]{1,3}\d{0,2}( & [A-Z]{1,3}\d{0,2})?$/.test(t) && t.length < 600; }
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
      var o = v.trim(), t = TRH[o], pe = n.parentElement;
      if (pe && pe.tagName === 'OPTION' && !pe.hasAttribute('value')) pe.setAttribute('value', pe.textContent);   // value na badle
      if (t) { var nv = v.replace(o, t); seen.set(n, { tr: nv }); if (nv !== v) n.nodeValue = nv; }
      else pending[o] = 1;
    });
    document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(function (i) {
      var o = i.getAttribute('data-ph-o') || i.placeholder; if (!want(o)) return;
      i.setAttribute('data-ph-o', o); if (TRH[o.trim()]) i.placeholder = TRH[o.trim()]; else pending[o.trim()] = 1;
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
        .then(function (d) { if (!d || !d.out) throw new Error('tr'); for (var k in d.out) if (d.out[k]) TRH[k] = d.out[k]; go(i + 1); })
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
