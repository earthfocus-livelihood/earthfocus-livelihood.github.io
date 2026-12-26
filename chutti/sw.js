/* Chutti app: phone notification. Push khaali aata hai, khabar yahan server se li jaati hai (isliye raaste me koi padh nahi sakta). */
const kv = (k, v) => new Promise((ok, no) => {
  const o = indexedDB.open('eff-chutti', 1); o.onupgradeneeded = () => o.result.createObjectStore('kv'); o.onerror = no;
  o.onsuccess = () => { const x = o.result.transaction('kv', 'readwrite'), s = x.objectStore('kv'), q = v === undefined ? s.get(k) : s.put(v, k); x.oncomplete = () => { o.result.close(); ok(q.result); }; x.onerror = no; };
});
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil((async () => {
  let list = [];
  try {
    const [token, lang, since, api] = await Promise.all([kv('token'), kv('lang'), kv('since'), kv('api')]);
    if (token) {
      const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 15000);
      const r = await (await fetch(api, { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ path: 'note', token, lang, since: since || 0 }) })).json(); clearTimeout(tm);
      list = r.list || []; if (list.length) await kv('since', Math.max(...list.map(n => n.at)));
    }
  } catch (err) {}
  if (!list.length) list = [{ title: 'Team ki chutti', body: 'Nayi soochna hai, app kholein', tab: 'home', tag: 'x' }];
  await Promise.all(list.map(n => self.registration.showNotification(n.title, { body: n.body, tag: n.tag, icon: 'icon-192.png', badge: 'badge-96.png', data: { tab: n.tab }, requireInteraction: n.tab === 'asks' })));
  for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ refresh: 1 });
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); const tab = e.notification.data?.tab || 'home'; e.waitUntil((async () => {
  const w = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(c => c.url.startsWith(self.registration.scope));
  if (w) { await w.focus(); w.postMessage({ tab }); } else await self.clients.openWindow('./#' + tab);
})()); });
