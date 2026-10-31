/* D15 py-lists s4 — the slice-highlight fix evidence (ORDERS 23:03).
   The caption says [1:3] takes indexes 1 and 2; the highlight must
   equal the slice range at BOTH scrub ends. Shoots step 4 (0-based
   step=3) at stepT=0 (entry) and stepT=1 (rest), AR + EN:
   - 1440×900: the desktop scene from the audit probe as-is;
   - 390×844:  the same probe at a 390 viewport — useNarrowViewport(640)
     renders PyListsMobileScene; the probe's 1120/960 wrapper would
     upscale the 390 composition, so the svg is width-capped to 390 px
     for a pixel-true phone rendering. Terms pill dismissed first.
   From the standalone build served on :3200. DW_TAG=before|after names
   the run; output docs/evidence/D/D15/py-lists/py-lists-s4-*.png */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3200";
const TAG = process.env.DW_TAG ?? "before";
const OUT = resolve("docs/evidence/D/D15/py-lists");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
let fail = 0;

async function shot(lang, w, h, t) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const name = `py-lists-s4-${lang}-${w}-t${t}-${TAG}.png`;
  try {
    await page.goto(`${BASE}/ar/audit?scene=py-lists&lang=${lang}&mode=guided&step=3&stepT=${t}`,
      { waitUntil: "networkidle", timeout: 60000 });
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    if (w <= 480) {
      /* pixel-true phone rendering: pin the stage svg to the mobile
         composition box (390×680) at the viewport origin — the probe
         centres a 960 wrapper, which would park the capped svg at
         x=-570 (measured), off-screen and blank in the capture */
      await page.addStyleTag({ content: "svg.dw-stage-svg { position: fixed !important; left: 0 !important; top: 0 !important; width: 390px !important; height: 680px !important; z-index: 9999; background: var(--stage-bg); }" });
    }
    await page.waitForSelector("svg.dw-stage-svg", { timeout: 20000 });
    await page.waitForTimeout(900); // fonts + framer entrance settle
    await page.locator("svg.dw-stage-svg").first().screenshot({ path: resolve(OUT, name) });
    console.log("ok", name);
  } catch (e) {
    fail++;
    console.log("FAIL", name, String(e).slice(0, 140));
  }
  await ctx.close();
}

for (const lang of ["ar", "en"]) {
  /* the probe 390 leg is opt-in (DW_PROBE_390=1): the centred-wrapper
     CSS pin blanks the AR paint intermittently (2 KB frames, ORDERS
     01:16 note) — the trusted 390 evidence path is the REAL learner
     page: scripts/d15-pylists-s4-phone-shots.mjs */
  const widths = process.env.DW_PROBE_390 === "1" ? [[1440, 900], [390, 844]] : [[1440, 900]];
  for (const [w, h] of widths) {
    for (const t of [0, 1]) {
      await shot(lang, w, h, t);
    }
  }
}
await browser.close();
console.log(fail === 0 ? "all shots ok" : `${fail} shots FAILED`);
process.exit(fail === 0 ? 0 : 1);
