// Diagnose the empty-dashboard overflow at 390px
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto(`${BASE}/`, { waitUntil: "load" });
await page.waitForTimeout(2200);
await page.locator('header button[title="لوحة التقدّم"]').click();
await page.waitForTimeout(900);
const report = await page.evaluate(() => {
  const docW = document.documentElement.clientWidth;
  const bad = [];
  document.querySelectorAll("*").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.right > docW + 1 || r.left < -1)) {
      bad.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.className && typeof el.className === "string" ? el.className : "").slice(0, 90),
        left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width),
        text: (el.textContent || "").trim().slice(0, 24),
      });
    }
  });
  return { docW, scrollW: document.documentElement.scrollWidth, bad: bad.slice(0, 10) };
});
console.log(`clientW=${report.docW} scrollW=${report.scrollW}`);
for (const b of report.bad) console.log(`  <${b.tag}> L${b.left} R${b.right} W${b.w} "${b.text}" :: ${b.cls}`);
await browser.close();
