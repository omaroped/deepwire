/* w2c3 FL1 plate probe — measure the tcp-udp s4 bottom caption vs the DWG
 * title plate in AUTHORED STAGE UNITS (via the svg CTM), EN + AR, 1440.
 * Env: DW_BASE (default http://127.0.0.1:4173), DW_OUT.
 */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE || "http://127.0.0.1:4173";
const OUT = process.env.DW_OUT || "/tmp/plate-probe.txt";
const lines = [];

const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"version":"beta-1","hash":"p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1","acceptedAt":"2026-11-01T00:00:00.000Z"}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;

const browser = await chromium.launch(process.env.DW_CHROME ? { executablePath: process.env.DW_CHROME } : {});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await ctx.addInitScript(SEED);

for (const lang of ["en", "ar"]) {
  const page = await ctx.newPage();
  await page.goto(`${BASE}/${lang}/networking/tcp-udp?step=4`, { waitUntil: "load", timeout: 45000 });
  await page.waitForSelector("svg.dw-stage-svg, svg[viewBox='0 0 960 540']", { timeout: 20000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(2500);
  const m = await page.evaluate(() => {
    const svg = document.querySelector("svg.dw-stage-svg, svg[viewBox='0 0 960 540']");
    const ctm = svg.getScreenCTM();
    const inv = ctm.inverse();
    const toUnits = (r) => {
      const p1 = new DOMPoint(r.x, r.y).matrixTransform(inv);
      const p2 = new DOMPoint(r.x + r.width, r.y + r.height).matrixTransform(inv);
      return { x1: +p1.x.toFixed(1), y1: +p1.y.toFixed(1), x2: +p2.x.toFixed(1), y2: +p2.y.toFixed(1) };
    };
    // the DWG plate: the .dwg-title text + its backing rect (the rect just above it in the same <g>)
    const dwg = document.querySelector(".dwg-title");
    const plateText = toUnits(dwg.getBoundingClientRect());
    const plateRectEl = dwg.closest("g").querySelector("rect");
    const plateRect = toUnits(plateRectEl.getBoundingClientRect());
    // the s4 bottom caption: the LAST Lbl-sized text near y≈494 units — find by authored attrs
    const texts = [...svg.querySelectorAll("text")];
    const cap = texts.find((t) => {
      const b = t.getBoundingClientRect();
      const u = toUnits(b);
      return u.y1 > 460 && u.y2 < 520 && (t.textContent || "").length > 20;
    });
    const capBox = cap ? toUnits(cap.getBoundingClientRect()) : null;
    const capText = cap ? (cap.textContent || "").trim().slice(0, 60) : null;
    const inter = (a, b) => Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)) * Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
    const overlapRect = capBox ? +inter(capBox, plateRect).toFixed(1) : null;
    const overlapText = capBox ? +inter(capBox, plateText).toFixed(1) : null;
    return { plateRect, plateText, capBox, capText, overlapRect, overlapText };
  });
  lines.push(`[${lang}] s4 caption «${m.capText}»`);
  lines.push(`  plate rect (units): ${JSON.stringify(m.plateRect)}  plate text: ${JSON.stringify(m.plateText)}`);
  lines.push(`  caption box (units): ${JSON.stringify(m.capBox)}`);
  lines.push(`  OVERLAP vs plate rect: ${m.overlapRect} u²   vs plate text: ${m.overlapText} u²`);
  await page.close();
}
await browser.close();
const out = lines.join("\n");
console.log(out);
const fs = await import("node:fs");
if (OUT !== "-") fs.writeFileSync(OUT, out + "\n");
