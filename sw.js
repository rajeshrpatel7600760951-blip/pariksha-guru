const CACHE_NAME = 'pariksha-guru-v2';
const urlsToCache = [
  '/pariksha-guru/',
  '/pariksha-guru/index.html',
  '/pariksha-guru/manifest.json',
  '/pariksha-guru/1000109452.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
