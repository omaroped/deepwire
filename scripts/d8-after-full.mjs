/* D8 AFTER — FULL-VIEWPORT evidence (Director ORDERS 05:35 #1 law) for
   the UPDATED rb-frames scene (commit 122ba63: ONE P shared by scene
   and loop — P_WORLD (2.90, 1.35) — and the equation renamed to the
   tree: T_world_base · T_base_camera · T_camera_ball = T_world_ball).
   Run with bun (the samples import is TS — the d8-loop-strip pattern).

   The 390 law: the 390 evidence is the FULL 390×844 VIEWPORT — a page
   screenshot (page.screenshot({ path })) at viewport 390×844 — NEVER
   a stage-svg crop. The old element crops rb-frames-sN-*-390.png stay
   untouched as history; this script writes NEW files named -390-full.

   PART A — steps 1..5 × {ar,en} on /{lang}/robotics/rb-frames?step=N
   at 390×844: networkidle + banner (.terms-accept) dismissal + the
   mobile flip wait (desktop SSR → phone composition
   svg[viewBox="0 0 390 680", rb-frames-scene-mobile]) + settle
   1600 ms (2200 ms on s4 — the rotate verdict chip lands at framer
   delay 2.0 s + 0.5 s fade — and on s5, whose everywhere step's last
   reveal lands ≈ 2.1 s; the accepted d8-after-shots law) →
   rb-frames-sN-{ar,en}-390-full.png, each a page screenshot.

   PART B — the 1440 AFTER shots for the UPDATED scene (stage crops —
   the accepted 1440 form, svg[viewBox="0 0 960 540"] at 1440×900):
   rb-frames-sN-{ar,en}-1440.png OVERWRITTEN so the evidence matches
   the new labels.

   PART C — the deterministic audit probes, re-shot (they show the new
   equation): rb-frames-s{1..5}-ar-1440-t1.png via
   /audit?scene=rb-frames&lang=ar&mode=guided&step=0..4&stepT=1 (the
   d5-probe-shots pattern; the guided player holds stepT=0 on load, so
   the real route cannot show a chosen stepT).

   PART D — caption/marker checks (hard asserts in the served DOM):
   the renamed chain equation (commit 122ba63 — the tokens ARE the
   tree's node names) must render: T_camera_ball + T_world_ball are
   present on the desktop step-2 pages (AR + EN, the StepTransform
   chainEq line), on the MOBILE step-3 page (the phone chainEq panel
   lives in MStepTree, not MStepTransform), and on the s2 audit probe;
   the EN loop route must show the unified P world chip (2.90, 1.35 —
   ONE point shared by scene and loop). NOTE: T_world_tool /
   T_base_tool are NOT banned — the tool chain stays drawn by design
   (rb-frames-poses: the tool chip keeps updating) and the old token
   pair also survives inside the course prose text.

   PART E — the 390 loop strip, rebuilt exactly the way
   d8-loop-strip.mjs composes it (ONE row of 8 SMIL-seeked frames of
   the 24 s cycle, frameState captions recomputed from the SAME
   samples module the loop renders — world base position + the riding
   chip's SHOWN takeover value, the trailing law paragraph) BUT with
   the tile source swapped to the FULL 390×844 page screenshot (loop
   svg scrolled centre, clock seeked via pauseAnimations+
   setCurrentTime, page.screenshot) → OVERWRITE
   rb-frames-loop-strip-390.png (the loop changed: P unified, new
   takeover values). The 1280 strip (rb-frames-loop-strip.png) is NOT
   re-shot — it keeps its accepted element-crop form.

   Verify (hard): every -full PNG is exactly 390×844 (parsed from the
   PNG IHDR header) and > 15 KB; no EN file byte-identical to its AR
   sibling within each set (-full set and 1440 set — the d4 review
   rejection law); duplicate md5 scan (report-only). */
import { chromium } from "playwright";
import { mkdirSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import {
  KT_LIST, X_M, Y_M, TH_RAD, POS, ROT, CROT, ROVER_PX, CAM_PX,
  P_WORLD, P_IN_BASE, P_IN_BASE_CHIP, CHIP_TAKEOVER, CHIP_KEYS, BASE_POSE,
  PX_PER_M, BX, BY, DUR, SEAM_TURN, LAP,
} from "../src/components/animations/ambient/robotics/rb-frames-loop-samples.ts";

const BASE = "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D8"); // relative to repo cwd
mkdirSync(OUT, { recursive: true });

