/**
 * Earth Focus – Livelihood patch report (web app)
 * Ye file "Livelihood Patch Report" Google Sheet ke Apps Script me paste karein.
 * Sheet ko sirf PADHTA hai – kuch nahi likhta.
 */
const MAIN_ID = '1he8LkjjbKGaef5sXrxEfNCbtmt1RcGnQrWI4EoI9VIA';      // Livelihood Patch Report
const SUMMARY_ID = '1bnB-P9VqyCYV6YnbHGgAdbTRvRVY1xc7AOE21RH8CVM';   // Summary Patch Sheet (survival)
const TEAM_ID = '1pr9RQalkmKbDhEacoGNcxa4yCiysOmNgd7YJudFlyQM';   // Livelihood Team tab (staff ke naam)
const BASELINE_ID = '1CEGeXX0Rf9Z_fASEb41PNr4m-cixQMGKvliQa0lL5yA';  // EFF Baseline Survey (Household tab)
// Patch workbook IDs (kharch). Naya patch aaye to yahan jodein: 'CODE': ['spreadsheetId', 'Tab ka naam'].
const WORKBOOKS = {
  A1:['13onLM736xG4v7P4jjcdx7a_5gZbtfAk0PsR0rG4x1NA','Expenses'], A2:['1fuhrj-J5rlEVn16ExINwvZQJvfGUmw12EjholJ36vS0','Expenses'],
  B1:['11mqRQFtdZ2G1G2ly5IptKcBeasDwmlpzuwoTcZGyHu8','Expenses'], B2:['1-M_tQZC1JPCk7kwtLtjWFN4Ed4dvA8xs8H1D1fzjbnA','Expenses'],
  BH:['1j35GWT7S8eVzR0l2npS7b6iaMoMyP6n992JdeYANwaI','Expenses'], BH1:['1bk67Vq0wtc_BN9nnx3-vtiKWDkVcBOkfzgoQhTJpT5k','Expenses'],
  BK1:['1Z9q25Ao3EzJtTSDqcilGN_bn-uscpi2C8R1f2u3pPSY','Expenses'], BP1:['1pBbC0UtGvGsX7ivKeHMLbDg8_crzNAsYi5bzz6N0Gds','Expenses'],
  BP2:['1x_NzydoOsieJ7XQIrz1EJjH3nCdAkwJvBhlX3G0mX1A','Expenses'], BP3:['14Y__vtB9XYv9lg1PjUuMECFaCUOwRhXayYgY1l9WWK4','Expenses'],
  CG1:['1sHVYD4V4Q0NMVIefGq8xlgBUTC4UVKqIpFVvzniArFE','Expenses'], CH:['1necCeql5tHFvQoK-nu4ljOaEjhV9LOrc25x3xohctII','Patch Expenses'],
  DD1:['1Ay9aCrfr1HKc_7p2CNH8RkCRMZoJ-wz9ap0QovCDfkU','Expenses'], DG1:['1pAlxqEhb6UUsU4ciPPbE0d00zsYestxxosiNwhzr2KY','Expenses'],
  DG2:['1uoKogozSzn0jHrXKqDjP_zs5K9MHLS1BKtlgEXGT3aQ','Expenses'], DH1:['1TGC0Fmz2KS_B0mtxc0Z31BJr3-QTTFno9Ys2-JzIJvg','Expenses'],
  DH2:['1wWtpFzzQHIKwzP1qJBkWLragVVGhzE8AMcjF0Vh9tjM','Expenses'], GK1:['1ht0dpCDeKkoMbzhKBfGVi_0C47OVA91oLTvJaKtK2Kg','Expenses'],
  GK2:['1tDSPWhLON6LHWHh9uIV9xTcfpaRw9aDRPq8389jwNUc','Expenses'], HT1:['1l-ETZEG8vaLaLe33SpfYjcOEiPa2gkC-JibwkLB8rB0','Expenses'],
  HT2:['17MTt7jeF11pwjWPuHRYAGP-FSqVWXSSIIqErhZp4agU','Expenses'], IT1:['1rpv0kHbi12Io0uFMJbVerlXTreXbYTNtz0CpjAz_9DA','Expenses'],
  KG1:['1Uye0RYBn8PDSnivRwjpkkZkIwF3gkZOppeKgdEJGgHI','Expenses'], KJ1:['1w4kmDmo7i-mv5fdZsoZoQQDYnZfT6bmYaivEUFfiyMk','Expenses'],
  KL1:['1hvTGdz1y9l7gUk0TqrwBz8VX-aaQfqslRoUby9MTyqg','Expenses'], KP1:['1_7jBcSbX7HvNJ2SCdyG7Xb4CclquOm-EqFV9czdI4pc','Expenses'],
  KP2:['1a4-cl37cIT75s1kAMLlEtBfsvowN_L76EvaPZWgixWQ','Expenses'], KR1:['11L2fCmkU7Tf6UovHXheg8It8zCQfhzFIoAJ752kKPII','Expenses'],
  KT1:['1RnDEU2OnwWQVNhrrgfMKpuBP4cXPernlhHy_JyIch10','Expenses'], KT2:['1UqXSuS9EJL46xcJzsv4gekPojN7Qz5P44xqVZ2BiE-E','Expenses'],
  L2:['1qohFHi3qt75kDm9l7ZW8qUdF2cxPAm2Cqii_lDjjmjk','Expenses'], L3:['1J8Ren2Ki3pWbFP0PS4xyOT9Wt1s3yCcXD5thXlybQUA','Expenses'],
  L4:['1iEUrb6bbETa6LKrLXW30-hDeX1Fe1HGguIaqT_8e_w8','Expenses'], M1:['1QSpOdFAakcBtGR56O6nZeqDbV8VhfC1P6FTBfVkoJ3A','Patch Expenses'],
  M2:['1cnvf8S5X02q5XSh2iX_nLG9Zgs6V8mZYcuIbxQMhvhw','Expenses'], M3:['1GiOv00aOif7gEbtJx-lw_Ti9vqQmOjMn6VbitDgxxQo','Expenses'],
  M4:['1PYqBN1Rl-n20Ki99OL-tk5fQMjzrqAGlNHUM-HIM00M','Expenses'], M5:['1EpHA09SrsHIpx1H2vW5BM8bMY1NddRU8WOmYuWJfuhM','Expenses'],
  M6:['1sf31Vv0zkcnnLKIkU8O83OKaYxTAyfVKSXqM4ZynzzU','Expenses'], NR1:['19by-fJrx6C6hz2ia6EeJWf1lnlBcLEDNK3dxPB5B1-o','Expenses'],
  NR2:['1q288NZ0KMw9UHrLlW29EDbmEgk4K0ImYkKfLwiXf-tE','Expenses'], NS1:['1SffAlj2y5V09QSRD1MnMhKheMbb6xVubVoK3qAkhxDg','Expenses'],
  PM1:['1TD6ueWQjOnNICfoDNt34cjieTUoetaPKnXUD1rgxX8g','Expenses'], RJ1:['10Ucu2mRr9lqB0YWeuOa3Sm4KpQCAJbvXCzVGuBPs4jA','Expenses'],
  S1:['1S2rIJonfQq73d2C-MrIaDOvLTBjFSmpchnoESeH01kI','Expenses'], SD1:['1yiargje6b5MVDpomfsOftUvoab8TlV9XzgViKttU-XI','Expenses'],
  SP1:['1eWHIIsB4sAzMmk6GOTHXYg-olt4lNfO-EeawHWDdTSE','Expenses'], SP2:['141EeqNsvuFG8YxONJakgMjXqFYAbOc_neUoFJr7YpfU','Expenses'],
  SP3:['10TbLmpveGP6yF3rUwVJ5VR_bTRF6NB9k7nmyPLvhdVI','Expenses']
};

