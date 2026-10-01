// P04 lab capture — homepage (hosts LabSurface) 6 shots: en/ar × 1440/390 + full ×2
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const BASE = "http://localhost:3000";
const out = "/home/z/my-project/upload/peers/sweep/shots-labs";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const lang of ["en", "ar"]) {
  for (const [w, h, tag] of [[1440, 810, "1440"], [390, 700, "390"]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    await ctx.addInitScript(([l]) => {
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
    }, [lang]);
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(4000);
    await page.screenshot({ path: `${out}/labs-${lang}-${tag}.png` });
    console.log("shot", `${out}/labs-${lang}-${tag}.png`);
    await ctx.close();
  }
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
  await ctx.addInitScript(([l]) => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
  }, [lang]);
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/labs-${lang}-full.png`, fullPage: true });
  console.log("shot", `${out}/labs-${lang}-full.png`);
  await ctx.close();
}
await browser.close();
console.log("LABS_DONE");
