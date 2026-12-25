/* NBL Planning Tool on the public website.
   The tool was built as a Claude artifact and talks to window.claude (saved data, downloads, Google Sheets).
   This file gives it the same calls here:
   - db: the tool's saved data (patches, households, rates…) from data.json, a copy taken from the artifact.
         Changes made here are kept only in this browser (localStorage); "Reset" brings back the copy.
   - mcp: Google Sheets get_values for the two RG sheets, served by the Apps Script API (path=rg).
   - downloads: saves files (PDF / Excel) to the computer. */
(function () {
  const API = "https://script.google.com/macros/s/AKfycbw_VGrkTUQ1nfjJMBo3VA7gM-xwd39XF5Y4JMSmsB57KRkAmPzlAH5hTSBU8a0y69fu/exec";
  const LOCAL = "nbl-local-v1";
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

  // Google Sheets: only the two RG sheets, read through the website's Apps Script API
  // RG page ke saath ek hi browser copy: pichhla data turant milta hai, naya peeche se aakar agli baar ke liye rakh liya jata hai
  const RGK = "lh2-rg";
  let rgP = null;
  const rgNet = () => fetch(API + "?api=1&path=rg").then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then((d) => { if (!d || !d.sheets) throw new Error("RG data is not set up on the server yet"); try { localStorage.setItem(RGK, JSON.stringify(d)); } catch (e) {} return d; });
  const rgData = () => {
    if (rgP) return rgP;
    let saved = null; try { saved = JSON.parse(localStorage.getItem(RGK) || "null"); } catch (e) {}
    if (saved && saved.sheets) { rgNet().catch(() => {}); return (rgP = Promise.resolve(saved)); }
    return (rgP = rgNet().catch((e) => { rgP = null; throw e; }));
  };
  rgData().catch(() => {});   // page khulte hi RG data mangwa lo, tool ke maangne ka intezaar na ho
  const colN = (s) => s.split("").reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
  const mcp = {
    callTool: (server, tool, args) => {
      if (!/sheets/i.test(server) || tool !== "get_values") return Promise.reject(Object.assign(new Error("Not available on the website"), { code: "not_connected" }));
      return rgData().then((d) => {
        const m = String(args.range || "").match(/^'?(.*?)'?!([A-Z]+)(\d+):([A-Z]+)(\d+)$/);
        const tab = m ? m[1] : "";
        const hit = Object.values(d.sheets).find((x) => x.id === args.spreadsheetId && x.tab === tab);
        if (!hit) throw new Error("This sheet is not served by the website: " + args.range);
        if (hit.error) throw new Error(hit.error);
        let v = hit.values || [];
        if (m) { const c0 = colN(m[2]) - 1, c1 = colN(m[4]), r0 = +m[3] - 1, r1 = +m[5]; v = v.slice(r0, r1).map((r) => r.slice(c0, c1)); }
        return { range: args.range, values: v };
      });
    }
  };

  const downloads = {
    save: async ({ filename, data }) => {
      const b = data instanceof Blob ? data : new Blob([data], { type: /\.pdf$/i.test(filename) ? "application/pdf" : /\.xlsx$/i.test(filename) ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" : "application/octet-stream" });
      const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 8000);
    }
  };

  window.claude = { use: async (n) => (n === "db" ? db : n === "mcp" ? mcp : n === "downloads" ? downloads : null) };

  // A quiet note at the top: where the data comes from, and how to undo local changes
  const note = () => {
    const changed = Object.keys(local).length;
    const bar = document.createElement("div");
    bar.id = "webNote";
    bar.innerHTML = "<span></span> <button type='button' hidden>Reset</button>";
    bar.firstChild.textContent = "NBL Planning Tool: saved data 21 Dec 2026 tak ka hai. Yahan kiye badlav sirf isi browser me rehte hain, sabke liye save nahi hote." + (changed ? " Aapke " + changed + " badlav is browser me hain." : "");
    const btn = bar.querySelector("button");
    btn.hidden = !changed;
    btn.addEventListener("click", () => { if (confirm("Is browser ke saare badlav hata kar original copy wapas laayein?")) { localStorage.removeItem(LOCAL); location.reload(); } });
    document.body.prepend(bar);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", note); else note();
})();