// App ka design (HTML) Google Drive ki is naam ki file se aata hai – naya version aane par sirf Drive file badalni hoti hai.
const INDEX_FILE_NAME = 'Livelihood report app - Index.html';
function indexHtml_() {
  const it = DriveApp.getFilesByName(INDEX_FILE_NAME); let best = null;
  while (it.hasNext()) { const f = it.next(); if (!f.isTrashed() && (!best || f.getLastUpdated() > best.getLastUpdated())) best = f; }
  if (!best) return '<p style="font-family:sans-serif;padding:20px">App file Drive me nahi mili: ' + INDEX_FILE_NAME + '</p>';
  return best.getBlob().getDataAsString('UTF-8');
}
function doGet(e) {
  if (e && e.parameter && e.parameter.api) {   // data API for the public website (GitHub Pages)
    const path = String(e.parameter.path || '');
    if (path === 'tr') return ContentService.createTextOutput(JSON.stringify(tr_(String(e.parameter.to || 'en'), String(e.parameter.q || '[]')))).setMimeType(ContentService.MimeType.JSON);
    const out = path === 'rg' ? rg_(!!e.parameter.fresh) : path === 'rgf' ? rgFarmers_(String(e.parameter.fy || ''), !!e.parameter.fresh) : /^ps\//.test(path) ? patchSheet_(path.slice(3), !!e.parameter.fresh) : getDoc(path);
    return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
  }
  return HtmlService.createHtmlOutput(indexHtml_())
    .setTitle('Livelihood patch report – Earth Focus')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ---------- helpers ---------- */
const MON = {Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12};
function iso_(s) {
  s = String(s || '').trim();
  const m = s.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/);
  if (m) { const mm = MON[m[2].charAt(0).toUpperCase() + m[2].slice(1,3).toLowerCase()]; return m[3] + '-' + ('0'+mm).slice(-2) + '-' + ('0'+m[1]).slice(-2); }
  return s;
}
function trim_(r) { r = r.slice(); while (r.length && (r[r.length-1] === '' || r[r.length-1] == null)) r.pop(); return r; }
function vals_(ss, name, a1) {
  const sh = ss.getSheetByName(name); if (!sh) return [];
  const rng = a1 ? sh.getRange(a1) : sh.getDataRange();
  return rng.getDisplayValues().map(trim_).filter(r => r.some(x => String(x).trim()));
}
function wrap_(o) { return { j: JSON.stringify(o) }; }

