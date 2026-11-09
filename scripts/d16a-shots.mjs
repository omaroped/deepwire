/* d16a evidence shooter: node scripts/d16a-shots.mjs <concept> <steps csv> <before|after> */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const [concept, stepsCsv, tag] = process.argv.slice(2);
const BASE = process.env.SHOT_BASE_URL || "http://localhost:3123";
const OUT = resolve("docs/evidence/D/sub/d16a", concept);
mkdirSync(OUT, { recursive: true });
const VP = [[390, 844], [360, 740], [1440, 900]];
const browser = await chromium.launch();
for (const lang of ["ar", "en"]) for (const step of stepsCsv.split(",")) for (const [w, h] of VP) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/${lang}/networking/${concept}?step=${step}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(2200);
  await page.screenshot({ path: resolve(OUT, `${concept}-s${step}-${lang}-${w}-${tag}.png`), });
  if (w < 640) {
    await page.evaluate(() => { const c = document.querySelector(".dw-narr-card"); if (c) c.scrollTop = c.scrollHeight; });
    await page.waitForTimeout(400);
    await page.screenshot({ path: resolve(OUT, `${concept}-s${step}-${lang}-${w}-${tag}-panel.png`) });
  }
  await page.close();
}
await browser.close();
