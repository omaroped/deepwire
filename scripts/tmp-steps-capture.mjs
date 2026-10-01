/* Capture rb-origins guided scene per-step via the audit probe (rest pose). */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";

const id = process.argv[2] || "rb-origins";
const out = process.argv[3] || `/home/z/my-project/upload/peers/sweep/p01-ag01/steps`;
const stepT = process.argv[4] ?? "1";
const suffix = process.argv[5] ?? "";
mkdirSync(out, { recursive: true });
const BASE = "http://localhost:3000";
const STEPS = 5;

const browser = await chromium.launch();
async function shot(lang, step, file) {
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 } });
  const page_ = await ctx.newPage();
  try {
    await page_.goto(`${BASE}/audit?scene=${id}&mode=guided&step=${step}&stepT=${stepT}&lang=${lang}`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page_.waitForFunction(() => window.__AUDIT_MOUNTED === true, { timeout: 15000 });
    await page_.waitForTimeout(1200); // fonts settle + measured layouts
    await page_.screenshot({ path: path.join(out, file), fullPage: false });
    console.log("ok", file);
  } catch (e) {
    console.log("FAIL", file, String(e).slice(0, 120));
  }
  await ctx.close();
}
for (const lang of ["en", "ar"]) {
  for (let s = 0; s < STEPS; s++) {
    await shot(lang, s, `${id}-${lang}-step${s}${suffix}.png`);
  }
}
await browser.close();
console.log("done", id);