/* ---------- daily data ---------- */
let DR_ = null;
function dailyRows_() {
  if (DR_) return DR_;
  const v = vals_(SpreadsheetApp.openById(MAIN_ID), 'Daily data', 'A1:K');
  const hdr = v.shift() || [];
  const rows = v.map(r => { r = (r.concat(Array(11).fill(''))).slice(0, 11); r[0] = iso_(r[0]); return trim_(r); });
  DR_ = { hdr: hdr.slice(0, 11), rows: rows };
  return DR_;
}

/* ---------- called by the page ---------- */
function getDoc(path) {
  const [col, id] = String(path).split('/');
  if (col === 'bundle') {   // ek hi request me sab (website jaldi khule) – 5 min cache
    const cache = CacheService.getScriptCache(), n = +(cache.get('bundle_n') || 0);
    if (n) {
      const keys = []; for (let i = 0; i < n; i++) keys.push('bundle_' + i);
      const got = cache.getAll(keys), s = keys.map(k => got[k] || '').join('');
      if (keys.every(k => got[k])) { try { return JSON.parse(s); } catch (e) {} }
    }
    const docs = {}, m = getDoc('meta/info'); docs['meta/info'] = m;
    ['patches','shikra','issues','outreach','activitymap','photos','expenses','survival','beneficiaries','members','conv','team'].forEach(x => docs['ref/' + x] = getDoc('ref/' + x));
    (m.dailyDocs || []).slice(-2).forEach(d => docs['daily/' + d] = getDoc('daily/' + d));
    const out = { docs: docs }, s = JSON.stringify(out), obj = {}, N = Math.ceil(s.length / 25000);
    for (let i = 0; i < N; i++) obj['bundle_' + i] = s.slice(i * 25000, (i + 1) * 25000);
    obj['bundle_n'] = String(N);
    try { cache.putAll(obj, 900); } catch (e) {}
    return out;
  }
  if (col === 'meta') {
    const d = dailyRows_();
    const months = {}; let last = '';
    d.rows.forEach(r => { if (/^\d{4}-\d\d/.test(r[0])) { months[r[0].slice(0,7)] = 1; if (r[0] > last) last = r[0]; } });
    return { syncedAt: new Date().toISOString(), dailyDocs: Object.keys(months).sort(), dailyHeader: d.hdr, lastDate: last, dailyRows: d.rows.length };
  }
  if (col === 'daily') {
    const ym = id.slice(0, 7);
    return wrap_({ month: ym, rows: dailyRows_().rows.filter(r => String(r[0]).slice(0,7) === ym) });
  }
  if (col === 'ref') {
    if (id === 'members') {
      let s = loadBig_('cache_members');
      if (!s) { s = members_(); if (s) saveBig_('cache_members', s); }
      return s ? { j: s } : wrap_({ rows: [] });
    }
    if (id === 'beneficiaries') {
      let s = loadBig_('cache_beneficiaries');
      if (!s) { s = benef_(); if (s) saveBig_('cache_beneficiaries', s); }
      return s ? { j: s } : wrap_({ rows: [] });
    }
    if (id === 'team') {   // Livelihood Team (staff ke naam) – Report tab ka Staff filter
      const v = SpreadsheetApp.openById(TEAM_ID).getSheetByName('Livelihood Team').getDataRange().getDisplayValues();
      const hi = v.findIndex(r => r.some(c => /^name$/i.test(String(c).trim())));
      const h = (v[hi] || []).map(c => String(c).trim().toLowerCase());
      const ix = k => h.findIndex(c => c.indexOf(k) === 0);
      const ni = ix('name'), ri = ix('role'), ci = ix('cluster'), pi = ix('patch'), si = ix('status');
      const rows = [['Name', 'Role', 'Cluster', 'Patches', 'Status']];
      v.slice(hi + 1).forEach(r => { const n = String(r[ni] || '').trim(); if (n) rows.push([n, r[ri] || '', r[ci] || '', r[pi] || '', si >= 0 ? r[si] || '' : '']); });
      return wrap_({ rows: rows });
    }
    if (id === 'conv') {   // sarkari yojana ka breakup (SBM / MNREGA / Horticulture) – har patch ke "Total Income" tab se
      const cc = CacheService.getScriptCache();   // 30 min tak cache, phir sheets se naya
      let s = cc.get('conv_v1');
      if (!s) { try { s = conv_(); try { cc.put('conv_v1', s, 1800); } catch (e) {} saveBig_('cache_conv', s); } catch (e) { s = loadBig_('cache_conv') || JSON.stringify({ rows: [] }); } }
      return { j: s };
    }
    if (id === 'expenses' || id === 'survival') {
      const s = loadBig_('cache_' + id);
      return s ? { j: s } : wrap_({ rows: [] });
    }
    const ss = SpreadsheetApp.openById(MAIN_ID);
    if (id === 'patches') {
      const v = vals_(ss, 'Patch and Donor', 'A1:AE');
      return wrap_({ rows: v.map(r => r.length > 13 ? r.slice(0, 13).concat(r.slice(14, 31)) : r) });
    }
    if (id === 'shikra') {
      const v = vals_(ss, 'Shikra tasks'); v.slice(1).forEach(r => { r[5] = iso_(r[5]); r[6] = iso_(r[6]); }); return wrap_({ rows: v });
    }
    if (id === 'issues')   { const v = vals_(ss, 'Issues', 'A1:G');   v.slice(1).forEach(r => r[0] = iso_(r[0])); return wrap_({ rows: v }); }
    if (id === 'outreach') { const v = vals_(ss, 'Outreach', 'A1:H'); v.slice(1).forEach(r => r[0] = iso_(r[0])); return wrap_({ rows: v }); }
    if (id === 'activitymap') return wrap_({ rows: vals_(ss, 'Activity map', 'A1:J') });
    if (id === 'photos')      return wrap_({ rows: vals_(ss, 'Photo folder', 'A1:T') });
  }
  return null;
}

