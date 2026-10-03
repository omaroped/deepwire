/* Q7.2 visual smoke — two guided scenes through the GENERATED lazy
 * registries (prod build on :3100): dns step 3 (networking, separate
 * labels module) and dr-anatomy step 2 (drones, same-module labels). */
import { chromium } from "playwright";

const browser = await chromium.launch();
for (const [url, name] of [
  ["http://localhost:3100/ar/networking/dns?step=3", "q72-smoke-dns-s3"],
  ["http://localhost:3100/ar/drones/dr-anatomy?step=2", "q72-smoke-dr-anatomy-s2"],
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(6000);
  const svgs = await page.locator("svg").count();
  console.log(`${name}: svg=${svgs}`);
  await page.screenshot({ path: `docs/evidence/Q7.2/${name}.png` });
  await page.close();
}
await browser.close();
