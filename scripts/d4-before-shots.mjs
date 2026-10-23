/* D4 item 10 — BEFORE shots: the old rb-ik scene at 0fcf3e3 (AR 1440 + 390). */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
const BASE = "http://localhost:3001";
const OUT = resolve("/home/z/my-project/docs/evidence/D/D4/before");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const [vp, tag] of [[{ width: 1440, height: 900 }, "ar-1440"], [{ width: 390, height: 844 }, "ar-390"]]) {
  const page = await browser.newPage({ viewport: vp });
  for (const step of [1, 2, 3, 4, 5]) {
    await page.goto(`${BASE}/ar/robotics/rb-ik?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(1600);
    await page.locator('svg[viewBox="0 0 960 540"]').first().screenshot({ path: resolve(OUT, `rb-ik-s${step}-${tag}.png`) });
  }
  await page.close();
  console.log(tag, "done");
}
await browser.close();