/* ---------- poori patch sheet (website ka "Patch sheet" tab) ---------- */
// Har patch workbook ke SAB tab (sirf Operations aur Drop Down Menus chhod kar), jaise sheet me hain waise.
// Sheet me badlav ~2 minute me website par; "ताज़ा करें" button turant naya padhta hai.
const PS_SKIP = [/^\s*operations?\b/i, /drop\s*-?\s*down/i];
function patchSheet_(code, fresh) {
  if (code === 'list') return { patches: Object.keys(WORKBOOKS) };
  if (!WORKBOOKS[code]) return { error: 'Patch nahi mila: ' + code };
  const cache = CacheService.getScriptCache(), key = 'ps_' + code;
  if (!fresh) {
    const n = +(cache.get(key + '_n') || 0);
    if (n) {
      const keys = []; for (let i = 0; i < n; i++) keys.push(key + '_' + i);
      const got = cache.getAll(keys);
      if (keys.every(k => got[k])) { try { return JSON.parse(keys.map(k => got[k]).join('')); } catch (e) {} }
    }
  }
  const ss = SpreadsheetApp.openById(WORKBOOKS[code][0]);
  const tabs = ss.getSheets().filter(sh => !PS_SKIP.some(rx => rx.test(sh.getName()))).map(sh => {
    const lr = sh.getLastRow(), lc = sh.getLastColumn();
    let v = (lr && lc) ? sh.getRange(1, 1, lr, lc).getDisplayValues() : [];
    while (v.length && !v[v.length - 1].some(x => String(x).trim())) v.pop();      // khaali rows neeche se hatao
    let w = 0; v.forEach(r => { for (let k = r.length - 1; k >= w; k--) if (String(r[k]).trim()) { w = k + 1; break; } });
    v = v.map(r => r.slice(0, w));                                                      // khaali columns daayein se hatao
    return { name: sh.getName(), hidden: sh.isSheetHidden(), rows: v };
  });
  const out = { patch: code, title: ss.getName(), id: WORKBOOKS[code][0], readAt: new Date().toISOString(), tabs: tabs };
  const s = JSON.stringify(out), obj = {}, N = Math.ceil(s.length / 90000);
  if (N <= 50) {
    for (let i = 0; i < N; i++) obj[key + '_' + i] = s.slice(i * 90000, (i + 1) * 90000);
    obj[key + '_n'] = String(N);
    try { cache.putAll(obj, 120); } catch (e) {}
  }
  return out;
}

