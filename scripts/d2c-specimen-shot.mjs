import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000/ar/proto/rb-kit", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const accept = page.locator(".terms-accept");
if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
const sec = page.locator('section:has(svg[aria-label="occupancy grid room"])');
await sec.screenshot({ path: "docs/evidence/D/D2c/rb-kit-specimen-C-after-1440.png" });
await browser.close();
console.log("shot ok");
