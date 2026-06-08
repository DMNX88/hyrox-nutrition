const CACHE_NAME = 'hyrox-nutrition-gel-kurma-v1-20260608';
const ASSETS = ['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null)))); self.clients.claim(); });
self.addEventListener('fetch', event => { event.respondWith(caches.match(event.request).then(resp => resp || fetch(event.request).then(net => { const copy = net.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); return net; }).catch(() => caches.match('./index.html')))); });
