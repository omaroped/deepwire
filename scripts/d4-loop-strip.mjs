/* D4 — the §6 loop strip: 8 frames evenly spaced in ONE cycle of the
   rb-ik loop (24 s), SMIL clock seeked via pauseAnimations+setCurrentTime
   (no wall-clock capture), captioned per frame. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D4");
mkdirSync(OUT, { recursive: true });
const DUR = 24;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 980, height: 600 } });
await page.goto(`${BASE}/ar/robotics/rb-ik?mode=loop`, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const accept = page.locator(".terms-accept");
if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
const svg = page.locator('svg[viewBox="0 0 480 270"]').first();
const box = await svg.boundingBox();
console.log("loop svg:", box?.width, box?.height);
const frames = [];
for (let i = 0; i < 8; i++) {
  const t = (i * DUR) / 8 + 0.15;
  await page.evaluate((tt) => {
    const el = document.querySelector('svg[viewBox="0 0 480 270"]');
    el.pauseAnimations?.();
    el.setCurrentTime?.(tt);
  }, t);
  await page.waitForTimeout(120);
  const f = resolve(`/tmp/d4-loop-${i}.png`);
  await svg.screenshot({ path: f });
  frames.push({ f, t: t.toFixed(1) });
  console.log(`frame ${i} @ t=${t.toFixed(1)}s`);
}
await browser.close();
/* compose the 8-frame strip */
const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
const w = Math.round(box.width * 0.48);
const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(4,${w}px);gap:4px;padding:6px">
${frames.map((x, i) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0">t = ${x.t}s / 24s</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">rb-ik loop (24 s, §6): the target roams the circuit, the arm tracks it through the KIT's real solveIK2 (61 precomputed keyTimes — the tip never leaves a reachable target); at the reach edge the target slips past and the «تفرد» singular chip flashes while the arm stands stretched; then elbow-down on the return and a seamless wrap.</p>
</body></html>`;
writeFileSync("/tmp/d4-loop-strip.html", html);
const p2 = await browser.newPage ? null : null;
const b2 = await (await import("playwright")).chromium.launch();
const p3 = await b2.newPage({ viewport: { width: w * 4 + 24, height: 800 } });
await p3.goto(`file:///tmp/d4-loop-strip.html`, { waitUntil: "networkidle" });
await p3.screenshot({ path: resolve(OUT, "rb-ik-loop-strip.png"), fullPage: true });
await b2.close();
console.log("strip composed");
