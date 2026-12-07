/* ============================================================
   DeepWire service worker — deepwire-v5 (D19, w6)
   OFFLINE AFTER THE FIRST VISIT (FINISH-LINE §6).

   Restores the offline contract that S219 retired with the
   kill-switch build, on the v4 lineage (cache caps, Range
   passthrough, RSC replay), with the navigation lanes updated
   to the current route shape /<locale>/<course>/<concept>.

   Strategy layers:
   · NAVIGATION  → network-first; every successful same-origin
                   document is cached (FIFO-capped, precache
                   protected), so each page a learner VISITS
                   replays offline. Cold navigation falls back to
                   the last cached shell, then /<locale>/offline.
   · APP SHELL  → precached at install (/ar, /en, both offline
                   pages, manifest, icons, brand, ledger).
   · CHUNKS     → /_next/static/* is content-hashed & immutable
                  → cache-first, forever (FIFO-capped).
   · RSC        → Next.js client-navigation payloads cached
                  (normalized: _rsc/mode/step stripped) so in-app
                  visits replay through the client router offline.
   · WASM       → pyodide/monaco cache-first: the first lab visit
                  warms the vendored runtime; labs then run fully
                  offline (WARM_PYODIDE message mirrors the set).
   · API        → /api/* network-only; the tutor panel carries
                  its own deterministic offline fallback.
   · Range      → 206 passthrough — a partial response never
                  poisons a cacheFirst lane.

   VERSION bumps on every deploy; activate() purges old caches so
   learners never see stale shells. Install adds each asset
   individually — one 404 must not fail the whole install.
   ============================================================ */

const VERSION = "deepwire-v6";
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
  "/manifest-en.webmanifest",
  "/brand/icon-192.png",
  "/brand/icon-512.png",
  "/brand/icon-maskable-512.png",
  "/brand/apple-touch-icon.png",
  "/brand/og-image.png",
  "/brand/og-ar.png",
  "/brand/og-en.png",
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

async function staleWhileRevalidate(request, cacheName, normKey) {
  const cache = await caches.open(cacheName);
  const key = normKey || request;
  const hit = await cache.match(key);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(key, response.clone());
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
     gets its payload from cache and mounts the page without a network. */
  if (request.headers.get("rsc") === "1") {
    event.respondWith(
      (async () => {
        /* normalize the cache key: _rsc is a router-state hash and mode/step
           are client playback state — the same route must hit the same entry */
        const u = new URL(request.url);
        for (const p of ["_rsc", "mode", "step"]) u.searchParams.delete(p);
        const norm = new Request(u.toString(), { headers: { rsc: "1" } });
        return staleWhileRevalidate(request, SHELL_CACHE, norm);
      })()
    );
    return;
  }

  /* navigations: network-first → this page's cache → shell → /offline */
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok && response.type === "basic") {
            /* every page the learner visits replays offline afterwards;
               FIFO-capped so the lane cannot grow without bound */
            const cache = await caches.open(SHELL_CACHE);
            cache.put(request, response.clone()).then(() => trimCache(SHELL_CACHE));
          }
          return response;
        } catch {
          const cached = await caches.match(request);
          if (cached) return cached;
          /* same locale as the miss: /<locale>/... → prefer that locale */
          const loc = /^\/(ar|en)\b/.test(url.pathname) ? url.pathname.slice(1, 3) : "ar";
          const shell = (await caches.match(`/${loc}`)) ?? (await caches.match("/ar")) ?? (await caches.match("/en"));
          if (shell) return shell;
          const offline = (await caches.match(`/${loc}/offline`)) ?? (await caches.match("/ar/offline")) ?? (await caches.match("/en/offline"));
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

/* ---------- message channel ---------- */

self.addEventListener("message", (event) => {
  /* sw-register's update toast: accept → the waiting worker takes over */
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();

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
