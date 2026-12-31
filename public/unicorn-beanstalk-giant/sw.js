// Network first: a new upload appears on the next online visit. The saved copy runs offline.
const CACHE = 'unicorn-beanstalk-giant';
const FILES = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'giants.json', 'trees.webp', 'sky.jpg',
  ...['wall', 'floor', 'wood', 'soil', 'bark'].flatMap(k => [k + '_d.jpg', k + '_n.jpg'])];
// Saved separately, so an outage at either one cannot block the install.
const OUTSIDE = ['https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js',
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@800&family=Nunito:wght@600;800&display=swap'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(FILES), ...OUTSIDE.map(u => c.add(u).catch(() => {}))])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') { const k = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, k)).catch(() => {})); }
      return r;
    }).catch(() => caches.open(CACHE).then(c => c.match(e.request).then(m => m || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error()))))
  );
});
