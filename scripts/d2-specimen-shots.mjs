/* D2/D2b — rb-kit specimen evidence (Director §4.5): the review gate
   PNGs at 1440 and 390. D2b item 6: the terms bar is dismissed before
   the capture (it used to cover the specimen in both PNGs).
   Usage: node scripts/d2-specimen-shots.mjs */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D2b");
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();

for (const [w, h] of [[1440, 900], [390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/ar/proto/rb-kit`, { waitUntil: "networkidle" });
  /* dismiss the terms bar (the honest local record) if it is up */
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) {
    await accept.click();
    await page
      .waitForFunction(() => document.documentElement.dataset.terms !== "1", undefined, { timeout: 4000 })
      .catch(() => {});
  }
  await page.waitForTimeout(1200);
  await page.screenshot({ path: resolve(OUT, `specimen-ar-${w}-after.png`), fullPage: true });
  console.log("captured", `specimen-ar-${w}-after.png`);
  await ctx.close();
}
await browser.close();