const STEPS = [1, 2, 3, 4, 5];
/* s4 rotate + s5 everywhere carry the longer choreography (see header) */
const SETTLE_MS = (step) => (step === 4 || step === 5 ? 2200 : 1600);
const VIEWPORT = { width: 390, height: 844 };
const DESKTOP_VP = { width: 1440, height: 900 };
/* the mobile composition's flip marker: the phone stage's own viewBox */
const MOBILE_FLIP = 'svg[viewBox="0 0 390 680"]';
/* the desktop stage: the accepted 1440 crop target */
const DESKTOP_STAGE = 'svg[viewBox="0 0 960 540"]';
/* the loop stage (mode=loop) — the ONE clock's svg */
const LOOP_SVG = 'svg[viewBox="0 0 480 270"]';

const md5 = (p) => createHash("md5").update(readFileSync(p)).digest("hex");
const kb = (p) => statSync(p).size / 1024;

/* PNG IHDR: signature(8) + len(4) + "IHDR"(4) → width @16, height @20 */
function pngSize(p) {
  const b = readFileSync(p);
  if (b.length < 24 || b.readUInt32BE(0) !== 0x89504e47) throw new Error(`${p}: not a PNG`);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

/* ---------- the samples module's own truth, re-derived (L5: assert,
   never claim) — the d8-loop-strip startup law, verbatim ---------- */
const q2 = (v) => +(v.toFixed(2));
const close = (a, b, tol) => Math.abs(a - b) <= tol;

/* 1. ROVER_PX is the brief's screen mapping of the published arrays:
      screen = (BX + x·PX_PER_M, BY − y·PX_PER_M) */
for (let i = 0; i < X_M.length; i++) {
  const sx = BX + X_M[i] * PX_PER_M;
  const sy = BY - Y_M[i] * PX_PER_M;
  if (!close(sx, ROVER_PX[i].x, 0.011) || !close(sy, ROVER_PX[i].y, 0.011))
    throw new Error(`ROVER_PX[${i}] drifts from the screen mapping: ${sx.toFixed(3)},${sy.toFixed(3)} vs ${ROVER_PX[i].x},${ROVER_PX[i].y}`);
}
/* 2. the SMIL strings the loop renders ARE these arrays */
const pos0 = POS.split(";")[0].trim().split(/\s+/).map(Number);
if (pos0[0] !== ROVER_PX[0].x || pos0[1] !== ROVER_PX[0].y)
  throw new Error(`POS[0] "${POS.split(";")[0]}" ≠ ROVER_PX[0] ${ROVER_PX[0].x} ${ROVER_PX[0].y}`);
if (!ROT.startsWith("-90.00") || !CROT.startsWith("90.00"))
  throw new Error(`ROT/CROT heads drifted: "${ROT.split(";")[0]}" / "${CROT.split(";")[0]}" (expected −90.00 / +90.00)`);
/* 3. every takeover snapshot forward-maps back to P_WORLD:
      T ⊕ R(th)·p_rover = world  (the inverse of expressIn) */
for (let k = 0; k < CHIP_TAKEOVER.length; k++) {
  const T = BASE_POSE[CHIP_KEYS[k]];
  const p = P_IN_BASE_CHIP[k];
  const c = Math.cos(T.th), s = Math.sin(T.th);
  const wx = T.x + p.x * c - p.y * s;
  const wy = T.y + p.x * s + p.y * c;
  if (!close(wx, P_WORLD.x, 0.02) || !close(wy, P_WORLD.y, 0.02))
    throw new Error(`takeover ${k}: P_IN_BASE_CHIP[${CHIP_KEYS[k]}] does not forward-map to P_WORLD (${wx.toFixed(3)}, ${wy.toFixed(3)})`);
}
console.log("samples-module truth asserted: screen mapping, POS/ROT/CROT heads, 4 takeover snapshots → P_WORLD");

/* per-frame state: linear interpolation between keyTimes, as SMIL does
   (the documented d5 frameState, over the lap arrays) — d8-loop-strip
   verbatim */
const TS = KT_LIST;
const lerp = (a, b, k) => a + (b - a) * k;
function frameState(u) {
  let i = TS.findIndex((v) => v > u) - 1;
  if (i < 0) i = TS.length - 2; /* wrap: the seam edge (never hit by our 8 shots) */
  const k = (u - TS[i]) / (TS[i + 1] - TS[i]);
  const x = lerp(X_M[i], X_M[i + 1], k); /* the rover's WORLD metres */
  const y = lerp(Y_M[i], Y_M[i + 1], k);
  const th = lerp(TH_RAD[i], TH_RAD[i + 1], k); /* unwrapped heading (rad) */
  /* the riding chip's SHOWN value: the takeover window u falls in
     (same window semantics as the loop's Timed chips) */
  let t = CHIP_TAKEOVER.findIndex(([s, e]) => u >= s && u < e);
  if (t < 0) t = CHIP_TAKEOVER.length - 1; /* u == 1 edge */
  const chip = P_IN_BASE_CHIP[t];
  /* screen truth of the interpolated pose, cross-checked against the
     module's ROVER_PX/CAM_PX interpolation (the drawn-truth law) */
  const sx = BX + x * PX_PER_M;
  const sy = BY - y * PX_PER_M;
  const rpx = { x: lerp(ROVER_PX[i].x, ROVER_PX[i + 1].x, k), y: lerp(ROVER_PX[i].y, ROVER_PX[i + 1].y, k) };
  const cpx = { x: lerp(CAM_PX[i].x, CAM_PX[i + 1].x, k), y: lerp(CAM_PX[i].y, CAM_PX[i + 1].y, k) };
  if (!close(sx, rpx.x, 0.011) || !close(sy, rpx.y, 0.011))
    throw new Error(`t-frame ${u}: screen mapping ${sx.toFixed(3)},${sy.toFixed(3)} ≠ ROVER_PX lerp ${rpx.x.toFixed(3)},${rpx.y.toFixed(3)}`);
  return { x, y, th, takeover: t, chip, screen: { x: q2(sx), y: q2(sy) }, camScreen: cpx };
}

const browser = await chromium.launch();
const made = [];
const markerLog = [];

/* banner dismissal — the accepted form (click .terms-accept + 250 ms) */
async function dismissBanner(page) {
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
}

/* the caption/marker check: which stage viewBoxes the page carries */
async function logMarkers(page, label) {
  const vbs = await page.evaluate(() =>
    [...document.querySelectorAll("svg")]
      .map((s) => s.getAttribute("viewBox"))
      .filter(Boolean));
  markerLog.push(`${label}: svg viewBoxes = [${[...new Set(vbs)].join(", ")}]`);
}

const pageText = (page) => page.evaluate(() => document.body.textContent ?? "");

/* the renamed-equation marker check (PART D): the page must render the
   chain equation with the tree's node names (T_camera_ball +
   T_world_ball appear ONLY in the renamed chainEq — their presence is
   the rename proof). T_world_tool / T_base_tool are NOT banned: the
   tool chain stays drawn by design and the old tokens also live in the
   course prose. */
async function checkEquation(page, label) {
  const txt = await pageText(page);
  const need = ["T_camera_ball", "T_world_ball"];
  const missing = need.filter((s) => !txt.includes(s));
  if (missing.length) {
    console.error(`FAIL ${label}: missing [${missing}] — the renamed chain equation (commit 122ba63) is not what the page shows`);
    process.exit(1);
  }
  markerLog.push(`${label}: renamed chainEq tokens T_camera_ball + T_world_ball present`);
  console.log(`marker ok ${label}: the tree equation (T_camera_ball · … = T_world_ball) is on the page`);
}

/* stage crop through the fallback chain; logs which viewBox won */
async function shootStage(page, sel, file) {
  const stage = page.locator(sel).first();
  if ((await stage.count()) > 0 && (await stage.isVisible().catch(() => false))) {
    await stage.screenshot({ path: file });
    const vb = (await stage.getAttribute("viewBox")) ?? "?";
    markerLog.push(`${file.split("/").pop()} ← ${sel} (viewBox ${vb})`);
    return;
  }
  console.warn(`WARN: no stage svg (${sel}) for ${file}; full-page fallback`);
  await page.screenshot({ path: file });
  markerLog.push(`${file.split("/").pop()} ← FULL PAGE fallback`);
}

/* ================= PART A — the 10 FULL-VIEWPORT 390 shots ========= */
for (const locale of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: VIEWPORT });
  for (const step of STEPS) {
    await page.goto(`${BASE}/${locale}/robotics/rb-frames?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await dismissBanner(page);
    /* hydration flip: desktop SSR → phone composition (390×680) —
       the wait makes the full-page shot show the settled phone state */
    await page.waitForFunction((sel) => Boolean(document.querySelector(sel)), MOBILE_FLIP, { timeout: 12000 }).catch(() => {});
    await page.waitForTimeout(SETTLE_MS(step));
    if (step === 3) await checkEquation(page, `rb-frames-s3-${locale}-390-full`); /* the phone chainEq panel is MStepTree (step 3) */
    const file = resolve(OUT, `rb-frames-s${step}-${locale}-390-full.png`);
    /* THE LAW: a page screenshot — the FULL 390×844 viewport, never a
       stage-svg element crop */
    await page.screenshot({ path: file });
    made.push(file);
    await logMarkers(page, `rb-frames-s${step}-${locale}-390-full`);
    console.log("shot", `rb-frames-s${step}-${locale}-390-full.png`);
  }
  await page.close();
  console.log(locale, "390-full done");
}

/* ========== PART B — the 1440 AFTER shots, updated scene =========== */
for (const locale of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: DESKTOP_VP });
  for (const step of STEPS) {
    await page.goto(`${BASE}/${locale}/robotics/rb-frames?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await dismissBanner(page);
    await page.waitForTimeout(SETTLE_MS(step));
    if (step === 2) await checkEquation(page, `rb-frames-s2-${locale}-1440`);
    const file = resolve(OUT, `rb-frames-s${step}-${locale}-1440.png`);
    await shootStage(page, DESKTOP_STAGE, file); /* stage crop — the accepted 1440 form */
    made.push(file);
    await logMarkers(page, `rb-frames-s${step}-${locale}-1440`);
    console.log("shot", `rb-frames-s${step}-${locale}-1440.png`);
  }
  await page.close();
  console.log(locale, "1440 done");
}

