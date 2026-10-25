/* D13 evidence — one run shoots ONE concept, ONE side, at the full
   390×844 phone viewport (title + stacked scene + caption), AR + EN,
   steps 1..5 (Director 09:37 law: full viewport, never an element
   crop). DW_CONCEPT selects the concept slug, DW_TAG the side,
   DW_BASE the server. Retries once after a 3 s pause; exits non-zero
   if any shot is missed. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const TAG = process.env.DW_TAG ?? "after";
const CONCEPT = process.env.DW_CONCEPT ?? "rb-fsm";
/* DW_STEPS=2,4,5 — resume a partial shoot without redoing the whole set
   (every shot is independent: goto ?step=N → settle → capture) */
const STEPS = process.env.DW_STEPS
  ? process.env.DW_STEPS.split(",").map(Number)
  : [1, 2, 3, 4, 5];
const OUT = resolve(`docs/evidence/D/D13/${CONCEPT.replace(/^rb-/, "")}`);
mkdirSync(OUT, { recursive: true });

async function shoot(browser, { lang, step }, attempt = 1) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${BASE}/${lang}/robotics/${CONCEPT}?step=${step}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1500);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    /* L23 (TEAM §11a, ORDERS 15:37): the file name claims step N, so the
       frame must BE step N. The old flow clicked play and waited 6.5 s —
       the player auto-advances while playing (usePlayer autoAdvance), so
       the capture landed on a later step (mid-tour morph frames made it
       worse). The deep-linked ?step=N is pinned while the player is
       PAUSED; the step's entry animations settle on the wall clock by
       ~5.6 s (the latest framer delay + duration), so 6.5 s of settle
       gives the step's complete composition with the tour never started. */
    await page.waitForTimeout(TAG === "before" ? 1500 : 6500);
    /* frame the step: the scene svg is the anchor — scroll it to the
       scroller top so the viewport carries scene + chips + player +
       caption head. The old 960×540 locator never matched the L13
       mobile stages (390×680), so nothing scrolled and the fixed
       overlay clipped the player/caption out of the fullPage paint. */
    const dlg = page.locator('[role="dialog"]').first();
    const svg = dlg
      .locator("svg[viewBox]")
      .evaluateAll((svgs) => {
        let best = null, bestArea = 0;
        for (const s of svgs) {
          const [, , w, h] = (s.getAttribute("viewBox") ?? "0 0 0 0").split(/\s+/).map(Number);
          const a = (w || 0) * (h || 0);
          if (a > bestArea) { bestArea = a; best = s; }
        }
        if (best) {
          /* the overlay header is fixed ~76 px tall — stop the scroll
             short of it so the svg's title/hint stay under no chrome */
          best.style.scrollMarginTop = "88px";
          best.scrollIntoView({ block: "start", behavior: "instant" });
          return true;
        }
        return false;
      })
      .catch(() => false);
    void svg;
    await page.waitForTimeout(400);
    /* the FULL 390×844 phone viewport (the overlay paints over the
       first viewport of the page — a viewport capture IS the full
       phone screen; fullPage would only add the host prose below) */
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
console.log(failed === 0 ? `D13 ${CONCEPT} ${TAG} evidence complete` : `D13 ${CONCEPT} ${TAG}: ${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
