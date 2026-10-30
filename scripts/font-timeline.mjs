/* D19 w6 — font/CSS timeline: when does each stylesheet land and each font START/FINISH? */
import { chromium } from "playwright";
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3123";
const route = process.argv[2] || "/ar/networking/nat";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const client = await page.context().newCDPSession(page);
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6384 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });

/* network-level log: every response with mime+size+timing (catches preload vs css-triggered) */
const netLog = [];
page.on("response", async (r) => {
  try {
    const headers = r.headers();
    netLog.push({
      t: "?",
      url: r.url().split("/").pop().slice(0, 60),
      type: headers["content-type"]?.split(";")[0],
      len: Number(headers["content-length"] || 0),
    });
  } catch {}
});

await page.goto(BASE + route, { waitUntil: "load", timeout: 90_000 });
await page.waitForTimeout(2500);

const data = await page.evaluate(() => {
  const nav = performance.getEntriesByType("navigation")[0];
  const res = performance.getEntriesByType("resource").map((r) => ({
    name: r.name.split("/").pop().slice(0, 56),
    kind: r.initiatorType,
    start: Math.round(r.startTime),
    end: Math.round(r.responseEnd),
    kb: Math.round((r.transferSize || 0) / 102.4) / 10,
  }));
  return {
    fcp: Math.round(performance.getEntriesByType("paint").find((p) => p.name === "first-contentful-paint")?.startTime ?? -1),
    htmlDone: Math.round(nav.responseEnd),
    css: res.filter((r) => r.kind === "link" || r.name.match(/\.css/)),
    fonts: res.filter((r) => r.name.match(/woff2?/)),
    biggest: res.slice().sort((a, b) => b.kb - a.kb).slice(0, 8),
  };
});
console.log(`FCP ${data.fcp}ms · HTML done ${data.htmlDone}ms`);
console.log("\nSTYLESHEETS (initiator→end, KB):");
for (const c of data.css) console.log(`  ${c.start}→${c.end}ms · ${c.kb}KB · ${c.name}`);
console.log("\nFONTS (start→end, KB):");
for (const f of data.fonts) console.log(`  ${f.start}→${f.end}ms · ${f.kb}KB · ${f.name}`);
console.log("\nBIGGEST TRANSFERS:");
for (const b of data.biggest) console.log(`  ${b.start}→${b.end}ms · ${b.kb}KB · ${b.kind} · ${b.name}`);
await browser.close();
