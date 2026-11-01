/* w2c3 FL1 plate-frame shooter — full stage + bottom-left plate crop, EN+AR.
 * Env: DW_BASE, DW_OUTDIR, DW_TAG (e.g. before / after), DW_CHROME.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.DW_BASE || "http://127.0.0.1:4173";
const OUTDIR = process.env.DW_OUTDIR || "/tmp/plate-frames";
const TAG = process.env.DW_TAG || "before";
mkdirSync(OUTDIR, { recursive: true });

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
  const svg = await page.$("svg.dw-stage-svg, svg[viewBox='0 0 960 540']");
  const box = await svg.boundingBox();
  const full = `${OUTDIR}/fl1-tcp-udp-plate-s4-${lang}-1440-${TAG}.png`;
  const crop = `${OUTDIR}/fl1-tcp-udp-plate-s4-${lang}-1440-${TAG}-platecrop.png`;
  await page.screenshot({ path: full });
  await page.screenshot({
    path: crop,
    clip: { x: box.x - 4, y: box.y + box.height * 0.68, width: box.width * 0.55, height: box.height * 0.32 + 4 },
  });
  console.log("shot:", full, "+", crop);
  await page.close();
}
await browser.close();
