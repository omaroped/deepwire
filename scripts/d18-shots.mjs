#!/usr/bin/env node
/* D18 evidence shots (Director 14:05, item 3):
   the plate, badge and landmark at 360 AR, 390 EN and 1280 EN.
   Full-viewport PNGs (the VIEWED convention), fonts settled, SMIL
   paused at a mid-flight phase so badges/landmarks are painted.
   Output: docs/evidence/D/D18/ */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = "docs/evidence/D/D18";
mkdirSync(OUT, { recursive: true });

const SHOTS = [
  /* plate — desktop-stage concept (no mobile branch) so the
     BlueprintFrame title block renders at phone widths */
  { file: "d18-plate-360-ar.png", url: "/ar/networking/dns?step=2", vp: { width: 360, height: 740 } },
  { file: "d18-plate-390-en.png", url: "/en/networking/dns?step=2", vp: { width: 390, height: 844 } },
  { file: "d18-plate-1280-en.png", url: "/en/networking/dns?step=2", vp: { width: 1280, height: 800 } },
  /* badge — ArmGlyph joint badges: rb-ai phone branch keeps badges on;
     rb-kinematics desktop shows the classic badge row */
  { file: "d18-badge-360-ar.png", url: "/ar/robotics/rb-ai?step=2", vp: { width: 360, height: 740 } },
  { file: "d18-badge-390-en.png", url: "/en/robotics/rb-ai?step=2", vp: { width: 390, height: 844 } },
  { file: "d18-badge-1280-en.png", url: "/en/robotics/rb-kinematics?step=3", vp: { width: 1280, height: 800 } },
  /* landmark — rb-localization mobile room (MStageRoom) at phone,
     rb-sensors desktop room at 1280 */
  { file: "d18-landmark-360-ar.png", url: "/ar/robotics/rb-localization?step=1", vp: { width: 360, height: 740 } },
  { file: "d18-landmark-390-en.png", url: "/en/robotics/rb-localization?step=1", vp: { width: 390, height: 844 } },
  { file: "d18-landmark-1280-en.png", url: "/en/robotics/rb-sensors?step=1", vp: { width: 1280, height: 800 } },
];

const browser = await chromium.launch();
for (const s of SHOTS) {
  const ctx = await browser.newContext({ viewport: s.vp, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(`${BASE}${s.url}`, { waitUntil: "networkidle", timeout: 60_000 });
  await page.evaluate(() => document.fonts.ready);
  /* D18 (ORDERS 15:32 item 3): the cookie banner covered the plate in the
   * 360 AR robot-AI shot — dismiss it before pausing/capturing. */
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) =>
      /^(موافق|OK|Accept)/i.test((x.textContent || "").trim())
    );
    if (b) b.click();
  });
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    document.getAnimations().forEach((a) => { try { a.pause(); } catch {} });
  });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${OUT}/${s.file}` });
  console.log("shot", s.file);
  await ctx.close();
}
await browser.close();
console.log("done");
