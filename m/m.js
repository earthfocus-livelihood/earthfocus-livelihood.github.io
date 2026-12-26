/* Livelihood app, phone wala roop. Data wahi jo computer wale app me (auth.js ke raaste), permission server tay karta hai.
   Screen ka text Hinglish me likha hai; English/Hindi dict.js se, sheet ka text (class "dv") server ke anuvaad se. */
{
const $ = i => document.getElementById(i), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const num = s => { const v = parseFloat(String(s ?? '').replace(/[,₹\s]/g, '')); return isNaN(v) ? 0 : v; };
const nf = n => Math.round(n).toLocaleString('en-IN'), Rs = n => (n < 0 ? '−₹' : '₹') + nf(Math.abs(n));
const lk = v => v >= 1e7 ? '₹' + (v / 1e7).toFixed(2) + ' crore' : v >= 1e5 ? '₹' + (v / 1e5).toFixed(1) + ' lakh' : Rs(v);
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dt = s => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? +m[3] + ' ' + MO[m[2] - 1] + (m[1] === String(new Date().getFullYear()) ? '' : ' ' + m[1]) : String(s || ''); };
const today = () => iso(new Date()), pct = (a, b) => b ? a / b * 100 : 0;
const tokRx = p => new RegExp('(^|[^A-Za-z0-9])' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Za-z0-9])');
const RX = s => { try { return new RegExp(String(s).replace(/\(\?i:/g, '(?:'), 'i'); } catch (e) { return null; } };
const EVE = 'शाम की रिपोर्ट', closed = s => /बंद|पूर्ण|complete|closed/i.test(s || '');
const dv = s => String(s ?? '').trim() ? `<span class="dv" data-notr>${esc(s)}</span>` : '', nm = s => `<span data-notr>${esc(s)}</span>`;
const segs = t => String(t || '').split(/;|\n/).map(s => s.trim()).filter(Boolean);

const I = {home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',kis:'<path d="M12 11a4 4 0 100-8 4 4 0 000 8zM4 21c0-5 3-7 8-7s8 2 8 7"/>',rep:'<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>',patch:'<path d="M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7zM12 10c0-4 3-6 8-6 0 5-3 7-8 7"/>',map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',all:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',num:'<path d="M5 20v-7M12 20V5M19 20v-10"/>'};
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;

/* ---------- kaun khol raha hai ---------- */
const ME = AUTH.me() || {}, ROLE = ME.all ? 'all' : /captain/i.test(ME.role || '') ? 'cap' : 'inc', first = String(ME.name || '').trim().split(/\s+/)[0] || '';
const TABS = ROLE === 'cap' ? [['home', 'Aaj'], ['kis', 'Kisan'], ['patch', 'Mera patch'], ['map', 'Map'], ['all', 'Sab']] : [['home', 'Aaj'], ['num', 'Ginti'], ['patch', 'Patch'], ['map', 'Map'], ['all', 'Sab']];
const S = { t: 0, p: '', q: '', m: '', k: '', g: {}, more: {} };
const FX = { cluster: '', patch: '', donor: '', saal: '', samay: 'month' };

/* ---------- data ---------- */
let D = {}, REF = {}, P = [], DAILY = {}, at = '';
const CEN = { 'गुदमा': 'Gudma', 'गढ़ी': 'Garhi', 'परसामऊ': 'Parsamau', 'करेली': 'Kareli', 'खजरा': 'Khajra', 'मुक्की': 'Mukki', 'धनवार': 'Dhanvaar' }, cl = c => CEN[c] || c || '';
const doc = d => { try { return d && d.j ? JSON.parse(d.j) : d || {}; } catch (e) { return {}; } };
function setDocs(docs) {
  D = Object.assign({}, D, docs); at = (doc(D['meta/info']) || {}).syncedAt || at;
  ['patches', 'shikra', 'issues', 'outreach', 'activitymap', 'expenses', 'survival', 'beneficiaries', 'members', 'conv', 'team'].forEach(n => REF[n] = doc(D['ref/' + n]).rows || []);
  Object.keys(D).forEach(k => { if (/^daily\//.test(k)) DAILY[k.slice(6)] = (doc(D[k]).rows || []).map(r => ({ d: r[0] || '', by: r[1] || '', cl: r[2] || '', patch: r[3] || '', rep: r[4] || '', type: r[5] || '', farmers: r[6] || '', main: r[7] || '', iss: r[8] || '', plan: r[9] || '' })); });
  const h = REF.patches[0] || [];
  P = REF.patches.slice(1).filter(r => r[0]).map(r => {
    const o = {}; h.forEach((k, i) => o[k] = r[i] ?? ''); const n = k => num(o[k]);
    return { c: String(r[0]).trim(), k: String(o.Cluster || '').trim(), vil: o.Village, donor: o.Donor, donors: String(o.Donor || '').split(',').map(s => s.trim()).filter(Boolean), yr: String(o['Start year'] || '').trim(), ac: n('Acres'), hh: n('Farmer households (HH)'), ben: n('Beneficiaries'), mango: n('Mango plants'), bamboo: n('Bamboo plants'), native: n('Native plants'), inc: n('Income (INR)'), exp: n('Total expense (INR)'), as: n('Assets created (INR)'), n, rx: tokRx(String(r[0]).trim()) };
  });
  P.forEach(p => p.pl = p.mango + p.bamboo + p.native);
}
const rows = n => (REF[n] || []).slice(1);
async function load() {
  try { const c = JSON.parse(localStorage.getItem('lh2-cache') || '{}'); if (c.docs) { setDocs(c.docs); draw(); } } catch (e) {}
  try {
    const b = await (await fetch('https://script.google.com/macros/s/app/exec?api=1&path=bundle')).json(), docs = (b && b.docs) || {};
    if (!Object.keys(docs).length) return;
    setDocs(docs);
    try { localStorage.setItem('lh2-cache', JSON.stringify({ t: Date.now(), docs: D })); } catch (e) { try { localStorage.removeItem('lh2-h'); } catch (x) {} }
    redraw();
  } catch (e) { if (!P.length) { $('main').innerHTML = `<section class="card"><h3>Data nahi aa paya</h3><p class="s">Internet dekh kar dobara koshish karein.</p><button class="btn go" data-reload>Dobara koshish karein</button></section>`; } else say('Naya data nahi aa paya, pichhla data dikh raha hai.'); }
}
window.__lprSync = t => { at = t || at; };
/* zaroorat par hi mangwane wali cheezein */
const WAIT = {}, GOT = {}, ERR = {};
function need(key, run) {      // GOT[key] mile to wahi, warna mangwa kar screen dobara banao
  if (GOT[key] !== undefined) return GOT[key];
  if (!WAIT[key] && !ERR[key]) WAIT[key] = run().then(v => { GOT[key] = v; }, e => { ERR[key] = e || 1; }).then(() => { delete WAIT[key]; redraw(); });
  return null;
}
const bad = d => { if (!d || d.error) throw new Error(d && d.error || 'data'); return d; };
const PXK = c => 'lh2-px-' + c;
function sheetOf(c) {          // patch ki Google Sheet, kisan-wise padhi hui; pichhli padhai turant, nayi peeche se
  const k = 'px:' + c; if (GOT[k]) return GOT[k];
  let old = null; try { old = JSON.parse(localStorage.getItem(PXK(c)) || 'null'); } catch (e) {}
  const v = need(k, () => AUTH.call({ path: 'ps/' + c }).then(bad).then(d => { GOT['raw:' + c] = d; const x = PX.parse(d); try { localStorage.setItem(PXK(c), JSON.stringify(x)); } catch (e) {} return x; }));
  return v || old;
}
const rawOf = c => need('raw:' + c, () => AUTH.call({ path: 'ps/' + c }).then(bad));
const FY = { 2425: '2024-25', 2526: '2025-26', 2627: '2026-27' };
function rgAll() {             // har saal ka kisan-wise RG
  let ok = true; const out = [];
  Object.keys(FY).forEach(y => { const d = need('rgf:' + y, () => AUTH.call({ path: 'rgf', fy: y }).then(bad)); if (d) d.farmers.forEach(f => out.push(Object.assign({ y }, f))); else if (!ERR['rgf:' + y]) ok = false; });
  return ok ? out : null;
}
const rgSheets = () => need('rg', () => AUTH.call({ path: 'rg' }).then(bad));
function months(p) { const a = (doc(D['meta/info']).dailyDocs || []).filter(m => m.slice(0, 7) >= p.s.slice(0, 7) && m.slice(0, 7) <= p.e.slice(0, 7)); let ok = true; a.forEach(m => { if (DAILY[m]) return; const v = need('day:' + m, () => AUTH.call({ path: 'daily/' + m }).then(bad).then(x => { setDocs({ ['daily/' + m]: x }); return 1; })); if (!v && !ERR['day:' + m]) ok = false; }); return ok; }
const loading = t => `<section class="card" role="status"><p class="s">${t || 'Data aa raha hai…'}</p><div class="bar"><i class="run"></i></div></section>`;
const failed = k => ERR[k] ? `<section class="card"><p>Ye data abhi nahi aa paya.</p><button class="btn" data-again="${k}">Dobara koshish karein</button></section>` : loading('Patch ki sheet padhi ja rahi hai…');

/* ---------- chunav ---------- */
function periods() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth(), add = (d, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + k), mon = add(n, -((n.getDay() + 6) % 7)), fy = m >= 3 ? y : y - 1, q = Math.floor(m / 3);
  const L = [['week', 'Is hafte', mon, add(mon, 6)], ['pweek', 'Pichhla hafta', add(mon, -7), add(mon, -1)], ['month', 'Is mahine', new Date(y, m, 1), new Date(y, m + 1, 0)], ['pmonth', 'Pichhla mahina', new Date(y, m - 1, 1), new Date(y, m, 0)], ['quarter', 'Is timahi', new Date(y, q * 3, 1), new Date(y, q * 3 + 3, 0)], ['year', 'Is saal (April se March)', new Date(fy, 3, 1), new Date(fy + 1, 2, 31)]].map(a => ({ k: a[0], l: a[1], s: iso(a[2]), e: iso(a[3]) }));
  return L.concat({ k: 'all', l: 'Shuruaat se ab tak', s: '2000-01-01', e: '2100-01-01' });
}
const per = () => periods().find(p => p.k === FX.samay) || periods()[2];
const sel = () => P.filter(p => (!FX.cluster || p.k === FX.cluster) && (!FX.patch || p.c === FX.patch) && (!FX.donor || p.donors.includes(FX.donor)) && (!FX.saal || p.yr === FX.saal));
const sum = (l, k) => l.reduce((a, p) => a + (typeof k === 'function' ? k(p) : p[k]), 0);
const inP = (n, l) => { const s = new Set(l.map(p => p.c)); return rows(n).filter(r => s.has(r[0])); };
function evening(l, p) { const o = []; Object.keys(DAILY).sort().forEach(m => DAILY[m].forEach(r => { if (r.type === EVE && r.d >= p.s && r.d <= p.e && (l.length === P.length || l.some(x => x.rx.test(r.patch)))) o.push(r); })); return o.sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0); }

/* ---------- report: aakhri din jo padha ja chuka hai ---------- */
const haal = () => { const a = AUTH.aajGet(); return a && AUTH.padhaDin(a, AUTH.repGet(a)); };
const dinNaam = a => { const d = a.din || a.today, y = iso(new Date(Date.parse(a.today + 'T12:00') - 864e5)); return d === a.today ? `Aaj (${dt(d)})` : d === y ? `Kal (${dt(d)})` : dt(d); };
let A = null; const ok = c => A && A.filled.some(f => f.p === c), pata = c => A && (ok(c) || A.due.includes(c));
const repTag = c => !pata(c) ? '' : ok(c) ? tg('Report aayi') : tg('Nahi aayi', 'w');

/* ---------- chhote tukde ---------- */
const sec = (t, i, b) => `<section class="card"><div class="row"><h3 class="x">${t}</h3>${i ? `<button class="ib" data-t="${esc(t)}" data-info="${esc(i)}" aria-label="${esc(t)}: jaankari">i</button>` : ''}</div>${b || '<p class="s">Sheet me kuch nahi bhara hai.</p>'}</section>`;
const kv = l => l.map(a => `<div class="row"><span class="x">${a[0]}</span><b>${a[1]}</b></div>`).join('');
const st = l => `<div class="two">${l.map(a => `<div class="st"><span class="n">${a[1]}</span><span class="s">${a[0]}</span></div>`).join('')}</div>`;
const bars = (l, f) => { const m = Math.max(...l.map(a => a[1]), .001); return l.map(a => `<div style="display:grid;gap:4px"><div class="row"><span class="x">${a[0]}</span><b>${f(a[1])}</b></div><div class="bar"><i style="width:${Math.max(0, a[1] / m * 100)}%"></i></div></div>`).join(''); };
const li = (a, b, c) => `<div class="row li"><span class="x"><b>${a}</b>${b ? `<br><span class="s">${b}</span>` : ''}</span>${c || ''}</div>`;
const tg = (t, c = '') => `<span class="tag ${c}">${t}</span>`;
const big = (h, p) => `<section class="hero"><h2>${h}</h2><p>${p}</p></section>`;
const seg = (id, l) => { const v = gv(id, l[0][0]); return `<div class="chips" role="group">${l.map(x => `<button data-g="${id}" data-v="${esc(x[0])}" aria-pressed="${x[0] === v}">${x[1] || x[0]}</button>`).join('')}</div>`; };
const gv = (id, d) => S.g[id] || d, seg1 = (id, l) => seg(id, l.map(x => [x, x]));
const J = (...a) => a.filter(Boolean).join('<span class="dot"> · </span>');
function long(id, l, f, n = 20) { const k = S.more[id] || n; return l.slice(0, k).map(f).join('') + (l.length > k ? `<button class="btn" data-more="${id}" data-n="${k + 40}">Aur dikhayein (${l.length - k})</button>` : ''); }
const grpBy = (l, f, v) => { const m = {}; l.forEach(r => { const k = f(r); (m[k] = m[k] || { v: 0, r: [] }).v += v(r); m[k].r.push(r); }); return Object.entries(m).sort((a, b) => b[1].v - a[1].v); };
const grp = (id, t, v, tot, items, note) => `<div class="gp"><div class="row"><b class="x">${t}</b><span class="s">${Math.round(pct(v, tot))}%</span><b>${Rs(v)}</b></div><div class="bar"><i style="width:${Math.min(100, Math.max(0, pct(v, tot)))}%"></i></div>${long(id, items, a => `<div class="row"><span class="x">${a[0]}${a[2] ? `<br><span class="s">${a[2]}</span>` : ''}</span><b>${a[1]}</b></div>`, 12)}${note ? `<p class="s">${note}</p>` : ''}</div>`;
const pr = p => `<button class="row li" data-p="${esc(p.c)}"><span class="code ${pata(p.c) && !ok(p.c) ? 'w' : ''}">${esc(p.c)}</span><span class="x"><b>${cl(p.k)}</b><br><span class="s">${nm(p.vil)}</span></span>${repTag(p.c) || '<span class="s" aria-hidden="true">›</span>'}</button>`;
const TYPE = { 'Material/Assets': 'Material / assets', Consumables: 'Consumables', Operations: 'Operations' };
const CAT = { 'Preparation and protection of land for project activities': 'Zameen ki taiyari aur suraksha', 'Water shed management': 'Paani prabandhan', 'Bamboo, Horticulture & Native sapling plantation': 'Paudharopan', 'Traditional farming + mixed/inter cropping': 'Antraphsal kheti', 'Cow project': 'Gaay pariyojana', 'Sustainable Agriculture': 'Tikaau kheti', 'Other/Miscelleneous': 'Anya' };
const cat = c => CAT[c] || (c ? dv(c) : 'Anya'), fyL = y => y && y !== '—' ? 'FY ' + y : 'Saal nahi likha';
const item = s => dv(String(s || '').replace(/\s*[-–]\s*[A-Z]{1,4}\d?[AB]?\s*$/, ''));

/* ---------- paudhe aur survival ---------- */
const PLN = { mango: 'Aam', bamboo: 'Baans', native: 'Desi' }, PLC = { mango: '#c98a12', bamboo: '#7cc242', native: '#2b7a6b' };
const mix = l => { const t = sum(l, 'pl'); return sec('Paudhon ka mishran', 'Patch me lage kul paudhe. Data: Patch and Donor tab.', `<div class="bar" style="height:16px">${Object.keys(PLN).map(k => `<i style="width:${pct(sum(l, k), t)}%;background:${PLC[k]}"></i>`).join('')}</div>` + Object.keys(PLN).map(k => `<div class="row"><i style="width:12px;height:12px;border-radius:3px;background:${PLC[k]}"></i><span class="x">${PLN[k]}</span><span class="s">${Math.round(pct(sum(l, k), t))}%</span><b>${nf(sum(l, k))}</b></div>`).join('')); };
function surv(l) {             // sabse naye saal ka survival, paudhon ke vazan se (computer wale app jaisa)
  const R = inP('survival', l), okv = v => v != null && v > 0, one = X => { const L = X.map(r => { const v = [r[3], r[4], r[5]].filter(okv); return v.length ? [r[2], Math.min(100, v[v.length - 1])] : null; }).filter(Boolean), w = L.reduce((a, x) => a + x[0], 0); return w ? { v: L.reduce((a, x) => a + x[0] * x[1], 0) / w, n: L.reduce((a, x) => a + x[0] * x[1] / 100, 0) } : null; };
  return { all: one(R), k: Object.fromEntries(Object.keys(PLN).map(k => [k, one(R.filter(r => r[1] === k))])) };
}
const survS = l => { const v = surv(l); return v.all ? sec('Zinda paudhe', 'Sabse naye survey ka survival. Data: Summary Patch Sheet.', Object.keys(PLN).filter(k => v.k[k]).map(k => `<div style="display:grid;gap:4px"><div class="row"><span class="x">${PLN[k]}</span><span class="s">${nf(v.k[k].n)}</span><b>${v.k[k].v.toFixed(1)}%</b></div><div class="bar"><i style="width:${v.k[k].v}%;background:${PLC[k]}"></i></div></div>`).join('')) : ''; };

/* ---------- kisan ---------- */
function kisans(p) {           // Beneficiary details + Baseline survey ke parivar
  const out = rows('beneficiaries').filter(r => r[0] === p.c).map(r => ({ p, id: r[1], n: r[2], ac: r[3], inc: num(r[4]), exp: num(r[6]), as: num(r[7]), gov: num(r[8]) })), have = new Set(out.map(k => k.id));
  rows('members').forEach(m => { if (m[0] !== p.c || have.has(m[1])) return; have.add(m[1]); out.push({ p, id: m[1], n: m[2], ac: null, inc: 0, exp: 0, as: 0, gov: 0, nofin: 1 }); });
  return out;
}
const near = x => String(x || '').toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(w => w && !/^(kumar|singh|bai|ji|smt|shri|late)$/.test(w)).map(w => w.replace(/[vb]/g, 'w').replace(/z/g, 'j').replace(/(?!^)[aeiouyh]/g, '').replace(/(.)\1+/g, '$1')).filter(Boolean);
function sameN(a, b) { const x = near(a), y = near(b); return !!x.length && !!y.length && x[0] === y[0] && String(a).trim()[0].toLowerCase() === String(b).trim()[0].toLowerCase() && (x.length < 2 || y.length < 2 || x[x.length - 1] === y[y.length - 1]); }
function rgOf(k, R) {          // RG sheet me ID nahi hai, isliye naam se; do kisan ek jaise lagein to nahi jodte
  const L = R.filter(f => f.patch === k.p.c && sameN(f.farmer, k.n)); if (!L.length) return [];
  const o = kisans(k.p).filter(x => x.id !== k.id && L.some(f => sameN(f.farmer, x.n))); if (!o.length) return L;
  return L.filter(f => f.farmer.toLowerCase().replace(/\s+/g, ' ').trim() === k.n.toLowerCase().replace(/\s+/g, ' ').trim());
}
const KW = [['Paudhe', 'Paudhe'], ['Aay', 'Aay'], ['Kharch', 'Kharch'], ['RG', 'RG']];
const plants = (x, id) => (x && x.plant[id] || []).filter(a => a.kind !== 'variety');
function kval(k, w) {
  if (w === 'Aay') return k.nofin ? '—' : Rs(k.inc);
  if (w === 'Kharch') return k.nofin ? '—' : Rs(k.exp);
  if (w === 'RG') { const R = rgAll(); if (!R) return '…'; const L = rgOf(k, R); if (!L.length) return '—'; const b = sum(L, 'balance'); return b > 0 ? Rs(b) + ' baaki' : 'Poora wapas'; }
  const x = sheetOf(k.p.c); if (!x) return ERR['px:' + k.p.c] ? '—' : '…'; const n = sum(plants(x, k.id), 'n'); return n ? nf(n) : '—';
}
const krow = (k, w) => `<button class="row li" data-k="${esc(k.p.c)}|${esc(k.id)}"><span class="x"><b>${nm(k.n)}</b><br><span class="s">${J(nm(k.id), k.ac ? k.ac + ' acre' : '')}</span></span><b>${kval(k, w)}</b><span class="s" aria-hidden="true">›</span></button>`;
const klist = (p, id) => kisans(p).map(k => krow(k, gv(id, 'Paudhe'))).join('') || '<p class="s">Is patch ke kisan sheet me nahi mile.</p>';

const REL = { Head: 'Mukhiya', Daughter: 'Beti', Son: 'Beta', Spouse: 'Jeevansathi', Grandchild: 'Pota / poti', 'Daughter In Law': 'Bahu', Mother: 'Maa', Father: 'Pita', Brother: 'Bhai', Sister: 'Behen' };
const EDU = { Illiterate: 'Nirakshar', Primary: 'Primary', Secondary: 'Secondary', 'Higher Secondary': 'Higher secondary', Graduate: 'Graduate', 'Post Graduate': 'Post graduate', 'Not School Age': 'School ki umar nahi', Other: 'Anya' };
const OCC = { Farming: 'Kheti', Student: 'Padhai', 'Household Work': 'Ghar ka kaam', None: 'Koi kaam nahi', 'Wage Labour': 'Mazdoori', Service: 'Naukri', Livestock: 'Pashupalan', Ntfp: 'Van upaj', Other: 'Anya' };
const own = (o, k) => k ? o[k] || dv(k) : '';

/* aay ke hisse: [naam, jod, entries] */
function aayG(x, id) {
  const t = x.tot[id] || {}, d = x.det[id] || {}, o = [], stt = s => s ? dv(s) : '';
  const put = (n, v, l) => { const s = l.reduce((a, e) => a + e.amt, 0); if (v || s) o.push([n, v || s, l, v && Math.abs(v - s) > 1 ? (s < v ? `${Rs(v - s)} ka alag byora sheet me nahi hai.` : `Alag entry ka jod ${Rs(s)} hai, sheet ke jod se zyada.`) : '']); };
  put('Baans mission (SBM)', t.sbm, (d.sbm || []).map(e => ({ a: `Kist ${e.n}`, amt: e.amt, s: stt(e.st) })));
  put('MNREGA', t.mnrega, (d.mnrega || []).map(e => ({ a: 'MNREGA mazdoori', amt: e.amt, s: J(e.days ? nf(e.days) + ' din' : '', e.yr, stt(e.st)) })));
  put('Horticulture', t.hort, (d.hort || []).map(e => ({ a: `Kist ${e.n}`, amt: e.amt, s: stt(e.st) })));
  put('Antraphsal', t.crop, (d.crop || []).map(e => ({ a: dv(e.crop), amt: e.amt, s: J(e.kg ? nf(e.kg) + ' kilo' : '', e.rate ? Rs(e.rate) + ' / kilo' : '', dv(e.season), dv(e.when)) })));
  put('Pashupalan', t.live, (d.live || []).map(e => ({ a: J(dv(e.kind), dv(e.breed)), amt: e.amt, s: e.milk ? nf(e.milk) + ' litre' : '' })));
  put('Baans ki bikri', t.bsale, []); put('Aam ki bikri', t.msale, []);
  return o;
}
const aayS = (x, id) => { const G = aayG(x, id), t = G.reduce((a, g) => a + g[1], 0); return sec('Aay kis kis se hui', 'Har srot ke neeche uski alag entry. Data: patch sheet ke Total Income aur Intercropping tab.', G.map((g, i) => grp('ay' + i, g[0], g[1], t, g[2].map(e => [e.a, Rs(e.amt), e.s]), g[3])).join('')); };
function khS(x, k) {
  const L = x.exp[k.id] || [], t = sum(L, 'amt'), byT = L.some(e => e.type);
  return big(`Kharch: ${Rs(t || k.exp)}`, 'Shuruaat se ab tak') + sec('Kharch kis kis me hua', 'Har cheez ka alag kharch. Kisan ka hissa uske acre ke hisaab se banta hai. Data: Beneficiary Expenses tab.', grpBy(L, e => byT ? e.type || 'Anya' : e.cat, e => e.amt).map(([g, o], i) => grp('kh' + i, byT ? TYPE[g] || dv(g) : cat(g), o.v, t, o.r.sort((a, b) => b.amt - a.amt).map(e => [item(e.item), Rs(e.amt), J(byT && e.cat ? cat(e.cat) : '', e.rate ? Rs(e.rate) + ' / acre' : '', dv(e.when))]))).join('') + (L.length && k.exp && Math.abs(k.exp - t) > 1 ? `<p class="s">Sheet me likha kul jod ${Rs(k.exp)} hai. Upar har entry ka asli jod hai.</p>` : '')) + (L.length ? '' : `<p class="s">Is patch ki sheet me kisan-wise kharch ki entry nahi hai. Patch ka poora kharch Expenses me dekhein.</p>`);
}
function kpage() {
  const [c, id] = S.k.split('|'), p = P.find(p => p.c === c), k = p && kisans(p).find(k => k.id === id); if (!k) { S.k = ''; return V.home(); }
  const t = gv('kt', 'Saar'), x = sheetOf(c), M = rows('members').filter(r => r[0] === c && r[1] === id), mob = (M.find(r => r[13]) || [])[13];
  const wait = f => x ? f() : failed('px:' + c), PL = plants(x, id), now = PL.filter(a => a.now != null);
  const T = {
    Saar: () => st([['Zameen', k.ac ? k.ac + ' acre' : '—'], ['Paudhe lage', x ? nf(sum(PL, 'n')) : '…'], ['Zinda', now.length ? Math.round(Math.max(0, Math.min(100, pct(sum(now, a => (a.tot || a.n) - a.dead), sum(now, a => a.tot || a.n))))) + '%' : '—'], ['Ab tak ki aay', Rs(k.inc)], ['Kul kharch', Rs(x && x.exp[id] ? sum(x.exp[id], 'amt') : k.exp)], ['RG', kval(k, 'RG')]]) + sec('Aur jaankari', '', kv([['Sampatti (EFF)', Rs(k.as)], ['Sampatti (sarkar)', Rs(k.gov)], ['Sadasya', M.length || '—']])) + (mob ? `<a class="btn" href="tel:${esc(mob.replace(/[^\d+]/g, ''))}">Phone karein: ${nm(mob)}</a>` : ''),
    Paudhe: () => wait(() => Object.keys(PLN).map(q => { const L = PL.filter(a => a.kind === q); return L.length ? sec(PLN[q], 'Kab kitne lage, aur sabse naye survey me kitne zinda. Data: patch sheet ka Plantations tab.', L.map(a => { const T = a.tot || a.n; return li(a.name ? dv(a.name) : PLN[q], J(a.yr ? dv(a.yr) : '', `Lage ${nf(a.n)}`, a.now != null ? `mare ${nf(a.dead)}` : '', a.now != null ? `abhi ${nf(a.now)}` : 'survey nahi bhara', a.dt ? dv(a.dt) : ''), a.now != null ? `<b>${Math.round(Math.max(0, Math.min(100, pct(T - a.dead, T))))}%</b>` : ''); }).join('')) : ''; }).join('') + ((x.plant[id] || []).some(a => a.kind === 'variety') ? sec('Aam ki kismein', 'Data: patch sheet ka Plantations tab.', x.plant[id].filter(a => a.kind === 'variety').map(a => li(dv(a.name), a.yr ? dv(a.yr) : '', `<b>${nf(a.n)}</b>`)).join('')) : '') + (PL.length ? '' : '<section class="card"><p class="s">Patch sheet me is kisan ke paudhe nahi bhare hain.</p></section>') + sec('Antraphsal', 'Kaun si fasal, kitni upaj aur aay. Data: patch sheet ka Intercropping tab.', (x.crop[id] || []).map(e => li(dv(e.crop), e.sown ? J('Boyi hui', e.acre ? e.acre + ' acre' : '', dv(e.season)) : J(nf(e.kg) + ' kilo', dv(e.season), dv(e.when)), e.sown ? '' : `<b>${Rs(e.amt)}</b>`)).join('')) + ((x.cattle[id] || []).length ? sec('Pashu', 'Data: patch sheet ka Livestock tab.', x.cattle[id].map(e => li(J(dv(e.kind), dv(e.role)), J(dv(e.breed), dv(e.dt), dv(e.st)), e.ins ? tg(/^y|हाँ/i.test(e.ins) ? 'Beema hai' : 'Beema nahi', /^y|हाँ/i.test(e.ins) ? '' : 'w') : '')).join('')) : '')),
    Aay: () => wait(() => big(`Aay: ${Rs((x.tot[id] || {}).total || k.inc)}`, 'Shuruaat se ab tak') + aayS(x, id)),
    Kharch: () => wait(() => khS(x, k)),
    RG: () => { const R = rgAll(); if (!R) return loading(); const L = rgOf(k, R), N = R.filter(f => f.patch === c); return L.length ? st([['RG diya', Rs(sum(L, 'given'))], ['RG wapas', Rs(sum(L, 'returned'))], ['Bakaya', Rs(sum(L, 'balance'))], ['Maaf kiya gaya', Rs(sum(L, 'writeoff'))]]) + L.map(f => sec('FY ' + FY[f.y], 'Kis kaam ke liye kitna diya aur kitna wapas aaya. Data: RG sheet.', f.acts.map(a => li(dv(a[0]), `Diya ${Rs(a[1])}` + '<span class="dot"> · </span>' + `wapas ${Rs(a[2])}`, a[1] - a[2] > 0 ? tg(Rs(a[1] - a[2]) + ' baaki', 'w') : tg('Poora wapas'))).join(''))).join('') + wapsi(c, L.map(f => f.farmer)) : sec('RG', '', `<p class="s">RG sheet me is naam se hisaab nahi mila.</p>${N.length ? `<p class="s">Is patch ke RG me ye naam hain: ${nm([...new Set(N.map(f => f.farmer))].join(', '))}</p>` : ''}`); },
    Parivar: () => sec('Ghar ke sadasya', 'Naam, rishta, umar, padhai aur kaam. Data: Beneficiary details.', M.map(r => li(nm(r[3]), J(r[5] === 'Male' ? 'Purush' : r[5] === 'Female' ? 'Mahila' : '', r[6] != null && r[6] !== '' ? r[6] + ' saal' : '', own(EDU, r[7]), own(OCC, r[8]), r[10] === 'Yes' ? 'Palayan karte hain' : '', r[10] === 'Yes' ? dv(r[11]) : ''), r[4] ? tg(own(REL, r[4])) : '')).join('')) + (M.length && M.some(r => !r[4]) ? '<p class="s">Jinka rishta nahi dikh raha, unka sheet me nahi bhara hai.</p>' : '')
  };
  return `<button class="back" data-kb>‹ Wapas</button><section class="hero"><h2>${nm(k.n)}</h2><p>${J(nm(k.id), 'Patch ' + esc(c), k.ac ? k.ac + ' acre' : '')}</p></section>${seg1('kt', Object.keys(T))}${T[t]()}`;
}
/* RG ki wapsi: kab kitna aaya (receipt register) */
function receipts(l) {
  const d = rgSheets(); if (!d) return null; const o = [];
  Object.keys(FY).forEach(y => { const v = ((d.sheets || {})['receipts_' + y] || {}).values || [], hi = v.findIndex(r => r.some(c => /^patch\s*name/i.test(c || ''))); if (hi < 0) return;
    const h = v[hi].map(x => String(x || '').trim()), g = rx => h.findIndex(x => rx.test(x)), a = { p: g(/^patch/i), n: g(/farmers?\s*name/i), m: g(/^(amt|amount)/i), d: g(/date/i), c: g(/^category/i) };
    v.slice(hi + 1).forEach(r => { const amt = num(r[a.m]); if (!amt || !l.some(p => p.rx.test(String(r[a.p] || '').toUpperCase()))) return; o.push({ y, p: r[a.p], n: r[a.n] || '', amt, d: r[a.d] || '', c: a.c < 0 ? '' : r[a.c] || '' }); }); });
  return o;
}
const dkey = d => { let m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/.exec(d.trim()); if (m) return (m[3].length < 3 ? '20' : '') + m[3] + m[2].padStart(2, '0') + m[1].padStart(2, '0'); m = /^(\d{1,2})[- ]([A-Za-z]{3})[a-z]*[- ,]+(\d{2,4})$/.exec(d.trim()); return m ? (m[3].length < 3 ? '20' : '') + m[3] + String(MO.indexOf(m[2][0].toUpperCase() + m[2].slice(1).toLowerCase()) + 1).padStart(2, '0') + m[1].padStart(2, '0') : ''; };
const recS = (id, L, who) => long(id, L.sort((a, b) => dkey(b.d) < dkey(a.d) ? -1 : 1), r => li(who ? nm(r.n) : dv(r.d), J(who ? nm(r.p) : '', who ? dv(r.d) : '', dv(r.c)), `<b>${Rs(r.amt)}</b>`), 10);
function wapsi(c, names) { const p = P.find(p => p.c === c), R = receipts([p]); if (!R) return ERR.rg ? '' : loading(); const L = R.filter(r => names.some(n => sameN(r.n, n))); return L.length ? sec('Kab kitna wapas aaya', 'Tareekh aur raashi. Data: RG sheet ka receipt register.', recS('rk', L)) : ''; }

/* ---------- Shikra ---------- */
const shk = (l, p) => { const t = today(); return inP('shikra', l).filter(r => !p || (r[5] || '0') <= p.e && (r[6] || '9') >= p.s).map(r => ({ p: r[0], task: r[1], list: r[2], who: r[3], st: r[4], e: r[6], t: num(r[7]), d: num(r[8]), over: !closed(r[4]) && r[6] && r[6] < t, days: r[6] ? Math.round((Date.parse(t) - Date.parse(r[6])) / 864e5) : 0 })).sort((a, b) => (b.over ? 1 : 0) - (a.over ? 1 : 0) || (b.over ? b.days - a.days : (a.e || '9') < (b.e || '9') ? -1 : 1)); };
const STT = { 'खुला': 'Shuru nahi hua', 'प्रगति पर': 'Chalu', 'समीक्षा में': 'Jaanch me' };
const task = t => `<div class="li" style="display:grid;gap:6px"><div class="row"><span class="x"><b>${dv(t.task)}</b><br><span class="s">${J('Patch ' + esc(t.p), nm(t.who), t.e ? `${dt(t.e)} tak` : '')}</span></span>${t.over ? tg(t.days + ' din deri', 'b') : tg(STT[t.st] || dv(t.st))}</div>${t.t ? `<div class="row"><div class="bar x"><i style="width:${Math.min(100, pct(t.d, t.t))}%"></i></div><span class="s">${nf(t.d)} / ${nf(t.t)}</span></div>` : ''}</div>`;
const issR = l => rows('issues').filter(r => r[6] === 'खुला' && (/सभी/.test(r[3]) && ROLE === 'all' && !FX.patch && !FX.cluster || l.some(p => p.rx.test(r[3] || '')))).sort((a, b) => a[0] < b[0] ? 1 : -1);
const issS = (id, l) => { const L = issR(l); return L.length ? sec('Khule mudde', 'Jo dikkat abhi band nahi hui. Data: Issues tab.', long(id, L, r => li(dv(r[4]), J(/सभी/.test(r[3]) ? 'Sabhi patch' : 'Patch ' + esc(r[3]), dt(r[0]))), 5)) : ''; };
const dayR = (id, L, one) => long(id, L, r => `<div class="li day"><div class="row"><b class="x">${dt(r.d)}</b><span class="s">${J(one ? '' : 'Patch ' + esc(r.patch), nm(r.rep))}</span></div>${segs(r.main).map(x => `<p>${dv(x)}</p>`).join('') || '<p class="s">Kaam nahi likha.</p>'}${r.iss.trim() ? `<p class="bd">Dikkat: ${dv(r.iss)}</p>` : ''}${r.plan.trim() ? `<p class="s">Agla plan: ${dv(r.plan)}</p>` : ''}</div>`, 6);

/* ---------- screens ---------- */
const V = {
  home() {
    A = haal(); const L = P, n = A ? A.due.length + A.filled.length : 0, y = A ? A.filled.length : 0, due = A ? A.due : [], tk = shk(L).filter(t => t.over || t.e >= today()), late = tk.filter(t => t.over);
    const hero = !A ? big(`Namaste ${nm(first)} ji`, 'Report ki haalat aa rahi hai…') : ROLE === 'cap'
      ? `<section class="hero"><h2>Namaste ${nm(first)} ji</h2><p>${due.length ? `Patch ${esc(due.join(', '))}: ${dinNaam(A)} ki report nahi aayi.` : `${dinNaam(A)} ki report aa gayi.`}</p></section>`
      : `<section class="hero"><h2>${dinNaam(A)} ki report: ${n} me se ${y} patch ki aayi</h2><div class="bar" style="background:#ffffff30"><i style="width:${pct(y, n)}%;background:#8fd14f"></i></div><p>WhatsApp ki report agli subah padhi jaati hai, isliye yahan aakhri padhe gaye din ki ginti hai.</p></section>`;
    const cs = [...new Set(L.map(p => p.k))];
    const rep = !A || ROLE === 'cap' ? '' : ROLE === 'inc' && cs.length < 2 ? (due.length ? sec('In patch ki report nahi aayi', 'Jis din ki ginti upar hai, usi din ke.', L.filter(p => due.includes(p.c)).map(pr).join('')) : '')
      : sec('Cluster ke hisaab se', 'Kitne patch ki report aayi, aur kiski nahi aayi.', cs.map(k => { const a = L.filter(p => p.k === k && pata(p.c)), g = a.filter(p => ok(p.c)).length, z = a.filter(p => !ok(p.c)); return `<div class="li" style="display:grid;gap:6px"><div class="row"><b class="x">${cl(k)}</b><b>${g} / ${a.length}</b></div><div class="bar"><i style="width:${pct(g, a.length)}%"></i></div>${z.length ? `<div class="mini">${z.map(p => `<button data-p="${esc(p.c)}">${esc(p.c)}</button>`).join('')}</div>` : ''}</div>`; }).join(''));
    const last = ROLE === 'cap' ? evening(L, { s: '2000', e: '3000' }) : [];
    return hero + (ROLE === 'cap' ? `<section class="card"><h3>Mere patch</h3>${L.map(pr).join('')}</section>` : rep)
      + (tk.length ? sec(late.length ? `Deri wale kaam (${late.length})` : 'Chalu kaam', 'Shikra ke kaam jinki tareekh nikal gayi ya aage hai. Data: Shikra tasks tab.', long('ht', late.length ? late : tk, task, 5)) : '')
      + (last.length ? sec('Pichhli reports', 'WhatsApp se aayi shaam ki report. Data: Daily data tab.', dayR('hd', last, L.length < 2)) : '') + issS('hi', L);
  },
  kis() { return `<h2>Mere kisan</h2>${seg('kw', KW)}${P.map(p => `<section class="card"><h3>Patch ${esc(p.c)}</h3>${klist(p, 'kw')}</section>`).join('')}`; },
  num() { return `<h2>Mukhya ginti</h2>${fbar()}${M.dash[3]()}`; },
  patch() {
    A = haal();
    if (P.length === 1 && ROLE === 'cap') S.p = P[0].c;
    const p = S.p && P.find(p => p.c === S.p);
    if (!p) return `<h2>${ROLE === 'cap' ? 'Mere patch' : 'Patch'}</h2>${P.length > 6 ? `<input id="q" type="search" aria-label="Patch khojein" placeholder="Patch, cluster ya gaon khojein" value="${esc(S.q)}">` : ''}<section class="card" id="pl">${plist()}</section>`;
    const t = gv('pt', 'Saar'), l = [p], sv = surv(l).all, R = evening(l, { s: '2000', e: '3000' });
    const T = {
      Saar: () => st([['Acre zameen', p.ac], ['Kisan parivar', nf(p.hh)], ['Paudhe lage', nf(p.pl)], ['Zinda paudhe', sv ? Math.round(sv.v) + '%' : '—'], ['Kisano ki aay', lk(p.inc)], ['Kul kharch', lk(p.exp)]]) + mix(l) + survS(l) + paani(l) + sec('Patch ki jaankari', '', kv([['Gaon', nm(p.vil)], ['Donor', nm(p.donor)], ['Shuruaat', esc(p.yr)], ['Labharthi', nf(p.ben)]])),
      Kisan: () => `<section class="card"><h3>Kisan-wise</h3>${seg('kw', KW)}${klist(p, 'kw')}</section>`,
      Aay: () => M.inc[3](l), Kharch: () => M.exp[3](l),
      Kaam: () => sec('Shikra ke kaam', 'Data: Shikra tasks tab.', long('pk', shk(l).filter(t => !closed(t.st)), task, 10)) + issS('pi', l) + sec('Pichhli reports', 'WhatsApp se aayi shaam ki report. Data: Daily data tab.', dayR('pd', R, 1))
    };
    return `${P.length === 1 ? '' : `<button class="back" data-back>‹ ${ROLE === 'cap' ? 'Mere patch' : 'Sabhi patch'}</button>`}<section class="hero"><h2>${nm(p.c)}, ${cl(p.k)}</h2><p>${A && pata(p.c) ? `${dinNaam(A)} ki report ${ok(p.c) ? 'aa gayi' : 'nahi aayi'}.` : nm(p.vil)}</p></section>${seg1('pt', Object.keys(T))}<div class="two"><button class="btn" data-mapp="${esc(p.c)}">Map par dekhein</button><a class="btn" href="${AUTH.root}map/3d.html?p=${esc(p.c)}">3D view</a></div>${T[t]()}`;
  },
  map() { return `<iframe class="fr" title="Map" data-notr src="${AUTH.root}map/index.html${S.mp ? '?patch=' + encodeURIComponent(S.mp) : ''}"></iframe>`; },
  all() {
    if (S.m) return FRM[S.m] ? `<button class="back pad" data-mb>‹ Sab hisse</button><iframe class="fr" title="${M[S.m][0]}" data-notr src="${AUTH.root}${FRM[S.m]}"></iframe>` : `<button class="back" data-mb>‹ Sab hisse</button><h2>${M[S.m][0]}</h2>${S.m === 'sheet' ? '' : fbar(S.m)}${M[S.m][3]()}`;
    return `<h2>Sab hisse</h2><div class="two">${vis().map(k => `<button class="st mod" data-mod="${k}"><span class="av">${ic(M[k][2])}</span><b>${M[k][0]}</b><span class="s">${M[k][1]}</span></button>`).join('')}</div>${ME.all ? '<button class="btn" data-log>Kaun kab aaya</button>' : ''}`;
  }
};
const acr = v => { const x = String(v).match(/^0?(\d+)-([A-Z][a-z]{2})-\d{4}$/), i = x ? 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(x[2]) / 3 + 1 : 0; return i ? x[1] + '-' + i : v; };      // sheet ne "7-8" ko tareekh bana diya ho
const FRM = { nbl: 'nbl/index.html', pc: 'pcost/index.html' };
const plist = () => { const q = S.q.toLowerCase().trim(), l = P.filter(p => (p.c + ' ' + cl(p.k) + ' ' + p.k + ' ' + p.vil + ' ' + p.donor).toLowerCase().includes(q)); return l.map(pr).join('') || '<p class="s">Is naam ka koi patch nahi mila.</p>'; };
const WAT = [['Pond', 'Talab'], ['Well', 'Kuan'], ['Borewell', 'Borewell'], ['Drip set', 'Drip set'], ['Sprinkler set', 'Sprinkler'], ['Water pump (incl. solar)', 'Pump (solar sahit)'], ['Earthen bund', 'Med'], ['Vermi bed', 'Vermi bed']];
const paani = l => sec('Assets', 'Paani ke saadhan aur vermi bed. Data: Patch and Donor tab.', kv(WAT.map(w => [w[1], sum(l, p => p.n(w[0]))]).filter(a => a[1]).map(a => [a[0], nf(a[1])])) + (sum(l, p => p.n('Water storage (litre)')) ? kv([['Paani rakhne ki jagah', nf(sum(l, p => p.n('Water storage (litre)'))) + ' litre']]) : ''));
const SRC = [['Govt schemes (Convergence)', 'Sarkari yojna'], ['Intercrop / mixed farming', 'Antraphsal'], ['Livestock (milk, dung, urine)', 'Pashupalan'], ['Bamboo sales', 'Baans ki bikri'], ['Mango / horticulture sales', 'Aam ki bikri']];
const KEY10 = [['Jeevamrit', /जीवामृत|जीवमृत|जीवा/], ['Sinchai', /सिंचाई|सिचाई|पानी डाल|पानी डल|पानी दिया/], ['Vermi', /वर्मी|केंचु/], ['Pipe', /पाइप|पाईप|लेटरल|ड्रिप/], ['Dawa', /दवा|स्प्रे|नीमास्त्र|नीम|दसपर्णी|छिड़काव/], ['Fencing', /फेंसिंग|फैंसिंग|पोल|तार/], ['Thala', /थाला/], ['Pashu beema', /बीमा/], ['Geo tag', /जियो ?टैग|जिओ ?टैग|geo ?tag/i], ['Nigrani', /निगरानी|निरीक्षण|विजिट|देखरेख|भ्रमण/]];
const byCl = (l, k) => [...new Set(l.map(p => p.k))].map(c => [cl(c), sum(l.filter(p => p.k === c), k)]).sort((a, b) => b[1] - a[1]);
const none = '<section class="card"><p class="s">Is chunav me koi patch nahi hai. "Chunav badlein" se badlein.</p></section>';
const age = a => a == null || a === '' ? 'Nahi likha' : a < 18 ? '0 se 17 saal' : a < 36 ? '18 se 35 saal' : a < 61 ? '36 se 60 saal' : '60 se upar';
const cnt = (l, f) => Object.entries(l.reduce((m, r) => { const k = f(r) || 'Nahi likha'; m[k] = (m[k] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]);
const M = {
  dash: ['Dashboard', 'Poora saar ek jagah', 'num', () => {
    const l = sel(); if (!l.length) return none; const sv = surv(l).all, inc = sum(l, 'inc'), exp = sum(l, 'exp'), as = sum(l, 'as'), ac = sum(l, 'ac') || 1, hh = sum(l, 'hh') || 1, dn = [...new Set(l.flatMap(p => p.donors))].filter(d => !FX.donor || d === FX.donor);
    return st([['Patch', l.length], ['Acre zameen', sum(l, 'ac').toLocaleString('en-IN', { maximumFractionDigits: 1 })], ['Kisan parivar', nf(sum(l, 'hh'))], ['Labharthi', nf(sum(l, 'ben'))], ['Kul paudhe', nf(sum(l, 'pl'))], ['Zinda paudhe', sv ? Math.round(sv.v) + '%' : '—'], ['Kisano ki aay', lk(inc)], ['Kul kharch', lk(exp)]])
      + mix(l) + survS(l) + sec('Aay aur kharch', 'Shuruaat se ab tak. Data: Patch and Donor tab.', kv([['Kisano ki aay', lk(inc)], ['Kul kharch', lk(exp)], ['Bani sampatti', lk(as)], ['Har ₹100 kharch par aay aur sampatti', Rs(pct(inc + as, exp))], ['Kharch prati acre', Rs(exp / ac)], ['Aay prati parivar', Rs(inc / hh)]]))
      + paani(l) + (l.length > 1 ? sec('Cluster-wise zameen', 'Acre. Data: Patch and Donor tab.', bars(byCl(l, 'ac'), v => v.toFixed(1))) + sec('Donor-wise zameen', 'Acre. Ek patch kai donor ka ho sakta hai.', bars(dn.map(d => [nm(d), sum(l.filter(p => p.donors.includes(d)), 'ac')]).sort((a, b) => b[1] - a[1]), v => v.toFixed(1))) : '');
  }],
  shikra: ['Shikra tasks', 'Kaam, target aur deri', 'rep', () => {
    const L = shk(sel(), per()), g = { sab: L, deri: L.filter(t => t.over), chalu: L.filter(t => !t.over && !closed(t.st)), pura: L.filter(t => t.t > 0 && t.d >= t.t) }, v = gv('sk', 'sab');
    return st([['Kul kaam', L.length], ['Deri wale', g.deri.length], ['Samay par', g.chalu.length], ['Target poora', g.pura.length]]) + seg('sk', [['sab', 'Sabhi'], ['deri', 'Deri'], ['chalu', 'Samay par'], ['pura', 'Target poora']]) + `<section class="card">${long('sk-' + v, g[v], task, 20) || '<p class="s">Is chunav me koi kaam nahi.</p>'}</section>`;
  }],
  month: ['Monthly report', 'Mahine ka kaam aur dikkat', 'rep', () => {
    const l = sel(), p = per(); if (!months(p)) return loading(); const R = evening(l, p), Am = rows('activitymap'), act = Am.filter(r => r[0] && r[1] && r[2]).map(r => ({ t: r[0], n: r[1], rx: RX(r[2]) })).filter(a => a.rx), ch = Am.filter(r => r[4] && r[5]).map(r => ({ n: r[4], rx: RX(r[5]) })).filter(a => a.rx), T = {}, C = {}, act0 = new Set();
    R.forEach(r => { const ids = l.filter(x => x.rx.test(r.patch)).map(x => x.c); ids.forEach(i => act0.add(i)); segs(r.main).forEach(s => { const a = act.find(a => a.rx.test(s)); if (a && !a.t.startsWith('—')) ids.forEach(i => ((T[a.t] = T[a.t] || {})[a.n] = T[a.t][a.n] || new Set()).add(i)); }); segs(r.iss).forEach(s => { const c = ch.find(c => c.rx.test(s)); if (c) ids.forEach(i => (C[c.n] = C[c.n] || new Set()).add(i)); }); });
    const sk = shk(l, p);
    return st([['Patch se report', act0.size + ' / ' + l.length], ['Shaam ki reports', nf(R.length)], ['Shikra ke kaam', sk.length], ['Target poora', sk.filter(t => t.t > 0 && t.d >= t.t).length]])
      + Object.entries(T).map(([t, o], i) => sec(dv(t), 'Kitne patch me ye kaam hua. WhatsApp ki reports se.', long('mt' + i, Object.entries(o).sort((a, b) => b[1].size - a[1].size), ([n, s]) => li(dv(n), nm([...s].sort().join(', ')), tg(s.size + ' patch')), 8))).join('')
      + sec('Dikkatein', 'Kitne patch me ye dikkat aayi.', long('mc', Object.entries(C).sort((a, b) => b[1].size - a[1].size), ([n, s]) => li(dv(n), nm([...s].sort().join(', ')), tg(s.size + ' patch', 'w')), 8))
      + '<button class="btn go" data-desk="monthly">Poori monthly report (Word, PDF)</button><p class="s">Donor ko bhejne wali poori report computer wale roop me khulegi.</p>';
  }],
  rep: ['Report', 'Patch-wise shaam ki report', 'rep', () => {
    A = haal(); const l = sel(), p = per(); if (!months(p)) return loading(); const R = evening(l, p);
    return st([['Shaam ki reports', nf(R.length)], ['Patch se report', l.filter(x => R.some(r => x.rx.test(r.patch))).length + ' / ' + l.length]]) + (A ? `<p class="s">Hara ya peela nishaan: ${dinNaam(A)} ki report.</p>` : '') + long('rp', l, x => { const Q = R.filter(r => x.rx.test(r.patch)), txt = Q.map(r => r.main).join(' ; '), z = Q.length ? KEY10.filter(k => !(k[0] === 'Pashu beema' && !x.donors.some(d => d === 'LTM' || d === 'BGM')) && !k[1].test(txt)) : [];
      return `<details class="card" data-rd="${esc(x.c)}" ${S.g['rd' + x.c] ? 'open' : ''}><summary class="row"><span class="code ${pata(x.c) && !ok(x.c) ? 'w' : ''}">${esc(x.c)}</span><span class="x"><b>${cl(x.k)}</b><br><span class="s">${Q.length ? `${Q.length} report` : 'Koi report nahi'}</span></span>${repTag(x.c)}</summary>${S.g['rd' + x.c] || l.length === 1 ? (z.length ? `<p class="s">Report me nahi aaya: ${z.map(k => `<span>${k[0]}</span>`).join(', ')}</p>` : '') + dayR('rd-' + x.c, Q, 1) : ''}</details>`; }, 60);
  }],
  inc: ['Income', 'Kisano ki aay', 'num', L => {
    const l = L || sel(); if (!l.length) return none; const t = sum(l, 'inc'), cv = inP('conv', l), hh = sum(l, 'hh') || 1, one = l.length === 1 && l[0], CV = [['SBM', 2], ['MNREGA', 3], ['Horticulture', 4]].map(c => [c[0], cv.reduce((a, r) => a + num(r[c[1]]), 0)]);
    const G = SRC.map(s => [s[1], sum(l, p => p.n(s[0]))]).filter(a => a[1]);
    return big(lk(t), 'Kisano ki kul aay, shuruaat se ab tak') + st([['Prati parivar', Rs(t / hh)], ['Prati acre', Rs(t / (sum(l, 'ac') || 1))], one ? ['Kisan', kisans(one).length] : ['Aay shuru hui', l.filter(p => p.inc > 0).length + ' patch'], ['Aay + sampatti', lk(t + sum(l, 'as'))]])
      + sec('Aay ke srot', 'Data: Patch and Donor tab.', G.length ? bars(G, Rs) : '') + (CV.some(c => c[1]) ? sec('Sarkari yojna ka byora', 'Har patch sheet ke Total Income tab se.', bars(CV.filter(c => c[1]), Rs)) : '')
      + (one ? sec('Kisan-wise aay', 'Kisan par dabayein, har entry khulegi. Data: patch sheet.', kisans(one).sort((a, b) => b.inc - a.inc).map(k => krow(k, 'Aay')).join('')) : sec('Patch-wise aay', 'Patch par dabayein.', long('ip', [...l].sort((a, b) => b.inc - a.inc), p => `<button class="row li" data-p="${esc(p.c)}" data-pt="Aay"><span class="x"><b>${nm(p.c)}</b><br><span class="s">${Rs(p.inc / (p.hh || 1))} / parivar</span></span><b>${Rs(p.inc)}</b><span class="s" aria-hidden="true">›</span></button>`, 12)));
  }],
  exp: ['Expenses', 'Patch ka kharch', 'num', L => {
    const l = L || sel(); if (!l.length) return none; const R = inP('expenses', l).map(r => ({ p: r[0], y: r[1], cat: r[2], item: r[3], type: r[4], amt: num(r[5]), when: r[6] })), t = sum(R, 'amt'), sh = sum(l, 'exp'), one = l.length === 1 && l[0], w = gv('ex', 'Prakaar');
    if (!R.length) return `<section class="card"><p class="s">In patch ki kharch ki entry nahi mili.</p></section>`;
    const key = { Prakaar: e => e.type, Kaam: e => e.cat, Saal: e => e.y }[w], lab = { Prakaar: g => TYPE[g] || dv(g), Kaam: cat, Saal: fyL }[w];
    return big(lk(t), 'Kul kharch, shuruaat se ab tak') + st([['Prati acre', Rs(t / (sum(l, 'ac') || 1))], ['Prati parivar', Rs(t / (sum(l, 'hh') || 1))]])
      + seg1('ex', ['Prakaar', 'Kaam', 'Saal']) + sec('Kharch kis kis me hua', 'Har entry alag. Data: patch sheet ka Expenses tab, roz subah taaza hota hai.', grpBy(R, key, e => e.amt).map(([g, o], i) => grp('eg' + w + i, lab(g), o.v, t, o.r.sort((a, b) => b.amt - a.amt).map(e => [item(e.item), Rs(e.amt), J(one ? '' : 'Patch ' + esc(e.p), w === 'Kaam' ? '' : cat(e.cat), w === 'Saal' ? '' : fyL(e.y), dv(e.when))]))).join('') + (Math.abs(t - sh) > 1000 ? `<p class="s">Sheet me likha kul jod ${Rs(sh)} hai. Upar har entry ka asli jod hai.</p>` : ''))
      + (one ? sec('Kisan-wise kharch', 'Kisan par dabayein, har entry khulegi.', kisans(one).sort((a, b) => b.exp - a.exp).map(k => krow(k, 'Kharch')).join('')) : sec('Patch-wise kharch', 'Patch par dabayein.', long('ep', grpBy(R, e => e.p, e => e.amt), ([c, o]) => `<button class="row li" data-p="${esc(c)}" data-pt="Kharch"><span class="x"><b>${nm(c)}</b><br><span class="s">${Rs(o.v / ((P.find(p => p.c === c) || {}).ac || 1))} / acre</span></span><b>${Rs(o.v)}</b><span class="s" aria-hidden="true">›</span></button>`, 12)));
  }],
  ben: ['Beneficiaries', 'Kisan parivar aur sadasya', 'patch', () => {
    const l = sel(); if (!l.length) return none; const K = l.flatMap(kisans), Mb = inP('members', l), p100 = v => nf(v), w = gv('bw', 'Paudhe'), one = l.length === 1;
    return st([['Parivar', nf(K.length)], ['Sadasya', nf(Mb.length)], ['Mahila', nf(Mb.filter(r => r[5] === 'Female').length)], ['Purush', nf(Mb.filter(r => r[5] === 'Male').length)], ['18 saal se kam', nf(Mb.filter(r => r[6] != null && r[6] !== '' && r[6] < 18).length)], ['Palayan karte hain', nf(Mb.filter(r => r[10] === 'Yes').length)]])
      + sec('Umar', 'Data: Beneficiary details.', bars(cnt(Mb, r => age(r[6])), p100)) + sec('Shiksha', 'Data: Beneficiary details.', bars(cnt(Mb, r => own(EDU, r[7])), p100)) + sec('Kaam', 'Data: Beneficiary details.', bars(cnt(Mb, r => own(OCC, r[8])), p100))
      + sec('Kisan-wise', 'Kisan par dabayein, unka poora hisaab khulega.', `<input id="kq" type="search" aria-label="Kisan khojein" placeholder="Kisan ka naam ya ID khojein" value="${esc(S.kq || '')}"><div id="kl">${kfind(K)}</div>`);
  }],
  sheet: ['Patch sheet', 'Patch ki Google Sheet ke tab', 'rep', () => {
    const c = (P.find(p => p.c === FX.patch) || P[0] || {}).c; if (!c) return none;
    const pick = P.length > 1 ? `<label for="sp">Patch<select id="sp">${P.map(p => `<option ${p.c === c ? 'selected' : ''}>${esc(p.c)}</option>`).join('')}</select></label>` : '', d = rawOf(c); if (!d) return pick + failed('raw:' + c);
    const T = d.tabs.filter(t => !t.hidden && t.rows.length), t = T.find(t => t.name === gv('sh')) || T[0]; if (!t) return pick + none;
    const n = S.more.sh || 60, wd = Math.max(...t.rows.map(r => r.length));
    return pick + `<div class="chips tabs" role="group" data-notr>${T.map(x => `<button data-g="sh" data-v="${esc(x.name)}" aria-pressed="${x === t}">${esc(x.name.trim())}</button>`).join('')}</div><section class="card"><div class="tb" tabindex="0" role="region" aria-label="Sheet"><table data-notr>${t.rows.slice(0, n).map(r => `<tr>${Array.from({ length: wd }, (_, i) => `<td>${esc(r[i])}</td>`).join('')}</tr>`).join('')}</table></div>${t.rows.length > n ? `<button class="btn" data-more="sh" data-n="${n + 150}">Aur dikhayein (${t.rows.length - n})</button>` : ''}</section><p class="s">Sheet jaisi hai waisi. Daayein-baayein sarka kar dekhein.</p>`;
  }],
  out: ['Outreach', 'Nayi zameen aur kisan', 'map', () => { const p = per(), L = rows('outreach').filter(r => r[0] >= p.s && r[0] <= p.e).sort((a, b) => a[0] < b[0] ? 1 : -1); return st([['Update', L.length], ['Gaon', new Set(L.map(r => r[2]).filter(Boolean)).size], ['Zameen ki baat', L.reduce((a, r) => a + num(acr(r[4])), 0).toLocaleString('en-IN') + ' acre'], ['Pakka ya taiyar', L.filter(r => /तैयार|पक्का/.test(r[7] || '')).length]]) + sec('Taaza update', 'Outreach team ki report. Data: Outreach tab.', long('ot', L, r => li(dv(r[6]), J(dt(r[0]), dv(r[2]), dv(r[3]), r[4] ? esc(acr(r[4])) + ' acre' : '', dv(r[1])), r[7] ? tg(dv(r[7])) : ''), 20) || '<p class="s">Is samay me koi update nahi.</p>'); }],
  rg: ['RG', 'Kisano ko diya aur wapas aaya', 'num', () => {
    const R0 = rgAll(); if (!R0) return loading('RG ka hisaab aa raha hai…'); const l = sel(), cs = new Set(l.map(p => p.c)), y = gv('rg', 'sab'), R = R0.filter(f => cs.has(f.patch) && (y === 'sab' || f.y === y)), rc = receipts(l), g = sum(R, 'given'), by = {};
    R.forEach(f => f.acts.forEach(a => { const o = by[a[0]] = by[a[0]] || [0, 0]; o[0] += a[1]; o[1] += a[2]; }));
    const KF = grpBy(R, f => f.patch + '|' + f.farmer, f => f.balance), fund = ((((GOT.rg || {}).sheets || {}).fund || {}).values || []), fh = fund.findIndex(r => /financial year/i.test(r[0] || ''));
    return seg('rg', [['sab', 'Sabhi saal']].concat(Object.entries(FY).map(e => [e[0], 'FY ' + e[1]]))) + st([['RG diya', lk(g)], ['RG wapas', lk(sum(R, 'returned'))], ['Bakaya', lk(sum(R, 'balance'))], ['Maaf kiya gaya', lk(sum(R, 'writeoff'))]])
      + sec('Kis kaam ke liye diya', 'Kaam ke hisaab se diya aur wapas. Data: RG sheet.', long('ra', Object.entries(by).sort((a, b) => b[1][0] - a[1][0]), ([n, a]) => `<div style="display:grid;gap:4px"><div class="row"><span class="x">${dv(n)}</span><b>${Rs(a[0])}</b></div><div class="bar"><i style="width:${Math.min(100, pct(a[1], a[0]))}%"></i></div><span class="s">Wapas ${Rs(a[1])}</span></div>`, 10))
      + (l.length > 1 ? sec('Patch-wise bakaya', 'Sabse zyada bakaya upar.', long('rb', grpBy(R, f => f.patch, f => f.balance), ([c, o]) => li(nm(c), `Diya ${Rs(sum(o.r, 'given'))}` + '<span class="dot"> · </span>' + `wapas ${Rs(sum(o.r, 'returned'))}`, `<b>${Rs(o.v)}</b>`), 10)) : '')
      + sec('Kisan-wise', 'Har kisan ko kitna diya, kitna wapas aaya. Data: RG sheet.', long('rf', KF, ([, o]) => li(nm(o.r[0].farmer), J('Patch ' + esc(o.r[0].patch), `Diya ${Rs(sum(o.r, 'given'))}`, `wapas ${Rs(sum(o.r, 'returned'))}`), o.v > 0 ? tg(Rs(o.v) + ' baaki', 'w') : tg('Poora wapas')), 15))
      + (rc ? (rc.length ? sec('Kab kitna wapas aaya', 'Tareekh aur raashi. Data: RG sheet ka receipt register.', recS('rr', rc.filter(r => y === 'sab' || r.y === y), 1)) : '') : ERR.rg ? '' : loading())
      + (ME.fund && fh >= 0 ? sec('RG fund ka khata', 'Saal ke hisaab se. Data: RG Fund Tracking.', fund.slice(fh + 1).filter(r => /^20/.test(r[0] || '')).map(r => `<div class="gp"><b>FY ${esc(r[0])}</b>${kv(fund[fh].slice(1).map((h, i) => [dv(h), r[i + 1] ? Rs(num(r[i + 1])) : '']).filter(a => a[1]))}</div>`).join('')) : '');
  }],
  nbl: ['NBL Planning', 'Patch ki yojna aur break-even', 'patch'],
  pc: ['Per-plant cost', 'Ek paudhe ka kharch', 'patch']
};
function kfind(K) { const q = (S.kq || '').toLowerCase().trim(), L = q ? K.filter(k => (k.n + ' ' + k.id + ' ' + k.p.c).toLowerCase().includes(q)) : K; return long('kf', L, k => `<button class="row li" data-k="${esc(k.p.c)}|${esc(k.id)}"><span class="x"><b>${nm(k.n)}</b><br><span class="s">${J('Patch ' + esc(k.p.c), nm(k.id), k.ac ? k.ac + ' acre' : '')}</span></span><span class="s" aria-hidden="true">›</span></button>`, 15) || '<p class="s">Is naam ka koi kisan nahi mila.</p>'; }
const vis = () => Object.keys(M).filter(k => ME.all || !['nbl', 'pc', 'out'].includes(k));
const TIME = ['shikra', 'month', 'rep', 'out'];      // baaki hisse shuruaat se ab tak ke hain
const fbar = m => { const l = [FX.patch ? 'Patch ' + esc(FX.patch) : FX.cluster ? cl(FX.cluster) : ROLE === 'cap' ? 'Mere patch' : 'Sabhi cluster', FX.donor ? nm(FX.donor) : '', FX.saal ? `Shuruaat ${esc(FX.saal)}` : '', TIME.includes(m) ? per().l : '']; return `<button class="fb row" data-flt="${m || ''}"><span class="x s">${m === 'out' ? per().l : J(...l)}</span><b>Chunav badlein</b></button>`; };
function fsheet(m) {
  const o = (l, v) => l.map(x => `<option value="${esc(x[0])}" ${x[0] === v ? 'selected' : ''}>${x[1]}</option>`).join(''), same = l => l.map(x => [x, esc(x)]), ks = [...new Set(P.map(p => p.k))], ds = [...new Set(P.flatMap(p => p.donors))].sort(), ys = [...new Set(P.map(p => p.yr).filter(Boolean))].sort(), f = (k, t, l) => `<label for="x-${k}">${t}<select id="x-${k}" data-m="${m || ''}">${o(l, FX[k])}</select></label>`;
  sheet(`<h3>Kya dekhna hai</h3>${m === 'out' ? '' : (ks.length > 1 ? f('cluster', 'Cluster', [['', 'Sabhi cluster']].concat(ks.map(k => [k, cl(k)]))) : '') + (P.length > 1 ? f('patch', 'Patch', [['', 'Sabhi patch']].concat(same(P.filter(p => !FX.cluster || p.k === FX.cluster).map(p => p.c)))) : '') + (ds.length > 1 ? f('donor', 'Donor', [['', 'Sabhi donor']].concat(same(ds))) : '') + (ys.length > 1 ? f('saal', 'Shuruaat ka saal', [['', 'Sabhi saal']].concat(same(ys))) : '')}${TIME.includes(m) ? f('samay', 'Samay', periods().map(p => [p.k, p.l])) : '<p class="s">Ye ginti shuruaat se ab tak ki hai, isliye samay ka chunav yahan nahi hai.</p>'}`);
}

/* ---------- bhasha ---------- */
const LG = [['hl', 'Hinglish'], ['en', 'English'], ['hi', 'हिंदी']];
let LN = AUTH.lang();
const TRC = {}; ['en', 'hi'].forEach(l => { try { TRC[l] = JSON.parse(localStorage.getItem(l === 'en' ? 'lpr-tr' : 'lpr-trh') || '{}') || {}; } catch (e) { TRC[l] = {}; } });
const Q = new Set(); let qt = 0;
function tx(s) { const L = LN === 'en' ? 0 : LN === 'hi' ? 1 : -1, t = s.trim(); if (L < 0 || !t) return s; let o; if (Object.hasOwn(DI, t)) o = DI[t][L]; else for (const p of PT) { const m = t.match(p[0]); if (m) { const q = p[L + 1]; o = typeof q === 'string' ? q.replace(/\$(\d)|\{(\d)\}/g, (_, a, b) => a ? m[a] : tx(m[b])) : q(...m); break; } } return o == null ? s : s.replace(t, () => o); }
function dx(s) {               // sheet ka apna text
  const t = s.trim(); if (!t || /^[\d\s.,:/%₹()+-]+$/.test(t)) return s; const de = /[ऀ-ॿ]/.test(t);
  if (LN === 'hl') return de ? HL(s) : s; if (LN === 'en' ? !de : !/[A-Za-z]{3}/.test(t.replace(/\b(EFF|MNREGA|SBM|FY|RG|LTM|BGM)\b/g, ''))) return s;
  const c = TRC[LN][t]; if (c) return s.replace(t, () => c); Q.add(t); clearTimeout(qt); qt = setTimeout(askTr, 150); return s;
}
async function askTr() {
  const l = LN, a = [...Q]; Q.clear(); if (l === 'hl') return;
  for (let i = 0; i < a.length; i += 60) { try { const d = await AUTH.call({ path: 'tr', to: l, q: JSON.stringify(a.slice(i, i + 60)) }); Object.entries(d.out || {}).forEach(([k, v]) => { if (v) TRC[l][k.trim()] = v; }); } catch (e) { return; } if (LN === l) tnode(document.body); }
  try { localStorage.setItem(l === 'en' ? 'lpr-tr' : 'lpr-trh', JSON.stringify(TRC[l])); } catch (e) {}
}
const OR = new WeakMap();
function tnode(n, d) {
  if (n.nodeType === 3) { if (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode?.nodeName)) return; if (!OR.has(n)) OR.set(n, n.data); const v = (d ? dx : tx)(OR.get(n)); if (v !== n.data) n.data = v; return; }
  if (n.nodeType !== 1) return; const isD = n.classList.contains('dv'); if (!isD && n.closest('[data-notr]')) { if (n.querySelector) n.querySelectorAll('.dv').forEach(x => tnode(x)); return; }
  for (const a of ['aria-label', 'placeholder', 'title']) if (n.hasAttribute(a)) { if (!OR.has(n)) OR.set(n, {}); const h = OR.get(n); h[a] ??= n.getAttribute(a); n.setAttribute(a, tx(h[a])); }
  n.childNodes.forEach(c => tnode(c, isD));
}
const lchips = () => LG.map(l => `<button data-l="${l[0]}" data-notr aria-pressed="${l[0] === LN}">${l[1]}</button>`).join('');
function setL() { document.documentElement.lang = { hl: 'hi-Latn', en: 'en', hi: 'hi' }[LN]; $('lb').textContent = LG.find(l => l[0] === LN)[1]; tnode(document.body); }

/* ---------- screen banana ---------- */
let shown = '';
function draw(top) {
  if (top !== 0) { $('msg').hidden = true; }
  const k = TABS[S.t][0], key = k === 'map' && !S.k ? 'map' + (S.mp || '') : k === 'all' && FRM[S.m] && !S.k ? S.m : '';
  $('tabs').innerHTML = TABS.map((t, i) => `<button data-go="${i}" ${i === S.t ? 'aria-current="page"' : ''}>${ic(t[0])}<span>${t[1]}</span></button>`).join('');
  if (key && key === shown) { tnode($('tabs')); return; } shown = key;      // map ya NBL khula ho to dobara load nahi
  $('main').className = key ? 'full' : ''; const y = $('main').scrollTop;
  try { $('main').innerHTML = P.length || S.k ? S.k ? kpage() : V[k]() : D['ref/patches'] ? '<section class="card"><h3>Koi patch nahi mila</h3><p class="s">Aapke naam par abhi koi patch nahi juda hai. Rajesh ji se poochein.</p></section>' : loading(); } catch (e) { console.error(e); $('main').innerHTML = '<section class="card"><p>Ye hissa abhi nahi khul paya.</p></section>'; }
  tnode($('main')); tnode($('tabs')); $('main').scrollTop = top === 0 ? y : 0;
}
let rq = 0; function redraw() { clearTimeout(rq); rq = setTimeout(() => { const a = document.activeElement, id = a && /^(q|kq)$/.test(a.id) ? a.id : '', c = id && a.selectionStart; draw(0); if (id && $(id)) { $(id).focus(); $(id).setSelectionRange(c, c); } }, 60); }
let opener; function sheet(h) { opener = document.activeElement; $('sheet').innerHTML = `<div role="dialog" aria-modal="true" aria-label="Jaankari">${h}<button class="btn" data-x>Band karein</button></div>`; $('sheet').hidden = false; tnode($('sheet')); $('sheet').querySelector('button,select').focus(); }
function shut() { $('sheet').hidden = true; opener?.isConnected && opener.focus(); }
let mt; function say(t) { $('msg').textContent = tx(t); $('msg').hidden = false; clearTimeout(mt); mt = setTimeout(() => $('msg').hidden = true, 3200); }
function desk(tab) { let o; try { o = JSON.parse(localStorage.getItem('lpr-f') || '{}') || {}; } catch (e) { o = {}; } if (tab) o.tab = tab; try { localStorage.setItem('lpr-f', JSON.stringify(o)); sessionStorage.setItem('lh-desk', '1'); } catch (e) {} location.href = AUTH.root + 'index.html'; }
function menu() { const t = at ? new Date(at) : null; sheet(`<h3>${nm(ME.name)}</h3><p class="s">${esc(ME.role || '')}</p>${t && !isNaN(t) ? `<p class="s">Data ka samay: ${dt(iso(t))}, ${t.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}</p>` : ''}<div class="chips" role="group" aria-label="Bhasha">${lchips()}</div>${ME.all ? '<button class="btn" data-log>Kaun kab aaya</button>' : ''}<a class="btn" href="../home.html">Main page</a><button class="btn" data-desk="">Computer wala poora app</button><button class="btn" data-out>Logout</button>`); }
async function logS() { sheet('<h3>Kaun kab aaya</h3><p class="s">Data aa raha hai…</p>'); try { const d = bad(await AUTH.call({ path: 'log' })), L = d.people.slice().sort((a, b) => a.last < b.last ? 1 : -1); sheet(`<h3>Kaun kab aaya</h3>${L.map(p => li(nm(p.name), J(esc(p.role), esc(p.dev || '')), p.last ? `<span class="s">${dt(p.last)}, ${esc(p.last.slice(11, 16))}</span>` : tg('Abhi tak nahi', 'w'))).join('')}`); } catch (e) { sheet('<h3>Kaun kab aaya</h3><p>Ye data abhi nahi aa paya.</p>'); } }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) { if (e.target.id === 'sheet') shut(); return; } const d = b.dataset;
  if (b.id === 'me') menu(); else if (b.id === 'lb') sheet(`<h3>Bhasha badlein</h3><div class="chips" role="group">${lchips()}</div>`); else if ('x' in d) shut();
  else if (d.go) { S.t = +d.go; S.p = S.m = S.k = S.mp = ''; draw(); }
  else if (d.pt || d.p) { S.m = S.k = ''; S.t = TABS.findIndex(t => t[0] === 'patch'); S.p = d.p; S.g.pt = d.pt || 'Saar'; draw(); }
  else if (d.mapp) { S.t = TABS.findIndex(t => t[0] === 'map'); S.mp = d.mapp; draw(); }
  else if (d.k) { S.ky = $('main').scrollTop; S.k = d.k; S.g.kt = { Paudhe: 'Paudhe', Aay: 'Aay', Kharch: 'Kharch', RG: 'RG' }[S.g.pt === 'Kisan' || TABS[S.t][0] === 'kis' ? gv('kw', 'Paudhe') : S.g.pt || (S.m === 'inc' ? 'Aay' : S.m === 'exp' ? 'Kharch' : '')] || 'Saar'; draw(); }
  else if ('kb' in d) { S.k = ''; draw(); $('main').scrollTop = S.ky || 0; } else if (d.mod) { S.m = d.mod; draw(); } else if ('mb' in d) { S.m = ''; draw(); } else if ('back' in d) { S.p = ''; draw(); }
  else if (d.g) { S.g[d.g] = d.v; if (d.g === 'sh') delete S.more.sh; draw(0); } else if (d.more) { S.more[d.more] = +d.n; if (d.more === 'kf') { $('kl').innerHTML = kfind(sel().flatMap(kisans)); tnode($('kl')); } else draw(0); }
  else if ('flt' in d) fsheet(d.flt); else if (d.info) sheet(`<h3>${d.t.includes('<') ? '' : esc(d.t)}</h3><p>${esc(d.info)}</p>`);
  else if (d.l) { LN = d.l; AUTH.setLang(LN); shut(); setL(); } else if ('log' in d) logS(); else if ('desk' in d) desk(d.desk); else if ('out' in d) AUTH.logout();
  else if ('reload' in d) location.reload(); else if (d.again) { delete ERR[d.again]; draw(0); }
});
document.addEventListener('toggle', e => { const c = e.target.dataset?.rd; if (c && !!S.g['rd' + c] !== e.target.open) { S.g['rd' + c] = e.target.open; draw(0); } }, true);
document.addEventListener('change', e => { const i = e.target.id || ''; if (i === 'sp') { FX.patch = e.target.value; delete S.more.sh; draw(0); } if (!i.startsWith('x-')) return; const k = i.slice(2); FX[k] = e.target.value; if (k === 'cluster') FX.patch = ''; fsheet(e.target.dataset.m); $(i).focus(); draw(0); });
document.addEventListener('input', e => { const i = e.target.id; if (i === 'q') { S.q = e.target.value; $('pl').innerHTML = plist(); tnode($('pl')); } if (i === 'kq') { S.kq = e.target.value; $('kl').innerHTML = kfind(sel().flatMap(kisans)); tnode($('kl')); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden) shut(); });
addEventListener('lh-aaj', () => { if (TABS[S.t][0] !== 'map') redraw(); });
$('who').textContent = first; $('me').textContent = first[0] || '';
draw(); setL(); load();
}
