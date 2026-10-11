/* ============================================================
   M83 — DeepWire service worker
   Offline-first caching for an installable, plane-friendly
   learning platform.

   Strategy layers:
   · NAVIGATION  → network-first with cache fallback, then
                   /offline (static shell) when cold.
   · APP SHELL   → precached at install (/, /offline, manifest,
                   icons, brand, ledger).
   · CHUNKS      → /_next/static/* is content-hashed & immutable
                   → cache-first, forever.
   · FONTS       → cache-first (immutable woff2).
   · PYODIDE/MONACO → cache-first runtime caching: the first lab
                   visit warms ~36MB of vendored runtime so the
                   labs work fully offline afterwards.
   · API         · /api/explain → network-only; the tutor panel
                   carries its own deterministic offline fallback.
   · LEDGER      → /ledger/AGENTS.md precached (audit truth).

   Version bump CACHE on every deploy — activate() purges old
   caches so learners never see stale shells.
   ============================================================ */

const VERSION = "deepwire-v4";
const SHELL_CACHE = `${VERSION}-shell`;
const STATIC_CACHE = `${VERSION}-static`;
const RUNTIME_CACHE = `${VERSION}-runtime`;
const WASM_CACHE = `${VERSION}-wasm`;

const SHELL_ASSETS = [
  "/ar",
  "/en",
  "/ar/offline",
  "/en/offline",
  "/manifest.webmanifest",
  "/brand/icon-192.png",
  "/brand/icon-512.png",
  "/brand/icon-maskable-512.png",
  "/brand/apple-touch-icon.png",
  "/brand/og-image.png",
  "/logo.svg",
  "/ledger/AGENTS.md",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      /* addAll fails the whole install on one 404 — add individually */
      await Promise.all(
        SHELL_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => {
            /* offline page etc. must exist; icons are best-effort */
          })
        )
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

/* ---------- helpers ---------- */

const isStaticChunk = (url) => url.pathname.startsWith("/_next/static/");
const isFont = (url) => url.pathname.startsWith("/_next/static/media/") && url.pathname.endsWith(".woff2");
const isWasmRuntime = (url) => url.pathname.startsWith("/pyodide/") || url.pathname.startsWith("/monaco/");
const isApi = (url) => url.pathname.startsWith("/api/");

/* R5: per-cache entry cap — Cache Storage keys() is insertion-ordered, so this
   evicts oldest-inserted first (FIFO). Precache entries are protected: they back
   the cold-navigation offline fallback. Wasm is uncapped (fixed vendored set). */
const CACHE_CAPS = { [SHELL_CACHE]: 80, [STATIC_CACHE]: 400, [RUNTIME_CACHE]: 60 };
async function trimCache(cacheName) {
  const cap = CACHE_CAPS[cacheName];
  if (!cap) return;
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const excess = keys.length - cap;
  if (excess <= 0) return;
  const fixed = new Set(SHELL_ASSETS.map((a) => new URL(a, self.location.origin).href));
  let removed = 0;
  for (const k of keys) {
    if (removed >= excess) break;
    if (fixed.has(k.url)) continue;
    await cache.delete(k);
    removed++;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok || response.type === "opaque") {
    /* opaque responses (cross-origin, no-cors) can't be validated — store anyway */
    try {
      await cache.put(request, response.clone());
      trimCache(cacheName);
    } catch {
      /* status 206 / non-cacheable — skip */
    }
  }
  return response;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
        trimCache(cacheName);
      }
      return response;
    })
    .catch(() => undefined);
  return hit || (await network) || Response.error();
}

/* ---------- fetch router ---------- */

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* S221 — Range/encoding passthrough: a Range request (media seeking, resumable
     fetches) answers 206 PARTIAL — caching that into a cacheFirst lane would
     poison the entry with half a resource. Pass through to the network untouched. */
  if (request.headers.has("range")) return;

  /* RSC payloads (Next.js client-navigation fetches): stale-while-revalidate
     into the shell cache. Warmed routes replay OFFLINE — the client router
     gets its payload from cache and mounts the overlay without a network. */
  if (request.headers.get("rsc") === "1") {
    event.respondWith(
      (async () => {
        /* normalize the cache key: _rsc is a router-state hash and mode/step
           are client playback state — the same route must hit the same entry */
        const u = new URL(request.url);
        for (const p of ["_rsc", "mode", "step"]) u.searchParams.delete(p);
        const norm = new Request(u.toString(), { headers: { rsc: "1" } });
        const cache = await caches.open(SHELL_CACHE);
        const hit = await cache.match(norm);
        const network = fetch(request)
          .then((r) => {
            if (r.ok) {
              cache.put(norm, r.clone());
              trimCache(SHELL_CACHE);
            }
            return r;
          })
          .catch(() => undefined);
        return (await hit) ?? (await network) ?? Response.error();
      })()
    );
    return;
  }

  /* navigations: network-first → cache → /offline */
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          const cache = await caches.open(SHELL_CACHE);
          /* cache successful navigations of the app shell route */
          const isShell = url.pathname === "/" || url.pathname === "/ar" || url.pathname === "/en"
            || /^\/(ar|en)\/(concept|offline)\//.test(url.pathname) || /^\/(ar|en)$/.test(url.pathname);
          if (response.ok && isShell) {
            cache.put(request, response.clone()).then(() => trimCache(SHELL_CACHE));
          }
          return response;
        } catch {
          const cached = await caches.match(request);
          if (cached) return cached;
          const shell = (await caches.match("/ar")) ?? (await caches.match("/en"));
          if (shell) return shell;
          const offline = (await caches.match("/ar/offline")) ?? (await caches.match("/en/offline")) ?? (await caches.match("/offline"));
          return offline || new Response("offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
        }
      })()
    );
    return;
  }

  /* immutable build output: chunks, fonts */
  if (isStaticChunk(url)) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  /* vendored WASM runtimes: Pyodide (CPython) + Monaco — first lab
     visit warms them; afterwards the labs run fully offline */
  if (isWasmRuntime(url)) {
    event.respondWith(cacheFirst(request, WASM_CACHE));
    return;
  }

  /* brand + ledger: SWR keeps them fresh when online */
  if (url.pathname.startsWith("/brand/") || url.pathname.startsWith("/ledger/")) {
    event.respondWith(staleWhileRevalidate(request, SHELL_CACHE));
    return;
  }

  /* JSON APIs stay live (tutor has an in-app offline fallback) */
  if (isApi(url)) return;

  /* everything else on the origin (e.g. /audit probe assets): runtime SWR */
  event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE));
});

/* ---------- message channel: cache warming on demand ---------- */

self.addEventListener("message", (event) => {
  if (event.data?.type === "WARM_PYODIDE") {
    /* the python lab asks the SW to mirror the runtime into the cache;
       fetches through the SW populate cacheFirst entries as a side effect */
    event.waitUntil(
      (async () => {
        const cache = await caches.open(WASM_CACHE);
        const manifest = event.data.files || [];
        await Promise.all(
          manifest.map((f) =>
            cache.add(new Request(f, { cache: "reload" })).catch(() => {})
          )
        );
      })()
    );
  }
});
