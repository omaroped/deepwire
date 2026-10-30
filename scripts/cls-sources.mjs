/* D19 w6 — CLS source attribution on home */
import { chromium } from "playwright";
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3123";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(() => {
  window.__cls = [];
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput) continue;
      window.__cls.push({
        t: Math.round(e.startTime), v: Number(e.value.toFixed(4)),
        sources: (e.sources ?? []).map((s) => ({
          tag: s.node?.tagName, cls: (s.node?.className ?? "").toString().slice(0, 50),
          text: (s.node?.textContent ?? "").trim().slice(0, 40),
          prev: s.previousRect ? [s.previousRect.x, s.previousRect.y, s.previousRect.width, s.previousRect.height] : null,
          curr: s.currentRect ? [s.currentRect.x, s.currentRect.y, s.currentRect.width, s.currentRect.height] : null,
        })).slice(0, 3),
      });
    }
  }).observe({ type: "layout-shift", buffered: true });
});
const page = await ctx.newPage();
const client = await page.context().newCDPSession(page);
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6384 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
await page.goto(BASE + "/ar", { waitUntil: "load", timeout: 90_000 });
await page.waitForTimeout(6000);
const shifts = await page.evaluate(() => window.__cls);
let total = 0;
for (const s of shifts) {
  total += s.v;
  console.log(`\nshift @${s.t}ms value=${s.v}`);
  for (const src of s.sources) console.log(`  <${src.tag} class="${src.cls}"> "${src.text}" prev=${JSON.stringify(src.prev)} curr=${JSON.stringify(src.curr)}`);
}
console.log(`\nTOTAL CLS ${total.toFixed(4)}`);
await browser.close();
