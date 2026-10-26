/* W2 GUIDED — full-viewport 390 evidence for one concept's guided walk
   (all 5 steps, AR + EN), for the textsize lanes. Usage:
     DW_BASE=http://localhost:3210 bun scripts/w2-guided-shots.mjs rb-pid [stepsCsv]
   Output: docs/evidence/D/<tag>/w2-guided-<concept>-<lang>-s<n>-390.png */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const concept = process.argv[2] ?? "rb-pid";
const steps = (process.argv[3] ?? "1,2,3,4,5").split(",").map(Number);
const tag = process.argv[4] ?? "shell";
const OUT = resolve("docs/evidence/D", tag);
mkdirSync(OUT, { recursive: true });

import { courseOfConcept } from "../src/content/modules.ts";

const browser = await chromium.launch();
const course = process.argv[5] ?? courseOfConcept(concept) ?? "robotics";
console.log(`course: ${course}`);
for (const lang of ["ar", "en"]) {
  for (const s of steps) {
    const vp = Number(process.argv[6] ?? 390);
    const page = await browser.newPage({ viewport: { width: vp, height: Math.round(vp * 844 / 390) } });
    await page.goto(`${BASE}/${lang}/${course}/${concept}?step=${s}`, { waitUntil: "commit", timeout: 90000 });
    await page.waitForTimeout(2200);
    await page.locator(".terms-accept").click({ timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(300);
    await page.waitForTimeout(3600);
    const f = resolve(OUT, `w2-guided-${concept}-${lang}-s${s}-${vp}.png`);
    await page.screenshot({ path: f, fullPage: true });
    console.log(`shot ${concept} ${lang} s${s}`);
    await page.close();
  }
}
await browser.close();
console.log("done");
