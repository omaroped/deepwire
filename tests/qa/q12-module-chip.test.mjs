/*
 * Q1.2 — EN leak: module chip localized.
 * Done-when: EN screenshots show the EN module title (e.g. "Robotics");
 * no unlocalized module-title render remains (grep + DOM assertion).
 * Run: node tests/qa/q12-module-chip.test.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Q1.2");
mkdirSync(EVIDENCE, { recursive: true });

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const browser = await chromium.launch();
const en = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await en.addInitScript(() => {
  localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
});

/* robotics concept in EN — chip must read "Robotics", no Arabic glyphs */
await en.goto(BASE + "/?m=robotics&c=rb-origins&mode=guided", { waitUntil: "networkidle" });
await en.waitForTimeout(1500);
const chip = en.locator('[role="dialog"] span.rounded-full').first();
const chipText = (await chip.textContent())?.trim() ?? "";
const hasArabic = /[\u0600-\u06FF]/.test(chipText);
check("EN module chip has no Arabic glyphs", !hasArabic && chipText.length > 0, `chip="${chipText}"`);
check("EN module chip reads the EN title", /robotics/i.test(chipText), `chip="${chipText}"`);
await en.screenshot({ path: resolve(EVIDENCE, "overlay-en-1440.png") });

/* AR pass — chip must still read "الروبوتات" */
const ar = await browser.newPage({ viewport: { width: 390, height: 844 } });
await ar.goto(BASE + "/?m=robotics&c=rb-origins&mode=guided", { waitUntil: "networkidle" });
await ar.waitForTimeout(1500);
const arChip = ar.locator('[role="dialog"] span.rounded-full').first();
const arText = (await arChip.textContent())?.trim() ?? "";
check("AR module chip unchanged", /[\u0600-\u06FF]/.test(arText), `chip="${arText}"`);
await ar.screenshot({ path: resolve(EVIDENCE, "overlay-ar-390.png") });

/* phone EN sheet for the Inspector matrix */
const enPhone = await browser.newPage({ viewport: { width: 390, height: 844 } });
await enPhone.addInitScript(() => {
  localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
});
await enPhone.goto(BASE + "/?m=robotics&c=rb-origins&mode=guided", { waitUntil: "networkidle" });
await enPhone.waitForTimeout(1500);
await enPhone.screenshot({ path: resolve(EVIDENCE, "overlay-en-390.png") });

await browser.close();
console.log(failures === 0 ? "\nALL Q1.2 CHECKS GREEN" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
