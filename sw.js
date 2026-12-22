const CACHE_NAME = 'futbol-chileno-2026-v13';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './sofascore_data.js',
  './logos.js',
  './fm_data.js',
  './fm_engine.js',
  './career_engine.js',
  './tactics_lab.js',
  './audio.js',
  './app.js',
  './pwa.webmanifest',
  './icons/icon.svg',
  './icons/icon-128.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Estrategia Network-First 100% autónoma (sin llamadas a APIs externas)
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((networkRes) => {
        const clone = networkRes.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return networkRes;
      })
      .catch(() => caches.match(event.request))
  );
});
