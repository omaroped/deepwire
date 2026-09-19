// Debug the m390 drawer → dashboard path
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto(`${BASE}/`, { waitUntil: "load" });
await page.waitForTimeout(2000);

const hamburger = page.locator('header button[class*="lg:hidden"]');
console.log("hamburger count:", await hamburger.count());
await hamburger.click();
await page.waitForTimeout(800);

const drawer = page.locator('div[role="dialog"]');
console.log("drawer count:", await drawer.count());
const btns = await page.locator('div[role="dialog"] button').allTextContents();
console.log("drawer buttons:", JSON.stringify(btns));

const target = page.locator('div[role="dialog"] button:has-text("لوحة التقدّم")').first();
console.log("target count:", await target.count());
if (await target.count()) {
  const box = await target.boundingBox();
  console.log("target boundingBox:", JSON.stringify(box));
  const visible = await target.isVisible();
  console.log("target visible:", visible);
}
await page.screenshot({ path: "/tmp/debug-drawer.png" });
await browser.close();
