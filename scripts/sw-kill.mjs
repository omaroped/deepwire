// S219 — the SW kill-switch: SW_KILL=1 bun run build ships a sw.js whose
// ONLY job is to unregister itself and purge every cache it owns. The
// nuclear option for a service-worker bug in the wild: the NEXT deploy
// replaces the old worker for every client, then cleanly removes all caches.
// The normal build never touches this file (the script runs only when the
// flag is set — see the build script).
import fs from "node:fs";
const KILL = `// KILL-SWITCH BUILD (S219) — this service worker unregisters itself and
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
`;
fs.writeFileSync("public/sw.js", KILL);
console.log("sw-kill: public/sw.js replaced with the self-unregistering variant");
