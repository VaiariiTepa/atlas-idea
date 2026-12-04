// Retire le service worker de l’ancienne application à sa prochaine mise à jour.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('atlasidea-v3-1');
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
