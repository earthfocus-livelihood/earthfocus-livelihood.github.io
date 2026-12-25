/* Per-plant cost: do tab.
   1) "Poora tool"       = Vibhor ji ka tool jaisa hai waisa.
   2) "Result aur rates" = Result + Common assumptions ka har hissa apne alag tab me.
   Tool ka code nahi badla: yeh file sirf uske Results / Common assumptions view ko alag-alag dikhati hai. */
(function () {
  const L = (() => { try { const q = new URLSearchParams(location.search).get("lang"); if (q) return q; } catch (e) {}
    try { const m = (JSON.parse(localStorage.getItem("lpr-f") || "{}") || {}).mlang; return !m || m === "mix" ? "hl" : m; } catch (e) { return "hl"; } })();
  const tx = (o) => o[L] || o.hl;
  const OUTER = [
    ["full", { hl: "Poora tool", en: "Full tool", hi: "पूरा टूल" }],
    ["split", { hl: "Result aur rates", en: "Results and rates", hi: "नतीजे और दरें" }]
  ];
  // tool ke CGROUPS ka kram: c0 ropai, c1 supplements, c2 keet/badle paudhe, c3 paudhe, c4 bachav, c5 suraksha, c6 paani/drip, c7 paani ke dhanche, c8 staff
  const INNER = [
    ["res", { hl: "Result", en: "Results", hi: "नतीजे" }],
    ["c3", { hl: "Paudhe", en: "Saplings", hi: "पौधे" }],
    ["c0", { hl: "Ropai aur khaad-dawa", en: "Planting work and inputs", hi: "रोपाई और खाद-दवा" }],
    ["c1", { hl: "Extra khaad-dawa", en: "Supplements", hi: "अतिरिक्त खाद-दवा" }],
    ["c2", { hl: "Keet niyantran aur badle paudhe", en: "Pest control and replacements", hi: "कीट नियंत्रण और बदले पौधे" }],
    ["c4", { hl: "Bachav aur prati acre paudhe", en: "Survival and plants an acre", hi: "जीवित दर और प्रति एकड़ पौधे" }],
    ["c5", { hl: "Suraksha aur site ka kaam", en: "Protection and site work", hi: "सुरक्षा और साइट का काम" }],
    ["c6", { hl: "Paani, drip, kisaan ke kharche", en: "Water, drip, farmer's costs", hi: "पानी, ड्रिप, किसान के खर्च" }],
    ["c7", { hl: "Paani ke dhanche", en: "Water works", hi: "पानी के ढांचे" }],
    ["c8", { hl: "Staff aur overheads", en: "Manpower and overheads", hi: "स्टाफ और ओवरहेड" }]
  ];
  const KEY = "pcost-view";
  let st = { mode: "full", sub: "res", blank: [] };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  if (!Array.isArray(st.blank)) st.blank = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  const css = document.createElement("style");
  css.textContent =
    ".pcTabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}" +
    ".pcTabs button{font:600 13px Poppins,Arial,sans-serif;padding:7px 16px;border-radius:999px;border:1px solid #C9D0C2;background:#fff;color:#2F5426;cursor:pointer}" +
    ".pcTabs button.on{background:#2F5426;border-color:#2F5426;color:#fff}" +
    ".pcSub{display:none;flex-wrap:wrap;gap:2px;margin:18px 0 6px;border-bottom:1px solid #DDE3D6}" +
    ".pcSub a{padding:8px 12px;color:#6B6B6B;text-decoration:none;font:500 13px Poppins,Arial,sans-serif;border-bottom:3px solid transparent;margin-bottom:-1px;cursor:pointer}" +
    ".pcSub a.on{color:#2F5426;font-weight:600;border-bottom-color:#7DAA5B}" +
    ".pcSub .pcRef{margin-left:auto;align-self:center;font:600 12.5px Poppins,Arial,sans-serif;padding:5px 14px;border-radius:999px;border:1px solid #C9D0C2;background:#fff;color:#2F5426;cursor:pointer}" +
    ".pcSub .pcRef:hover{background:#E8F2DE}" +
    "body.pc-split #tabs{display:none!important}body.pc-split .pcSub{display:flex}" +
    "body.pc-split #v-common .secdesc,body.pc-split #v-common .cbar{display:none}" +
    "body.pc-split #commonEdit summary{pointer-events:none}" +
    "body.pc-split[data-cg='c3'] #v-inputs{display:block!important}" +
    "body.pc-split[data-cg='c3'] #v-inputs>.secdesc,body.pc-split[data-cg='c3'] #inputs>:not(details[data-g='sap']){display:none!important}" +
    "body.pc-split[data-cg='c3'] #inputs details[data-g='sap']>summary{pointer-events:none}" +
    "body.pc-split[data-cg='c3'] #v-common{display:block!important}body.pc-split[data-cg='c3'] #v-inputs .lockban{display:none}" +
    "body.pc-split:not([data-cg]) .pcRef{display:none}" +
    INNER.filter(([k]) => k !== "res").map(([k]) => "body.pc-split[data-cg='" + k + "'] #commonEdit details.grp:not([data-g='" + k + "'])").join(",") + "{display:none}";
  document.head.appendChild(css);

  let outer, sub;
  function openAll() {
    try { if (typeof openGrp !== "undefined" && typeof renderCommon === "function") { let add = false; INNER.forEach(([k]) => { if (k !== "res" && !openGrp.has(k)) { openGrp.add(k); add = true; } }); if (add) renderCommon(); if (!openGrp.has("sap") && typeof buildInputs === "function") { openGrp.add("sap"); buildInputs(); } } } catch (e) {}
  }
  function go(t) {
    if (location.hash.slice(1) === t) { try { showTab(t); } catch (e) {} } else location.hash = t;
  }
  function apply() {
    const split = st.mode === "split";
    document.body.classList.toggle("pc-split", split);
    outer.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.m === st.mode));
    sub.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.dataset.s === st.sub));
    if (split) {
      if (st.sub === "res") { document.body.removeAttribute("data-cg"); go("results"); }
      else { document.body.setAttribute("data-cg", st.sub); openAll(); go("common"); }
    }
  }
  function init() {
    const tabs = document.getElementById("tabs");
    if (!tabs) return;
    outer = document.createElement("div");
    outer.className = "pcTabs"; outer.setAttribute("role", "tablist");
    OUTER.forEach(([m, lab]) => { const b = document.createElement("button"); b.type = "button"; b.dataset.m = m; b.textContent = tx(lab);
      b.addEventListener("click", () => { if (st.mode === m) return; st.mode = m; save(); if (m === "full") go("results"); apply(); }); outer.appendChild(b); });
    const note = document.getElementById("webNote");
    if (note) note.after(outer); else document.body.prepend(outer);
    sub = document.createElement("nav");
    sub.className = "pcSub";
    INNER.forEach(([s, lab]) => { const a = document.createElement("a"); a.dataset.s = s; a.textContent = tx(lab);
      a.addEventListener("click", () => { st.sub = s; save(); apply(); }); sub.appendChild(a); });
    // Refresh: is tab ke bharne wale khane khali (0) ho jaate hain; har line ka "Reset" purani value wapas laata hai
    const ref = document.createElement("button");
    ref.type = "button"; ref.className = "pcRef";
    ref.textContent = "\u21bb " + tx({ hl: "Refresh", en: "Refresh", hi: "रिफ्रेश" });
    ref.title = tx({ hl: "Is tab ke saare bharne wale khane khali karein (har line ka Reset purani value wapas laata hai)", en: "Empty every value box on this tab (each line's Reset brings its value back)", hi: "इस टैब के सारे भरने वाले खाने खाली करें (हर लाइन का Reset पुरानी वैल्यू वापस लाता है)" });
    ref.addEventListener("click", () => {
      const g = document.querySelector("#commonEdit details.grp[data-g='" + st.sub + "']");
      if (!g) return;
      const ins = [...g.querySelectorAll("input[data-c]")].filter((i) => !i.disabled);
      ins.forEach((i) => { if (!st.blank.includes(i.dataset.c)) st.blank.push(i.dataset.c); });
      save();
      // tool har badlav par list dobara banata hai, isliye har khana naye sire se dhoondhte hain
      ins.map((i) => i.dataset.c).forEach((k) => { const el = document.querySelector("#commonEdit input[data-c='" + k + "']"); if (el) { el.value = ""; el.dispatchEvent(new Event("input", { bubbles: true })); } });
      setTimeout(blankIt, 50);
    });
    sub.appendChild(ref);
    tabs.before(sub);
    // tool ki group list badle to bhi (re-render) chuna hua hissa khula rahe
    const ce = document.getElementById("commonEdit");
    const blankIt = () => { if (!ce) return; ce.querySelectorAll("input[data-c]").forEach((i) => { if (st.blank.includes(i.dataset.c) && i !== document.activeElement && Number(i.value) === 0) { i.value = ""; i.placeholder = "0"; } }); };
    document.addEventListener("input", (e) => { const k = e.isTrusted && e.target && e.target.dataset && e.target.dataset.c; if (k && e.target.value !== "" && st.blank.includes(k)) { st.blank = st.blank.filter((x) => x !== k); save(); } }, true);
    document.addEventListener("click", (e) => { const k = e.target && e.target.dataset && e.target.dataset.creset; if (k) { st.blank = st.blank.filter((x) => x !== k && x.indexOf(k + "_") !== 0); save(); } }, true);
    if (ce) new MutationObserver(() => { blankIt(); if (st.mode === "split") ce.querySelectorAll("details.grp:not([open])").forEach((d) => { if (d.dataset.g === st.sub) d.open = true; }); }).observe(ce, { childList: true });
    apply(); blankIt();
  }
  if (document.readyState === "complete") setTimeout(init, 300); else addEventListener("load", () => setTimeout(init, 300));
})();
