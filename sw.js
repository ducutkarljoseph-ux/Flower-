const CACHE_NAME = "flower-cache-v1";
const urlsToCache = [
  "./",           // cache index.html
  "./index.html"  // cache index.html explicitly
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});