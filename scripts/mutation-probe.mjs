/* D19 w6 — DOM mutation probe: what mounts/unmounts at the CLS moments? */
import { chromium } from "playwright";
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3123";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await ctx.addInitScript(() => {
  window.__muts = [];
  const t0 = performance.now();
  const desc = (el) => {
    if (!el || el.nodeType !== 1) return String(el?.nodeName ?? el);
    const c = (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className) || "";
    return `<${el.tagName.toLowerCase()} class="${String(c).slice(0, 60)}"> "${(el.textContent ?? "").trim().slice(0, 30)}"`;
  };
  const mo = new MutationObserver((muts) => {
    for (const m of muts) {
      for (const n of m.addedNodes) {
        if (n.nodeType === 1) window.__muts.push({ t: Math.round(performance.now() - t0), op: "+", el: desc(n), parent: desc(m.target) });
      }
      for (const n of m.removedNodes) {
        if (n.nodeType === 1) window.__muts.push({ t: Math.round(performance.now() - t0), op: "-", el: desc(n), parent: desc(m.target) });
      }
    }
  });
  const start = () => mo.observe(document.body, { childList: true, subtree: true });
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start, { once: true });
  /* drop nodes added before 2s (initial mount) — keep the interesting window */
  setTimeout(() => { window.__muts = window.__muts.filter((m) => m.t > 1500); }, 1600);
});
const page = await ctx.newPage();
const client = await page.context().newCDPSession(page);
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 1.6384 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
await page.goto(BASE + "/ar", { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(5000);
const muts = await page.evaluate(() => window.__muts);
const interesting = muts.filter((m) => /section|journey|card|hero|terminal|ambient|dw-/i.test(m.el + m.parent));
for (const m of interesting.slice(0, 40)) console.log(`${m.t}ms ${m.op} ${m.el}  ⤷ in ${m.parent}`);
await browser.close();
