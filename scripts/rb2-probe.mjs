/* RB2-w5 probe — rb-see-think-act s1 (the act-icon step), full viewport,
 * the d17/d12 proven flow: deep link → cookie accept → settle → shot.
 * Env: DW_BASE (server), OUT (output dir), TAG ("before"/"after"). */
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
