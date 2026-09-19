// Dump drawer sheet geometry precisely
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto(`${BASE}/`, { waitUntil: "load" });
await page.waitForTimeout(2000);
await page.locator('header button[class*="lg:hidden"]').click();
await page.waitForTimeout(1000);

const geo = await page.evaluate(() => {
  const sheet = document.querySelector('div[role="dialog"]');
  if (!sheet) return { error: "no sheet" };
  const r = sheet.getBoundingClientRect();
  const cs = getComputedStyle(sheet);
  const btn = [...sheet.querySelectorAll("button")].find((b) => (b.textContent || "").includes("لوحة التقدّم"));
  const br = btn ? btn.getBoundingClientRect() : null;
  return {
    sheetRect: { top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height) },
    scrollHeight: sheet.scrollHeight,
    clientHeight: sheet.clientHeight,
    computedMaxH: cs.maxHeight,
    overflow: cs.overflow,
    btnRect: br ? { top: Math.round(br.top), bottom: Math.round(br.bottom) } : null,
    sheetScrollTop: sheet.scrollTop,
  };
});
console.log(JSON.stringify(geo, null, 1));

/* try scrolling the sheet to the button */
const scrolled = await page.evaluate(() => {
  const sheet = document.querySelector('div[role="dialog"]');
  const btn = [...sheet.querySelectorAll("button")].find((b) => (b.textContent || "").includes("لوحة التقدّم"));
  btn.scrollIntoView({ block: "center" });
  const br = btn.getBoundingClientRect();
  return { btnTop: Math.round(br.top), sheetScrollTop: sheet.scrollTop };
});
console.log("after scrollIntoView:", JSON.stringify(scrolled));
await browser.close();
