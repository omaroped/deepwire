/*
 * D19 CI law (w6) — OFFLINE AFTER THE FIRST VISIT (FINISH-LINE §6, ORDERS 01:05).
 * Offline — no browser, no server. Static contract on the shipping artifacts:
 *
 *   1. public/sw.js is a REAL offline worker, not the S219 kill-switch:
 *      versioned caches, install-time precache of the shell + the offline
 *      page, a fetch handler, network-first navigations with an offline
 *      fallback, cache-first immutable chunks, RSC payloads replayed,
 *      Range passthrough (206 never poisons cacheFirst), cache caps.
 *   2. The worker is registered: sw-register.tsx registers /sw.js and is
 *      mounted in the [locale] layout.
 *   3. The offline fallback page exists under [locale] (static, noindex).
 *   4. The live offline harness exists (tests/pwa-offline.mjs) and is wired
 *      as test:pwa; this law is itself wired into test:ci (ratchet).
 *   5. The detector is a real detector (R5.4): the kill-switch fixture and a
 *      worker without a fetch handler MUST fail it.
 *
 * RED state (2026-10-29 dev): public/sw.js IS the kill-switch — the site
 * does not work offline. GREEN: real worker restored (deepwire-v5 lineage).
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const read = (p) => { try { return readFileSync(resolve(root, p), "utf8"); } catch { return ""; } };

let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${ok || !detail ? "" : " — " + detail}`);
  if (!ok) failures++;
};

/* ---------- the detector (shared logic, exported for the must-fail corpus) ---------- */

/* The S219 kill-switch signature is BEHAVIORAL, not a comment: a worker whose
   activate() unregisters itself and deletes every cache unfiltered — the
   "retire the worker" build. It must never ship. (A lawful activate() purges
   only caches whose name does NOT match the current VERSION — filtered.) */
export function isKillSwitch(src) {
  return /registration\.unregister\(\)/.test(src) &&
    /caches\.keys\(\)[^)]*map\(\(k\) => caches\.delete\(k\)\)/.test(src);
}

