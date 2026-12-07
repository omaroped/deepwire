/**
 * M83 — PWA offline capability test
 * Registers the service worker on the production build, waits for
 * the shell to be cached, cuts the network, and verifies the
 * platform still boots: landing, concept overlay, and the offline
 * fallback for an uncached route.
 */
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
let failures = 0;
const fail = (m) => { failures++; console.error("  ✗ " + m); };
const ok = (m) => console.log("  ✓ " + m);

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));

/* 1 — load + SW registration */
await page.goto(BASE + "/", { waitUntil: "load" });
const swState = await page.evaluate(async () => {
  if (!("serviceWorker" in navigator)) return "unsupported";
  const reg = await navigator.serviceWorker.ready;
  return reg.active ? "active" : "pending";
});
if (swState !== "active") fail("service worker not active (" + swState + ")");
else ok("service worker registered + active");

/* 2 — caches populated */
await page.waitForTimeout(1500);
const cacheInfo = await page.evaluate(async () => {
  const names = await caches.keys();
  let total = 0;
  const per = {};
  for (const n of names) {
    const c = await caches.open(n);
    const keys = await c.keys();
    per[n] = keys.length;
    total += keys.length;
  }
  return { names, per, total };
});
console.log("  · caches:", JSON.stringify(cacheInfo.per));
if (!cacheInfo.names.some((n) => n.endsWith("-shell"))) fail("shell cache missing");
else ok("shell cache present (" + cacheInfo.total + " cached entries)");

/* warm the app a bit: open a concept (its chunks get runtime-cached),
   then reopen home so the shell is warm */
/* warm the app the way a learner does — IN-APP navigation. A card click is a
   client-side router transition: its RSC payload + lazy chunks are fetched
   through the SW and cached. (A URL goto is a full document load and warms
   nothing beyond that document — the offline replay below depends on the
   in-app visit.) */
await page.goto(BASE + "/ar", { waitUntil: "load" });
await page.waitForTimeout(1500);
await page.locator("article .dw-card-btn").first().click();
await page.waitForSelector('[role="dialog"]', { timeout: 15000 });
await page.waitForTimeout(2500);
await page.goto(BASE + "/ar", { waitUntil: "load" });
await page.waitForTimeout(1500);

/* 2b — R5 cache caps: the SW trims lanes FIFO after every put; assert no
   capped lane exceeds its cap once warm traffic has flowed through it */
const swSrc = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8");
const caps = Object.fromEntries(
  [...swSrc.matchAll(/\[([A-Z_]+)_CACHE\]: (\d+)/g)].map(([, k, v]) => [k.toLowerCase(), Number(v)])
);
const swVersion = swSrc.match(/const VERSION = "([^"]+)"/)?.[1] ?? "";
const capsNow = await page.evaluate(async (ver) => {
  const out = {};
  for (const n of await caches.keys()) {
    if (!n.startsWith(ver)) continue;
    const c = await caches.open(n);
    out[n] = (await c.keys()).length;
  }
  return out;
}, swVersion);
let capFails = 0;
for (const [n, count] of Object.entries(capsNow)) {
  const lane = Object.keys(caps).find((k) => n.endsWith("-" + k));
  if (lane && count > caps[lane]) {
    fail(`cache cap exceeded: ${n} = ${count} > cap ${caps[lane]}`);
    capFails++;
  }
}
if (!capFails) ok("cache caps respected " + JSON.stringify(capsNow));

/* 3 — go offline */
await ctx.setOffline(true);
ok("network cut");

/* 4 — landing offline */
await page.goto(BASE + "/", { waitUntil: "load" }).catch(() => {});
await page.waitForTimeout(1500);
const offlineH1 = await page.locator("h1").first().textContent().catch(() => null);
const offlineCards = await page.locator("article .dw-card-btn").count();
if (!offlineH1 || offlineCards < 5) fail("landing offline broken (h1: " + offlineH1 + ", cards: " + offlineCards + ")");
else ok("landing serves from cache offline (" + offlineCards + " cards)");

/* 5 — concept overlay offline (lazy chunk must come from cache) */
await page.locator("article .dw-card-btn").first().click().catch(() => {});
await page.waitForTimeout(3000);
const overlay = await page.locator('[role="dialog"]').count();
if (overlay < 1) fail("concept overlay failed offline (lazy chunk not cached)");
else ok("concept overlay opens offline (chunk from cache)");

/* 6 — uncached navigation → offline fallback */
await page.goto(BASE + "/concept/py-oop", { waitUntil: "load" }).catch(() => {});
await page.waitForTimeout(1500);
const bodyText = await page.evaluate(() => document.body.innerText.slice(0, 200));
if (/غير متصل/.test(bodyText)) ok("offline fallback page serves for cold navigation");
else if (/بايثون|Python|py-oop/i.test(bodyText)) ok("concept page was cached and serves offline");
else fail("offline fallback missing (got: " + bodyText.slice(0, 80) + ")");

/* 7 — errors while offline */
const fatal = errors.filter((e) => !/fetch|network|load failed/i.test(e));
if (fatal.length) fail("page errors offline: " + fatal[0]);
else ok("no fatal page errors offline");

await ctx.setOffline(false);
await browser.close();
console.log(failures === 0 ? "\nPWA OFFLINE: ALL PASS" : "\nPWA OFFLINE: " + failures + " FAILURES");
process.exit(failures ? 1 : 0);
