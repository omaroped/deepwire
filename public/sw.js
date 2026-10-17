// KILL-SWITCH BUILD (S219) — this service worker unregisters itself and
// purges all caches. Deployed only to retire a broken worker in the wild.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll();
    for (const c of clients) c.navigate(c.url);
  })());
});