/* ---------- har kisan: aay vs baseline ---------- */
// 'Beneficiary details' tab Donor tab ke chunav par chalta hai; sirf tab cache karein jab sab 'सभी' ho.
function benef_() {
  const ss = SpreadsheetApp.openById(MAIN_ID);
  const d = ss.getSheetByName('Donor').getRange('B2:B4').getDisplayValues().map(r => String(r[0]).trim());
  if (d[0] !== 'सभी डोनर' || d[1] !== 'सभी क्लस्टर' || d[2] !== 'सभी पैच') return null;
  const n = v => Number(String(v).replace(/[,₹\s]/g, '')) || 0;
  const L = vals_(ss, 'Beneficiary details', 'A12:I500').filter(r => /^AAA_/.test(String(r[1]).trim()));
  const H = SpreadsheetApp.openById(BASELINE_ID).getSheetByName('Household').getRange('A5:W600').getDisplayValues();
  const base = {}; H.forEach(r => { const id = String(r[0]).trim(); if (id) base[id] = n(r[22]); });
  const rows = [['Patch', 'ID', 'Name', 'Acres', 'Income', 'Baseline']].concat(L.map(r => {
    const id = String(r[1]).trim(), a = parseFloat(r[3]);
    return [String(r[0]).trim(), id, String(r[2]).replace(/\s+/g, ' ').trim(), isNaN(a) ? null : a, n(r[5]), (id in base) ? base[id] : null, n(r[4]), n(r[6]), n(r[7])];
  }));
  return JSON.stringify({ rows: rows });
}
// परिवार के सदस्य (Baseline Survey से) – जाति/जनजाति सिर्फ पैच-वार गिनती
function members_() {
  const ss = SpreadsheetApp.openById(MAIN_ID);
  const d = ss.getSheetByName('Donor').getRange('B2:B4').getDisplayValues().map(r => String(r[0]).trim());
  if (d[0] !== 'सभी डोनर' || d[1] !== 'सभी क्लस्टर' || d[2] !== 'सभी पैच') return null;
  const n = v => Number(String(v).replace(/[,₹\s]/g, '')) || 0;
  const V = ss.getSheetByName('Beneficiary details').getRange('K12:Z2500').getDisplayValues().filter(r => /^AAA_/.test(String(r[1]).trim()));
  const rows = [['Patch','ID','Landholder','Member','Relation','Gender','Age','Education','Occupation','Farm','Migrates','Place','HHIncome','Mobile']], cat = {}, tri = {}, seen = {};
  V.forEach(r => { const pid = String(r[0]).trim(), hid = String(r[1]).trim();
    if (!seen[hid]) { seen[hid] = 1; const c = cat[pid] = cat[pid] || {}, t = tri[pid] = tri[pid] || {}; const ck = r[4] || '—', tk = r[5] || '—'; c[ck] = (c[ck] || 0) + 1; t[tk] = (t[tk] || 0) + 1; }
    const age = /^\d+$/.test(r[9]) ? +r[9] : null;
    rows.push([pid, hid, String(r[2]).replace(/\s+/g, ' ').trim(), String(r[6]).trim(), r[7], r[8], age, r[10], r[11], r[12], r[13], r[14], r[15] ? n(r[15]) : null, String(r[3]).trim()]); });
  return JSON.stringify({ rows: rows, catByPatch: cat, tribeByPatch: tri });
}

/* ---------- sarkari yojana (convergence) ka breakup ---------- */
// Har patch workbook ke "Total Income" tab ki "EFF Unique ID | SBM Income | MNREGA | HORTICULTURE" table, kisan-wise.
function conv_() {
  const n = v => Number(String(v).replace(/[,₹\s]/g, '')) || 0;
  const rows = [['Patch', 'ID', 'SBM', 'MNREGA', 'Horticulture']], bad = [];
  Object.keys(WORKBOOKS).forEach(p => {
    try {
      const sh = SpreadsheetApp.openById(WORKBOOKS[p][0]).getSheetByName('Total Income');
      if (!sh) { bad.push(p); return; }
      const v = sh.getRange(1, 1, Math.min(sh.getLastRow() || 1, 80), Math.min(sh.getLastColumn() || 1, 26)).getDisplayValues();
      const hi = v.findIndex(r => r.some(c => /EFF Unique ID/i.test(c)) && r.some(c => /^\s*SBM/i.test(c)));
      if (hi < 0) { bad.push(p); return; }
      const h = v[hi].map(c => String(c).trim());
      const ii = h.findIndex(c => /EFF Unique ID/i.test(c)), si = h.findIndex(c => /^SBM/i.test(c)),
            mi = h.findIndex(c => /M?NREGA/i.test(c)), oi = h.findIndex(c => /^HORTICULTURE( Income)?\s*\(INR\)$/i.test(c));
      for (let i = hi + 1; i < v.length; i++) {
        const id = String(v[i][ii]).trim();
        if (/total/i.test(id)) break;
        if (!/^AAA_/i.test(id)) continue;
        rows.push([p, id, si >= 0 ? n(v[i][si]) : 0, mi >= 0 ? n(v[i][mi]) : 0, oi >= 0 ? n(v[i][oi]) : 0]);
      }
    } catch (e) { bad.push(p + ' (' + e.message + ')'); }
  });
  return JSON.stringify({ rows: rows, at: new Date().toISOString(), missing: bad });
}

