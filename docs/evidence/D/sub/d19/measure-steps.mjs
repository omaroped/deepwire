import { chromium } from "/home/omar/Desktop/Daily activities/deepwire/.claude/worktrees/agent-a61f89a31087052d1/node_modules/playwright/index.mjs";
const out = process.argv[2]; const urls = process.argv.slice(3);
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const res = {};
for (const u of urls) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const c = await ctx.newCDPSession(p);
  await c.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await c.send("Network.enable");
  await c.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
  await p.addInitScript(() => {
    window.__lcp = []; window.__lt = []; window.__cls = 0;
    new PerformanceObserver(l => l.getEntries().forEach(e => window.__lcp.push([Math.round(e.startTime), e.element?.tagName + "." + (e.element?.className || "").toString().slice(0, 40), e.size]))).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver(l => l.getEntries().forEach(e => window.__lt.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ type: "longtask", buffered: true });
    new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: "layout-shift", buffered: true });
  });
  await p.goto("http://localhost:3120/ar/" + u, { waitUntil: "load" });
  await p.waitForTimeout(6000);
  const load = await p.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls, lt: window.__lt }));
  const btns = await p.$$eval("button", bs => bs.map(x => (x.getAttribute("aria-label") || x.textContent || "").trim().slice(0, 30)));
  await p.evaluate(() => { window.__lt.length = 0; window.__cls = 0; });
  let step = null;
  const next = p.locator('button:has-text("التالي"), button[aria-label*="التالي"]').first();
  if (await next.count()) {
    for (let i = 0; i < 3; i++) { await next.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(1500); }
    step = await p.evaluate(() => ({ cls: window.__cls, lt: window.__lt }));
  }
  res[u || "home"] = { load, step, btns: btns.slice(0, 12) };
  await p.screenshot({ path: out + "/shot-" + (u.replace("/", "-") || "home") + ".png" });
  await ctx.close();
}
console.log(JSON.stringify(res, null, 1));
await b.close();
