/* FL29 GAP-1 r3 (w8b, Director 00:20 verdict + 04:40 order) — the quiz
   digit-style render proof. Frames (full viewport, never an element crop):
   - quiz-r3-q1-ar-{1440,390}.png  — q1 stem + options; the rejected Western
     «المعلم 1» is now «المعلم ١», same framing as the r2 set (scrolled to
     the stem by text).
   - quiz-r3-q1-en-1440.png        — EN control: Western digits kept, so the
     proof is one digit STYLE per LOCALE, not one style everywhere.
   - quiz-r3-q3-ar-1440-answered.png — q3 answered (correct option + تحقَّق
     من الإجابة) so the explanation renders with ١٫٥ / ٠٫١٢ متر.
   Env: DW_BASE (default http://127.0.0.1:3100),
        FL29_QUIZ_OUT (default docs/evidence/D/FL29/quiz-r3),
        DW_COURSE (default robotics), DW_CONCEPT (default rb-localization).
   Output: PNGs + quiz-r3-frames.json + MD5SUMS.txt. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve(process.env.FL29_QUIZ_OUT ?? "docs/evidence/D/FL29/quiz-r3");
const COURSE = process.env.DW_COURSE ?? "robotics";
const CONCEPT = process.env.DW_CONCEPT ?? "rb-localization";
mkdirSync(OUT, { recursive: true });

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch({ executablePath: process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome" });
const context = await browser.newContext();
const report = { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
const md5 = [];
let failed = 0;

async function newPage(vw, vh) {
  const page = await context.newPage();
  await page.setViewportSize({ width: vw, height: vh });
  await page.goto(`${BASE}/ar/${COURSE}/${CONCEPT}`, { waitUntil: "domcontentloaded", timeout: 180000 });
  await page.waitForSelector("h2", { timeout: 180000 });
  for (const [k, v] of Object.entries(SEEDS)) {
    await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
  }
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) await accept.click();
  return page;
}

async function shoot(page, name) {
  const path = resolve(OUT, name);
  await page.screenshot({ path, fullPage: false });
  const buf = await import("node:fs").then((fs) => fs.promises.readFile(path));
  md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
  report.frames.push(name);
  console.log("shot", name);
}

const Q1_STEM = "في الخطوة ٣ (الرصد)";
const Q3_STEM = "ما دور كلٍّ من قياس المسافة";
const Q3_CORRECT = "العدّ يحرّك كل جسيم بالحركة نفسها مع ضجيج فتتبعثر السحابة";
const SUBMIT = "تحقَّق من الإجابة";

// --- q1 AR, 1440 + 390: the rejected frame, re-shot ---
for (const [vw, vh] of [[1440, 900], [390, 844]]) {
  const page = await newPage(vw, vh);
  const stem = page.locator("h3", { hasText: Q1_STEM }).first();
  await stem.scrollIntoViewIfNeeded({ timeout: 60000 });
  await page.waitForTimeout(600);
  await shoot(page, `quiz-r3-q1-ar-${vw}.png`);
  await page.close();
}

// --- q1 EN 1440: the per-locale control (EN keeps Western digits) ---
{
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/en/${COURSE}/${CONCEPT}`, { waitUntil: "domcontentloaded", timeout: 180000 });
  await page.waitForSelector("h2", { timeout: 180000 });
  for (const [k, v] of Object.entries(SEEDS)) {
    await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
  }
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) await accept.click();
  await page.locator("h3", { hasText: "In step 3 (sensing)" }).first().scrollIntoViewIfNeeded({ timeout: 60000 });
  await page.waitForTimeout(600);
  await shoot(page, "quiz-r3-q1-en-1440.png");
  await page.close();
}

// --- q3 AR 1440 answered: explanation with ١٫٥ / ٠٫١٢ on the pixels ---
{
  const page = await newPage(1440, 900);
  const card = page.locator("div.rounded-2xl", { has: page.locator("h3", { hasText: Q3_STEM }) }).first();
  await card.scrollIntoViewIfNeeded({ timeout: 60000 });
  await card.locator(`[role="radiogroup"] button`, { hasText: Q3_CORRECT }).first().click();
  await card.locator("button", { hasText: SUBMIT }).first().click();
  await page.waitForTimeout(900);
  await page.locator("p", { hasText: "١٫٥ متر" }).first().scrollIntoViewIfNeeded({ timeout: 60000 });
  await page.waitForTimeout(400);
  await shoot(page, "quiz-r3-q3-ar-1440-answered.png");
  await page.close();
}

await browser.close();
writeFileSync(resolve(OUT, "quiz-r3-frames.json"), JSON.stringify(report, null, 2) + "\n");
writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
console.log(`done: ${report.frames.length} frames, ${failed} failed`);
if (failed) process.exit(1);
