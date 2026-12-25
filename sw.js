/* Livelihood app: install hone ke liye service worker.
   Site ke apne pages/files: pehle network se (taaki naya version turant aaye), net na ho to aakhri save copy.
   Sheet ka data (Google Apps Script) aur map tiles yahan cache nahi hote. */
const C = "lh-v2";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["/", "/login.html", "/auth.js", "/manifest.webmanifest", "/icons/icon-192.png"]).catch(() => {}))); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: r.mode === "navigate" }).then(m => m || caches.match("/"))));
});
