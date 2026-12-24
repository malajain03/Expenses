// Keeps a copy of the page on the phone, so it opens without waiting for the internet
const NAME = 'expense-page-1';
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('expense-page-') && n !== NAME).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  const fresh = fetch(e.request).then(async (r) => { if (r.ok) await (await caches.open(NAME)).put('./', r.clone()); return r; });
  e.respondWith(caches.match('./').then((hit) => hit || fresh));
  e.waitUntil(fresh.catch(() => {}));
});
