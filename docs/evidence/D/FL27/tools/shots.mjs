#!/usr/bin/env node
/* FL27 shot harness (lives INSIDE the clone -- rebuilt here after the
   /tmp wipes, Director 10:30). Captures a concept-player step panel at
   phone widths, waiting for the scene timeline to LAND before shooting.

   Env:
     DW_BASE    app origin            (default http://localhost:3200)
     DW_CONCEPT concept id            (default py-libraries)
     DW_STEP    1-based step         (default 1)
     DW_LANG    ar | en | all        (default all)
     DW_WIDTH   390 | 360 | all      (default all)
     DW_TAG     filename tag         (default fl27)
     DW_OUT     output dir           (default docs/evidence/D/FL27/py-libraries)
     DW_STAGE   stage css selector   (default .dw-stage-svg)

   Output: <DW_OUT>/<concept>-s<step>-<lang>-<width>-landed-<tag>.png
   Logs:   RENDERED <file> + landedAtCapture <bool> per shot.
*/
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.DW_BASE || "http://localhost:3200";
const CONCEPT = process.env.DW_CONCEPT || "py-libraries";
const STEP = Number(process.env.DW_STEP || 1);
const TAG = process.env.DW_TAG || "fl27";
const OUT = process.env.DW_OUT || join(process.cwd(), "docs/evidence/D/FL27/py-libraries");
const STAGE = process.env.DW_STAGE || ".dw-stage-svg";
const LANGS = (process.env.DW_LANG || "all") === "all" ? ["ar", "en"] : [process.env.DW_LANG];
const WIDTHS = (process.env.DW_WIDTH || "all") === "all" ? [390, 360] : [Number(process.env.DW_WIDTH)];
const EXE = "/home/user_skills/.deepwire/pw-browsers/chromium-1234/chrome-linux64/chrome";

/* the landed verdict: the only green Check on the s1 stage is the
   landed one (rendered null until stepT >= 0.97) */
const LANDED_SEL = `${STAGE} g.dw-elev circle[stroke="var(--net-green)"]`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EXE });
let failed = 0;

for (const lang of LANGS) {
  for (const width of WIDTHS) {
    const height = width === 390 ? 844 : 800;
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    const url = `${BASE}/${lang}/python/${CONCEPT}?step=${STEP}`;
    try {
      const playLabel = lang === "ar" ? "تشغيل" : "Play";
      const pauseLabel = lang === "ar" ? "إيقاف مؤقت" : "Pause";
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForSelector(STAGE, { timeout: 30000 });
      /* the step clock runs only while playing: press play, freeze at
         the landed verdict, then shoot */
      await page.locator(`button[aria-label="${playLabel}"]:visible`).first().click({ timeout: 15000 });
      await page.waitForSelector(LANDED_SEL, { timeout: 60000 });
      await page.locator(`button[aria-label="${pauseLabel}"]:visible`).first().click({ timeout: 5000 });
      await page.waitForTimeout(600); /* settle: chip/aura finish their pop */
      const file = join(OUT, `${CONCEPT}-s${STEP}-${lang}-${width}-landed-${TAG}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`RENDERED ${file}`);
      console.log(`landedAtCapture true (${lang} @${width}, step ${STEP})`);
    } catch (e) {
      failed += 1;
      console.error(`FAIL ${lang}@${width}: ${String(e.message).slice(0, 200)}`);
    } finally {
      await page.close();
    }
  }
}
await browser.close();
process.exit(failed === 0 ? 0 : 1);
