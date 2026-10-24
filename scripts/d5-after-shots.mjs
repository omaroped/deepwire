/* D5 AFTER shots — the NEW rb-kinematics (six steps, rebuilt 24 s loop),
   post-implementation evidence at the R2 law: AR 1440 + AR 390 for ALL
   six steps, EN 1440 per concept. Mirrors d4-before-shots.mjs (banner
   dismissal via .terms-accept + 250 ms, settle waits, stage crop);
   the chain step (s4) gets 2200 ms so its 3-term choreography completes.
   Desktop 1440 crops the stage svg[viewBox="0 0 960 540"]; at 390 the
   page renders the MOBILE composition (svg.dw-stage-svg, viewBox
   0 0 390 680) — never the 960×540 desktop stage.
   Verify: every PNG exists and is > 15 KB; no EN 1440 file may be
   byte-identical to its AR 1440 sibling (the d4 review rejection law). */
import { chromium } from "playwright";
import { mkdirSync, statSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D5"); // relative to repo cwd
mkdirSync(OUT, { recursive: true });

const STEPS = [1, 2, 3, 4, 5, 6];
const SHOT_PLAN = [
  { vp: { width: 1440, height: 900 }, tag: "ar-1440", locale: "ar", sel: 'svg[viewBox="0 0 960 540"]' },
  { vp: { width: 390, height: 844 }, tag: "ar-390", locale: "ar", sel: "svg.dw-stage-svg" },
  { vp: { width: 1440, height: 900 }, tag: "en-1440", locale: "en", sel: 'svg[viewBox="0 0 960 540"]' },
];

const md5 = (p) => createHash("md5").update(readFileSync(p)).digest("hex");

const browser = await chromium.launch();
const made = [];
for (const { vp, tag, locale, sel } of SHOT_PLAN) {
  const page = await browser.newPage({ viewport: vp });
  for (const step of STEPS) {
    await page.goto(`${BASE}/${locale}/robotics/rb-kinematics?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    await page.waitForTimeout(step === 4 ? 11800 : 1600); // s4 chain: stepT>0.95 done-state needs ~11s of the 11s step clock
    const stage = page.locator(sel).first();
    await stage.waitFor({ state: "visible", timeout: 8000 });
    const file = resolve(OUT, `rb-kinematics-s${step}-${tag}.png`);
    await stage.screenshot({ path: file });
    made.push(file);
    console.log("shot", `rb-kinematics-s${step}-${tag}.png`);
  }
  await page.close();
  console.log(tag, "done");
}
await browser.close();

/* verify: every PNG exists and is > 15 KB */
let fails = 0;
for (const f of made) {
  const kb = statSync(f).size / 1024;
  if (kb <= 15) { console.error(`FAIL ${f} = ${kb.toFixed(1)} KB (≤ 15 KB)`); fails++; }
}

/* uniqueness: no EN 1440 file byte-identical to its AR 1440 sibling */
for (const step of STEPS) {
  const ar = resolve(OUT, `rb-kinematics-s${step}-ar-1440.png`);
  const en = resolve(OUT, `rb-kinematics-s${step}-en-1440.png`);
  if (md5(ar) === md5(en)) { console.error(`FAIL s${step}: EN 1440 byte-identical to AR 1440 (d4 review rejection law)`); fails++; }
  else console.log(`md5 ok s${step}: EN ≠ AR`);
}

console.log("\nfile list:");
for (const f of made) console.log(`  docs/evidence/D/D5/${f.split("/").pop()} — ${(statSync(f).size / 1024).toFixed(1)} KB`);
if (fails) { console.error(`${fails} verification failure(s)`); process.exit(1); }
console.log("all after-shots verified");
