# Wave R-B2 — Service Worker cache-eviction audit (Unit R5)

> Scope: `public/sw.js` (v3, restored) cache policy vs the "minimum resources" directive.
> READ-ONLY audit: no code touched; patch proposals below are proposals only.
> Agent: subagent R-B2 · Date: 2026-10-11 · Refs: reconciliation R5 row, `docs/archive/plan/optimization-waves.md`.

## 1. File facts

- `public/sw.js` — **220 lines / 7,971 B** (task brief said 191; actual on disk is 220 — the
  restored v3 with RSC lane + S221 Range passthrough). Vanilla SW, **no Workbox** (no
  workbox/* dependency in package.json → no `ExpirationPlugin`, no `maxEntries`/`maxAgeSeconds`
  anywhere in the repo's SW path).
- Cache names (`sw.js:25-29`): `VERSION = "deepwire-v3"` → `deepwire-v3-shell`, `-static`,
  `-runtime`, `-wasm`.

## 2. Precache inventory (install-time, `SHELL_ASSETS` — sw.js:31-44, **12 entries**)

| # | URL | Bytes (on disk) |
|---|-----|-----------------|
| 1 | `/ar` (prerendered HTML) | 71,185 |
| 2 | `/en` (prerendered HTML) | 69,707 |
| 3 | `/ar/offline` | 23,370 |
| 4 | `/en/offline` | 22,810 |
| 5 | `/manifest.webmanifest` | 1,806 |
| 6 | `/brand/icon-192.png` | 7,196 |
| 7 | `/brand/icon-512.png` | 13,171 |
| 8 | `/brand/icon-maskable-512.png` | 6,505 |
| 9 | `/brand/apple-touch-icon.png` | 6,560 |
| 10 | `/brand/og-image.png` | 80,518 |
| 11 | `/logo.svg` | 1,065 |
| 12 | `/ledger/AGENTS.md` | 3,515 |

- Static files under `public/`: **120,336 B ≈ 0.11 MB**; page HTML from `.next/server/app/`:
  **187,072 B ≈ 0.18 MB**.
- **Total install-time precache ≈ 307 KB raw (~0.3 MB)** — light; install is cheap and
  `install` adds individually so one 404 can't fail it (sw.js:50-57). ✔

## 3. Runtime lanes (fetch router, sw.js:112-200)

| Lane | Cache | Strategy | Cap? | Eviction? | Risk | Recommended fix |
|------|-------|----------|------|-----------|------|-----------------|
| RSC payloads (`rsc:1`, sw.js:127-147) | `-shell` | stale-while-revalidate, key-normalized (`_rsc`,`mode`,`step` stripped) | **NO** | **NO** (within a version) | **med** | FIFO cap ~80 entries + protect precache (P1) |
| Navigations (sw.js:150-173) | `-shell` | network-first → cache → offline; `cache.put` for shell-route HTML (L160) | **NO** | **NO** | **med** | same cap as RSC lane (shared `SHELL_CACHE`) (P1) |
| Chunks + fonts `/_next/static/*` (sw.js:177-180) | `-static` | cache-first "forever" (L11-12 comment) | **NO** | **NO** within a version | **low-med** | FIFO cap ~400 entries = one-deploy footprint bound (P1) |
| WASM `/pyodide/*` `/monaco/*` (sw.js:184-187, `WARM_PYODIDE` msg L204-219) | `-wasm` | cache-first + message-driven warm | de-facto cap = fixed vendored set (48 files, ~25.4 MB) | none needed | **low** | none — deliberate offline-first warm; do NOT cap (would break labs) |
| Brand + ledger (sw.js:190-193) | `-shell` | SWR | NO | NO | low | bounded by fixed file set; covered by P1 cap anyway |
| Catch-all `/audit` probes & misc (sw.js:199) | `-runtime` | SWR on **any** same-origin GET incl. query-string variants | **NO** | **NO** | **med** | FIFO cap ~60 entries (P1) |
| `/api/*` (L196), cross-origin (L117), Range requests (L122) | — | passthrough / network-only | n/a | n/a | none | none |

Growth math (steady state, one version, the full 62-concept catalog × 2 locales visited — 248 pages worst case):
shell ≈ 4 precache pages + ~250 concept navigations (~70 KB HTML each ≈ 17 MB) + one RSC
payload per visited route (~10-30 KB each) → **~20 MB shell lane**; static ≈ 320 files /
8.4 MB (`du -sh .next/static`); wasm = 11.7 MB pyodide (6 files) + 13.7 MB monaco (42 files)
= **~25.4 MB fixed**; runtime = open-ended (URL-space unbounded). Worst realistic client
footprint ≈ **55 MB+ and growing with every unique URL/query** — until the user (or browser
quota pressure) clears it. Browser quota eviction is whole-origin and non-deterministic: an
eviction event would silently break the offline promise the PWA makes.

## 4. Eviction verdict — quoted evidence

**No lane has any size cap, LRU, TTL, or trim logic.** There is no `cache.keys().length`
check, no oldest-entry delete, no `ExpirationPlugin` equivalent anywhere in the file.

- The only eviction in the SW is the **version purge on activate** (whole-cache, not
  per-entry), sw.js:63-73:
  ```js
  const keys = await caches.keys();
  await Promise.all(
    keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))
  );
  ```
- Version bump is **manual-by-comment**, sw.js:21-22: *"Version bump CACHE on every deploy —
  activate() purges old caches so learners never see stale shells."* If a deploy ships
  without bumping `deepwire-v3`, the static lane accumulates the new deploy's chunk hashes
  alongside the old ones with nothing ever deleted (unbounded across deploys).
- The four `cache.put` sites (L90 cacheFirst, L103 SWR, L139 RSC, L160 navigation) plus
  `cache.add` (L53, L214) all insert with **zero post-insert trimming**:
  ```js
  await cache.put(request, response.clone());        // L90  — cacheFirst, no trim
  if (response.ok) cache.put(request, response.clone());  // L103 — SWR, no trim
  if (r.ok) cache.put(norm, r.clone());              // L139 — RSC, no trim
  cache.put(request, response.clone());              // L160 — navigation, no trim
  ```

**Verdict: CAP = NO on shell / static / runtime lanes; de-facto cap only on the wasm lane
(fixed vendored file set). Unbounded-growth risk = YES (runtime lane in principle; shell
lane ~20 MB per version; static lane across deploys if the manual bump is skipped).**

## 5. Test coverage — `tests/pwa-offline.mjs` (99 lines)

Asserts **functional offline behavior only**; nothing about cache limits or eviction:
- SW registered+active (L28), shell cache exists by `-shell` name suffix and it *logs* the
  total entry count without asserting a bound (L33-47);
- offline landing renders ≥5 cards (L73), concept overlay opens from cached chunk (L80),
  cold navigation hits the `/ar/offline` fallback (L84-89), no fatal page errors (L93).
- Sister test `tests/pyodide-offline.mjs` similarly asserts wasm entry **count ≥ 5** (L43) —
  presence, not caps. So no gate would catch a runaway cache today.

## 6. Patch proposal (P1 — NOT applied; sw.js is out of R-B2 scope)

Minimal FIFO cap, ~20 lines, no dependencies, no behavior change while under cap.
Cache Storage `keys()` is insertion-ordered → oldest-inserted evicts first (FIFO; good
enough — entries re-fetch fresh on next request after eviction). Precache entries are
protected because the cold-navigation fallback depends on them (sw.js:166-168).

```diff
--- a/public/sw.js
+++ b/public/sw.js
@@ helpers (after isApi, ~L80)
+/* R5: per-cache entry cap — Cache Storage keys() is insertion-ordered, so this
+   evicts oldest-inserted first (FIFO). Precache entries are protected: they back
+   the cold-navigation offline fallback. Wasm is uncapped (fixed vendored set). */
+const CACHE_CAPS = { [SHELL_CACHE]: 80, [STATIC_CACHE]: 400, [RUNTIME_CACHE]: 60 };
+async function trimCache(cacheName) {
+  const cap = CACHE_CAPS[cacheName];
+  if (!cap) return;
+  const cache = await caches.open(cacheName);
+  const keys = await cache.keys();
+  const excess = keys.length - cap;
+  if (excess <= 0) return;
+  const fixed = new Set(SHELL_ASSETS.map((a) => new URL(a, self.location.origin).href));
+  let removed = 0;
+  for (const k of keys) {
+    if (removed >= excess) break;
+    if (fixed.has(k.url)) continue;
+    await cache.delete(k);
+    removed++;
+  }
+}
@@ cacheFirst (L90)
-      await cache.put(request, response.clone());
+      await cache.put(request, response.clone());
+      trimCache(cacheName);
@@ staleWhileRevalidate (L103)
-      if (response.ok) cache.put(request, response.clone());
+      if (response.ok) { cache.put(request, response.clone()); trimCache(cacheName); }
@@ RSC lane (L139)
-            if (r.ok) cache.put(norm, r.clone());
+            if (r.ok) { cache.put(norm, r.clone()); trimCache(SHELL_CACHE); }
@@ navigation lane (L160)
-            cache.put(request, response.clone());
+            cache.put(request, response.clone()).then(() => trimCache(SHELL_CACHE));
```

Cap rationale: shell 80 ≈ 12 precache + ~30 visited pages × (HTML + RSC) → bounds the lane
at ~6-8 MB instead of ~20 MB; static 400 > one deploy's 320 files → no same-version churn,
but cross-deploy accumulation now self-bounds at ~10 MB; runtime 60 bounds the open-ended
catch-all at a few MB. `trimCache` is fire-and-forget on the response path (latency-neutral).

Risk note for whoever applies P1:
- **FIFO ≠ true LRU** — it evicts insertion order, not recency-of-use; a long-running
  session could evict a page still in use, which then simply re-fetches online (graceful).
- **Do not cap WASM_CACHE** — trimming it evicts the 25 MB pyodide/monaco runtime the labs
  promise offline (`tests/pyodide-offline.mjs` would fail).
- After P1, extend `pwa-offline.mjs` with a post-warm assertion that `shell` entry count
  ≤ CACHE_CAPS (currently nothing guards caps — §5).
- Ship P1 together with a `VERSION` bump (`deepwire-v3` → `v4`) so activate() purges the
  currently-untrimmed v3 caches on deploy.

## 7. Method notes

- Full read of `public/sw.js` (220 L); greps for workbox/expiration (none in package.json or
  SW path); `du -sb` on every `SHELL_ASSETS` file and lane directory; prerendered HTML sizes
  from `.next/server/app/*.html` (R-A's fresh prod build, Oct 11 09:34); entry counts via
  `find | wc -l` (`.next/static` 320, pyodide 6, monaco 42); read `tests/pwa-offline.mjs` +
  `tests/pyodide-offline.mjs` + `src/components/platform/sw-register.tsx` (update-toast
  strategy; skipWaiting only on user accept — no eviction relevance). No servers, no builds,
  no writes outside this report + worklog.
