#!/usr/bin/env node
/* P01-AG05 helper: capture rb-localization guided scene per step × lang via the audit probe. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";

const out = "/home/z/my-project/upload/peers/sweep/p01-ag05/steps";
mkdirSync(out, { recursive: true });
const BASE = "http://localhost:3000";

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (let step = 0; step < 5; step++) {
    for (const stepT of [0.5, 0.95]) {
      const ctx = await browser.newContext({ viewport: { width: 1000, height: 620 } });
      const page = await ctx.newPage();
      const url = `${BASE}/audit?scene=rb-localization&mode=guided&step=${step}&stepT=${stepT}&lang=${lang}`;
      try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
        await page.waitForFunction(() => window.__AUDIT_MOUNTED === true, { timeout: 15000 });
        await page.waitForTimeout(1200);
        const file = path.join(out, `loc-${lang}-s${step}-t${stepT}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log("ok", path.basename(file));
      } catch (e) {
        console.log("FAIL", lang, step, stepT, String(e).slice(0, 120));
      }
      await ctx.close();
    }
  }
}
await browser.close();
console.log("done steps");
