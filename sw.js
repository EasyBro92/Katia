// Permite instalar la app y abrirla sin conexión. Siempre intenta primero la red,
// así los cambios publicados se ven enseguida; la copia guardada solo se usa sin conexión.
const CACHE = 'salon-v1';
const FILES = ['./', 'css/styles.css', 'js/data.js', 'js/app.js', 'manifest.webmanifest', 'icons/icon-192.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request.url, { cache: 'no-cache' });
      if (response.ok) event.waitUntil(cache.put(request.url, response.clone()));
      return response;
    } catch (error) {
      const copy = await cache.match(request.url, { ignoreSearch: true });
      if (copy) return copy;
      throw error;
    }
  })());
});
