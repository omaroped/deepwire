/* RB2-w5 evidence — rb-see-think-act s1 (the act-icon step), full viewport,
 * the d17/d12 proven flow: deep link → cookie accept → settle → shot.
 * Folded per ORDERS Nov 1 04:20 item 1 (no scratch probes in scripts/):
 * this is the exact flow that produced the accepted RB2 frames
 * (1a1dde69 before / ef1a2fe7 after) — logic unchanged, header + name only.

 * Frames: AR 390×844, EN 1440×900, AR 1440×900, EN 390×844 (the §1 set).
 * Settle: 7 s > the 3.9 s verdict beat + intro — the settled frame.
 *
 * Usage:
 *   DW_BASE=http://localhost:3210 OUT=docs/evidence/D/RB2/rb-see-think-act/before \
 *     TAG=before bun scripts/rb2-evidence.mjs
 *   (OUT defaults to the after dir; TAG defaults to "after".) */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3210";
const OUT = process.env.OUT ?? "docs/evidence/D/RB2/rb-see-think-act/after";
const TAG = process.env.TAG ?? "after";
const SHOTS = [
  { locale: "ar", w: 390, h: 844 },
  { locale: "en", w: 1440, h: 900 },
  { locale: "ar", w: 1440, h: 900 },
  { locale: "en", w: 390, h: 844 },
];
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const s of SHOTS) {
  const page = await browser.newPage({ viewport: { width: s.w, height: s.h } });
  await page.goto(`${BASE}/${s.locale}/robotics/rb-see-think-act?step=0`, { waitUntil: "networkidle", timeout: 90000 });
  await page.waitForTimeout(600);
  const accept = page.getByRole("button", { name: /accept|موافق|قبول/i }).first();
  if (await accept.isVisible().catch(() => false)) { await accept.click().catch(() => {}); await page.waitForTimeout(250); }
  await page.waitForTimeout(7000); /* the s1 beat closes at 3.9 s + intro — settled frame */
  const file = join(OUT, `rb-sta-s1-${s.locale}-${s.w}-${TAG}.png`);
  await page.screenshot({ path: file });
  console.log("shot", file);
  await page.close();
}
await browser.close();