/* ---------- kharch + survival (roz subah ek baar) ---------- */
function refreshSlowData() {
  try { const b = benef_(); if (b) saveBig_('cache_beneficiaries', b); } catch (e) { Logger.log('Beneficiaries: ' + e); }
  try { const mm = members_(); if (mm) saveBig_('cache_members', mm); } catch (e) { Logger.log('Members: ' + e); }
  // Expenses
  const rows = [['Patch','Year','Category','Item','Type','Amount','Month']], bad = [];
  Object.keys(WORKBOOKS).forEach(p => {
    try {
      const [id, tab] = WORKBOOKS[p];
      const sh = SpreadsheetApp.openById(id).getSheetByName(tab);
      if (!sh) { bad.push(p + ' (tab nahi mila)'); return; }
      const v = sh.getRange(1, 1, Math.min(sh.getLastRow(), 600), 9).getDisplayValues();
      let off = -1;
      for (let i = 0; i < v.length; i++) {
        const r = v[i];
        if (off < 0) { for (let k = 0; k < 3; k++) if (String(r[k]).trim() === 'Year' && String(r[k+1]).indexOf('Expense') >= 0) off = k; continue; }
        const c = r.slice(off, off + 6);
        if (!c.some(x => String(x).trim())) break;
        const amt = String(c[4]).replace(/[^0-9.\-]/g, '');
        if (!amt || !String(c[2]).trim() || isNaN(+amt)) continue;
        rows.push([p, fy_(c[0]), cat_(c[1]), String(c[2]).trim(), String(c[3]).trim() || '—', +amt, String(c[5]).trim()]);
      }
    } catch (e) { bad.push(p + ' (' + e.message + ')'); }
  });
  saveBig_('cache_expenses', JSON.stringify({ rows: rows }));
  // Survival
  const srows = [['Patch','Type','Planted','Y1','Y2','Y3']];
  const sum = SpreadsheetApp.openById(SUMMARY_ID);
  const map = { Bamboo: 'bamboo', Horticulture: 'mango', Native: 'native' };
  const pc = s => /^\s*[\d.,]+%\s*$/.test(s || '') ? parseFloat(String(s).replace(/[%,]/g, '')) : null;
  Object.keys(WORKBOOKS).forEach(p => {
    const sh = sum.getSheetByName(p) || sum.getSheetByName(p + ' ');
    if (!sh) return;
    const v = sh.getRange('A1:H30').getDisplayValues(); let st = false;
    for (const r of v) {
      if (!st) { if (String(r[1]).indexOf('Type of Plantation') >= 0 || String(r[0]).indexOf('Types of Plantation') >= 0) st = true; continue; }
      if (!String(r[1]).trim()) { if (srows.length > 1 && srows[srows.length-1][0] === p) break; continue; }
      const k = Object.keys(map).find(x => String(r[1]).indexOf(x) === 0); if (!k) continue;
      srows.push([p, map[k], parseFloat(String(r[2]).replace(/[^0-9.]/g, '')) || 0, pc(r[3]), pc(r[4]), pc(r[5])]);
    }
  });
  saveBig_('cache_survival', JSON.stringify({ rows: srows }));
  Logger.log('Expenses: ' + (rows.length - 1) + ' entries. Survival: ' + (srows.length - 1) + ' rows. Problem: ' + (bad.join(', ') || 'koi nahi'));
}
function cat_(c) {
  c = String(c).trim().replace(/^"|"$/g, '').trim().replace(/\s+/g, ' ');
  if (/^c[oa]w\s*project$/i.test(c)) return 'Cow project';
  if (c === 'Others') return 'Other/Miscelleneous';
  return c;
}
function fy_(y) {
  y = String(y).trim(); let m = y.match(/^(\d{4})-(\d{2})(\d{2})?$/);
  if (m) return m[1] + '-' + (m[3] || m[2]);
  if (/^\d{4}$/.test(y)) return y + '-' + ('0' + ((+y.slice(2)) + 1)).slice(-2);
  return y || '—';
}
function saveBig_(key, str) {
  const p = PropertiesService.getScriptProperties(), n = Math.ceil(str.length / 8000);
  const old = +(p.getProperty(key + '_n') || 0);
  for (let i = 0; i < old; i++) p.deleteProperty(key + '_' + i);
  for (let i = 0; i < n; i++) p.setProperty(key + '_' + i, str.slice(i * 8000, (i + 1) * 8000));
  p.setProperty(key + '_n', String(n));
}
function loadBig_(key) {
  const p = PropertiesService.getScriptProperties(), n = +(p.getProperty(key + '_n') || 0);
  let s = ''; for (let i = 0; i < n; i++) s += p.getProperty(key + '_' + i) || '';
  return s;
}

