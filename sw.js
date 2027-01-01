// 오프라인: 앱은 미리 담아 두고, 화면은 새 버전을 먼저 찾는다
const C = 'sh-d4a1f24857', CORE = ['./', 'app.js?v=d4a1f24857', 'stage.js?v=d4a1f24857', 'fonts-more.css?v=d4a1f24857', 'manifest.webmanifest', 'icon-192.png', 'fonts/en700.woff2?v=8616e381', 'fonts/en800.woff2?v=8616e381', 'fonts/han-en.woff2?v=8616e381', 'fonts/han-ko.woff2?v=8616e381', 'fonts/plex400-en.woff2?v=8616e381', 'fonts/plex400-ko.woff2?v=8616e381', 'fonts/plex500-en.woff2?v=8616e381', 'fonts/plex500-ko.woff2?v=8616e381', 'fonts/plex600-en.woff2?v=8616e381', 'fonts/plex600-ko.woff2?v=8616e381'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sh-') && x !== C && x !== 'sh-fonts').map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/try/') || /\/(privacy|terms)\.html$/.test(u.pathname)) return;   // 시험 주소(try/)와 약관은 건드리지 않는다. 담으면 오프라인 앱 화면을 덮어쓴다
  if (e.request.mode === 'navigate') { e.respondWith(Promise.race([fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put('./', c)); } return r; }), new Promise((_, f) => setTimeout(f, 4000))]).catch(() => caches.match('./').then(r => r || fetch(e.request)))); return; }
  const box = u.pathname.includes('/fonts/') ? 'sh-fonts' : C;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (n.ok) { const c = n.clone(); caches.open(box).then(x => x.put(e.request, c)); } return n; })));
});
