/* D1e evidence — rb-see-think-act steps 4 & 5 at AR 1440, before/after the
   de-drone swap. Run twice: DW_BASE=:3001 OUT=before (pre-D1e worktree)
   then DW_BASE=:3000 OUT=after (the fixed tree). */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D1e");
mkdirSync(OUT, { recursive: true });
const TAG = process.env.OUT ?? "after";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const [step, name] of [[4, "sta-step4"], [5, "sta-step5"]]) {
  await page.goto(`${BASE}/ar/robotics/rb-see-think-act?step=${step}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) {
    await accept.click();
    await page.waitForTimeout(300);
  }
  await page.waitForTimeout(4600); /* let the step's beat animation finish */
  const stage = page.locator('svg[viewBox="0 0 960 540"]').first();
  await stage.screenshot({ path: resolve(OUT, `${name}-${TAG}.png`) });
  console.log(`${name}-${TAG}.png`);
}
await browser.close();