/* ---------- ek baar chalayein: kharch/survival bhar dega aur roz subah 6 baje ka trigger laga dega ---------- */
function setup() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'refreshSlowData').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('refreshSlowData').timeBased().everyDays(1).atHour(6).create();
  refreshSlowData();
}


/* ---------- website jaldi khule: har 10 min bundle taiyaar ---------- */
function warmBundle() { CacheService.getScriptCache().remove('bundle_n'); getDoc('bundle'); warmRg_(); }
function setupWarm() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'warmBundle').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('warmBundle').timeBased().everyMinutes(10).create();
  warmBundle();
}

/* ---------- RG (Recoverable Grant) sheets: website ke "RG" aur "NBL Planning" tab ---------- */
// Dono saal ki RG sheet ke Patch Summary aur receipt register, jaise sheet me hain (Sheets API get_values jaisa).
// 6 ghante tak cache (tukdon me, kyunki ek cache value 100KB se badi nahi ho sakti); warmBundle har ~25 min naya bhar deta hai,
// isliye page turant khulta hai. ?fresh=1 turant sheet se naya padhta hai.
function cacheGetBig_(key) {
  const cache = CacheService.getScriptCache(), n = +(cache.get(key + '_n') || 0);
  if (!n) return null;
  const keys = []; for (let i = 0; i < n; i++) keys.push(key + '_' + i);
  const got = cache.getAll(keys);
  if (!keys.every(k => got[k])) return null;
  try { return JSON.parse(keys.map(k => got[k]).join('')); } catch (e) { return null; }
}
function cachePutBig_(key, obj, ttl) {
  const s = JSON.stringify(obj), N = Math.ceil(s.length / 90000), put = {};
  for (let i = 0; i < N; i++) put[key + '_' + i] = s.slice(i * 90000, (i + 1) * 90000);
  put[key + '_n'] = String(N);
  try { CacheService.getScriptCache().putAll(put, ttl || 21600); } catch (e) {}
}
function warmRg_() {   // warmBundle se: RG data ~25 min me ek baar naya
  const cache = CacheService.getScriptCache();
  if (cache.get('rg_warm')) return;
  try { rg_(true); RG_SHEETS.forEach(x => rgFarmers_(x.key, true)); } catch (e) {}
  cache.put('rg_warm', '1', 1500);
}
const RG_FUND_ID = '1Xi0ASnj7bHhkb17v-nyCHLsg9EKPyy5HSBEyHpvnVFI';   // RG Fund Tracking (2024–2030)
const RG_SHEETS = [
  { key: '2425', id: '1q1tcESUljUn32hg-tUUS0A0_eMH3DhUSBH5KWlxk2Kk', sum: 'All patches', rec: 'Payment recived date' },
  { key: '2526', id: '1_xp3wlgYHTzVD6sgY63PvifTCc2GTzsITBFnhcc7eYU', sum: 'Patch Summary', rec: 'RG Funds Received - Details' },
  { key: '2627', id: '1SgpFiBVFR6x8El7lR3U1g2LFL8hW7OOWMSJShRquJek', sum: 'Patch Summary', rec: 'RG – Fund Receipt & Collection Summary' }
];
function rgVals_(ss, name, a1) {   // khaali rows beech me rehti hain (row number na badle), aakhir ki khaali rows hatti hain
  const sh = ss.getSheetByName(name); if (!sh) return [];
  const v = sh.getRange(a1).getDisplayValues().map(trim_);
  while (v.length && !v[v.length - 1].length) v.pop();
  return v;
}
// RG sheet ke har patch tab (A1, B1, KT1...) se farmer-wise hisaab: kitna diya, kitna wapas, write off, baaki, activity-wise
function rgFarmers_(key, fresh) {
  const x = RG_SHEETS.filter(r => r.key === key)[0];
  if (!x) return { error: 'unknown year' };
  const ck = 'rgf_v2_' + key;
  if (!fresh) { const c = cacheGetBig_(ck); if (c) return c; }
  const num = v => { const n = Number(String(v == null ? '' : v).replace(/[₹,\s]/g, '')); return isFinite(n) ? n : 0; };
  const out = { at: new Date().toISOString(), fy: key, farmers: [] };
  const ss = SpreadsheetApp.openById(x.id);
  ss.getSheets().forEach(sh => {
    const tab = sh.getName().trim();
    if (!/^[A-Z]{1,3}\d{0,2}$/.test(tab)) return;
    const v = sh.getRange('A1:Z80').getDisplayValues();
    const hi = v.findIndex(r => r.some(c => /^farmers?\s*name$/i.test(String(c).trim())));
    if (hi < 0) return;
    const h = v[hi].map(c => String(c).trim());
    const fi = h.findIndex(c => /^farmers?\s*name$/i.test(c));
    const gt = h.findIndex((c, i) => i > fi && /^total amt/i.test(c));
    if (gt < 0) return;
    const n = gt - fi - 1;
    const rt = h.findIndex((c, i) => i > gt && /^total received/i.test(c));
    const wi = h.findIndex((c, i) => i > gt && /write/i.test(c));
    const bi = h.findIndex((c, i) => i > gt && /^balance/i.test(c));
    let seen = false;
    for (let r = hi + 1; r < v.length; r++) {
      const row = v[r];
      if (!row.some(c => String(c).trim())) { if (seen) break; continue; }
      seen = true;
      const farmer = String(row[fi] || '').trim();
      if (!farmer || /^total$/i.test(farmer)) continue;
      const acts = [];
      let rsum = 0;
      for (let k = 0; k < n; k++) { const g = num(row[fi + 1 + k]), rv = num(row[gt + 1 + k]); rsum += rv; if (g || rv) acts.push([h[fi + 1 + k], g, rv]); }
      const given = num(row[gt]), returned = rt >= 0 ? num(row[rt]) : rsum, writeoff = wi >= 0 ? num(row[wi]) : 0;
      if (!given && !returned) continue;
      out.farmers.push({ patch: tab, farmer: farmer, given: given, returned: returned, writeoff: writeoff, balance: bi >= 0 && String(row[bi]).trim() !== '' ? num(row[bi]) : given - returned - writeoff, acts: acts });
    }
  });
  cachePutBig_(ck, out, 21600);
  return out;
}
function rg_(fresh) {
  if (!fresh) { const c = cacheGetBig_('rg_v4'); if (c) return c; }
  const out = { at: new Date().toISOString(), sheets: {} };
  RG_SHEETS.forEach(x => {
    try {
      const ss = SpreadsheetApp.openById(x.id);
      out.sheets['patch_' + x.key] = { id: x.id, tab: x.sum, values: rgVals_(ss, x.sum, 'A1:Z120') };
      out.sheets['receipts_' + x.key] = { id: x.id, tab: x.rec, values: rgVals_(ss, x.rec, 'A1:J800') };
    } catch (e) { out.sheets['patch_' + x.key] = { id: x.id, error: String(e) }; out.sheets['receipts_' + x.key] = { id: x.id, error: String(e) }; }
  });
  // RG fund ka hisaab-kitaab (saal-wise: opening, booked, received, kisano ko diya, campus/baaki kaam, khate me balance)
  try {
    const fs = SpreadsheetApp.openById(RG_FUND_ID), sh = fs.getSheetByName('RG Tracking 2024-2030') || fs.getSheets()[0];
    const v = sh.getRange('A1:H40').getDisplayValues().map(trim_);
    while (v.length && !v[v.length - 1].length) v.pop();
    out.sheets.fund = { id: RG_FUND_ID, tab: sh.getName(), values: v };
  } catch (e) { out.sheets.fund = { id: RG_FUND_ID, error: String(e) }; }
  cachePutBig_('rg_v4', out, 21600);
  return out;
}

