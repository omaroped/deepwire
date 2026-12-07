/**
 * M91 — Core Web Vitals measurement against the production build (:3100)
 * LCP (largest-contentful-paint), CLS (layout-shift), and an INP proxy
 * (event timing on a real interaction) collected via PerformanceObserver.
 * Mobile-ish throttling: 4x CPU slowdown emulates a mid-range device.
 */
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
/* THROTTLE=1 → real-time (honest INP); default 4 → stress mode */
const THROTTLE = Number(process.env.THROTTLE ?? 4);
const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "desktop-1280", width: 1280, height: 900 },
];

const browser = await chromium.launch();

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.name.startsWith("mobile") ? 2 : 1,
  });
  await ctx.addInitScript(() => {
    window.__vitals = { lcp: 0, cls: 0, inpEvents: [] };
    try {
      new PerformanceObserver((l) => {
        const es = l.getEntries();
        if (es.length) window.__vitals.lcp = es[es.length - 1].startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          if (!e.hadRecentInput) window.__vitals.cls += e.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          /* INP-eligible interaction types only (click, keydown, pointerdown) */
          if (["click", "keydown", "pointerdown"].includes(e.name)) {
            window.__vitals.inpEvents.push({ name: e.name, dur: e.duration });
          }
        }
      }).observe({ type: "event", buffered: true, durationThreshold: 16 });
    } catch (e) { /* older engine */ }
  });

  const page = await ctx.newPage();
  const client = await page.context().newCDPSession(page);
  await client.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });

  const t0 = Date.now();
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(3500); /* let LCP settle */

  const v = await page.evaluate(() => window.__vitals);

  /* INP proxy: real interaction — nav tab on desktop, journey card on mobile */
  if (vp.width >= 1024) {
    await page.locator("nav button").nth(1).click();
  } else {
    await page.locator("article .dw-card-btn").first().click();
  }
  await page.waitForTimeout(1500);
  const v2 = await page.evaluate(() => window.__vitals);
  const worstEvent = v2.inpEvents.reduce((a, b) => (b.dur > (a?.dur ?? 0) ? b : a), null);

  const budget = { lcp: 2500, cls: 0.1, inp: 200 };
  const lcpOk = v.lcp < budget.lcp;
  const clsOk = v.cls < budget.cls;
  const inpOk = (worstEvent?.dur ?? 0) < budget.inp;

  console.log(`\n=== ${vp.name} (${THROTTLE}x CPU throttle) ===`);
  console.log(`  LCP: ${(v.lcp / 1000).toFixed(2)}s ${lcpOk ? "✓" : "✗ OVER (budget 2.5s)"}`);
  console.log(`  CLS: ${v.cls.toFixed(4)} ${clsOk ? "✓" : "✗ OVER (budget 0.1)"}`);
  console.log(`  INP proxy (worst event "${worstEvent?.name ?? "none"}"): ${(worstEvent?.dur ?? 0).toFixed(0)}ms ${inpOk ? "✓" : "✗ OVER (budget 200ms)"}`);
  console.log(`  load→settle: ${((Date.now() - t0) / 1000).toFixed(1)}s wall`);
  await ctx.close();
}
await browser.close();
