// Service worker for MohStay PWA installability
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Passthrough to network, satisfying PWA requirements
  event.respondWith(fetch(event.request));
});
