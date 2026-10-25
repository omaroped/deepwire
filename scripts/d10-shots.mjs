/* D10 evidence — rb-sensors rebuilt per §5. One run shoots ONE side
   (DW_TAG=before|after, DW_BASE=server) so only one dev server lives
   at a time. AR 1440 + AR 390 + EN 1440, steps 1..5 (R2). Retries a
   shot once after a 3 s pause; exits non-zero if any shot is missed.
   390 capture law (Director 04:04): the FULL 390×844 viewport — title,
   scene and caption — via page.screenshot fullPage, never the stage
   element (the old element shots were 338×191 crops). 1440 keeps the
   element shot. DW_ONLY=390 retakes just the phone set. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const TAG = process.env.DW_TAG ?? "after";
const ONLY = process.env.DW_ONLY ?? "";
const OUT = resolve("docs/evidence/D/D10");
mkdirSync(OUT, { recursive: true });

async function shoot(browser, { w, h, step, lang }, attempt = 1) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  try {
    await page.goto(`${BASE}/${lang}/robotics/rb-sensors?step=${step}`, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(1500);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(300);
    }
    // the lesson clock starts paused: press the player's play button,
    // let the step run to ~half, then capture the mid-step truth
    const playBtn = page.locator('button[aria-label="تشغيل"], button[aria-label="Play"]').first();
    if (await playBtn.isVisible().catch(() => false)) {
      await playBtn.click();
      await page.waitForTimeout(TAG === "before" ? 1500 : 6500);
    } else {
      await page.waitForTimeout(TAG === "before" ? 1500 : 3000);
    }
    const svg = page.locator('svg[viewBox="0 0 960 540"]').first();
    await svg.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" })).catch(() => {});
    await page.waitForTimeout(400);
    if (w <= 420) {
      /* the FULL 390×844 phone viewport: title + stacked scene + caption */
      await page.screenshot({ path: resolve(OUT, `rb-sensors-s${step}-${lang}-${w}-${TAG}.png`), fullPage: true, timeout: 30000 });
    } else {
      await svg.screenshot({ path: resolve(OUT, `rb-sensors-s${step}-${lang}-${w}-${TAG}.png`), timeout: 30000 });
    }
    console.log(`s${step} ${lang} ${w} ${TAG} ok`);
  } catch (e) {
    if (attempt === 1) {
      console.log(`s${step} ${lang} ${w} retry after: ${String(e).slice(0, 90)}`);
      await new Promise((r) => setTimeout(r, 3000));
      await shoot(browser, { w, h, step, lang }, 2);
    } else {
      console.log(`s${step} ${lang} ${w} ${TAG} FAILED`);
      throw e;
    }
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch();
let failed = 0;
for (const step of [1, 2, 3, 4, 5]) {
  for (const cfg of [
    { w: 1440, h: 900, lang: "ar" },
    { w: 390, h: 844, lang: "ar" },
    { w: 1440, h: 900, lang: "en" },
  ]) {
    if (ONLY && String(cfg.w) !== ONLY) continue;
    try {
      await shoot(browser, { ...cfg, step });
    } catch {
      failed++;
    }
  }
}
await browser.close();
console.log(failed === 0 ? `D10 ${TAG} evidence complete` : `D10 ${TAG}: ${failed} FAILED`);
process.exit(failed === 0 ? 0 : 1);