export function offlineContract(src) {
  const findings = [];
  const push = (law, ok) => { if (!ok) findings.push(law); return ok; };

  push("kill-switch must not ship", !isKillSwitch(src));
  push("worker self-unregister must not exist", !/registration\.unregister\(\)/.test(src));

  const version = src.match(/const VERSION = "(deepwire-v\d+)"/);
  push("worker declares a VERSION (deepwire-vN)", Boolean(version));

  /* install-time precache block: the offline page MUST be precached so the
     fallback exists even when the user's first visit is the last online one */
  const shell = src.match(/const SHELL_ASSETS = \[([\s\S]*?)\]/);
  const assets = shell ? shell[1] : "";
  for (const a of ['"/ar"', '"/en"', '"/ar/offline"', '"/en/offline"', '"/manifest.webmanifest"']) {
    push(`install precaches ${a}`, assets.includes(a));
  }
  push("precache adds each asset individually (one 404 must not fail install)",
    /SHELL_ASSETS\.map\(\(url\)\s*=>\s*\n?\s*cache\.add\(new Request\(url, \{ cache: "reload" \}\)\)\.catch/.test(src) ||
    /cache\.add\(new Request\(url, \{ cache: "reload" \}\)\)\.catch/.test(src));

  push("worker handles fetch", /addEventListener\("fetch"/.test(src));
  /* ORDERS 02:25: navigation MUST stay network-first — freshness is the
     primary stale-shell defense (the VERSION purge is the second). Assert
     the navigate handler fetches BEFORE it falls back to caches.match. */
  {
    const navIdx = src.indexOf('request.mode === "navigate"');
    const navBlock = navIdx >= 0 ? src.slice(navIdx, navIdx + 1200) : "";
    const fetchAt = navBlock.indexOf("await fetch(request)");
    const cacheAt = navBlock.indexOf("caches.match(request)");
    push("navigations are network-first with cache fallback",
      /request\.mode === "navigate"/.test(src) && fetchAt >= 0 && cacheAt > fetchAt);
  }
  /* the fallback chain must end at the precached offline page (both locales) */
  push("cold navigation falls back to the offline page",
    /caches\.match\("\/ar\/offline"\)/.test(src) && /caches\.match\("\/en\/offline"\)/.test(src));

  push("immutable /_next/static chunks are cache-first",
    /\/_next\/static\//.test(src) && /cacheFirst/.test(src));
  push("RSC payloads are cached for offline replay",
    /headers\.get\("rsc"\) === "1"/.test(src) || /["'`]rsc["'`]\) === "1"/.test(src));
  push("Range requests pass through untouched (206 never poisons cacheFirst)",
    /headers\.has\("range"\)/.test(src));
  push("activate purges caches from older versions",
    /addEventListener\("activate"/.test(src) && /caches\.keys\(\)/.test(src) && /caches\.delete\(/.test(src));
  /* R5 caps — also parsed by tests/pwa-offline.mjs (shape must stay in sync) */
  push("per-cache entry caps declared (SHELL/STATIC/RUNTIME lanes)",
    /\[SHELL_CACHE\]: \d+/.test(src) && /\[STATIC_CACHE\]: \d+/.test(src) && /\[RUNTIME_CACHE\]: \d+/.test(src));
  push("precached shell entries are protected from the FIFO trim",
    /SHELL_ASSETS\.map\(\(a\) => new URL\(a, self\.location\.origin\)\.href\)/.test(src));

  return findings;
}

/* ---------- run the law ---------- */

/* 1 — the worker itself */
const sw = read("public/sw.js");
expect("public/sw.js exists", sw.length > 0);
const versionMatch = sw.match(/const VERSION = "(deepwire-v\d+)"/);
if (sw) {
  expect("sw.js is not the S219 kill-switch", !isKillSwitch(sw), "kill-switch is shipping — the site does not work offline");
  const findings = offlineContract(sw);
  expect("sw.js satisfies the offline contract", findings.length === 0, findings.join("; "));
}

/* 0b — the VERSION ratchet (ORDERS 02:25 + 03:15): a deploy must never ship
   a changed worker under the old cache VERSION — the old worker would keep
   serving its own caches until the new one activates, and a same-VERSION
   logic change would collide with stale entries. If sw.js moved without a
   bump, this law fails the commit. Re-pin tests/ci/sw-version-ratchet.json
   IN THE SAME COMMIT as the sw.js change (the hash is sha256 of the file). */
{
  const ratchetPath = resolve(root, "tests/ci/sw-version-ratchet.json");
  let ratchet = null;
  try { ratchet = JSON.parse(readFileSync(ratchetPath, "utf8")); } catch { /* missing → fail below */ }
  expect("sw version ratchet file exists", Boolean(ratchet?.hash && ratchet?.version));
  if (ratchet) {
    const crypto = await import("node:crypto");
    const hash = crypto.createHash("sha256").update(sw).digest("hex");
    if (hash === ratchet.hash) {
      expect("sw.js unchanged → VERSION unchanged (ratchet pin holds)", versionMatch?.[1] === ratchet.version);
    } else {
      expect("sw.js changed → VERSION bumped (no stale-shell deploy)",
        Boolean(versionMatch) && versionMatch[1] !== ratchet.version,
        "re-pin tests/ci/sw-version-ratchet.json in the same commit");
    }
    expect("ratchet fingerprint uses sha256", /^[a-f0-9]{64}$/.test(ratchet.hash));
  }
}

/* 2 — registration is mounted */
const reg = read("src/components/platform/sw-register.tsx");
expect("sw-register.tsx registers /sw.js", /serviceWorker\.register\("\/sw\.js"\)/.test(reg));
expect("registration is production-only (dev caching must not fight HMR)",
  /NODE_ENV !== "production"/.test(reg));
const layout = read("src/app/[locale]/layout.tsx");
expect("SwRegister is imported in the [locale] layout",
  /import \{ SwRegister \} from "@\/components\/platform\/sw-register"/.test(layout));
expect("SwRegister is rendered in the [locale] layout", /<SwRegister\s*\/>/.test(layout));

/* 3 — the offline fallback page */
const offlinePage = read("src/app/[locale]/offline/page.tsx");
expect("offline page exists under [locale]", offlinePage.includes("export default"));
expect("offline page is a server component (zero client JS)",
  !/^"use client"/m.test(offlinePage) && !/^'use client'/m.test(offlinePage));
expect("offline page is noindex (metadata lives in the texts module by convention)",
  /robots:\s*\{\s*index:\s*false/.test(offlinePage) ||
  /robots:\s*\{\s*index:\s*false/.test(read("src/app/[locale]/offline/page-texts.ts")));
expect("offline copy lives in page-texts.ts (no-prose-literal law)",
  existsSync(resolve(root, "src/app/[locale]/offline/page-texts.ts")) && /PAGE_X1/.test(offlinePage));

/* 4 — the live harness exists and stays wired */
const pwa = read("tests/pwa-offline.mjs");
expect("tests/pwa-offline.mjs exists (live offline harness)", pwa.includes("setOffline(true)"));
expect("harness checks the offline fallback page", /غير متصل/.test(pwa));
const pkgRaw = read("package.json");
expect("package.json wires test:pwa", /"test:pwa":\s*"node tests\/pwa-offline\.mjs"/.test(pkgRaw));
expect("this law is wired into test:ci (ratchet)", pkgRaw.includes("tests/ci/d19-offline.test.mjs"));

/* 5 — the detector is a real detector (R5.4 must-fail corpus) */
const KILL_FIXTURE = `self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
  })());
});`;
expect("detector rejects the kill-switch fixture", isKillSwitch(KILL_FIXTURE));
{
  const noFetch = `const VERSION = "deepwire-v1";
const SHELL_CACHE = "deepwire-v1-shell"; const STATIC_CACHE = "deepwire-v1-static"; const RUNTIME_CACHE = "deepwire-v1-runtime";
const CACHE_CAPS = { [SHELL_CACHE]: 80, [STATIC_CACHE]: 400, [RUNTIME_CACHE]: 60 };
const SHELL_ASSETS = ["/ar", "/en", "/ar/offline", "/en/offline", "/manifest.webmanifest"];
self.addEventListener("install", () => {});
self.addEventListener("activate", (event) => { event.waitUntil((async () => { const keys = await caches.keys(); await Promise.all(keys.map((k) => caches.delete(k))); })()); });
`;
  const findings = offlineContract(noFetch);
  expect("detector rejects a worker with no fetch handler", findings.includes("worker handles fetch"));
  expect("must-fail fixture fails on ≥5 laws (not a vacuous pass)", findings.length >= 5, String(findings.length));
}
/* positive control: a minimal lawful worker passes the detector with zero findings */
{
  const GOOD = `const VERSION = "deepwire-v1";
const SHELL_CACHE = "deepwire-v1-shell"; const STATIC_CACHE = "deepwire-v1-static"; const RUNTIME_CACHE = "deepwire-v1-runtime";
const CACHE_CAPS = { [SHELL_CACHE]: 80, [STATIC_CACHE]: 400, [RUNTIME_CACHE]: 60 };
const SHELL_ASSETS = ["/ar", "/en", "/ar/offline", "/en/offline", "/manifest.webmanifest"];
self.addEventListener("install", (event) => { event.waitUntil((async () => { const cache = await caches.open(SHELL_CACHE); await Promise.all(SHELL_ASSETS.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => {}))); })()); });
self.addEventListener("activate", (event) => { event.waitUntil((async () => { const keys = await caches.keys(); await Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))); })()); });
async function trimCache(cacheName) {
  const cap = CACHE_CAPS[cacheName]; if (!cap) return;
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  const fixed = new Set(SHELL_ASSETS.map((a) => new URL(a, self.location.origin).href));
  let removed = 0;
  for (const k of keys) { if (removed >= keys.length - cap) break; if (fixed.has(k.url)) continue; await cache.delete(k); removed++; }
}
self.addEventListener("fetch", (event) => {
  const { request } = event; if (request.method !== "GET") return;
  const url = new URL(request.url); if (url.origin !== self.location.origin) return;
  if (request.headers.has("range")) return;
  if (request.headers.get("rsc") === "1") return event.respondWith(staleWhileRevalidate(request, SHELL_CACHE));
  if (request.mode === "navigate") { event.respondWith((async () => { try { return await fetch(request); } catch { const cached = await caches.match(request); if (cached) return cached; return (await caches.match("/ar/offline")) ?? (await caches.match("/en/offline")); } })()); return; }
  if (url.pathname.startsWith("/_next/static/")) return event.respondWith(cacheFirst(request, STATIC_CACHE));
});`;
  const findings = offlineContract(GOOD);
  expect("detector passes a lawful worker (zero findings)", findings.length === 0, findings.join("; "));
}

console.log(failures === 0 ? "d19-offline: PASS" : `d19-offline: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
