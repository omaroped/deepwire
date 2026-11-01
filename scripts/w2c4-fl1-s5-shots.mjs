/*
 * w2c4 FL1 s5 frame shooter — clean before/after pairs for the
 * net-label-crossing ?step=5 addendum fixes (one concept per round).
 *
 * Usage:
 *   CONCEPT=tls TAG=before2 OUTDIR=docs/evidence/D/FL1/tls/before2 BASE=http://127.0.0.1:4311 bun scripts/w2c4-fl1-s5-shots.mjs
 *
 * - seeds the FLAT consent store (w2c3's 1c095e6c pattern — the wrapper
 *   shape summons the banner; the flat {version,hash,acceptedAt} shape
 *   does not) + pauses settings so the reduced frame is stable;
 * - shoots the guided s5 (?step=5 — 1-BASED deep link) at 1440/390/360,
 *   ar+en, viewport screenshots (same framing as the birth frames);
 * - reduced motion emulated so one-shots sit at their final pose.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const CONCEPT = process.env.CONCEPT || "tls";
const TAG = process.env.TAG || "shot";
const OUTDIR = process.env.OUTDIR || `docs/evidence/D/FL1/${CONCEPT}/${TAG}`;
const BASE = process.env.BASE || "http://127.0.0.1:4311";
const VWS = [
  [1440, 900],
  [390, 844],
  [360, 740],
];

mkdirSync(OUTDIR, { recursive: true });

const SEED = `(function(){
  try { localStorage.setItem("deepwire-terms-v1", '{"version":"beta-1","hash":"p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1","acceptedAt":"2026-11-01T00:00:00.000Z"}'); } catch {}
  localStorage.setItem("deepwire-settings-v1", '{"state":{"paused":true,"cameraHintDismissed":true,"tiltHintDismissed":true},"version":1}');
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
    const url = `${BASE}/${lang}/networking/${CONCEPT}?step=5`;
    await page.goto(url, { waitUntil: "load", timeout: 45000 });
    await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => (document.fonts ? document.fonts.ready : null)).catch(() => {});
    await page.waitForTimeout(2500);
    const file = join(OUTDIR, `fl1-${CONCEPT}-s5-${lang}-${w}.png`);
    await page.screenshot({ path: file, timeout: 15000 });
    log.push(`${file}  ${url}`);
    await ctx.close();
    console.log("shot", file);
  }
}
await browser.close();
writeFileSync(join(OUTDIR, `SHOT-LOG-${TAG}.txt`), log.join("\n") + "\n");
console.log(`done: ${log.length} frames → ${OUTDIR}`);
