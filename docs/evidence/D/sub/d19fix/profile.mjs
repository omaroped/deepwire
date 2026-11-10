import { chromium } from "playwright";
const u = process.argv[2];
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const ctx = await b.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const c = await ctx.newCDPSession(p);
await c.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await c.send("Network.enable");
await c.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
await c.send("Profiler.enable"); await c.send("Profiler.setSamplingInterval", { interval: 500 }); await c.send("Profiler.start");
await p.goto("http://localhost:"+(process.env.PORT||3121)+"/ar/" + u, { waitUntil: "load" });
await p.waitForTimeout(7000);
if (process.env.STEPS) { await c.send("Profiler.stop"); await c.send("Profiler.start"); const nx = p.locator('button:has-text("التالي"), button[aria-label*="التالي"]').first(); for (let i=0;i<5;i++){ await nx.click({timeout:3000}).catch(()=>{}); await p.waitForTimeout(1500);} }
const { profile } = await c.send("Profiler.stop");
const self = {}; globalThis.__p=profile; const dt = profile.timeDeltas; const idx = {}; profile.nodes.forEach(n => idx[n.id] = n);
profile.samples.forEach((s, i) => { const n = idx[s]; const k = (n.callFrame.url.split("/").pop().slice(0,40)) + ":" + n.callFrame.functionName + "@" + n.callFrame.lineNumber + ":" + n.callFrame.columnNumber; self[k] = (self[k] || 0) + dt[i] / 1000; });
console.log(Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => Math.round(v) + "ms " + k).join("\n"));
await b.close();
