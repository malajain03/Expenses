// Keeps a copy of the page on the phone, so it opens without waiting for the internet
const NAME = 'expense-page-2', FILES = ['./', './icon.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const old = (await caches.keys()).filter((n) => n.startsWith('expense-page-') && n !== NAME);
  await Promise.all(old.map((n) => caches.delete(n)));
  await self.clients.claim();
  // a new version arrived: show it straight away
  if (old.length) for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {});
})()));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (u.origin !== location.origin || e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') e.respondWith(caches.match('./').then((hit) => hit || fetch(e.request)));
  else if (u.pathname.endsWith('/icon.png')) e.respondWith(caches.match('./icon.png').then((hit) => hit || fetch(e.request)));
});
