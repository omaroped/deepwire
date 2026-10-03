/* Q7.3 visual smoke — accents from generated course-accents.css, glow
 * class renames, hero ambient pick: home (3 courses via auras) + a
 * glowing wire scene + the py-libraries storyboard fallback. */
import { chromium } from "playwright";

const browser = await chromium.launch();

// 1 — home hero accents (module nav + auras)
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3100/ar", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
const accent = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--mod-networking").trim());
const accentRob = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--mod-robotics").trim());
console.log("--mod-networking:", accent, "| --mod-robotics:", accentRob);
await page.screenshot({ path: "docs/evidence/Q7.2/q73-smoke-home.png" });
await page.close();

// 2 — dns scene (glow wires through renamed dw-glow-networking)
const page2 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page2.goto("http://localhost:3100/ar/networking/dns?step=3", { waitUntil: "networkidle" });
await page2.waitForTimeout(6000);
await page2.screenshot({ path: "docs/evidence/Q7.2/q73-smoke-dns.png" });
await page2.close();

// 3 — py-libraries (storyboard fallback through generated loaders)
const page3 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page3.goto("http://localhost:3100/ar/python/py-libraries?step=2", { waitUntil: "networkidle" });
await page3.waitForTimeout(6000);
const body = await page3.locator("body").innerText();
console.log("storyboard fallback renders:", /المكتبات|py-libraries|خطوة/.test(body));
await page3.screenshot({ path: "docs/evidence/Q7.2/q73-smoke-py-libraries.png" });
await page3.close();

await browser.close();
