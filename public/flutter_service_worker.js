// An earlier version of this site installed a service worker at this URL that caches
// the old pages. This one replaces it: it clears those caches, removes itself
// and reloads open tabs. Keep it until returning visitors have picked it up.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key)
    await self.registration.unregister()
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url)
  })())
})
