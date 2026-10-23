/* D1e evidence — rb-pid step 5 (the four vignettes) at AR 1440, before/after
   the drone → self-balancing-robot swap. DW_BASE + OUT like d1e-sta-shots. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D1e");
mkdirSync(OUT, { recursive: true });
const TAG = process.env.OUT ?? "after";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${BASE}/ar/robotics/rb-pid?step=5`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
const accept = page.locator(".terms-accept");
if (await accept.isVisible().catch(() => false)) {
  await accept.click();
  await page.waitForTimeout(300);
}
await page.waitForTimeout(2600); /* vignettes pulse in sequence */
const stage = page.locator('svg[viewBox="0 0 960 540"]').first();
await stage.screenshot({ path: resolve(OUT, `pid-step5-${TAG}.png`) });
console.log(`pid-step5-${TAG}.png`);
await browser.close();
