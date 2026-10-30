/* D15 py-lists s4 — REAL-PAGE phone evidence at 390×844 (the learner
   surface; the audit probe cannot render the mobile scene at 390 —
   its centred 1120 wrapper parks the svg off-viewport and any CSS cap
   blanks the paint). Deep-linked ?step=4 pins the player at the step
   entry (stepT=0) — the state the Director's defect describes:
   caption says [1:3] takes indexes 1 and 2, highlight sits on index 0.
   DW_TAG=before|after names the run; output
   docs/evidence/D/D15/py-lists/py-lists-s4-<lang>-390-entry-<tag>.png */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3200";
const TAG = process.env.DW_TAG ?? "before";
const OUT = resolve("docs/evidence/D/D15/py-lists");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
let fail = 0;

for (const lang of ["ar", "en"]) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const name = `py-lists-s4-${lang}-390-entry-${TAG}.png`;
  try {
    await page.goto(`${BASE}/${lang}/python/py-lists?step=4`, { waitUntil: "domcontentloaded", timeout: 120000 });
    await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(2500); // fonts + framer entrance settle
    /* scroll the stage card into view, then full viewport (L21 framing) */
    await page.evaluate(() => {
      const svg = document.querySelector("svg.dw-stage-svg");
      if (svg) { const c = svg.closest("section, div"); (c ?? svg).scrollIntoView({ block: "start", behavior: "instant" }); }
      if (svg) window.scrollBy(0, -70); // sticky header clearance
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, name), timeout: 30000 });
    console.log("ok", name);
  } catch (e) {
    fail++;
    console.log("FAIL", name, String(e).slice(0, 140));
  }
  await ctx.close();
}
await browser.close();
console.log(fail === 0 ? "all shots ok" : `${fail} shots FAILED`);
process.exit(fail === 0 ? 0 : 1);
