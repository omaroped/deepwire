/* D4 evidence — rb-ik rebuilt steps 1–5, AR 1440. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D4");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const step of [1, 2, 3, 4, 5]) {
  await page.goto(`${BASE}/ar/robotics/rb-ik?step=${step}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(step === 2 ? 3600 : 2200);
  await page.locator('svg[viewBox="0 0 960 540"]').first().screenshot({ path: resolve(OUT, `rb-ik-s${step}-ar-1440.png`) });
  console.log(`s${step} ok`);
}
await browser.close();
