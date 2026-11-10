/* d16c evidence shooter: DW_CONCEPT=tcp-udp DW_STEPS=1,4,5 -> AR+EN x 390/360/1440 @2x */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const BASE = process.env.SHOT_BASE_URL || "http://localhost:3125";
const C = process.env.DW_CONCEPT, STEPS = (process.env.DW_STEPS || "1").split(",");
const OUT = resolve("docs/evidence/D/sub/d16c", C);
mkdirSync(OUT, { recursive: true });
const SIZES = [[390, 844], [360, 740], [1440, 900]];
const browser = await chromium.launch();
for (const lang of (process.env.DW_LANGS || "ar,en").split(",")) for (const s of STEPS) for (const [w, h] of SIZES) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/${lang}/networking/${C}?step=${s}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForTimeout(700);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(3200);
  await page.screenshot({ path: resolve(OUT, `${C}-s${s}-${lang}-${w}.png`) });
  await page.close();
}
await browser.close();
