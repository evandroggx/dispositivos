const CACHE_NAME = 'gestao-conexoes-v28';
const ASSETS = [
  './',
  './index.html',
  './topologia.html',
  './vis-network.min.js',
  './manifest.json',
  './icone-512.png'
];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Tenta sempre baixar a versão mais nova da internet; se estiver offline, usa o cache
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('https://google.com')) {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, resClone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
