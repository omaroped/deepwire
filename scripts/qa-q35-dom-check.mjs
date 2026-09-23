// Q3.5 verification: dump the questions-note row structure + computed styles
import { chromium } from "playwright";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000/?m=networking&c=dns&mode=guided&step=2", {
  waitUntil: "networkidle",
  timeout: 60_000,
});
await page.waitForTimeout(2500);
const info = await page.evaluate(() => {
  const root = document.querySelector('[role="dialog"]');
  const texts = [...root.querySelectorAll("svg text")].filter((t) =>
    /يعرف/.test(t.textContent ?? "")
  );
  return texts.map((t) => ({
    text: t.textContent?.slice(0, 40),
    dir: getComputedStyle(t).direction,
    font: getComputedStyle(t).fontFamily.slice(0, 70),
    html: t.innerHTML.slice(0, 300),
  }));
});
console.log(JSON.stringify(info, null, 2));
await browser.close();
