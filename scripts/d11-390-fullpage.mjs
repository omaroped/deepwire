/* D6 + D11 — the 390 evidence RE-SHOOT (ORDERS 05:04 #2 / 05:09 / 05:43).
   The old *-ar-390-after.png files are 340×593 ELEMENT crops of the
   scene SVG (checked in the PNG headers) — the same defect that got
   D10/D11/D12 rejected. The law: the FULL 390×844 viewport, a PAGE
   screenshot (page.screenshot() at viewport 390×844, not an element
   shot), so the title, the stacked 390×680 mobile composition and the
   teaching text below it are all in frame — the lead's accepted
   full-viewport standard.

   Shoots, per concept (rb-actuators, rb-localization), steps 1..5,
   AR, tag "after": the phone page at 390×844 AFTER the hydration
   flip to the mobile composition (svg[viewBox="0 0 390 680"]) — the
   wait makes the flip deterministic (desktop SSR first). Banner
   dismissed via .terms-accept. Files REPLACE the old crops in place
   (same names, same evidence set).
   Verify: every PNG is exactly 390×844 in its header and > 30 KB;
   the mobile-composition wait must have resolved for every shot
   (logged per file), else the shot is skipped, not faked. */
import { chromium } from "playwright";
import { mkdirSync, statSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D");
mkdirSync(OUT, { recursive: true });

const CONCEPTS = [
  { id: "rb-actuators", dir: "D11", settle: 2400 },
  { id: "rb-localization", dir: "D6", settle: 2600 },
];
const MOBILE_FLIP = 'svg[viewBox="0 0 390 680"]';

const browser = await chromium.launch();
let bad = 0;

for (const { id, dir, settle } of CONCEPTS) {
  const outDir = resolve(OUT, dir);
  mkdirSync(outDir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  for (const step of [1, 2, 3, 4, 5]) {
    await page.goto(`${BASE}/ar/robotics/${id}?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(250);
    }
    /* hydration flip: desktop SSR → the phone composition (390×680) */
    const flipped = await page
      .waitForFunction((sel) => Boolean(document.querySelector(sel)), MOBILE_FLIP, { timeout: 15000 })
      .then(() => true)
      .catch(() => false);
    await page.waitForTimeout(settle);
    const name = `${id}-s${step}-ar-390-after.png`;
    const file = resolve(outDir, name);
    await page.screenshot({ path: file }); /* the FULL 390×844 viewport */
    const buf = readFileSync(file);
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    const kb = Math.round(statSync(file).size / 1024);
    const ok = w === 390 && h === 844 && kb > 30 && flipped;
    if (!ok) bad++;
    console.log(`  ${ok ? "✓" : "✗"} ${dir}/${name} ${w}×${h} ${kb}KB mobile=${flipped}`);
  }
  await page.close();
}
await browser.close();
if (bad) {
  console.error(`✗ ${bad} shot(s) failed the 390×844 full-viewport law — NOT accepted`);
  process.exit(1);
}
console.log("D6+D11 390 full-viewport evidence done");
