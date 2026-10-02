/* ============================================================
   Q6.2 — reduced-motion verifier (Playwright, reducedMotion:"reduce")

   Opens 3 representative concept pages, one per motion engine:
   - /en/python/py-sets        → framer guided scene (entrance presets)
   - /en/drones/dr-gcs?mode=loop → ambient SMIL loop (Amb engine)
   - /en/drones/dr-anatomy     → kit-heavy scene (framer infinite spins)

   UNDER REDUCE (context option reducedMotion:"reduce"):
   - guided pages: sample every stage element's bounding box over ~1s
     → none may move (transforms disabled by MotionConfig; entrances
       degrade to opacity-only fades). Step content must still render
       (element census > 0 after advancing a step).
   - SMIL page: svg.getCurrentTime() sampled twice, 1s apart → frozen.
   - document.getAnimations(): none RUNNING may carry transform
     keyframes (opacity fades are allowed and expected).

   WITHOUT REDUCE (plain context) — the gate must not be always-off:
   - dr-anatomy: rotor boxes CHANGE (framer transform loop runs).
   - dr-gcs loop: SMIL currentTime ADVANCES.
   - py-sets: playback started via "k" → boxes CHANGE.

   Usage: node scripts/q62-verify.mjs [baseURL]   (default :3000)
   Prints PASS/FAIL lines; exits 1 on any FAIL.
   ============================================================ */

import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:3000";
const VIEWPORT = { width: 1280, height: 900 };
const WINDOW_MS = 1000;

let failures = 0;
function report(ok, label, detail) {
  console.log(`${ok ? "PASS" : "FAIL"} [${label}] ${detail}`);
  if (!ok) failures++;
}
function info(label, detail) {
  console.log(`INFO [${label}] ${detail}`);
}

/* Sample a stable snapshot of every element box inside the stage svg.
   Keys are tree paths (tag + index chain) so the two samples can be
   matched element-for-element; elements removed between samples are
   skipped (counted in `removed`), additions are ignored. */
async function sampleBoxes(page, svgSelector) {
  return page.evaluate((sel) => {
    const svg = document.querySelector(sel);
    if (!svg) return null;
    const out = new Map();
    const walk = (el, path) => {
      const r = el.getBoundingClientRect();
      out.set(path, [r.x, r.y, r.width, r.height]);
      const kids = [...el.children];
      kids.forEach((k, i) => walk(k, `${path}/${k.tagName}[${i}]`));
    };
    walk(svg, "svg");
    return { boxes: Object.fromEntries(out), count: out.size, t: performance.now() };
  }, svgSelector);
}

function diffBoxes(a, b) {
  if (!a || !b) return { compared: 0, changed: 0, removed: 0 };
  let compared = 0, changed = 0, removed = 0;
  for (const [k, box] of Object.entries(a.boxes)) {
    const other = b.boxes[k];
    if (!other) { removed++; continue; }
    compared++;
    if (box.some((v, i) => Math.abs(v - other[i]) > 0.5)) changed++;
  }
  return { compared, changed, removed };
}

/* Count RUNNING animations whose keyframes touch transform properties */
async function runningTransformAnims(page) {
  return page.evaluate(() => {
    const running = document.getAnimations().filter((a) => a.playState === "running");
    const transform = running.filter((a) => {
      try {
        const kf = a.effect?.getKeyframes?.() ?? [];
        return kf.some((k) => Object.keys(k).some((p) => p.toLowerCase().includes("transform")));
      } catch { return false; }
    });
    return { running: running.length, transform: transform.length };
  });
}

async function waitStage(page, selector, timeout = 60000) {
  await page.waitForSelector('[role="dialog"]', { timeout });
  await page.waitForSelector(selector, { timeout });
  await page.waitForTimeout(700); /* let entrance fades settle */
}

async function smilTimes(page, selector, gapMs) {
  const t1 = await page.evaluate((sel) => {
    const svg = document.querySelector(sel);
    return svg ? svg.getCurrentTime() : null;
  }, selector);
  await page.waitForTimeout(gapMs);
  const t2 = await page.evaluate((sel) => {
    const svg = document.querySelector(sel);
    return svg ? svg.getCurrentTime() : null;
  }, selector);
  return { t1, t2 };
}

const PAGES = {
  pySets: { url: "/en/python/py-sets", svg: "svg.dw-stage-svg", name: "py-sets guided (framer entrances)" },
  gcsLoop: { url: "/en/drones/dr-gcs?mode=loop", svg: "svg.amb-anim", name: "dr-gcs loop (ambient SMIL)" },
  anatomy: { url: "/en/drones/dr-anatomy", svg: "svg.dw-stage-svg", name: "dr-anatomy guided (kit spins)" },
};

const browser = await chromium.launch();

