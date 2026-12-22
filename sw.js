const CACHE_NAME = 'gestao-conexoes-v4';
const ASSETS = ['./', './index.html', './manifest.json', './icone-512.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting(); // Força o novo Service Worker a assumir na hora
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

// Apaga o cache da versão anterior automaticamente
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('https://google.com')) {
    return;
  }
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
