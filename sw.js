// 오프라인: 앱은 미리 담아 두고, 화면은 새 버전을 먼저 찾는다
const C = 'sh-467595e196', CORE = ['./', 'app.js?v=467595e196', 'stage.js?v=467595e196', 'fonts.css?v=467595e196', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sh-') && x !== C && x !== 'sh-fonts').map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/try/')) return;
  if (e.request.mode === 'navigate') { e.respondWith(Promise.race([fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put('./', c)); } return r; }), new Promise((_, f) => setTimeout(f, 4000))]).catch(() => caches.match('./').then(r => r || fetch(e.request)))); return; }
  const box = u.pathname.includes('/fonts/') ? 'sh-fonts' : C;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); caches.open(box).then(x => x.put(e.request, c)); } return n; })));
});