/* ---------------- RUN 1: reducedMotion "reduce" ---------------- */
{
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: VIEWPORT });
  const page = await ctx.newPage();

  /* --- py-sets: entrances degrade to fades; steps still render --- */
  try {
    const P = PAGES.pySets;
    await page.goto(BASE + P.url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitStage(page, P.svg);
    await page.keyboard.press("ArrowRight"); /* advance a step — content re-renders as fade-only */
    await page.waitForTimeout(800);
    const s1 = await sampleBoxes(page, P.svg);
    await page.waitForTimeout(WINDOW_MS);
    const s2 = await sampleBoxes(page, P.svg);
    const d = diffBoxes(s1, s2);
    info(P.name, `stage elements: ${s2?.count ?? 0} (content renders), compared ${d.compared}, removed ${d.removed}`);
    report((s2?.count ?? 0) > 20 && d.changed === 0, "reduce", `${P.name}: ${d.compared} boxes sampled over ${WINDOW_MS}ms, ${d.changed} moved (fades only)`);
    const anims = await runningTransformAnims(page);
    report(anims.transform === 0, "reduce", `${P.name}: running animations=${anims.running}, transform-keyframed=${anims.transform}`);
  } catch (e) {
    report(false, "reduce", `py-sets guided: probe error ${e.message.split("\n")[0]}`);
  }

  /* --- dr-gcs loop: SMIL frozen --- */
  try {
    const P = PAGES.gcsLoop;
    await page.goto(BASE + P.url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitStage(page, P.svg);
    const { t1, t2 } = await smilTimes(page, P.svg, WINDOW_MS);
    const frozen = t1 !== null && t2 !== null && Math.abs(t2 - t1) < 0.05;
    report(frozen, "reduce", `${P.name}: SMIL currentTime frozen (t1=${t1?.toFixed(2)}s t2=${t2?.toFixed(2)}s)`);
    const s1 = await sampleBoxes(page, P.svg);
    await page.waitForTimeout(WINDOW_MS);
    const s2 = await sampleBoxes(page, P.svg);
    const d = diffBoxes(s1, s2);
    report(d.changed === 0, "reduce", `${P.name}: ${d.compared} boxes sampled, ${d.changed} moved`);
  } catch (e) {
    report(false, "reduce", `dr-gcs loop: probe error ${e.message.split("\n")[0]}`);
  }

  /* --- dr-anatomy: kit framer spins static under reduce --- */
  try {
    const P = PAGES.anatomy;
    await page.goto(BASE + P.url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitStage(page, P.svg);
    const s1 = await sampleBoxes(page, P.svg);
    await page.waitForTimeout(WINDOW_MS);
    const s2 = await sampleBoxes(page, P.svg);
    const d = diffBoxes(s1, s2);
    report((s2?.count ?? 0) > 20 && d.changed === 0, "reduce", `${P.name}: ${d.compared} boxes sampled over ${WINDOW_MS}ms, ${d.changed} moved (rotors static)`);
    const anims = await runningTransformAnims(page);
    report(anims.transform === 0, "reduce", `${P.name}: running animations=${anims.running}, transform-keyframed=${anims.transform}`);
  } catch (e) {
    report(false, "reduce", `dr-anatomy guided: probe error ${e.message.split("\n")[0]}`);
  }

  await ctx.close();
}

/* ---------------- RUN 2: no reduce — the gate is not always-off ---------------- */
{
  const ctx = await browser.newContext({ viewport: VIEWPORT });
  const page = await ctx.newPage();

  /* --- dr-anatomy: rotor spin runs --- */
  try {
    const P = PAGES.anatomy;
    await page.goto(BASE + P.url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitStage(page, P.svg);
    const s1 = await sampleBoxes(page, P.svg);
    await page.waitForTimeout(WINDOW_MS);
    const s2 = await sampleBoxes(page, P.svg);
    const d = diffBoxes(s1, s2);
    report(d.changed > 0, "no-reduce", `${P.name}: ${d.changed}/${d.compared} boxes moved over ${WINDOW_MS}ms (framer spin runs)`);
  } catch (e) {
    report(false, "no-reduce", `dr-anatomy guided: probe error ${e.message.split("\n")[0]}`);
  }

  /* --- dr-gcs loop: SMIL clock advances --- */
  try {
    const P = PAGES.gcsLoop;
    await page.goto(BASE + P.url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitStage(page, P.svg);
    const { t1, t2 } = await smilTimes(page, P.svg, WINDOW_MS);
    const runs = t1 !== null && t2 !== null && t2 - t1 > 0.5;
    report(runs, "no-reduce", `${P.name}: SMIL currentTime advances (t1=${t1?.toFixed(2)}s t2=${t2?.toFixed(2)}s)`);
  } catch (e) {
    report(false, "no-reduce", `dr-gcs loop: probe error ${e.message.split("\n")[0]}`);
  }

  /* --- py-sets: playback started → guided motion runs --- */
  try {
    const P = PAGES.pySets;
    await page.goto(BASE + P.url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await waitStage(page, P.svg);
    await page.keyboard.press("k"); /* start playback (M14.3 toggle) */
    await page.waitForTimeout(600);
    const s1 = await sampleBoxes(page, P.svg);
    await page.waitForTimeout(WINDOW_MS);
    const s2 = await sampleBoxes(page, P.svg);
    const d = diffBoxes(s1, s2);
    report(d.changed > 0, "no-reduce", `${P.name}: ${d.changed}/${d.compared} boxes moved over ${WINDOW_MS}ms (guided motion runs)`);
  } catch (e) {
    report(false, "no-reduce", `py-sets guided: probe error ${e.message.split("\n")[0]}`);
  }

  await ctx.close();
}

await browser.close();

console.log(failures === 0 ? "\nQ62-VERIFY: ALL PASS" : `\nQ62-VERIFY: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
