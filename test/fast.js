/* Livelihood site: tez load. Patch sheet (ps/...) ka data browser ke IndexedDB me rakhta hai:
   pehle rakha hua data turant dikhta hai, naya data peeche se aata hai (aur badla ho to screen apne aap update hoti hai).
   Page khulne ke kuch second baad sab patch sheet peeche-peeche mangwa leta hai, taaki baad me click par turant khule. */
(function () {
  if (window.FAST) return;
  var API = 'https://script.google.com/macros/s/AKfycbw_VGrkTUQ1nfjJMBo3VA7gM-xwd39XF5Y4JMSmsB57KRkAmPzlAH5hTSBU8a0y69fu/exec';
  var DBN = 'lh2-fast', ST = 'docs', dbp = null, mem = {}, inflight = {};
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res) {
      try {
        var r = indexedDB.open(DBN, 1);
        r.onupgradeneeded = function () { r.result.createObjectStore(ST); };
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { res(null); };
      } catch (e) { res(null); }
    });
    return dbp;
  }
  function idbGet(k) {
    if (mem[k]) return Promise.resolve(mem[k]);
    return db().then(function (d) {
      if (!d) return null;
      return new Promise(function (res) {
        try { var q = d.transaction(ST).objectStore(ST).get(k); q.onsuccess = function () { if (q.result) mem[k] = q.result; res(q.result || null); }; q.onerror = function () { res(null); }; } catch (e) { res(null); }
      });
    });
  }
  function idbPut(k, v) {
    mem[k] = v;
    return db().then(function (d) { if (!d) return; try { d.transaction(ST, 'readwrite').objectStore(ST).put(v, k); } catch (e) {} });
  }
  function net(path, fresh) {
    var key = path + (fresh ? '#f' : '');
    if (inflight[key]) return inflight[key];
    var p = fetch(API + '?api=1&path=' + encodeURIComponent(path) + (fresh ? '&fresh=1&t=' + Date.now() : ''))
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) {
        if (d && !d.error) { var s = JSON.stringify(d); var old = mem[path]; idbPut(path, { t: Date.now(), s: s }); d.__changed = !old || old.s !== s; }
        return d;
      });
    inflight[key] = p;
    p.then(function () { delete inflight[key]; }, function () { delete inflight[key]; });
    return p;
  }
  var listeners = [];
  // get(path, {fresh}) → Promise(data). Rakha hua ho to turant; 2 min se purana ho to peeche se naya, badla to onUpdate.
  function get(path, opt) {
    opt = opt || {};
    if (opt.fresh) return net(path, true).then(function (d) { if (d && !d.error) fire(path, d); return d; });
    return idbGet(path).then(function (c) {
      if (c && c.s) {
        var d; try { d = JSON.parse(c.s); } catch (e) { d = null; }
        if (d) {
          if (Date.now() - c.t > (opt.maxAge || 120000)) net(path).then(function (n) { if (n && !n.error && n.__changed) fire(path, n); }).catch(function () {});
          return d;
        }
      }
      return net(path);
    });
  }
  function fire(path, d) { listeners.forEach(function (f) { try { f(path, d); } catch (e) {} }); }
  function onUpdate(f) { listeners.push(f); }
  function age(path) { return idbGet(path).then(function (c) { return c ? Date.now() - c.t : Infinity; }); }

  // Sab patch sheet peeche-peeche (ek saath 3), 20 min me ek hi baar
  var PRE = 'lh2-fast-pre';
  function prefetchAll(delay) {
    if (matchMedia('(max-width:700px)').matches || (navigator.connection && navigator.connection.saveData)) return;
    setTimeout(function () {
      try { var last = +localStorage.getItem(PRE) || 0; if (Date.now() - last < 20 * 60000) return; localStorage.setItem(PRE, String(Date.now())); } catch (e) {}
      get('ps/list', { maxAge: 6 * 3600000 }).then(function (l) {
        var codes = (l && l.patches) || [], i = 0;
        function next() {
          if (i >= codes.length) return Promise.resolve();
          var c = codes[i++];
          return age('ps/' + c).then(function (a) { return a < 15 * 60000 ? null : net('ps/' + c).catch(function () {}); }).then(next);
        }
        next(); next();
      }).catch(function () {});
    }, delay == null ? 15000 : delay);
  }
  window.FAST = { get: get, onUpdate: onUpdate, prefetchAll: prefetchAll, age: age };
})();
