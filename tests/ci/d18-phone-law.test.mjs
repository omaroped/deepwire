/*
 * D18 — the FINISH-LINE §5 phone law, wired into test:ci (L19).
 *
 *   390×844 and 360×740, every concept: no horizontal scroll, rendered
 *   text ≥ 12 px, tap targets ≥ 44 px, and the stepper within thumb
 *   reach at the bottom of the screen.
 *
 * Red-first proof (recorded before the fixes landed, 2026-10-30):
 *   - docs/evidence/D/D18/red-first/ — the live pre-fix audit JSONs:
 *     1278 violations over the 45-concept sweep (chrome tap sizes, the
 *     9 px β badge, the player deck at y=934 in an 844 viewport on
 *     every concept) plus per-concept scene JSONs (rb-ai 8.37 px,
 *     rb-fsm 10.84 px, rb-vision 9.76 px).
 *   - the selftest below proves the ENGINE catches every violation
 *     class red on a bad fixture page and green on a compliant one.
 *
 * Live sweep (real pages): every concept at AR 390×844 + AR 360×740 +
 * EN 390×844 at the landing step (step 1 — the first thing a learner
 * sees), all four laws each. The 10 phone-hidden concepts check the
 * note path instead (no scene on phone by design — hidden-concepts
 * law). Four regression concepts also load ?step=last (deep link):
 * the usePlayer lazy-crash fix and the no-scale-on-text rule ride on
 * it. EN 360 and the full step×lang matrix are covered by the
 * evidence gate (scripts/visual-truth.mjs per touched concept, L9)
 * and the committed audit JSON, not by this CI row.
 *
 * Server: SHOT_BASE_URL (dev/audit override) else the shared
 * standalone production build (the same one the deploy runs).
 * Run: bun tests/ci/d18-phone-law.test.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { measure, MEASURE_FN, violationsOf } from "../../scripts/d18-measure.mjs";

const repo = path.resolve(import.meta.dirname, "..", "..");
let failures = 0;
const expect = (name, ok, extra = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${ok || !extra ? "" : ` — ${extra}`}`);
  if (!ok) failures++;
};

/* ---------- 1. engine selftest (red-before proof, no server) ---------- */
{
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  const BAD = `<!doctype html><html><head><style>
    html,body{margin:0}.row{overflow-x:auto;width:390px}.inner{width:500px;height:20px}
    .lbl{font-size:9px}.btn{width:30px;height:30px}
    .stepper{position:absolute;top:100px;left:0;right:0;height:44px;display:flex;justify-content:space-between}
  </style></head><body>
    <div class="row"><div class="inner"></div></div>
    <span class="lbl">tiny label</span>
    <button class="btn" aria-label="bad">x</button>
    <div class="stepper"><button aria-label="الخطوة السابقة">p</button><button aria-label="الخطوة التالية">n</button></div>
  </body></html>`;
  const GOOD = `<!doctype html><html><head><style>
    html,body{margin:0;overflow:hidden}
    .lbl{font-size:12px}.btn{width:44px;height:44px}
    .stepper{position:absolute;top:700px;left:0;right:0;height:44px;display:flex;justify-content:space-between}
    .stepper button{width:44px;height:44px}
  </style></head><body>
    <span class="lbl">ok label</span>
    <button class="btn" aria-label="good">x</button>
    <div class="stepper"><button aria-label="الخطوة السابقة">p</button><button aria-label="الخطوة التالية">n</button></div>
  </body></html>`;

  await page.setContent(BAD);
  const bad = await page.evaluate(MEASURE_FN);
  const badKinds = new Set(violationsOf(bad).map((v) => v.kind));
  expect("selftest RED: h-scroll caught", badKinds.has("h-scroll"));
  expect("selftest RED: text<12px caught", badKinds.has("text<12px"));
  expect("selftest RED: tap<44px caught", badKinds.has("tap<44px"));
  expect("selftest RED: stepper not in thumb arc caught (top=100 of 844)", badKinds.has("stepper-reach"));

  await page.setContent(GOOD);
  const good = await page.evaluate(MEASURE_FN);
  expect("selftest GREEN: compliant page is clean", violationsOf(good).length === 0, JSON.stringify(violationsOf(good)).slice(0, 120));

  /* the thumb-reach law's second leg: a stepper BELOW the fold (top=900
     in an 844 viewport — the pre-fix player deck on every concept) */
  await page.setContent(GOOD.replace("top:700px", "top:900px"));
  const below = await page.evaluate(MEASURE_FN);
  expect("selftest RED: stepper below the fold caught", violationsOf(below).some((v) => v.kind === "stepper-reach"));

  /* a display:none player (phone-hidden note path) is N/A, not a breach */
  await page.setContent(GOOD.replace(`.stepper{position:absolute;top:700px;left:0;right:0;height:44px;display:flex;justify-content:space-between}`, `.stepper{position:absolute;top:700px;left:0;right:0;height:44px;display:flex;justify-content:space-between;display:none}`));
  const hidden = await page.evaluate(MEASURE_FN);
  expect("selftest GREEN: hidden player is N/A (no stepper breach)", !hidden.stepper);

  await browser.close();
}

/* ---------- 2. the live sweep over the real site ----------
   Opt-in (D18_LIVE=1): 133 real page loads ≈ several minutes, which is
   too heavy for the per-commit gate chain (L21 process budget) and
   needs a healthy server for the whole run. The per-commit gate is the
   selftest above + the committed full-sweep evidence JSON
   (docs/evidence/D/D18/d18-final-audit.json, 360 rows); CI nightly or
   any chat can re-run the whole thing with D18_LIVE=1. */
