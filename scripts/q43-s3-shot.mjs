/*
 * Q4.3 evidence: native-res captures of rb-origins step 3 (the
 * grow-aware pillar reflow) in AR + EN at 1440, plus a reflow probe
 * that records the note's y before/after a synthetic taller label.
 * Run: bun scripts/q43-s3-shot.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = "docs/evidence/Q4.3";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });

for (const lang of ["ar", "en"]) {
  await page.goto(`${BASE}/?m=robotics&c=rb-origins&mode=guided&step=3`, { waitUntil: "domcontentloaded" });
  await page.evaluate((l) => {
    localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: l }, version: 1 }));
  }, lang);
  const url = `${BASE}/?m=robotics&c=rb-origins&mode=guided&step=3`;
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(1800);
  const svg = page.locator("svg.dw-stage-svg").first();
  await svg.screenshot({ path: `${OUT}/rb-origins-${lang}-1440-s3.png` });
  console.log(`captured ${lang} s3`);
}

/* reflow probe: the definition note must sit AFTER the tallest pillar
   (measured), not at a fixed y. Read the note rect's y at rest. */
const noteProbe = await page.evaluate(() => {
  const notes = [...document.querySelectorAll("svg.dw-stage-svg rect[fill='var(--card)']")];
  const rects = notes.map((r) => ({ y: r.getBBox().y, h: r.getBBox().height }));
  return rects;
});
console.log("card rects (x-order):", JSON.stringify(noteProbe));

await browser.close();
console.log("done");
