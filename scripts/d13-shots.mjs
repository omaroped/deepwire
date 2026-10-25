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
    /* the FULL 390×844 phone viewport: title + stacked scene + caption */
    await page.screenshot({ path: resolve(OUT, `${CONCEPT}-s${step}-${lang}-390-${TAG}.png`), fullPage: true, timeout: 30000 });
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
for (const step of [1, 2, 3, 4, 5]) {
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
