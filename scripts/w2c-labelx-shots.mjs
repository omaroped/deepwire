/*
 * w2c LABELX SHOTS — the fix-round frame bank (2x DPR, the served
 * production standalone, settled at-rest frames).
 *
 *   CONCEPT=rb-sensors "STEPS=1,2,3" "VWS=390,360,1440" OUTDIR=docs/evidence/D/LABELX/w2c5/rb-sensors-labelx/frames \
 *     bun scripts/w2c-labelx-shots.mjs
 *
 * AR+EN per (step, vw). 2x DPR per the lane order. The fonts wait is
 * the ar390 lesson (in-page 6 s cap, fallback-is-the-truth). Read-only
 * otherwise: zero src bytes.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const CONCEPT = process.env.CONCEPT || "rb-sensors";
const STEPS = (process.env.STEPS || "1").split(",").map((s) => parseInt(s, 10)).filter(Boolean);
const VWS = (process.env.VWS || "390").split(",").map((s) => parseInt(s, 10)).filter(Boolean);
const OUTDIR = process.env.OUTDIR || join("docs", "evidence", "D", "LABELX", "w2c5", `${CONCEPT}-labelx`, "frames");
const H = { 390: 844, 360: 740, 1440: 900 };
mkdirSync(OUTDIR, { recursive: true });

const server = await ensureStandaloneServer();
if (!server.up) { console.log("✗ no standalone server"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.log("✗ no chromium"); process.exit(1); }

const report = [];
for (const vw of VWS) {
  const ctx = await browser.newContext({
    viewport: { width: vw, height: H[vw] || 800 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  for (const lang of ["ar", "en"]) {
    for (const step of STEPS) {
      const page = await ctx.newPage();
      const url = `${server.base}/${lang}/robotics/${CONCEPT}?step=${step}`;
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
        await page.evaluate(() => Promise.race([
          document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none"),
          new Promise((r) => setTimeout(() => r("capped"), 6000)),
        ])).catch(() => null);
        await page.waitForTimeout(1200);
        const file = `${CONCEPT}-${vw}-${lang}-s${step}.png`;
        await page.screenshot({ path: join(OUTDIR, file), timeout: 30000 });
        report.push({ vw, lang, step, url, file, dpr: 2 });
        console.log(`  ✓ ${file}`);
      } catch (e) {
        console.log(`  ✗ ${lang}@${vw} s${step}: ${String(e).split("\n")[0]}`);
        report.push({ vw, lang, step, url, error: String(e).split("\n")[0] });
      }
      await page.close().catch(() => {});
    }
  }
  await ctx.close().catch(() => {});
}
await browser.close().catch(() => {});
writeFileSync(join(OUTDIR, "frames-report.json"), JSON.stringify(report, null, 1));
console.log(`frames: ${report.filter((r) => r.file).length}/${report.length} -> ${OUTDIR}`);
process.exit(0);
