/* Patch ki Google Sheet (ps/<code>) se kisan-wise hisaab: kharch, aay, paudhe, fasal, pashu.
   Har patch ki sheet thodi alag hai, isliye column naam se dhoondhte hain, jagah se nahi. */
const PX = (() => {
  const T = v => String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
  const N = v => { const m = T(v).replace(/[₹,\s]/g, '').match(/^\(?-?\d*\.?\d+/); return m ? parseFloat(m[0].replace('(', '-')) || 0 : 0; };
  const ID = /^[A-Z]{2,4}[_-]?\d{1,4}(_?[A-Z])?$/i, HID = /^EFF Unique ID$/i;
  function tables(rows) {          // "EFF Unique ID" se shuru hone wali har table: { title, h: [column naam], r: [{ id, c }] }
    const R = rows.map(r => r.map(T)), out = [];
    R.forEach((h, i) => h.forEach((x, c) => {
      if (!HID.test(x)) return;
      let e = h.findIndex((y, k) => k > c && HID.test(y)); if (e < 0) e = h.length;
      let title = '';
      for (let j = i - 1; j >= Math.max(0, i - 3) && !title; j--) { if (R[j].some(y => HID.test(y) || ID.test(y) || /^total/i.test(y))) break; title = R[j].slice(c ? Math.max(0, c - 1) : 0, e).filter(Boolean).join(' '); }
      const t = { title, h: h.slice(c, e), r: [] }; let id = '', gap = 0;
      for (let j = i + 1; j < R.length; j++) {
        const r = R[j].slice(c, e);
        if (r.some(y => HID.test(y))) break;
        if (!r.some(Boolean)) { if (++gap > 1) break; continue; }
        if (/^(grand )?total/i.test(r[0]) || /^(grand )?total$/i.test(r[1] || '')) break;
        if (ID.test(r[0])) id = r[0]; else if (r[0] || !id || gap || !r[1] || /^[₹\d.,\s]+$/.test(r[1])) break;      // jodi hui (merged) ID neeche ki row me khaali aati hai; bina naam ka jod nahi
        gap = 0; t.r.push({ id, c: r });
      }
      if (t.r.length) out.push(t);
    }));
    return out;
  }
  const col = (h, rx, from) => h.findIndex((x, i) => i >= (from || 0) && rx.test(x));
  const push = (o, k, v) => (o[k] = o[k] || []).push(v);
  function parse(d) {
    const tab = rx => (d.tabs || []).filter(t => rx.test(T(t.name)) && !t.hidden);
    const out = { exp: {}, inc: {}, plant: {}, crop: {}, cattle: {}, tot: {} };
    /* kharch */
    tab(/(beneficiary|landholder|farmer).*(expense|exp\b)/i).forEach(s => tables(s.rows).forEach(t => {
      const it = col(t.h, /^(item|expense item|particulars?)/i), am = col(t.h, /^total amount|^amount/i), ty = col(t.h, /^type/i), ca = col(t.h, /category/i), ra = col(t.h, /^per acre/i), co = col(t.h, /^(comments?|remarks?|month)/i);
      if (it < 0 || am < 0) return;
      t.r.forEach(({ id, c }) => { const a = N(c[am]); if (a && c[it]) push(out.exp, id, { item: c[it].replace(/\s*[-–]\s*[A-Z]{1,3}\d?[A-Z]?\s*$/, '').replace(/\s+[A-Z]{1,2}\d[A-Z]?\s*$/, ''), type: ty < 0 ? '' : c[ty], cat: ca < 0 ? '' : c[ca], amt: a, rate: ra < 0 ? 0 : N(c[ra]), when: co < 0 ? '' : c[co] }); });
    }));
    /* aay */
    const det = {};      // id -> { sbm: [], mnrega: [], hort: [], crop: [] }
    const add = (id, k, o) => push(det[id] = det[id] || {}, k, o);
    tab(/^total income/i).forEach(s => tables(s.rows).forEach(t => {
      if (col(t.h, /^total income \(INR\)/i) >= 0 || (col(t.h, /^SBM/i) >= 0 && col(t.h, /M?NREGA/i) >= 0)) {
        const cs = [['sbm', /^SBM/i], ['mnrega', /M?NREGA/i], ['hort', /^horticulture income|^horticulture \(INR/i], ['crop', /^(inter|mixed)/i], ['bsale', /^bamboo sale/i], ['msale', /^(horticulture|mango) sale/i], ['live', /^livestock/i]].map(([k, rx]) => [k, col(t.h, rx)]);
        const as = [col(t.h, /govt/i), col(t.h, /assets.*EFF/i)], ti = col(t.h, /^total income \(INR\)/i);
        t.r.forEach(({ id, c }) => { if (out.tot[id]) return; const o = out.tot[id] = {}; cs.forEach(([k, i]) => { if (i >= 0) o[k] = N(c[i]); }); o.total = ti < 0 ? 0 : N(c[ti]); o.govt = as[0] < 0 ? 0 : N(c[as[0]]); o.eff = as[1] < 0 ? 0 : N(c[as[1]]); });
        return;
      }
      const tr = t.h.map((x, i) => (/^tranche/i.test(x) ? i : -1)).filter(i => i >= 0), inc = t.h.map((x, i) => (/^income in INR/i.test(x) ? i : -1)).filter(i => i >= 0);
      const st = (c, i) => (/^status/i.test(t.h[i + 1] || '') ? c[i + 1] : '');
      if (tr.length) { const k = /horticulture sapling|saplings planted/i.test(t.h.join(' ')) ? 'hort' : 'sbm'; t.r.forEach(({ id, c }) => tr.forEach((i, n) => { if (N(c[i])) add(id, k, { n: n + 1, amt: N(c[i]), st: st(c, i) }); })); }
      else if (inc.length) t.r.forEach(({ id, c }) => inc.forEach(i => {
        if (!N(c[i])) return; let dy = -1, yr = ''; for (let j = i - 1; j >= Math.max(0, i - 3); j--) { const m = t.h[j].match(/20\d\d(?:\s*[-–]\s*\d{2,4})?/); if (m && !yr) yr = m[0].replace(/\s/g, ''); if (dy < 0 && /mandays|number of days/i.test(t.h[j])) dy = j; }
        add(id, 'mnrega', { days: dy < 0 ? 0 : N(c[dy]), yr, amt: N(c[i]), st: st(c, i) });
      }));
    }));
    /* fasal */
    tab(/inter.*(crop|mix)/i).forEach(s => tables(s.rows).forEach(t => {
      const cr = t.h.map((x, i) => (/^crop$/i.test(x) ? i : -1)).filter(i => i >= 0), ou = col(t.h, /^output/i), im = col(t.h, /^income/i);
      if (ou >= 0 && cr.length) {
        const ra = col(t.h, /rate/i), se = col(t.h, /^season/i), hm = col(t.h, /harvest/i);
        t.r.forEach(({ id, c }) => { if (!c[cr[0]] || !(N(c[ou]) || N(c[im]))) return; const o = { crop: c[cr[0]], kg: N(c[ou]), rate: ra < 0 ? 0 : N(c[ra]), amt: im < 0 ? 0 : N(c[im]), season: se < 0 ? '' : c[se], when: hm < 0 ? '' : c[hm] }; push(out.crop, id, o); if (o.amt) add(id, 'crop', o); });
      } else cr.forEach(k => {      // boyi hui fasal
        const nx = cr.filter(x => x > k)[0] || t.h.length + 1, ar = col(t.h, /^area/i, k); if (ar < 0 || ar >= nx) return;
        t.r.forEach(({ id, c }) => { if (c[k]) push(out.crop, id, { crop: c[k], sown: 1, acre: N(c[ar]), season: c[k - 1] || '' }); });
      });
    }));
    /* pashu */
    tab(/livestock|cattle/i).forEach(s => tables(s.rows).forEach(t => {
      const an = col(t.h, /^animal type/i), ty = col(t.h, /^cattle type/i);
      if (an >= 0) { const g = rx => col(t.h, rx), q = { breed: g(/^breed/i), dt: g(/^date given/i), st: g(/^current status/i), ins: g(/^insured/i), milk: g(/^milk/i), inc: g(/^livestock income/i) };
        t.r.forEach(({ id, c }) => { if (!c[an]) return; const o = { kind: c[an], role: ty < 0 ? '' : c[ty] }; Object.keys(q).forEach(k => { o[k] = q[k] < 0 ? '' : c[q[k]]; }); push(out.cattle, id, o); if (N(o.inc)) add(id, 'live', { milk: N(o.milk), kind: o.kind, breed: o.breed, amt: N(o.inc) }); }); }
    }));
    /* paudhe: har prajati, sabse naya survey */
    tab(/^plantation/i).forEach(s => tables(s.rows).forEach(t => {
      const va = col(t.h, /^variety/i), kind = va >= 0 ? 'variety' : /bamboo/i.test(t.title) ? 'bamboo' : /horticulture|mango/i.test(t.title) ? 'mango' : /native/i.test(t.title) ? 'native' : '';
      if (!kind) return;
      const sp = va >= 0 ? va : col(t.h, /species/i), pl = va >= 0 ? col(t.h, /^(number|total)/i, va + 1) : 3, B = [];
      t.h.forEach((x, k) => { if (!/^dead saplings/i.test(x)) return; let ck = -1, dk = -1; for (let j = k + 1; j < t.h.length && !/^dead saplings/i.test(t.h[j]); j++) { if (ck < 0 && /^current number/i.test(t.h[j])) ck = j; if (dk < 0 && /^survey date/i.test(t.h[j])) dk = j; }
        let tk = va >= 0 ? pl : 3; for (let j = k - 1; j > 0; j--) if (/total (number of )?saplings/i.test(t.h[j])) { tk = j; break; } B.push([tk, k, ck, dk]); });
      t.r.forEach(({ id, c }) => {
        const n = N(c[pl]); if (!n) return; const o = { kind, name: sp < 0 ? '' : c[sp], n, dead: 0, now: null, dt: '', yr: c[1] };
        B.forEach(b => { if (c[b[1]] === '' && !(b[3] >= 0 && c[b[3]])) return; const tot = N(c[b[0]]) || n; o.dead = N(c[b[1]]); o.now = b[2] >= 0 ? N(c[b[2]]) : tot - o.dead; o.tot = tot; o.dt = b[3] >= 0 ? c[b[3]] : ''; });
        push(out.plant, id, o);
      });
    }));
    out.det = det; return out;
  }
  return { parse, tables, num: N };
})();
if (typeof module !== 'undefined') module.exports = PX;
