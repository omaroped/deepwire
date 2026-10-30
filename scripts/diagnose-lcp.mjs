/**
 * D19 (w6) — LCP diagnosis on the mid-range phone profile.
 * For each route: TTFB, FCP, every LCP candidate (element, size, url),
 * the latest-finishing resources, font readiness, and total Blocking time
 * contributors. Read-only — no verdicts, prints facts for the fix.
 * Env: AUDIT_BASE_URL (default :3100), THROTTLE (4), DIAG_ROUTES (csv)
 */
import { chromium } from "playwright";

const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
const THROTTLE = Number(process.env.THROTTLE ?? 4);
const ROUTES = (process.env.DIAG_ROUTES || "/ar/networking/nat,/ar/robotics/rb-ik").split(",");

const browser = await chromium.launch();
for (const route of ROUTES) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript(() => {
    window.__diag = { lcp: [], fcp: 0, fontsDone: 0 };
    try {
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) {
          window.__diag.lcp.push({
            t: Math.round(e.startTime),
            size: e.size,
            tag: e.element?.tagName ?? "?",
            cls: (e.element?.className ?? "?").toString().slice(0, 60),
            text: (e.element?.textContent ?? "").trim().slice(0, 50),
            url: e.url || null,
          });
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) if (e.name === "first-contentful-paint") window.__diag.fcp = Math.round(e.startTime);
      }).observe({ type: "paint", buffered: true });
      document.fonts?.ready.then(() => { window.__diag.fontsDone = Math.round(performance.now()); });
    } catch {}
  });
  const page = await ctx.newPage();
  const client = await page.context().newCDPSession(page);
  await client.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6384 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });

  await page.goto(BASE + route, { waitUntil: "load", timeout: 90_000 });
  await page.waitForTimeout(3000);
  const d = await page.evaluate(() => window.__diag);
  const nav = await page.evaluate(() => {
    const n = performance.getEntriesByType("navigation")[0];
    return { ttfb: Math.round(n.responseStart), htmlEnd: Math.round(n.responseEnd), domInteractive: Math.round(n.domInteractive), domComplete: Math.round(n.domComplete) };
  });
  const metrics = await client.send("Performance.getMetrics");
  const m = Object.fromEntries(metrics.metrics.map((x) => [x.name, Math.round(x.value * 1000)]));
  const res = await page.evaluate(() => performance.getEntriesByType("resource")
    .map((r) => ({ name: r.name.split("/").pop().slice(0, 48), kind: r.initiatorType, start: Math.round(r.startTime), end: Math.round(r.responseEnd), kb: Math.round((r.transferSize || 0) / 102.4) / 10 }))
    .sort((a, b) => b.end - a.end).slice(0, 12));
  console.log(`\n=== ${route} ===`);
  console.log(`CDP official: FCP ${m.FirstContentfulPaint}ms · LCP ${m.LargestContentfulPaint}ms`);
  console.log(`TTFB ${nav.ttfb}ms · html done ${nav.htmlEnd}ms · FCP ${d.fcp}ms · fonts ready ${d.fontsDone}ms · domInteractive ${nav.domInteractive}ms · domComplete ${nav.domComplete}ms`);
  console.log("LCP candidates:");
  for (const c of d.lcp) console.log(`  ${c.t}ms size=${Math.round(c.size)} <${c.tag} class="${c.cls}"> "${c.text}" ${c.url ?? ""}`);
  console.log("latest-finishing resources (name · kind · start→end · kb):");
  for (const r of res) console.log(`  ${r.end}ms ← ${r.name} · ${r.kind} · ${r.start}→${r.end} · ${r.kb}KB`);
  await ctx.close();
}
await browser.close();
