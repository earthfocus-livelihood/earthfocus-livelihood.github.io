/* Chutti app ka niyam-wala hissa. Isme screen ka kuch nahi, isliye yahi file aage server (Apps Script) par bhi chal sakti hai. */
var LeaveCore = (function () {
  var TIERS = ['cap', 'inch', 'support', 'office', 'pc', 'om', 'pm', 'coo'];
  /* pool: kul chutti (14/18/22) me se katega, days: saal ki seema (null = seema nahi), now: pehle batana zaroori nahi, mon: mahine ki seema (null = nahi; bachi hui agle mahine nahi judti), cal: Ravivar/chhutti bhi ginti me, paid: vetan milega, fem: sirf mahila staff (person.fem) ko dikhega aur milega */
  function ty(id, days, n, o) { var t = { id: id, n: n, days: days, mon: null, on: true, pool: true, paid: true, now: false, cal: false, fem: false }; for (var k in o) t[k] = o[k]; return t; }
  var TYPES = [
    ty('casual', null, ['Samanya', 'Casual', 'सामान्य']),
    ty('sick', null, ['Bimari', 'Sick', 'बीमारी'], { now: true }),
    ty('urgent', null, ['Aakasmik', 'Urgent', 'आकस्मिक'], { now: true }),
    ty('period', null, ['Maasik dharm (mahila staff)', 'Menstrual (women staff)', 'मासिक धर्म (महिला स्टाफ़)'], { mon: 1, now: true, pool: false, fem: true }),
    ty('comp', null, ['Comp off (Ravivar ka kaam)', 'Comp off (worked on Sunday)', 'प्रतिपूरक (रविवार का काम)'], { pool: false }),
    ty('lwp', null, ['Bina vetan', 'Unpaid', 'बिना वेतन'], { paid: false, pool: false }),
    ty('wedding', null, ['Swayam ka vivah', 'Own wedding', 'स्वयं का विवाह']),
    ty('grief', null, ['Parivar me shok', 'Bereavement', 'परिवार में शोक'], { now: true }),
    ty('mother', 182, ['Matritva', 'Maternity', 'मातृत्व'], { now: true, cal: true, pool: false }),
    ty('father', null, ['Pitritva', 'Paternity', 'पितृत्व'], { now: true }),
    ty('train', null, ['Pariksha ya adhyayan', 'Exam or study', 'परीक्षा या अध्ययन']),
    ty('other', null, ['Anya', 'Other', 'अन्य'])
  ];
  var DEFAULTS = {
    startMonth: 4, total: 14, extra: {}, types: TYPES, half: true, sundayOff: true, noticeShort: 1, noticeLong: 7, backDays: 7, remind1: 4, remind2: 24,
    /* 29 Dec (Rajesh): approval 2 level ka. route = level 1, route2 = level 2 (final); '' = level 2 nahi */
    route: { cap: 'inch', inch: 'pc', support: 'pc', sah: 'jpc', office: 'pc', pc: 'pm', om: 'pm', pm: 'om', coo: 'auto' },
    route2: { cap: 'om', inch: 'om', support: 'om', sah: 'om', office: 'om', pc: 'om', om: '', pm: '', coo: '' },
    holidays: [
      { d: '2027-01-26', n: ['Gantantra Diwas', 'Republic Day', 'गणतंत्र दिवस'] },
      { d: '2027-08-15', n: ['Swatantrata Diwas', 'Independence Day', 'स्वतंत्रता दिवस'] },
      { d: '2027-10-02', n: ['Gandhi Jayanti', 'Gandhi Jayanti', 'गांधी जयंती'] }
    ]
  };
  function ms(d) { var p = d.split('-'); return Date.UTC(+p[0], p[1] - 1, +p[2]); }
  function add(d, n) { return new Date(ms(d) + n * 864e5).toISOString().slice(0, 10); }
  function diff(a, b) { return Math.round((ms(b) - ms(a)) / 864e5); }
  function dow(d) { return new Date(ms(d)).getUTCDay(); }
  function valid(d) { return /^\d{4}-\d\d-\d\d$/.test(d || '') && !isNaN(ms(d)) && add(d, 0) === d; }
  function find(a, id) { for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function err(code, data) { var e = new Error(code); e.code = code; e.data = data; throw e; }

  function isOff(S, d) {
    return (S.settings.sundayOff && dow(d) === 0) || S.settings.holidays.some(function (h) { return h.d === d; });
  }
  function yearOf(S, d) { var y = +d.slice(0, 4), m = +d.slice(5, 7); return m >= S.settings.startMonth ? y : y - 1; }
  function typeOf(S, id) { return find(S.settings.types, id) || { id: id, n: id, days: null, on: false, paid: true }; }
  function workDays(S, l) {
    var out = [], cal = typeOf(S, l.type).cal;
    for (var d = l.from; d <= l.to; d = add(d, 1)) if (cal || !isOff(S, d)) out.push(d);
    return out;
  }
  function count(S, l) { var n = workDays(S, l).length; return l.half && n === 1 ? 0.5 : n; }
  function countIn(S, l, y) {
    var n = workDays(S, l).filter(function (d) { return yearOf(S, d) === y; }).length;
    return l.half && n === 1 ? 0.5 : n;
  }
  function totalOf(S, who) { var x = S.settings.extra[who]; return x === undefined ? S.settings.total : x; }
  function balance(S, who, y) {
    var tot = totalOf(S, who), b = { year: y, pool: { total: tot, used: 0, wait: 0, left: tot } };
    S.settings.types.forEach(function (ty) {
      var t = ty.id, lim = ty.days;
      var u = 0, w = 0;
      S.leaves.forEach(function (l) {
        if (l.who !== who || l.type !== t) return;
        if (l.status === 'ok') u += countIn(S, l, y);
        if (l.status === 'wait') w += countIn(S, l, y);
      });
      b[t] = { used: u, wait: w, total: lim, left: lim === null ? null : lim - u - w };
      if (ty.pool) { b.pool.used += u; b.pool.wait += w; b.pool.left -= u + w; }
    });
    return b;
  }
  /* Is prakaar ki kitni bachi: kul chutti aur prakaar ki apni seema, jo kam ho. null = seema nahi */
  function leftOf(S, who, type, y) {
    var b = balance(S, who, y), a = b[type].left;
    if (typeOf(S, type).pool) a = a === null ? b.pool.left : Math.min(a, b.pool.left);
    return a;
  }
  function approvers(S, p) {
    var r = S.settings.route[grp(p)];
    if (r === 'auto') return [];
    var a = S.people.filter(function (q) { return q.id !== p.id && (r === 'jpc' ? q.tier === 'office' && /^jpc\b/i.test(q.role || '') && area(q) === area(p) : q.tier === r && (r !== 'inch' || q.cluster === p.cluster)); });
    if (!a.length) a = S.people.filter(function (q) { return q.id !== p.id && q.tier === 'om'; });
    if (!a.length) a = S.people.filter(function (q) { return q.id !== p.id && q.tier === 'coo'; });
    return a;
  }
  /* Jiski baari hai wo. Operations Manager backup hai, par jahan wo khud level 2 par hai wahan level 1 nahi de sakta */
  function canDecide(S, u, l) {
    var p = find(S.people, l.who);
    if (!p || u.id === p.id) return false;
    if (u.id === l.by1) return false;
    if (turn(S, p, l).some(function (a) { return a.id === u.id; })) return true;
    if (!l.by1 && finals(S, p).some(function (a) { return a.id === u.id; })) return false;
    if (u.tier === 'coo') return true;
    return u.tier === 'om' && ['cap', 'inch', 'support', 'office', 'pc'].indexOf(p.tier) >= 0;
  }
  /* 28 Dec: core team (JPC, APC, Program Coordinator, PM, OM) ko sab dikhe; baaki ko sirf apna kaam ka */
  function full(u) { return !!u.admin || ['coo', 'om', 'pm', 'pc'].indexOf(u.tier) >= 0 || (u.tier === 'office' && /^(jpc|apc)\b/i.test(u.role || '') && !/sahyogi/i.test(u.role)); }
  function isAdmin(u) { return !!u.admin || u.tier === 'pm' || u.tier === 'coo'; }
  function inScope(u, p) {
    return full(u) || p.id === u.id || (!!u.cluster && p.cluster === u.cluster);
  }
  function detail(u, p) { return full(u) || p.id === u.id || (u.tier === 'inch' && p.cluster === u.cluster); }

  function without(S, id) { return Object.assign({}, S, { leaves: S.leaves.filter(function (l) { return l.id !== id; }) }); }
  function check(S, u, f, today) {
    if (f.id) S = without(S, f.id); /* badalte samay purani entry ko na ginein */
    var ty = find(S.settings.types, f.type);
    if (!ty || !may(ty, u)) err('type');
    if (!valid(f.from) || !valid(f.to)) err('dates');
    if (f.to < f.from) err('order');
    if (diff(f.from, f.to) > 200) err('long');
    if (diff(f.from, today) > S.settings.backDays) err('past', S.settings.backDays);
    var l = { who: u.id, type: f.type, from: f.from, to: f.to, half: !!(f.half && S.settings.half && f.from === f.to) };
    var n = count(S, l);
    if (!n) err('zero');
    S.leaves.forEach(function (o) {
      if (o.who === u.id && (o.status === 'ok' || o.status === 'wait') && o.from <= l.to && o.to >= l.from) err('overlap', o);
    });
    for (var y = yearOf(S, l.from); y <= yearOf(S, l.to); y++) {
      var left = leftOf(S, u.id, l.type, y);
      if (left !== null && countIn(S, l, y) > left) err('balance', Math.max(0, left));
    }
    if (ty.mon) workDays(S, l).map(function (d) { return d.slice(0, 7); }).forEach(function (ym) {
      var u = countMon(S, l, ym);
      S.leaves.forEach(function (o) { if (o.who === l.who && o.type === l.type && (o.status === 'ok' || o.status === 'wait')) u += countMon(S, o, ym); });
      if (u > ty.mon) err('month', ty.mon);
    });
    var need = n > 2 ? S.settings.noticeLong : S.settings.noticeShort;
    l.days = n;
    l.late = !ty.now && diff(today, l.from) < need;
    l.need = need;
    return l;
  }
  function apply(S, u, f, today, now) {
    var l = check(S, u, f, today);
    var auto = S.settings.route[grp(u)] === 'auto';
    var rec = { id: 'L' + (S.seq = (S.seq || 0) + 1), who: u.id, type: l.type, from: l.from, to: l.to, half: l.half, late: l.late,
      reason: String(f.reason || '').trim().slice(0, 300), at: now, status: auto ? 'ok' : 'wait', by1: null, at1: null, by: auto ? u.id : null, byAt: auto ? now : null, note: '' };
    S.leaves.push(rec);
    return rec;
  }
  /* Manzoor chutti badalne par phir se manzoori lagti hai */
  function edit(S, u, f, today, now) {
    var o = find(S.leaves, f.id);
    if (!o || o.who !== u.id || !canCancel(o, today)) err('deny');
    var l = check(S, u, f, today), reason = String(f.reason || '').trim().slice(0, 300);
    if (o.type === l.type && o.from === l.from && o.to === l.to && !!o.half === l.half) { o.reason = reason; return o; }
    var auto = S.settings.route[grp(u)] === 'auto';
    o.was = { from: o.from, to: o.to, half: o.half, type: o.type, status: o.status };
    o.type = l.type; o.from = l.from; o.to = l.to; o.half = l.half; o.late = l.late; o.reason = reason; o.editedAt = now; o.note = '';
    o.by1 = o.at1 = null; /* badlav ke baad dono level phir se */
    o.status = auto ? 'ok' : 'wait'; o.by = auto ? u.id : null; o.byAt = auto ? now : null;
    return o;
  }
  function decide(S, u, id, yes, note, now) {
    var l = find(S.leaves, id);
    if (!l || l.status !== 'wait') err('gone');
    if (!canDecide(S, u, l)) err('deny');
    note = String(note || '').trim().slice(0, 300);
    if (!yes && !note) err('note');
    if (yes && !l.by1 && finals(S, find(S.people, l.who), u.id).length) { l.by1 = u.id; l.at1 = now; return l; } /* level 1 hua, final baaki */
    l.status = yes ? 'ok' : 'no'; l.by = u.id; l.byAt = now; l.note = note;
    return l;
  }
  function undo(S, u, id) {
    var l = find(S.leaves, id);
    if (l && l.status === 'wait' && l.by1 === u.id) { l.by1 = l.at1 = null; return; } /* final hone se pehle level 1 wapas */
    if (!l || l.by !== u.id || l.who === u.id || (l.status !== 'ok' && l.status !== 'no')) err('deny');
    var clash = S.leaves.some(function (o) { return o.id !== id && o.who === l.who && (o.status === 'ok' || o.status === 'wait') && o.from <= l.to && o.to >= l.from; });
    if (clash) err('gone');
    l.status = 'wait'; l.by = l.byAt = null; l.note = '';
  }
  function cancel(S, u, id, today) {
    var l = find(S.leaves, id);
    if (!l || l.who !== u.id || !canCancel(l, today)) err('deny');
    l.status = 'off';
  }
  function canCancel(l, today) { return l.status === 'wait' || (l.status === 'ok' && l.from > today); }
  function saveSettings(S, u, n) {
    if (!isAdmin(u)) err('deny');
    function num(v, lo, hi) { v = Number(v); if (!(v >= lo && v <= hi)) err('num'); return v; }
    var s = S.settings, r = {};
    GROUPS.forEach(function (t) { r[t] = ['inch', 'pc', 'om', 'pm', 'coo', 'auto'].concat(t === 'sah' ? ['jpc'] : []).indexOf(n.route[t]) >= 0 ? n.route[t] : s.route[t]; });
    var hol = n.holidays.filter(function (h) { return valid(h.d); }).sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    var seen = {}, types = n.types.map(function (t) {
      var name = Array.isArray(t.n) ? t.n : String(t.n || '').trim().slice(0, 40);
      if (!name || !t.id || seen[t.id]) err('tname');
      seen[t.id] = 1;
      return { id: String(t.id), n: name, days: t.days === null || t.days === '' ? null : num(t.days, 0, 366), mon: t.mon === null || t.mon === undefined || t.mon === '' ? null : num(t.mon, 0, 31), on: !!t.on, pool: !!t.pool, paid: !!t.paid, now: !!t.now, cal: !!t.cal, fem: !!t.fem };
    });
    if (!types.some(function (t) { return t.on; })) err('tname');
    s.types.forEach(function (t) { if (!seen[t.id]) types.push(t); });
    var ex = {};
    Object.keys(n.extra).forEach(function (k) { if (find(S.people, k)) ex[k] = num(n.extra[k] === '' ? NaN : n.extra[k], 0, 366); });
    var r2 = {}, n2 = n.route2 || s.route2 || {};
    GROUPS.forEach(function (t) { r2[t] = ['pc', 'om', 'pm', 'coo'].indexOf(n2[t]) >= 0 && n2[t] !== t ? n2[t] : ''; });
    S.settings = { total: num(n.total === '' ? NaN : n.total, 0, 366), extra: ex, startMonth: +n.startMonth === 1 ? 1 : 4, types: types, half: !!n.half, sundayOff: !!n.sundayOff,
      noticeShort: num(n.noticeShort, 0, 60), noticeLong: num(n.noticeLong, 0, 60), backDays: num(n.backDays, 0, 60),
      remind1: num(n.remind1, 0, 240), remind2: num(n.remind2, 0, 240), route: r, route2: r2, holidays: hol };
  }
  /* Har vyakti ko sirf utna data jitna use dikhna chahiye */
  function view(S, u, today) {
    var y = yearOf(S, today);
    function pub(l) {
      var p = find(S.people, l.who), d = detail(u, p), o = { id: l.id, who: l.who, from: l.from, to: l.to, half: l.half, status: l.status, days: count(S, l) };
      if (d) { o.type = l.type; o.reason = l.reason; o.note = l.note; o.by = l.by; o.byAt = l.byAt; o.by1 = l.by1; o.at1 = l.at1; o.at = l.at; o.late = l.late; }
      return o;
    }
    var mine = S.leaves.filter(function (l) { return l.who === u.id; }).sort(function (a, b) { return a.from < b.from ? 1 : -1; }).map(function (l) {
      var o = pub(l); o.canCancel = canCancel(l, today); if (l.status === 'wait') { o.next = ids(turn(S, u, l)); o.lv = l.by1 ? 2 : 1; o.two = !!l.by1 || finals(S, u).length > 0; } return o;
    });
    var asks = S.leaves.filter(function (l) { return l.status === 'wait' && canDecide(S, u, l); }).sort(function (a, b) { return a.from < b.from ? -1 : 1; }).map(function (l) {
      var p = find(S.people, l.who);
      return { id: l.id, who: l.who, type: l.type, from: l.from, to: l.to, half: l.half, reason: l.reason, at: l.at, late: l.late, was: l.was, days: count(S, l),
        left: leftOf(S, l.who, l.type, yearOf(S, l.from)),
        lv: l.by1 ? 2 : 1, two: !!l.by1 || finals(S, p).length > 0, by1: l.by1, at1: l.at1, next: ids(turn(S, p, l)),
        first: turn(S, p, l).some(function (a) { return a.id === u.id; }),
        clash: S.leaves.filter(function (o) { var q = find(S.people, o.who); return o.who !== l.who && o.status === 'ok' && o.from <= l.to && o.to >= l.from && q.cluster === p.cluster && (p.cluster || q.tier === p.tier); }).map(function (o) { return o.who; }) };
    });
    var done = S.leaves.filter(function (l) { return (l.by === u.id || l.by1 === u.id) && l.who !== u.id; }).sort(function (a, b) { return mineAt(a) < mineAt(b) ? 1 : -1; }).slice(0, 8).map(pub);
    var team = S.leaves.filter(function (l) { return l.status === 'ok' && inScope(u, find(S.people, l.who)); }).map(pub);
    var reg = S.people.filter(function (p) { return p.id !== u.id && detail(u, p); });
    /* level 1 par ruke aavedan, jinka final is vyakti ko dena hai: sirf jaankari */
    var soon = S.leaves.filter(function (l) { var p = find(S.people, l.who); return l.status === 'wait' && !l.by1 && p.id !== u.id && finals(S, p).some(function (a) { return a.id === u.id; }); }).sort(function (a, b) { return a.from < b.from ? -1 : 1; }).map(function (l) { var o = pub(l); o.next = ids(approvers(S, find(S.people, l.who))); return o; });
    function mineAt(l) { return l.by === u.id ? l.byAt : l.at1; }
    function ids(a) { return a.map(function (q) { return q.id; }); }
    return { me: u, year: y, bal: balance(S, u.id, y), mine: mine, asks: asks, soon: soon, done: done, team: team,
      approves: S.people.some(function (p) { return canDecide(S, u, { who: p.id }) || finals(S, p).some(function (a) { return a.id === u.id; }); }),
      finals: ids(finals(S, u)),
      approvers: approvers(S, u).map(function (p) { return p.id; }),
      scope: full(u) ? 'all' : u.cluster ? 'cluster' : 'me',
      register: reg.map(function (p) { return { id: p.id, bal: balance(S, p.id, y) }; }), admin: isAdmin(u) };
  }
  /* Us mahine me is prakaar ke kitne din, ym = 'YYYY-MM' */
  function countMon(S, l, ym) { var n = workDays(S, l).filter(function (d) { return d.slice(0, 7) === ym; }).length; return l.half && n === 1 ? 0.5 : n; }
  function may(ty, p) { return ty.on && (!ty.fem || !!p.fem); }
  /* Approval ke samooh: JPC ke sahyogi alag, unka level 1 apne vibhag ke JPC dete hain */
  var GROUPS = ['cap', 'inch', 'support', 'sah', 'office', 'pc', 'om', 'pm', 'coo'];
  function grp(p) { return p.tier === 'office' && /sahyogi/i.test(p.role || '') ? 'sah' : p.tier; }
  function area(p) { return String(p.role || '').toLowerCase().replace(/jpc|sahyogi|[^a-z]/g, ''); }
  /* COO team me na ho to uske naam wala raasta: PM ki chutti OM ko, OM ki PM ko (29 Dec, Rajesh) */
  function noCoo(people, set) {
    if (people.some(function (p) { return p.tier === 'coo'; })) return set;
    var r = Object.assign({}, set.route);
    GROUPS.forEach(function (t) { if (r[t] === 'coo') r[t] = t === 'om' ? 'pm' : 'om'; });
    return Object.assign({}, set, { route: r });
  }
  /* Level 2 (final) ke approver. Level 1 dene wala khud level 2 nahi de sakta. Khaali = ek hi level kaafi hai */
  function finals(S, p, by1) {
    var r = (S.settings.route2 || {})[grp(p)];
    if (!r || S.settings.route[grp(p)] === 'auto') return [];
    var a = S.people.filter(function (q) { return q.id !== p.id && q.tier === r; }), one = by1 ? [by1] : approvers(S, p).map(function (q) { return q.id; });
    return a.filter(function (q) { return by1 ? q.id !== by1 : one.length !== 1 || one[0] !== q.id; });
  }
  /* Abhi kiske nirnay ka intezaar hai */
  function turn(S, p, l) { return l.by1 ? finals(S, p, l.by1) : approvers(S, p); }
  return { TIERS: TIERS, GROUPS: GROUPS, grp: grp, DEFAULTS: DEFAULTS, add: add, diff: diff, dow: dow, find: find, typeOf: typeOf, may: may, isOff: isOff, yearOf: yearOf, count: count, balance: balance, leftOf: leftOf, totalOf: totalOf, approvers: approvers, finals: finals, turn: turn,
    canDecide: canDecide, check: check, apply: apply, edit: edit, without: without, decide: decide, undo: undo, cancel: cancel, saveSettings: saveSettings, view: view, full: full, noCoo: noCoo };
})();
if (typeof module !== 'undefined') module.exports = LeaveCore;
