/* D14-py PHONE evidence — shoots ONE python concept at the full
   390×844 phone viewport (title + stacked scene + player + caption),
   AR + EN, steps 1..5 (the w5/D13 law: full viewport, never a crop,
   ?step=N pinned while the player is paused — the L23 capture fix).
   DW_CONCEPT selects the concept slug, DW_TAG the side, DW_BASE the
   server. Exits non-zero if any shot is missed. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const TAG = process.env.DW_TAG ?? "after";
const CONCEPT = process.env.DW_CONCEPT ?? "py-variables";
const STEPS = process.env.DW_STEPS
  ? process.env.DW_STEPS.split(",").map(Number)
  : [1, 2, 3, 4, 5];
/* DW_BEAT_MS: when set, the pinned load pauses the player at u=0 —
   the run clicks Play (the transport toggle, EN "Play" / AR "تشغيل")
   and captures BEAT_MS later, so the PNG shows the step's BEAT
   (the 12:07 standard: u ≈ 0.6 → 7200 ms on a 12 s step). */
const BEAT_MS = process.env.DW_BEAT_MS ? Number(process.env.DW_BEAT_MS) : 0;
const OUT = resolve("docs/evidence/D/D14/py-phone");
mkdirSync(OUT, { recursive: true });

async function shoot(browser, { lang, step }, attempt = 1) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${BASE}/${lang}/python/${CONCEPT}?step=${step}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1500);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    /* the phone scene settles by ~5.6 s (framer delays); 6.5 s gives the
       complete composition with the tour never started (the L23 law) */
    if (BEAT_MS > 0) {
      const playBtn = page.getByRole("button", { name: /play|\u062a\u0634\u063a\u064a\u0644/i }).first();
      if (await playBtn.isVisible().catch(() => false)) await playBtn.click();
      await page.waitForTimeout(BEAT_MS);
    } else {
      await page.waitForTimeout(TAG === "before" ? 1500 : 6500);
    }
    /* frame the step: scroll the LARGEST svg (the 390×680 phone stage)
       to the scroller top under the fixed overlay header */
    await page
      .locator('[role="dialog"]')
      .locator("svg[viewBox]")
      .evaluateAll((svgs) => {
        let best = null, bestArea = 0;
        for (const s of svgs) {
          const [, , w, h] = (s.getAttribute("viewBox") ?? "0 0 0 0").split(/\s+/).map(Number);
          const a = (w || 0) * (h || 0);
          if (a > bestArea) { bestArea = a; best = s; }
        }
        if (best) {
          best.style.scrollMarginTop = "88px";
          best.scrollIntoView({ block: "start", behavior: "instant" });
          return true;
        }
        return false;
      })
      .catch(() => false);
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, `${CONCEPT}-s${step}-${lang}-390-${TAG}.png`), timeout: 30000 });
    console.log(`s${step} ${lang} ${TAG} ok`);
  } catch (e) {
    if (attempt === 1) {
      console.log(`s${step} ${lang} retry after: ${String(e).slice(0, 90)}`);
      await new Promise((r) => setTimeout(r, 3000));
      await shoot(browser, { lang, step }, 2);
    } else {
      console.log(`s${step} ${lang} ${TAG} FAILED`);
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
    try {
      await shoot(browser, { lang, step });
    } catch {
      failed++;
    }
  }
}
await browser.close();
console.log(failed === 0 ? `D14py-phone ${CONCEPT} ${TAG} evidence complete` : `D14py-phone ${CONCEPT} ${TAG}: ${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
