/*
 * w2c5 FL1 s1-s4 addendum frame shooter — clean before/after pairs per
 * fixed class (the w2c4 s5 pattern, per-step).
 *
 * Usage:
 *   CONCEPT=subnetting STEP=1 TAG=after OUTDIR=docs/evidence/D/FL1/addendum-s1-s4/frames/subnetting-s1/after BASE=http://127.0.0.1:4311 bun scripts/w2c5-fl1-addendum-shots.mjs
 *
 * - seeds the FLAT consent store (w2c3's 1c095e6c pattern) + pauses
 *   settings so the reduced frame is stable;
 * - shoots ONE guided step (STEP, 1-based deep link) at 390/360 (the
 *   addendum's phone corpus), ar+en, viewport screenshots;
 * - reduced motion emulated so one-shots sit at their final pose.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const CONCEPT = process.env.CONCEPT || "subnetting";
const STEP = process.env.STEP || "1";
const TAG = process.env.TAG || "after";
const OUTDIR = process.env.OUTDIR || `docs/evidence/D/FL1/addendum-s1-s4/frames/${CONCEPT}-s${STEP}/${TAG}`;
const BASE = process.env.BASE || "http://127.0.0.1:4311";
const VWS = [
  [390, 844],
  [360, 740],
];

mkdirSync(OUTDIR, { recursive: true });

const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"version":"beta-1","hash":"p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1","acceptedAt":"2026-11-01T00:00:00.000Z"}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":false,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
})();`;

const browser = await chromium.launch();
const log = [];
for (const lang of ["ar", "en"]) {
  for (const [w, h] of VWS) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    const url = `${BASE}/${lang}/networking/${CONCEPT}?step=${STEP}`;
    await page.goto(url, { waitUntil: "load", timeout: 45000 });
    await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => (document.fonts ? document.fonts.ready : null)).catch(() => {});
    await page.waitForTimeout(2500);
    const file = join(OUTDIR, `fl1-${CONCEPT}-s${STEP}-${lang}-${w}.png`);
    await page.screenshot({ path: file, timeout: 15000 });
    log.push(`${file}  ${url}`);
    await ctx.close();
    console.log("shot", file);
  }
}
await browser.close();
writeFileSync(join(OUTDIR, `SHOT-LOG-${TAG}.txt`), log.join("\n") + "\n");
console.log(`done: ${log.length} frames → ${OUTDIR}`);
