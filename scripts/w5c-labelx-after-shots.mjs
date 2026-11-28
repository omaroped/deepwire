/* w5c — LABELX AFTER frames (Director IM 01:42): the owed AFTER
   evidence for the tick-heading fix (rb-localization, ORDERS
   d6476521), the class-A x-letter reopen (rb-frames, ORDERS 22:37
   item 1) and the class-D callout letters (rb-kinematics, d6e7f0d5).
   The accepted d17-shots flow VERBATIM (deep-linked ?step=N, terms
   accepted once, 6.5 s pinned-step settle, full-viewport screenshot —
   never an element crop, Director 09:37 law), served by the SAME
   standalone build the labelx law + the AFTER census measure
   (ensureStandaloneServer — one build, nothing else running).
   Phone shots stay TOP-anchored on purpose: the stage IS the subject
   (the ticks, the x letter, the arm letters), never the narration.
   OUT: docs/evidence/D/LABELX/w5c/fix-3/ (this lane's round dir).
   Run: bun scripts/w5c-labelx-after-shots.mjs */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const OUT = resolve("docs/evidence/D/LABELX/w5c/fix-3");
mkdirSync(OUT, { recursive: true });

/* the corpus: every frame the Director ordered, no cherry-picking —
   rb-localization s1..s5 at 390/360 both locales (the 01:42 ask) PLUS
   the desktop tick steps s1..s3 at 1440 (the clipTo steps the fix
   actually redraws — ORDERS d6476521 "each changed step");
   rb-frames s1 (the stage step the x letter rides) at all widths;
   rb-kinematics s1/s3/s5 (d6e7f0d5's changed steps) at all widths. */
const CORPUS = [];
const push = (concept, steps, widths) => {
  for (const step of steps)
    for (const lang of ["ar", "en"])
      for (const w of widths)
        CORPUS.push({ concept, step, lang, w, vh: w === 1440 ? 900 : w === 390 ? 844 : 740 });
};
push("rb-localization", [1, 2, 3, 4, 5], [390, 360]);
push("rb-localization", [1, 2, 3], [1440]);
push("rb-frames", [1], [390, 360, 1440]);
push("rb-kinematics", [1, 3, 5], [390, 360, 1440]);
/* driver knobs (the census convention): a scoped run shoots only its
   slice so the 10-minute tool window holds; the default shoots ALL */
const onlyC = (process.env.DW_CONCEPTS || "").split(",").filter(Boolean);
const onlyW = (process.env.DW_WIDTHS || "").split(",").map(Number).filter(Boolean);
const CORPUS2 = CORPUS.filter((r) => (!onlyC.length || onlyC.includes(r.concept)) && (!onlyW.length || onlyW.includes(r.w)));

const TAG = process.env.DW_TAG ?? "after";
const serverUp = await ensureStandaloneServer();
if (!serverUp?.up) { console.error("standalone server down — no frames"); process.exit(1); }
const buildId = readFileSync(".next/BUILD_ID", "utf8").trim();
console.log("BUILD_ID " + buildId);

const browser = await launchChromium();
if (!browser) { console.error("chromium not launchable"); process.exit(1); }
let SHARED = null; // one context: the HTTP cache survives across shots
let failed = 0;

async function shoot({ concept, step, lang, w, vh }, attempt = 1) {
  if (!SHARED) SHARED = await browser.newContext({ reducedMotion: "reduce", deviceScaleFactor: 1 });
  const page = await SHARED.newPage();
  await page.setViewportSize({ width: w, height: vh });
  try {
    await page.goto(`${serverUp.base}/${lang}/robotics/${concept}?step=${step}`, { waitUntil: "domcontentloaded", timeout: 120000 });
    await page.waitForSelector("svg", { timeout: 60000 });
    await page.evaluate(() => Promise.race([
      (document.fonts ? document.fonts.ready : Promise.resolve()),
      new Promise((r) => setTimeout(r, 6000)),
    ])).catch(() => {});
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(6500); // the pinned-step settle (L23 flow)
    await page.screenshot({ path: resolve(OUT, `${TAG}-${concept}-s${step}-${lang}-${w}.png`), timeout: 30000 });
    console.log(`${concept} s${step} ${lang} ${w} ok`);
  } catch (e) {
    if (attempt === 1) {
      console.log(`${concept} s${step} ${lang} ${w} retry: ${String(e).slice(0, 80)}`);
      await new Promise((r) => setTimeout(r, 3000));
      await shoot({ concept, step, lang, w, vh }, 2);
    } else {
      console.log(`${concept} s${step} ${lang} ${w} FAILED`);
      throw e;
    }
  } finally {
    await page.close();
  }
}

for (const row of CORPUS2) {
  try { await shoot(row); } catch { failed++; }
}
await browser.close();
writeFileSync(resolve(OUT, "after-frames-build.json"), JSON.stringify({ buildId, base: serverUp.base, count: CORPUS.length, failed }, null, 2) + "\n");
console.log(failed ? `FAILED ${failed}/${CORPUS2.length}` : `all ${CORPUS2.length} shots ok`);
process.exit(failed ? 1 : 0);
