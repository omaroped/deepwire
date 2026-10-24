/* D6 evidence — rb-localization before/after shots (R2).
   AR 1440×900 + AR 390×844 for every touched step, EN 1440 once per
   concept, plus one loop frame. DW_BASE overrides the origin,
   DW_SUFFIX ("before"|"after") the filename tag, DW_OUT the folder. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const TAG = process.env.DW_SUFFIX ?? "before";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/D6");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

async function shoot(locale, width, height, tag) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  const vb = width <= 420 ? "0 0 390 680" : "0 0 960 540";
  for (const step of [1, 2, 3, 4, 5]) {
    await page.goto(`${BASE}/${locale}/robotics/rb-localization?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    /* the rebuilt scene ships a 390×680 mobile composition; the old one
       stays 960×540 at every width — try the mobile box, fall back */
    let svg = page.locator(`svg[viewBox="0 0 390 680"]`).first();
    if (!(await svg.isVisible().catch(() => false))) {
      svg = page.locator(`svg[viewBox="0 0 960 540"]`).first();
    }
    await svg.waitFor({ state: "visible", timeout: 30000 });
    await page.waitForTimeout(2600);
    const name = `rb-localization-s${step}-${locale}-${width}-${tag}.png`;
    try {
      await svg.screenshot({ path: resolve(OUT, name) });
      console.log(`  ${name}`);
    } catch (e) {
      console.log(`  MISS ${name}: ${String(e).slice(0, 80)}`);
    }
  }
  await ctx.close();
}

await shoot("ar", 1440, 900, TAG);
await shoot("en", 1440, 900, TAG);
await shoot("ar", 390, 844, TAG);

/* one loop frame for the record */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/ar/robotics/rb-localization?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const lsvg = page.locator("svg").filter({ has: page.locator("animate, animateTransform") }).first();
  await lsvg.waitFor({ state: "visible", timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(3500);
  try {
    await lsvg.screenshot({ path: resolve(OUT, `rb-localization-loop-ar-1440-${TAG}.png`) });
    console.log(`  rb-localization-loop-ar-1440-${TAG}.png`);
  } catch (e) {
    console.log(`  MISS loop: ${String(e).slice(0, 80)}`);
  }
  await ctx.close();
}

await browser.close();
console.log("D6 evidence done");
