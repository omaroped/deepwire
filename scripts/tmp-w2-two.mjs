/* re-shoot ONLY s1 + s4 at 390 (Director 08:03) */
import { chromium } from "playwright";
import { resolve } from "node:path";
const OUT = resolve("docs/evidence/D/D10");
const b = await chromium.launch();
for (const step of [1, 4]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(`http://localhost:3100/ar/robotics/rb-sensors?step=${step}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  await p.waitForTimeout(1500);
  const accept = p.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await p.waitForTimeout(300); }
  const playBtn = p.locator('button[aria-label="تشغيل"], button[aria-label="Play"]').first();
  if (await playBtn.isVisible().catch(() => false)) { await playBtn.click(); await p.waitForTimeout(6500); }
  const svg = p.locator('svg[viewBox="0 0 960 540"]').first();
  await svg.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" })).catch(() => {});
  await p.waitForTimeout(400);
  await p.screenshot({ path: resolve(OUT, `rb-sensors-s${step}-ar-390-after.png`), fullPage: true, timeout: 30000 });
  console.log(`s${step} retaken`);
  await p.close();
}
await b.close();
