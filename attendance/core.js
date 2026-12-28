/* Attendance app ke saare niyam. Isme screen ka kuch nahi, isliye yahi file aage server (Apps Script) par bhi chal sakti hai.
   Mark: v = 1 poora din, 0.5 aadha din, 0 anupasthit/chutti (office ki sheet ke hi ank). */
var AttCore = (function () {
  var DEFAULTS = { sundayOff: true, half: true, backDays: 2, fixDays: 15, late: '09:30', remind: '09:15', loc: true, km: 2, out: true, holidays: [
    { d: '2027-01-26', n: ['Gantantra Diwas', 'Republic Day', 'गणतंत्र दिवस'] },
    { d: '2027-08-15', n: ['Swatantrata Diwas', 'Independence Day', 'स्वतंत्रता दिवस'] },
    { d: '2027-10-02', n: ['Gandhi Jayanti', 'Gandhi Jayanti', 'गांधी जयंती'] } ] };
  function ms(d) { var p = d.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]); }
  function add(d, n) { return new Date(ms(d) + n * 864e5).toISOString().slice(0, 10); }
  function diff(a, b) { return Math.round((ms(b) - ms(a)) / 864e5); }
  function dow(d) { return new Date(ms(d)).getUTCDay(); }
  function valid(d) { return /^\d{4}-\d\d-\d\d$/.test(d || '') && !isNaN(ms(d)) && add(d, 0) === d; }
  function find(a, id) { for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function err(code, data) { var e = new Error(code); e.code = code; e.data = data; throw e; }
  function isOff(S, d) { return (S.settings.sundayOff && dow(d) === 0) || !!(S.offs && S.offs[d]) || S.settings.holidays.some(function (h) { return h.d === d; }); }
  function markOf(S, who, d) { return (S.marks[who] || {})[d] || null; }
  function leaveOf(S, who, d) { return (S.leaves || []).filter(function (l) { return l.who === who && l.from <= d && l.to >= d; })[0] || null; }
  /* Chutti app me approved chutti (S.leaves) wale din mark na ho to apne aap anupasthit ('leave' = 0). Staff kaam par aakar location ke saath laga de to upasthit hi maana jayega.
     Ek din ka haal: 1 | .5 | 0 | 'leave' | 'off' | 'miss' | '' (aane wala din) */
  function cell(S, who, d, today) {
    var m = markOf(S, who, d); if (m) return m.v;
    if (isOff(S, d)) return 'off';
    var l = leaveOf(S, who, d); if (l) return l.half ? .5 : 'leave';
    return d > today ? '' : 'miss';
  }
  /* Location se sabse paas ka patch: { name, m } (m = seema se doori meter me, andar ho to 0) */
  function near(places, l) {
    var best = null, k = Math.cos(l.lat * Math.PI / 180) * 111320, g = 110574;
    places.forEach(function (p) {
      var r = p[1], inside = false, m = Infinity;
      for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
        var ax = (r[j][0] - l.lng) * k, ay = (r[j][1] - l.lat) * g, bx = (r[i][0] - l.lng) * k, by = (r[i][1] - l.lat) * g, dx = bx - ax, dy = by - ay, q = dx * dx + dy * dy;
        if ((ay > 0) !== (by > 0) && 0 < dx * (0 - ay) / dy + ax) inside = !inside;
        var u = q ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / q)) : 0;
        m = Math.min(m, Math.hypot(ax + u * dx, ay + u * dy));
      }
      if (inside) m = 0;
      if (!best || m < best.m) best = { name: p[0], m: Math.round(m) };
    });
    return best;
  }
  /* Din bhar ki location: attendance lagate, beech me, aur kaam khatam karte samay */
  function points(m) {
    if (!m || m.src === 'sheet') return [];
    var a = m.loc ? [{ k: 'in', at: m.at, loc: m.loc, place: m.place }] : [];
    (m.mid || []).forEach(function (x) { a.push({ k: 'mid', at: x.at, loc: x.loc, place: x.place }); });
    if (m.out && m.out.loc) a.push({ k: 'out', at: m.out.at, loc: m.out.loc });
    return a;
  }
  /* Patch captain apne patch ki seema se kitni door (m); baaki staff ke liye null, un par door hone ka niyam nahi */
  function away(S, p, loc) {
    var own = S.patchOf[p.id]; if (p.tier !== 'cap' || !own) return null;
    return near(S.places.filter(function (x) { return own.indexOf(x[0]) >= 0; }), loc);
  }
  function isFar(S, p, loc) { var a = away(S, p, loc); return !!a && a.m - Math.min(loc.acc || 0, 1000) > S.settings.km * 1000; } /* GPS ki apni galti ka laabh staff ko */
  /* 'ok' location hai, 'far' captain apne patch se tay doori se bahar, 'none' location nahi mili, '' zaroori nahi (manager ya office ne lagayi) */
  function locState(S, p, m) {
    if (!m || m.src === 'sheet' || !m.v || m.by !== p.id || !S.settings.loc) return '';
    var a = points(m);
    if (a.some(function (x) { return isFar(S, p, x.loc); })) return 'far';
    return m.loc ? 'ok' : 'none';
  }
  /* Is din ki sab "patch se bahar" soochna jo u ko milni chahiye */
  function alerts(S, u, d) {
    var out = [];
    S.people.forEach(function (p) {
      if (p.id !== u.id && !canFix(u, p)) return;
      points(markOf(S, p.id, d)).forEach(function (x) { if (isFar(S, p, x.loc)) { var a = away(S, p, x.loc); out.push({ who: p.id, at: x.at, k: x.k, loc: x.loc, patch: a.name, m: a.m }); } });
    });
    return out.sort(function (a, b) { return a.at < b.at ? 1 : -1; });
  }
  /* Tay samay (S.settings.late) ke baad khud lagayi poore din ki attendance kitne minute late. Aadha din, avkash, manager ki lagayi aur office sheet par yeh niyam nahi. */
  function mins(h) { return +h.slice(0, 2) * 60 + +h.slice(3, 5); }
  function lateBy(S, who, d) {
    var m = markOf(S, who, d);
    if (!m || m.v !== 1 || m.src === 'sheet' || m.by !== who || !m.at || m.at.slice(0, 10) !== d || isOff(S, d)) return 0;
    return Math.max(0, mins(m.at.slice(11)) - mins(S.settings.late));
  }
  function overdue(S, d, now) { return !isOff(S, d) && now.slice(0, 16) > d + 'T' + S.settings.late; }
  /* Late ki soochna jo u ko milni chahiye: { late: [{ who, at, min }], miss: [who] } (miss = samay nikal gaya, attendance ab tak nahi) */
  function lates(S, u, d, now) {
    var o = { late: [], miss: [] };
    S.people.forEach(function (p) {
      if (p.id === u.id || !canFix(u, p)) return;
      var n = lateBy(S, p.id, d); if (n) o.late.push({ who: p.id, at: markOf(S, p.id, d).at, min: n });
      else if (overdue(S, d, now) && cell(S, p.id, d, now.slice(0, 10)) === 'miss') o.miss.push(p.id);
    });
    o.late.sort(function (a, b) { return b.min - a.min; }); return o;
  }
  function ping(S, u, d, loc, now, place) {
    shut(S, d); var m = markOf(S, u.id, d); loc = cleanLoc(loc);
    if (!m || !m.v || m.src === 'sheet' || !loc) err('noloc');
    place = cleanPlace(S, place); if (u.tier !== 'cap' && !place) err('place');
    m.mid = (m.mid || []).concat([{ at: now, loc: loc, place: place }]).slice(-20); return m;
  }
  function cleanLoc(l) { return l && Math.abs(+l.lat) <= 90 && Math.abs(+l.lng) <= 180 ? { lat: +l.lat, lng: +l.lng, acc: Math.round(+l.acc || 0) } : null; }
  /* Baaki team khud batati hai: office, kaun sa patch, ya koi aur jagah */
  function cleanPlace(S, x) {
    if (!x) return null;
    if (x.k === 'office') return { k: 'office' };
    if (x.k === 'patch' && S.places.some(function (p) { return p[0] === x.name; })) return { k: 'patch', name: x.name };
    var n = String(x.name || '').trim().slice(0, 60);
    return x.k === 'other' && n ? { k: 'other', name: n } : null;
  }
  function checkout(S, u, d, loc, now) {
    shut(S, d); var m = markOf(S, u.id, d);
    if (!m || !m.v || m.src === 'sheet') err('deny');
    m.out = { at: now, loc: cleanLoc(loc) }; return m;
  }
  function isAdmin(u) { return !!u.admin || u.tier === 'pm'; }
  function full(u) { return !!u.admin || ['om', 'pm', 'pc', 'acc'].indexOf(u.tier) >= 0 || (u.tier === 'office' && /^(JPC\b|APC\b)/.test(u.role)); } /* 28 Dec: core team = JPC, APC, Program Coordinator, PM, OM ko sab dikhe; sahyogi core me nahi. acc = accounts: sab dikhega, badal kuch nahi sakte */
  function canClose(u) { return !!u.admin || u.tier === 'om'; }
  function shut(S, d) { if (S.final && S.final[d.slice(0, 7)]) err('final'); } /* mahina final hone ke baad badlav band */
  function canSee(u, p) { return u.id === p.id || full(u) || (u.tier === 'inch' && p.cluster === u.cluster); }
  /* Doosre ki attendance kaun bhar ya sudhar sakta hai (chutti app ke approval jaisa) */
  function canFix(u, p) {
    if (u.id === p.id) return false;
    if (u.admin || u.tier === 'om') return true;
    if (u.tier === 'pc') return ['cap', 'inch', 'support'].indexOf(p.tier) >= 0;
    return u.tier === 'inch' && p.tier === 'cap' && p.cluster === u.cluster;
  }
  /* Location ka niyam chalu ho to staff sirf aaj ki laga sakta hai (purane din ki location nahi li ja sakti), purani manager lagata hai */
  function back(S) { return S.settings.loc ? 0 : S.settings.backDays; }
  /* Apni attendance: sirf aaj aur pichle kuch din. Manager ka bhara hua staff nahi badal sakta. */
  function canSelf(S, u, d, today) {
    var n = diff(d, today), m = markOf(S, u.id, d);
    return n >= 0 && n <= back(S) && !(m && (m.src === 'sheet' || (m.by && m.by !== u.id)));
  }
  function mark(S, u, f, today, now) {
    var p = find(S.people, f.who), v = +f.v, note = String(f.note || '').trim().slice(0, 200), old;
    if (!p || !valid(f.d)) err('deny');
    if (f.d > today) err('future');
    shut(S, f.d);
    if ([0, .5, 1].indexOf(v) < 0 || (v === .5 && !S.settings.half)) err('deny');
    old = markOf(S, p.id, f.d);
    if (p.id === u.id) {
      if (v === 0) err('leave');
      if (!canSelf(S, u, f.d, today)) err(diff(f.d, today) > back(S) ? 'mine' : 'locked');
      if (S.settings.loc && !cleanLoc(f.loc) && !(old && old.loc)) err('needloc'); /* attendance + location = upasthit */
      if (S.settings.loc && u.tier !== 'cap' && !cleanPlace(S, f.place) && !(old && old.loc)) err('place');
    } else {
      if (!canFix(u, p)) err('deny');
      if (diff(f.d, today) > S.settings.fixDays) err('past', S.settings.fixDays);
      if (old && old.v !== v && !note) err('note');
    }
    if (old && old.v === v && old.src !== 'sheet') return old;
    var log = old ? (old.log || []).concat([{ v: old.v, by: old.by || null, at: old.at || null }]) : [];
    if (!S.marks[p.id]) S.marks[p.id] = {};
    var r = { v: v, by: u.id, at: now, note: note, log: log };
    if (p.id === u.id) { r.loc = cleanLoc(f.loc); r.place = cleanPlace(S, f.place); if (old && old.by === u.id && old.loc) { r.loc = old.loc; r.place = old.place; r.at = old.at; if (old.out) r.out = old.out; if (old.mid) r.mid = old.mid; } }
    return S.marks[p.id][f.d] = r;
  }
  /* Mahine ka hisaab, office ki sheet jaisa: working = mahine ke din − Ravivar − avkash; present me Ravivar ka kaam bhi */
  function month(S, who, ym, today) {
    var o = { present: 0, away: 0, miss: 0, extra: 0, late: 0, working: 0, sofar: 0, days: [] };
    for (var d = ym + '-01'; d.slice(0, 7) === ym; d = add(d, 1)) {
      var c = cell(S, who, d, today), off = isOff(S, d);
      if (!off) { o.working++; if (d <= today) o.sofar++; }
      if (typeof c === 'number') { o.present += c; if (off) o.extra += c; else o.away += 1 - c; }
      else if (c === 'leave' && d <= today) o.away++;
      else if (c === 'miss') o.miss++;
      if (lateBy(S, who, d)) o.late++;
      o.days.push({ d: d, c: c });
    }
    return o;
  }
  /* Salary ke liye ek vyakti ka mahina. left = mahina shuru hone par bachi kul chutti.
     Approved chutti: bachi chutti tak vetan sahit, uske baad ya "bina vetan" prakaar ho to bina vetan. Bina approved chutti ki gair-haazri aur jo din lagaya hi nahi gaya, wo vetan me nahi ginte.
     Ravivar aur avkash vetan sahit. l.kind: pool (kul se kategi) | free (alag, vetan sahit) | unpaid */
  function pay(S, who, ym, today, left) {
    var m = month(S, who, ym, today), o = { who: who, days: 0, working: m.sofar, present: 0, paid: 0, unpaid: 0, none: 0, miss: m.miss, late: m.late, extra: m.extra, left: left, payable: 0, list: [] };
    m.days.forEach(function (x) {
      if (x.d > today) return;
      o.days++; var c = x.c, k = '', n;
      if (c === 'off') { o.list.push({ d: x.d, c: c, k: k }); return; }
      if (c === 'miss') { o.list.push({ d: x.d, c: c, k: 'miss' }); return; }
      o.present += c === 'leave' ? 0 : c; n = c === 'leave' ? 1 : 1 - c;
      if (n && !isOff(S, x.d)) {
        var mk = markOf(S, who, x.d), l = leaveOf(S, who, x.d), kind = l ? l.kind || 'pool' : mk && mk.src === 'sheet' ? 'pool' : 'none';
        if (kind === 'pool') { var p = Math.max(0, Math.min(left, n)); left -= p; o.paid += p; o.unpaid += n - p; k = p === n ? 'paid' : p ? 'part' : 'unpaid'; }
        else if (kind === 'free') { o.paid += n; k = 'paid'; }
        else { o[kind] += n; k = kind; }
      }
      o.list.push({ d: x.d, c: c, k: k });
    });
    o.left = left; o.payable = o.days - o.unpaid - o.none - o.miss; return o;
  }
  function saveSettings(S, u, n) {
    if (!isAdmin(u)) err('deny');
    function num(v, hi) { if (v === '' || !(+v >= 0 && +v <= hi)) err('num'); return Math.floor(+v); }
    function hm(v, was) { return /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : was; }
    S.settings = { sundayOff: !!n.sundayOff, half: !!n.half, backDays: num(n.backDays, 31), fixDays: num(n.fixDays, 62), loc: !!n.loc, out: !!n.out, km: num(n.km, 50) || 1, late: hm(n.late, S.settings.late), remind: hm(n.remind, S.settings.remind),
      holidays: n.holidays.filter(function (h) { return valid(h.d); }).sort(function (a, b) { return a.d < b.d ? -1 : 1; }) };
  }
  return { DEFAULTS: DEFAULTS, add: add, diff: diff, dow: dow, find: find, isOff: isOff, markOf: markOf, cell: cell, isAdmin: isAdmin, full: full, canSee: canSee, canFix: canFix, canSelf: canSelf, back: back, leaveOf: leaveOf, near: near, points: points, away: away, isFar: isFar, locState: locState, alerts: alerts, lateBy: lateBy, overdue: overdue, lates: lates, ping: ping, checkout: checkout, mark: mark, month: month, pay: pay, canClose: canClose, cleanLoc: cleanLoc, shut: shut, saveSettings: saveSettings };
})();
if (typeof module !== 'undefined') module.exports = AttCore;
