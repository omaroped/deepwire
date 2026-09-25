/* Q4.6 authoring aid: capture guided steps 1–5 of given concepts at 1440. */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve(process.cwd(), "scripts/q46-author");
mkdirSync(OUT, { recursive: true });
const concepts = (process.argv[2] ?? "dr-battery").split(",");

const browser = await chromium.launch();
for (const c of concepts) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const step of [1, 2, 3, 4, 5]) {
    try {
      await page.goto(`${BASE}/?c=${c}&mode=guided&step=${step}`, { waitUntil: "domcontentloaded", timeout: 60_000 });
      await page.waitForSelector('[role="dialog"] svg.dw-stage-svg', { timeout: 60_000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(2400);
      await page.locator('[role="dialog"] svg.dw-stage-svg').first().screenshot({ path: resolve(OUT, `${c}-s${step}.png`) });
      console.log(`${c} s${step} ok`);
    } catch (e) {
      console.error(`${c} s${step} FAIL ${String(e).slice(0, 60)}`);
    }
  }
  await ctx.close();
}
await browser.close();
