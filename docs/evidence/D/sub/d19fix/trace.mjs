import { chromium } from "playwright";
const u = process.argv[2]; const clicks = +process.argv[3] || 0;
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const ctx = await b.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const c = await ctx.newCDPSession(p);
await c.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await c.send("Network.enable");
await c.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
const ev = []; c.on("Tracing.dataCollected", d => ev.push(...d.value));
await c.send("Tracing.start", { categories: "devtools.timeline,disabled-by-default-devtools.timeline", transferMode: "ReportEvents" });
await p.goto("http://localhost:3121/ar/" + u, { waitUntil: "load" });
await p.waitForTimeout(7000);
const next = p.locator('button:has-text("التالي"), button[aria-label*="التالي"]').first();
for (let i = 0; i < clicks; i++) { await next.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(1500); }
await new Promise(r => { c.once("Tracing.tracingComplete", r); c.send("Tracing.end"); });
const tasks = ev.filter(e => e.name === "RunTask" && e.dur > 150000).sort((a, b) => a.ts - b.ts);
for (const t of tasks) {
  const agg = {}; 
  ev.filter(e => e.tid === t.tid && e.ph === "X" && e.ts >= t.ts && e.ts + e.dur <= t.ts + t.dur && e !== t && e.dur > 3000)
    .forEach(e => { const k = e.name + (e.args?.data?.url ? ":" + e.args.data.url.split("/").pop().slice(0,24) : "") + (e.args?.data?.functionName ? ":" + e.args.data.functionName : ""); agg[k] = Math.max(agg[k]||0, e.dur/1000); });
  console.log("TASK", Math.round(t.dur / 1000) + "ms", Object.entries(agg).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => Math.round(v) + " " + k).join(" | "));
}
await b.close();