/* ---------- website ka anuvaad (English / Hindi) – Google Translate, 6 ghante cache ---------- */
function tr_(to, q) {
  if (to !== 'en' && to !== 'hi') return { error: 'to=en|hi' };
  let list; try { list = JSON.parse(q); } catch (e) { return { error: 'q' }; }
  if (!Array.isArray(list)) return { error: 'q' };
  list = list.slice(0, 200).map(String).filter(x => x.trim());
  const norm = x => x.replace(/\s+/g, ' ').trim();
  const cache = CacheService.getScriptCache(), out = {};
  const key = t => 'tr_' + to + '_' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, norm(t), Utilities.Charset.UTF_8));
  const keys = list.map(key), got = cache.getAll(keys), miss = [];
  list.forEach((t, i) => { if (got[keys[i]] != null) out[t] = got[keys[i]]; else miss.push(t); });
  const put = {};
  for (let i = 0; i < miss.length; i += 40) {
    const part = miss.slice(i, i + 40);
    let res = null;
    try { res = LanguageApp.translate(part.map(norm).join('\n'), '', to).split('\n').map(x => x.trim()); } catch (e) { res = null; }
    if (!res || res.length !== part.length) res = part.map(t => { try { return LanguageApp.translate(norm(t), '', to); } catch (e) { return t; } });
    part.forEach((t, k) => { out[t] = res[k]; put[key(t)] = res[k]; });
  }
  try { if (Object.keys(put).length) cache.putAll(put, 21600); } catch (e) {}
  return { out: out };
}
