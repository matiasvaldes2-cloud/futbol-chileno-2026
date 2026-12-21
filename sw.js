const CACHE_NAME = 'futbol-chileno-2026-v4';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './sofascore_data.js',
  './logos.js',
  './fm_data.js',
  './fm_engine.js',
  './live.js',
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

self.addEventListener('fetch', (event) => {
  if (
    event.request.url.includes('sofascore.com') ||
    event.request.url.includes('sofascore.app') ||
    event.request.url.includes('espn.com') ||
    event.request.url.includes('espncdn.com')
  ) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
