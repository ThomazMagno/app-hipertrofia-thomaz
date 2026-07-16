const CACHE='treino-thomaz-v1';
const ASSETS=['./','./index.html','./manifest.json','./videos/supino-reto.mp4','./videos/peck-deck.mp4','./videos/exercicio-3-revisar.mp4'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
