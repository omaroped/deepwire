/* w5c — LABELX fix-4 AFTER frames (Director 08:20): the owed evidence
   the 07:18 verdict marked PARTIAL — rb-planning (the A/B badge discs,
   the s1 ghost trim, the phone ring, the s4 parked-robot class) and
   rb-ai (the phone arm badges={false}, the D13 pattern) never shipped
   their AFTER frames. EVERY frame this round shoots at
   deviceScaleFactor 2 (order item 3 — the 1x DPR 360×740 PNGs were too
   small to read the ticks). The accepted d17-shots flow VERBATIM
   (deep-linked ?step=N, terms accepted once, 6.5 s pinned-step settle,
   full-viewport screenshot — never an element crop), served by the SAME
   standalone build the labelx law + the census measure.
   Phone shots stay TOP-anchored on purpose: the stage IS the subject.
   OUT: docs/evidence/D/LABELX/w5c/fix-4/ (this lane's round dir).
   Run: bun scripts/w5c-labelx-fix4-shots.mjs
   Knobs: DW_CONCEPTS / DW_WIDTHS (the census convention; unset = all). */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const OUT = resolve("docs/evidence/D/LABELX/w5c/fix-4");
mkdirSync(OUT, { recursive: true });

/* the corpus: rb-planning + rb-ai s1..s5 at 1440/390/360, ar+en (the
   owed AFTER frames — no cherry-picking, every step of both concepts);
   rb-localization s3 (the room-clamp fix step) at all widths, ar+en. */
const CORPUS = [];
const push = (concept, steps, widths) => {
  for (const step of steps)
    for (const lang of ["ar", "en"])
      for (const w of widths)
        CORPUS.push({ concept, step, lang, w, vh: w === 1440 ? 900 : w === 390 ? 844 : 740 });
};
push("rb-planning", [1, 2, 3, 4, 5], [1440, 390, 360]);
push("rb-ai", [1, 2, 3, 4, 5], [1440, 390, 360]);
push("rb-localization", [3], [1440, 390, 360]);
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
  if (!SHARED) SHARED = await browser.newContext({ reducedMotion: "reduce", deviceScaleFactor: 2 });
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
    await page.screenshot({ path: resolve(OUT, `${TAG}-${concept}-s${step}-${lang}-${w}.png`), timeout: 60000 });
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
writeFileSync(resolve(OUT, `after-frames-build${process.env.DW_SUFFIX ?? ""}.json`), JSON.stringify({ buildId, base: serverUp.base, dpr: 2, count: CORPUS2.length, failed }, null, 2) + "\n");
console.log(failed ? `FAILED ${failed}/${CORPUS2.length}` : `all ${CORPUS2.length} shots ok`);
process.exit(failed ? 1 : 0);