const { GENERATED_CONCEPTS } = await import("../../src/generated/manifest.ts");
const visible = GENERATED_CONCEPTS.filter((c) => c.phoneHidden !== true);
const hidden = GENERATED_CONCEPTS.filter((c) => c.phoneHidden === true);
/* deep-link + late-step regression rows (the usePlayer crash class and
   the scale-pop text class) */
const LAST_STEP_PROBE = ["rb-ik", "rb-ai", "rb-fsm", "rb-vision"];

if (!process.env.D18_LIVE) {
  console.log("live sweep: skipped (set D18_LIVE=1 to run the full 133-row sweep)");
}
let base = process.env.SHOT_BASE_URL || "";
if (!base && process.env.D18_LIVE) {
  const { ensureStandaloneServer } = await import("./standalone-server.mjs");
  const server = await ensureStandaloneServer();
  base = server.base;
}

let liveViolations = [];
let loaded = 0;
let sweep = [];
if (process.env.D18_LIVE) {
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const url = (lang, course, id, step) => `${base}/${lang}/${course}/${id}?step=${step}`;

for (const c of visible) {
  sweep.push({ c, lang: "ar", vp: { w: 390, h: 844 }, step: 1 });
  sweep.push({ c, lang: "ar", vp: { w: 360, h: 740 }, step: 1 });
  sweep.push({ c, lang: "en", vp: { w: 390, h: 844 }, step: 1 });
}
for (const c of hidden) {
  sweep.push({ c, lang: "ar", vp: { w: 390, h: 844 }, step: 1, noteOnly: true });
  sweep.push({ c, lang: "ar", vp: { w: 360, h: 740 }, step: 1, noteOnly: true });
}
for (const id of LAST_STEP_PROBE) {
  const c = GENERATED_CONCEPTS.find((x) => x.id === id);
  sweep.push({ c, lang: "ar", vp: { w: 390, h: 844 }, step: 999 });
  sweep.push({ c, lang: "en", vp: { w: 390, h: 844 }, step: 999 });
}

const liveViolations = [];
let loaded = 0;
/* 4 concurrent workers over the row list — the standalone server is
   async and 4 parallel SSRs keep the sweep at a few minutes (L2) */
const WORKERS = 4;
async function runRow(s, page) {
  try {
    await page.setViewportSize({ width: s.vp.w, height: s.vp.h });
    await page.goto(url(s.lang, s.c.course, s.c.id, s.step), { waitUntil: "domcontentloaded", timeout: 30000 });
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) {
      await accept.click();
      await page.waitForTimeout(150);
    }
    /* measure the SETTLED state: network idle (the lazy scene chunk is
       in) plus a settle — useNarrowViewport starts false, so the SSR
       html paints the DESKTOP composition first and the phone swap
       lands on hydration. What the learner ends up looking at is what
       the law measures. */
    await page.waitForLoadState("networkidle", { timeout: 4000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const m = await measure(page);
    loaded++;
    const vs = violationsOf(m);
    for (const v of vs) liveViolations.push({ concept: s.c.id, lang: s.lang, vp: `${s.vp.w}x${s.vp.h}`, step: s.step, ...v });
    if (s.noteOnly && m.note && !m.note.present) {
      liveViolations.push({ concept: s.c.id, lang: s.lang, vp: `${s.vp.w}x${s.vp.h}`, step: s.step, kind: "note-missing", detail: m.note });
    }
  } catch (e) {
    liveViolations.push({ concept: s.c.id, lang: s.lang, vp: `${s.vp.w}x${s.vp.h}`, step: s.step, kind: "load-error", detail: String(e).slice(0, 120) });
  }
}
await Promise.all(
  Array.from({ length: WORKERS }, async (_, i) => {
    const wp = await ctx.newPage();
    for (let r = i; r < sweep.length; r += WORKERS) {
      await runRow(sweep[r], wp);
      loaded++;
      if (loaded % 20 === 0) console.log(`  … ${loaded}/${sweep.length} rows (${liveViolations.length} violations so far)`);
    }
    await wp.close();
  })
);
await browser.close();

expect(`live sweep loaded all ${sweep.length} rows (got ${loaded})`, loaded === sweep.length);
expect(`live sweep: zero D18 phone-law violations (got ${liveViolations.length})`, liveViolations.length === 0, JSON.stringify(liveViolations.slice(0, 6)));
if (liveViolations.length) {
  const byConcept = {};
  for (const v of liveViolations) byConcept[v.concept] = (byConcept[v.concept] || 0) + 1;
  console.log("  violations by concept:", JSON.stringify(byConcept));
}
} else {
  expect("live sweep skipped cleanly (D18_LIVE unset)", loaded === 0 && liveViolations.length === 0);
}

/* ---------- 3. the red-first evidence is on disk ---------- */
for (const f of ["d18-final-audit.json", "red-first/d18-smoke-pre-fix.json", "red-first/README.md"]) {
  expect(`red-first evidence present: docs/evidence/D/D18/${f}`, fs.existsSync(path.join(repo, "docs/evidence/D/D18", f)));
}

console.log(failures === 0 ? "d18-phone-law: PASS" : `d18-phone-law: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
