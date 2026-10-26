/* D17 evidence — the teaching-text pass: per step, capture the TEXT
   PANEL (the sticky narration the learner reads), AR + EN, at 390×844
   and 1440×900. Same pinned-step flow as d13-shots (deep-linked
   ?step=N, player paused, 6.5 s settle, terms accepted once). The
   390 shot scrolls the narration panel into view (panel under the
   scene); the 1440 shot frames the stage+panel grid from the top.
   Full viewport, never an element crop (Director 09:37 law). */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3200";
const CONCEPT = process.env.DW_CONCEPT ?? "rb-ik";
const TAG = process.env.DW_TAG ?? "after";
const STEPS = process.env.DW_STEPS ? process.env.DW_STEPS.split(",").map(Number) : [1, 2, 3, 4, 5];
const OUT = resolve(`docs/evidence/D/D17/${CONCEPT}`);
mkdirSync(OUT, { recursive: true });

async function shoot(browser, { lang, vw, vh, step }, attempt = 1) {
  const page = await browser.newPage({ viewport: { width: vw, height: vh } });
  try {
    await page.goto(`${BASE}/${lang}/robotics/${CONCEPT}?step=${step}`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(1500);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(6500); // pinned-step settle (L23 flow)
    const dlg = page.locator('[role="dialog"]').first();
    if (vw <= 480) {
      /* phone: bring the narration <p> into view — it sits under the
         player; scrollMarginTop keeps it clear of the fixed header */
      await dlg.locator("p.text-\\[15px\\]").first()
        .evaluateAll((ps) => {
          let best = null, bestLen = 0;
          for (const p of ps) { if ((p.textContent ?? "").length > bestLen) { bestLen = (p.textContent ?? "").length; best = p; } }
          if (best) { best.style.scrollMarginTop = "88px"; best.scrollIntoView({ block: "start", behavior: "instant" }); return true; }
          return false;
        })
        .catch(() => false);
    } else {
      /* desktop: stage + side panel share the first viewport; anchor
         the dialog top so both are fully painted */
      await dlg.evaluate((d) => { d.style.scrollMarginTop = "88px"; d.scrollIntoView({ block: "start", behavior: "instant" }); }).catch(() => false);
    }
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, `${CONCEPT}-s${step}-${lang}-${vw}-panel-${TAG}.png`), timeout: 30000 });
    console.log(`s${step} ${lang} ${vw} ok`);
  } catch (e) {
    if (attempt === 1) {
      console.log(`s${step} ${lang} ${vw} retry: ${String(e).slice(0, 80)}`);
      await new Promise((r) => setTimeout(r, 3000));
      await shoot(browser, { lang, vw, vh, step }, 2);
    } else {
      console.log(`s${step} ${lang} ${vw} FAILED`);
      throw e;
    }
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch();
let failed = 0;
for (const step of STEPS) {
  for (const lang of ["ar", "en"]) {
    for (const [vw, vh] of [[390, 844], [1440, 900]]) {
      try { await shoot(browser, { lang, vw, vh, step }); } catch { failed++; }
    }
  }
}
await browser.close();
console.log(failed ? `FAILED ${failed}` : "all shots ok");
process.exit(failed ? 1 : 0);
