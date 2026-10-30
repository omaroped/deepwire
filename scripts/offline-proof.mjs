/* D19 w6 — offline proof screenshots for the evidence dir */
import { chromium } from "playwright";
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3123";
const OUT = process.argv[2] || "/tmp/d19offline";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();

/* first visit: SW installs, shell + visited routes cached */
await page.goto(BASE + "/ar", { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(2500);
await page.goto(BASE + "/ar/robotics/rb-ik", { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(2500);
const swState = await page.evaluate(async () => (await navigator.serviceWorker.ready).active ? "active" : "none");
console.log("SW:", swState);

/* cut the network */
await ctx.setOffline(true);

/* 1 — a VISITED route replays offline */
await page.goto(BASE + "/ar/robotics/rb-ik", { waitUntil: "load", timeout: 30000 }).catch(() => {});
await page.waitForTimeout(2000);
await page.screenshot({ path: `${OUT}/offline-rb-ik-replay-390.png` });
const h1 = await page.locator("h1").first().textContent().catch(() => "none");
console.log("visited route offline h1:", (h1 ?? "").slice(0, 40));

/* 2 — the home landing replays offline */
await page.goto(BASE + "/ar", { waitUntil: "load", timeout: 30000 }).catch(() => {});
await page.waitForTimeout(2000);
await page.screenshot({ path: `${OUT}/offline-home-replay-390.png` });
const cards = await page.locator("article button, [id=journey] article").count();
console.log("home offline cards:", cards);

/* 3 — a COLD (never-visited) route lands on the offline page */
await page.goto(BASE + "/ar/python/py-files", { waitUntil: "load", timeout: 30000 }).catch(() => {});
await page.waitForTimeout(2000);
await page.screenshot({ path: `${OUT}/offline-fallback-page-390.png` });
const body = await page.evaluate(() => document.body.innerText.slice(0, 120).replace(/\n+/g, " | "));
console.log("cold route offline:", body.slice(0, 100));

await ctx.setOffline(false);
await browser.close();
