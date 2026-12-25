/* Per-Plant Cost Tool (Vibhor ji) on the public website.
   The tool was built as a Claude artifact and talks to window.claude (saved data, downloads).
   This file gives it the same calls here:
   - db: scenarios and Common assumptions from data.json, a copy taken from the artifact (23 Dec 2026).
         Changes made here are kept only in this browser (localStorage); "Reset" brings back the copy.
   - downloads: saves files (CSV) to the computer.
   Language: the tool has its own English / Hindi / Hinglish; it follows the language chosen in the site header. */
(function () {
  // site header ki bhasha (lpr-f.mlang: hl / en / hi) -> tool ki bhasha (hg / en / hi)
  const siteLang = () => { try { const q = new URLSearchParams(location.search).get("lang"); if (q) return q; } catch (e) {}
    try { const m = (JSON.parse(localStorage.getItem("lpr-f") || "{}") || {}).mlang; return !m || m === "mix" ? "hl" : m; } catch (e) { return "hl"; } };
  const toTool = (l) => (l === "hi" ? "hi" : l === "en" ? "en" : "hg");
  const LANG0 = siteLang();
  try { localStorage.setItem("nblpp.lang", toTool(LANG0)); } catch (e) {}
  window.addEventListener("storage", (e) => { if (e.key === "lpr-f" && siteLang() !== LANG0) location.reload(); });

  const LOCAL = "pcost-local-v1";
  const clone = (o) => (o == null ? o : JSON.parse(JSON.stringify(o)));
  let local = {};
  try { local = JSON.parse(localStorage.getItem(LOCAL) || "{}") || {}; } catch (e) { local = {}; }
  const saveLocal = () => { try { localStorage.setItem(LOCAL, JSON.stringify(local)); } catch (e) {} };

  let base = {};
  const ready = fetch("data.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { base = d || {}; }).catch(() => { base = {}; });

  const read = (p) => (p in local ? local[p] : base[p]);
  const allPaths = () => { const s = new Set(Object.keys(base)); Object.keys(local).forEach((k) => s.add(k)); return [...s]; };
  const docSnap = (p) => { const v = read(p); const id = p.split("/").pop(); return { id, exists: v != null, data: () => clone(v), metadata: { fromCache: false, hasPendingWrites: false } }; };
  const colSnap = (c, filter) => {
    const docs = allPaths().filter((p) => p.startsWith(c + "/") && p.split("/").length === 2 && read(p) != null)
      .map(docSnap).filter((d) => !filter || filter(d.data()));
    return { docs, empty: !docs.length, size: docs.length, metadata: { fromCache: false, hasPendingWrites: false }, forEach: (f) => docs.forEach(f) };
  };

  const listeners = new Set();
  const notify = (p) => setTimeout(() => listeners.forEach((l) => { try { l.match(p) && l.fire(); } catch (e) {} }), 0);
  const listen = (match, fire) => { const l = { match, fire }; listeners.add(l); ready.then(() => fire()); return () => listeners.delete(l); };

  const write = (p, v) => { local[p] = v == null ? null : clone(v); saveLocal(); notify(p); return Promise.resolve(); };

  function doc(p) {
    return {
      id: p.split("/").pop(), path: p,
      get: () => ready.then(() => docSnap(p)),
      set: (d, opt) => write(p, opt && opt.merge ? Object.assign({}, read(p) || {}, d) : d),
      update: (d) => write(p, Object.assign({}, read(p) || {}, d)),
      delete: () => write(p, null),
      onSnapshot: (cb) => listen((q) => q === p, () => cb(docSnap(p)))
    };
  }
  function collection(c, filter) {
    const inCol = (q) => q.startsWith(c + "/");
    return {
      doc: (id) => doc(c + "/" + id),
      where: (f, op, v) => collection(c, (d) => { const x = d && d[f]; return op === "==" ? x === v : op === "!=" ? x !== v : op === ">" ? x > v : op === "<" ? x < v : op === ">=" ? x >= v : op === "<=" ? x <= v : true; }),
      get: () => ready.then(() => colSnap(c, filter)),
      add: (d) => { const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return write(c + "/" + id, d).then(() => doc(c + "/" + id)); },
      onSnapshot: (cb) => listen(inCol, () => cb(colSnap(c, filter)))
    };
  }
  const db = { doc, collection };

  const downloads = {
    save: async ({ filename, data }) => {
      const b = data instanceof Blob ? data : new Blob([data], { type: /\.pdf$/i.test(filename) ? "application/pdf" : /\.xlsx$/i.test(filename) ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" : "application/octet-stream" });
      const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000);
    }
  };

  window.claude = { use: async (n) => (n === "db" ? db : n === "downloads" ? downloads : null) };

  // upar ek chhoti line: data kahan se hai, aur is browser ke badlav kaise hatayein
  const note = () => {
    const changed = Object.keys(local).length;
    const bar = document.createElement("div");
    bar.id = "webNote";
    bar.innerHTML = "<span></span> <button type='button' hidden>Reset</button>";
    const t = { hl: "Per-Plant Cost Tool: data 23 Dec 2026 tak ka hai (Vibhor ji ke tool ki copy). Yahan kiye badlav sirf isi browser me rehte hain, sabke liye save nahi hote.",
      en: "Per-Plant Cost Tool: data as of 23 Dec 2026 (a copy of Vibhor's tool). Changes made here stay in this browser only; they are not saved for everyone.",
      hi: "प्रति पौधा लागत टूल: डेटा 23 Dec 2026 तक का है (विभोर जी के टूल की कॉपी)। यहाँ किए बदलाव सिर्फ इसी ब्राउज़र में रहते हैं, सबके लिए सेव नहीं होते।" }[LANG0] || "";
    const tc = { hl: " Aapke " + changed + " badlav is browser me hain.", en: " " + changed + " change(s) in this browser.", hi: " आपके " + changed + " बदलाव इस ब्राउज़र में हैं।" }[LANG0] || "";
    bar.firstChild.textContent = t + (changed ? tc : "");
    const btn = bar.querySelector("button");
    btn.hidden = !changed;
    btn.addEventListener("click", () => { if (confirm("Is browser ke saare badlav hata kar original copy wapas laayein?")) { localStorage.removeItem("pcost-local-v1"); location.reload(); } });
    document.body.prepend(bar);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", note); else note();
})();
