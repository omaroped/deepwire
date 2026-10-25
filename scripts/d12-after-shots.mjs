/* D12 AFTER shots — the NEW rb-pid (FIVE steps, plant-driven plots, the
   rebuilt 24 s loop), post-implementation evidence at the R2 law:
   AR 1440 + AR 390 for ALL five steps, EN 1440 per concept. Mirrors
   d8-after-shots.mjs (banner dismissal via .terms-accept + 250 ms,
   settle waits, stage crop through the fallback chain); the tuning
   step (s4 — the P→PI→PID race, whose reveal runs ≈ 3.5 s) gets
   2400 ms so its choreography is caught well past the surge, the
   other steps 1600 ms.
   Desktop 1440 crops the stage svg[viewBox="0 0 960 540"]; at 390 the
   page renders the MOBILE composition (svg.dw-stage-svg, viewBox
   0 0 390 680 — rb-pid-scene-mobile, the stacked D5/D8 pattern) —
   never the 960×540 desktop stage. The d8-before chain
   (svg[viewBox="0 0 960 540"] → svg.dw-stage-svg) is kept, but a
   hydration flip-wait for the 390×680 svg runs first: the server and
   the first client render stay desktop, then matchMedia flips — the
   wait makes the fallback chain deterministic (if the mobile
   composition ever fails to mount, the chain shoots the desktop svg
   and the viewBox log flags it).
   PLUS the deterministic audit probe (the guided player holds stepT=0
   on load, so the real route cannot show a chosen stepT): for every
   step (0-indexed 0..4) the COMPLETED state (stepT=1) at 1440, plus
   the tuning step (S=3) mid-reveal (stepT=0.5) and its done-state
   EN 1440 — the d5-probe-shots pattern.
   Verify: every PNG exists and is > 15 KB; no EN file may be
   byte-identical to its AR sibling (the d4 review rejection law). */
import { chromium } from "playwright";
import { mkdirSync, statSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D12"); // relative to repo cwd
mkdirSync(OUT, { recursive: true });

const STEPS = [1, 2, 3, 4, 5];
/* s4 tuning: the P→PI→PID race reveal runs ≈ 3.5 s (see header) */
const SETTLE_MS = (step) => (step === 4 ? 2400 : 1600);
const SHOT_PLAN = [
  { vp: { width: 1440, height: 900 }, tag: "ar-1440", locale: "ar", sels: ['svg[viewBox="0 0 960 540"]'] },
  { vp: { width: 390, height: 844 }, tag: "ar-390", locale: "ar", sels: ['svg[viewBox="0 0 960 540"]', "svg.dw-stage-svg"] },
  { vp: { width: 1440, height: 900 }, tag: "en-1440", locale: "en", sels: ['svg[viewBox="0 0 960 540"]'] },
];
/* the mobile composition's flip marker: the phone stage's own viewBox */
const MOBILE_FLIP = 'svg[viewBox="0 0 390 680"]';

const md5 = (p) => createHash("md5").update(readFileSync(p)).digest("hex");

const browser = await chromium.launch();
const made = [];
const viewBoxLog = [];

/* stage crop through the fallback chain; logs which viewBox won */
async function shootStage(page, sels, file, tag) {
  for (const sel of sels) {
    const stage = page.locator(sel).first();
    if ((await stage.count()) > 0 && (await stage.isVisible().catch(() => false))) {
      await stage.screenshot({ path: file });
      const vb = (await stage.getAttribute("viewBox")) ?? "?";
      viewBoxLog.push(`${file.split("/").pop()} ← ${sel} (viewBox ${vb})`);
      return;
    }
  }
  console.warn(`WARN: no stage svg (${sels.join(" | ")}) for ${file}; full-page fallback`);
  await page.screenshot({ path: file });
  viewBoxLog.push(`${file.split("/").pop()} ← FULL PAGE fallback`);
}

/* ---------- after shots: the real route, live player ---------- */
for (const { vp, tag, locale, sels } of SHOT_PLAN) {
  const page = await browser.newPage({ viewport: vp });
  for (const step of STEPS) {
    await page.goto(`${BASE}/${locale}/robotics/rb-pid?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    if (vp.width === 390) {
      /* hydration flip: desktop SSR → phone composition (390×680) */
      await page.waitForFunction((sel) => Boolean(document.querySelector(sel)), MOBILE_FLIP, { timeout: 12000 }).catch(() => {});
    }
    await page.waitForTimeout(SETTLE_MS(step));
    const file = resolve(OUT, `rb-pid-s${step}-${tag}.png`);
    await shootStage(page, sels, file, tag);
    made.push(file);
    console.log("shot", `rb-pid-s${step}-${tag}.png`);
  }
  await page.close();
  console.log(tag, "done");
}

/* ---------- probe shots: the deterministic audit route ---------- */
const D = { width: 1440, height: 900 };
const page = await browser.newPage({ viewport: D });
async function shootAudit(url, path) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(1600); /* audit route: framer skips → rest pose is instant */
  await page.locator('svg[viewBox="0 0 960 540"]').first().screenshot({ path });
  made.push(path);
  console.log("shot", path.split("/").pop());
}
const audit = (s, stepT, lang) => `${BASE}/audit?scene=rb-pid&lang=${lang}&mode=guided&step=${s}&stepT=${stepT}`;
for (let s = 0; s < 5; s++) {
  await shootAudit(audit(s, 1, "ar"), resolve(OUT, `rb-pid-s${s + 1}-ar-1440-t1.png`));
}
await shootAudit(audit(3, 0.5, "ar"), resolve(OUT, "rb-pid-s4-ar-1440-t05.png")); /* tuning mid-reveal */
await shootAudit(audit(3, 1, "en"), resolve(OUT, "rb-pid-s4-en-1440-t1.png")); /* tuning done-state EN */
await page.close();
await browser.close();

/* verify: every PNG exists and is > 15 KB */
let fails = 0;
for (const f of made) {
  const kb = statSync(f).size / 1024;
  if (kb <= 15) { console.error(`FAIL ${f} = ${kb.toFixed(1)} KB (≤ 15 KB)`); fails++; }
}

/* uniqueness: no EN file byte-identical to its AR sibling */
const PAIRS = [
  ...STEPS.map((step) => [`rb-pid-s${step}-ar-1440.png`, `rb-pid-s${step}-en-1440.png`]),
  ["rb-pid-s4-ar-1440-t1.png", "rb-pid-s4-en-1440-t1.png"],
];
for (const [ar, en] of PAIRS) {
  if (md5(resolve(OUT, ar)) === md5(resolve(OUT, en))) { console.error(`FAIL ${en}: byte-identical to ${ar} (d4 review rejection law)`); fails++; }
  else console.log(`md5 ok: ${en} ≠ ${ar}`);
}

/* md5 duplicate scan (report-only): no two evidence files may coincide */
const seen = new Map();
for (const f of made) {
  const h = md5(f);
  if (seen.has(h)) console.warn(`ANOMALY: ${f} byte-identical to ${seen.get(h)}`);
  else seen.set(h, f);
}

console.log("\nstage viewBox log:");
for (const line of viewBoxLog) console.log("  " + line);
console.log("\nfile list:");
for (const f of made) console.log(`  docs/evidence/D/D12/${f.split("/").pop()} — ${(statSync(f).size / 1024).toFixed(1)} KB`);
if (fails) { console.error(`${fails} verification failure(s)`); process.exit(1); }
console.log("all after-shots verified");