/* ========== PART C — the audit probes (t1 ×5, new equation) ======== */
{
  const page = await browser.newPage({ viewport: DESKTOP_VP });
  const audit = (s, stepT, lang) => `${BASE}/audit?scene=rb-frames&lang=${lang}&mode=guided&step=${s}&stepT=${stepT}`;
  for (let s = 0; s < 5; s++) {
    await page.goto(audit(s, 1, "ar"), { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await dismissBanner(page);
    await page.waitForTimeout(1600); /* audit route: framer skips → rest pose is instant */
    if (s === 1) await checkEquation(page, "rb-frames-s2-ar-1440-t1");
    const file = resolve(OUT, `rb-frames-s${s + 1}-ar-1440-t1.png`);
    await shootStage(page, DESKTOP_STAGE, file);
    made.push(file);
    await logMarkers(page, `rb-frames-s${s + 1}-ar-1440-t1`);
    console.log("shot", `rb-frames-s${s + 1}-ar-1440-t1.png`);
  }
  await page.close();
}

/* ========== PART D — the unified-P chip marker on the EN loop ====== */
{
  const page = await browser.newPage({ viewport: VIEWPORT });
  await page.goto(`${BASE}/en/robotics/rb-frames?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await dismissBanner(page);
  const txt = await pageText(page);
  if (!txt.includes("2.90") || !txt.includes("1.35")) {
    console.error("FAIL en loop: the unified P world chip (2.90, 1.35) is not on the page — ONE-PLANT law (commit 122ba63) broken in the render");
    process.exit(1);
  }
  markerLog.push("en loop: P world chip shows the unified P_WORLD (2.90, 1.35) — scene ball == loop star");
  console.log("marker ok en loop: P_WORLD (2.90, 1.35) chip present");
  await page.close();
}

/* ========== PART E — the 390 loop strip, full-page tiles =========== */
/* 8 evenly spaced frames of ONE cycle — t = i·DUR/8 + 0.15 s */
const SHOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i * DUR) / 8 + 0.15);
const COLS = 8; /* ONE row of 8 tiles */
const TILE_W = VIEWPORT.width; /* the tile IS the full 390-wide page shot */

{
  const page = await browser.newPage({ viewport: VIEWPORT });
  await page.goto(`${BASE}/ar/robotics/rb-frames?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await dismissBanner(page);
  /* keep the loop in view so the ambient suspension never latches its clock */
  await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    el?.scrollIntoView({ block: "center" });
  }, LOOP_SVG);
  await page.waitForTimeout(300);
  const svg = page.locator(LOOP_SVG).first();
  const box = await svg.boundingBox();
  if (!box) throw new Error("the loop svg (viewBox 0 0 480 270) did not mount on the AR loop route");
  console.log(`[rb-frames-loop-strip-390.png] viewport ${VIEWPORT.width}×${VIEWPORT.height} — loop svg ${box.width.toFixed(0)}×${box.height.toFixed(0)} @ y ${box.y.toFixed(0)} (in view, centred)`);
  const frames = [];
  for (const t of SHOTS) {
    const idx = frames.length;
    await page.evaluate(({ sel, tt }) => {
      const el = document.querySelector(sel);
      el.pauseAnimations?.();
      el.setCurrentTime?.(tt);
    }, { sel: LOOP_SVG, tt: t });
    await page.waitForTimeout(120);
    /* THE LAW: the tile source is the FULL-page screenshot at 390 —
       never a cropped stage element */
    const f = resolve(`/tmp/d8-full-tile-${idx}.png`);
    await page.screenshot({ path: f });
    const st = frameState((t % DUR) / DUR);
    const cap = `t=${t.toFixed(2)}s · base=(${st.x.toFixed(2)}, ${st.y.toFixed(2)})m · P@rover=(${st.chip.x.toFixed(2)}, ${st.chip.y.toFixed(2)})m`;
    frames.push({ f, cap });
    console.log(`  frame ${idx}: ${cap}  (takeover ${st.takeover}, heading ${(st.th * (180 / Math.PI)).toFixed(1)}° unwrapped; rover ${st.screen.x},${st.screen.y} px; cam ${st.camScreen.x.toFixed(1)},${st.camScreen.y.toFixed(1)} px)`);
  }
  console.log(`[rb-frames-loop-strip-390.png] ${frames.length} frames shot (full 390×844 page tiles)`);
  await page.close();

  /* compose — ONE row of 8 tiles, caption centred under each (d5 pattern) */
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const w = TILE_W;
  const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(${COLS},${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0">${x.cap}</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">rb-frames loop (24 s, §5) @ rb-frames-loop-strip-390.png: the rover laps a CLOSED path — the world ellipse centre (${LAP.cx}, ${LAP.cy}) m, semi-axes ${LAP.a} × ${LAP.b} m, CCW at constant parameter speed, seam exact (position returns on the 2-dec px grid, the heading makes exactly one full +2π turn per lap, SEAM_TURN=${SEAM_TURN} rad published unwrapped −90°→+450°). Each caption prints the rover's WORLD position, recomputed from the same samples module the loop renders (rb-frames-loop-samples.ts — 17 keyTimes, linear interpolation between keyTimes, the documented d5 frameState approach), AND the riding chip's SHOWN value at that moment (the P_IN_BASE takeover snapshot — the chip swaps once per quarter cycle at keyTimes 0/4/8/12 of 17; pure SMIL cannot recompute text, the swaps are honest keyed truths). While P@rover swings, P_WORLD=(${P_WORLD.x.toFixed(2)}, ${P_WORLD.y.toFixed(2)}) m never moves and the world chip's numbers hold every frame: the numbers move, the truth doesn't — the D8 idea (ONE P shared by scene and loop, commit 122ba63: the takeover snapshots forward-map back to P_WORLD, asserted at startup). screen = (BX + x·PX_PER_M, BY − y·PX_PER_M), PX_PER_M=${PX_PER_M}, BX=${BX}, BY=${BY}. SMIL clock seeked via pauseAnimations+setCurrentTime (no wall-clock capture); 8 tiles = 8 evenly spaced samples (t = i·24/8 + 0.15 s) of ONE cycle, AR loop route /ar/robotics/rb-frames?mode=loop (480×270). TILE LAW (Director ORDERS 05:35 #1): at 390 each tile is the FULL 390×844 viewport page screenshot (page.screenshot), never a cropped stage element. CI law: tests/ci/rb-frames.test.mjs.</p>
</body></html>`;
  await writeHtmlAndShoot(browser, html, "rb-frames-loop-strip-390.png", COLS, w);
}

async function writeHtmlAndShoot(browser, html, outName, cols, w) {
  const tmp = `/tmp/d8-after-full-${outName}.html`;
  writeFileSync(tmp, html);
  if ((html.match(/<figure/g) || []).length !== cols) throw new Error(`${outName}: expected ${cols} tiles, got ${(html.match(/<figure/g) || []).length}`);
  const p3 = await browser.newPage({ viewport: { width: w * cols + 24, height: 900 } });
  await p3.goto(`file://${tmp}`, { waitUntil: "networkidle" });
  await p3.waitForTimeout(400);
  await p3.screenshot({ path: resolve(OUT, outName), fullPage: true });
  await p3.close();
  made.push(resolve(OUT, outName));
  const k = kb(resolve(OUT, outName));
  if (k <= 15) throw new Error(`${outName} = ${k.toFixed(1)} KB (≤ 15 KB)`);
  const d = pngSize(resolve(OUT, outName));
  console.log(`[${outName}] composed — ${cols} tiles, one row, strip ${d.w}×${d.h}px, ${k.toFixed(1)} KB`);
}

await browser.close();

/* ================= verification (hard) ============================= */
let fails = 0;

/* 1. every -full PNG: exactly 390×844 by the PNG header, and > 15 KB */
const FULL_RE = /-390-full\.png$/;
for (const f of made) {
  if (!FULL_RE.test(f)) continue;
  const d = pngSize(f);
  const k = kb(f);
  if (d.w !== 390 || d.h !== 844) { console.error(`FAIL ${f}: ${d.w}×${d.h} — the -full evidence must be exactly 390×844 (Director ORDERS 05:35 #1)`); fails++; }
  else if (k <= 15) { console.error(`FAIL ${f} = ${k.toFixed(1)} KB (≤ 15 KB)`); fails++; }
  else console.log(`ok ${f.split("/").pop()}: ${d.w}×${d.h}, ${k.toFixed(1)} KB`);
}

/* 2. uniqueness: no EN file byte-identical to its AR sibling, per set */
for (const step of STEPS) {
  for (const [ar, en] of [
    [`rb-frames-s${step}-ar-390-full.png`, `rb-frames-s${step}-en-390-full.png`], /* the -full set */
    [`rb-frames-s${step}-ar-1440.png`, `rb-frames-s${step}-en-1440.png`], /* the 1440 set */
  ]) {
    if (md5(resolve(OUT, ar)) === md5(resolve(OUT, en))) { console.error(`FAIL ${en}: byte-identical to ${ar} (d4 review rejection law)`); fails++; }
    else console.log(`md5 ok: ${en} ≠ ${ar}`);
  }
}

/* 3. duplicate md5 scan (report-only) across everything made */
{
  const seen = new Map();
  for (const f of made) {
    const h = md5(f);
    if (seen.has(h)) console.warn(`ANOMALY: ${f.split("/").pop()} byte-identical to ${seen.get(h).split("/").pop()}`);
    else seen.set(h, f);
  }
}

console.log("\nstage/marker log (caption & marker checks):");
for (const line of markerLog) console.log("  " + line);

console.log("\nfile list:");
for (const f of made) {
  const d = pngSize(f);
  console.log(`  docs/evidence/D/D8/${f.split("/").pop()} — ${d.w}×${d.h}, ${kb(f).toFixed(1)} KB`);
}

if (fails) { console.error(`${fails} verification failure(s)`); process.exit(1); }
console.log("all D8 full-viewport evidence verified");
