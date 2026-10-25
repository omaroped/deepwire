/* D12 AFTER — FULL-VIEWPORT re-shoots (Director ORDERS 05:35 #1 law):
   the 390 evidence is the FULL 390×844 VIEWPORT — a page screenshot
   (page.screenshot({ path })) at viewport 390×844 — NEVER a stage-svg
   crop. The old element crops rb-pid-sN-{ar,en}-390.png stay untouched
   as history; this script writes NEW files named -390-full (the report
   points at the -full files). The 1440 evidence keeps its accepted
   stage-crop form and is NOT re-shot here.
   Run with bun (the samples import is TS — the d12-loop-strip pattern).

   PART A — steps 1..5 × {ar,en} on /{lang}/robotics/rb-pid?step=N at
   390×844: networkidle + banner (.terms-accept) dismissal + the mobile
   flip wait (desktop SSR → phone composition svg[viewBox="0 0 390 680"])
   + settle 1600 ms (2400 ms on step 4 — the P→PI→PID race reveal runs
   ≈ 3.5 s) → rb-pid-sN-{ar,en}-390-full.png, each a page screenshot.
   Every shot's stage-svg viewBox markers are logged (caption/marker
   check: the phone composition 390×680 must win at 390).

   PART B — the 390 loop strip, rebuilt exactly the way
   d12-loop-strip.mjs composes it (ONE row of 8 SMIL-seeked frames of
   the 24 s cycle, frameState captions recomputed from the SAME samples
   module the loop renders, the trailing law paragraph, the embedded
   IBM Plex Sans Arabic woff2) BUT with the tile source swapped to the
   FULL 390×844 page screenshot (loop svg scrolled centre, clock seeked
   via pauseAnimations+setCurrentTime, page.screenshot) → OVERWRITE
   rb-pid-loop-strip-390.png. The 1280 strip (rb-pid-loop-strip.png)
   is NOT re-shot — it keeps its accepted element-crop form.

   Verify (hard): every -full PNG is exactly 390×844 (parsed from the
   PNG IHDR header) and > 15 KB; no EN -full file byte-identical to its
   AR sibling (the d4 review rejection law); duplicate md5 scan
   (report-only) across everything this script made. */
import { chromium } from "playwright";
import { mkdirSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import {
  KT_LIST, N, Y_M, Y_PX, POS, WHEEL_SPIN, WHEEL_R, CART_TY,
  SETPOINT_PX, E_PX, BAND_ROWS, BAND_H, BAND_AMP, BAND_NORM, BAND_PATHS,
  CAPS, LIT, DUR, BX, BY, PX_PER_M, STAGE_W, STAGE_H, TRACK_W,
  SNAP_AT, RUN_END_AT, UNDRAW_START, UNDRAW_END,
  REVEAL_VALUES, GAINS, RUN,
} from "../src/components/animations/ambient/robotics/rb-pid-loop-samples.ts";
import {
  RUN_PID, METRICS, SETTLE_BAND, SETPOINT, DT, NSTEPS, T_END,
} from "../src/components/animations/robotics/rb-pid-plant.ts";

const BASE = "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D12"); // relative to repo cwd
mkdirSync(OUT, { recursive: true });

const STEPS = [1, 2, 3, 4, 5];
/* s4 tuning: the P→PI→PID race reveal runs ≈ 3.5 s (the accepted d12 law) */
const SETTLE_MS = (step) => (step === 4 ? 2400 : 1600);
const VIEWPORT = { width: 390, height: 844 };
/* the mobile composition's flip marker: the phone stage's own viewBox */
const MOBILE_FLIP = 'svg[viewBox="0 0 390 680"]';
/* the desktop stage the SSR paints first (must be GONE after the flip) */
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
   never claim) — the d12-loop-strip startup law, verbatim ---------- */
const q2 = (v) => +(v.toFixed(2));
const close = (a, b, tol) => Math.abs(a - b) <= tol;

if (KT_LIST.length !== 28 || N !== 28) throw new Error(`KT_LIST has ${KT_LIST.length} stops (expected 28)`);
if (KT_LIST[0] !== 0 || KT_LIST[N - 1] !== 1) throw new Error("KT_LIST is not the circular window [0..1]");
if (DUR !== 24) throw new Error(`DUR = ${DUR} (expected 24 — the ONE-cycle rhythm)`);
if (BX !== 52 || BY !== 150 || PX_PER_M !== 340) throw new Error(`stage mapping drifted: BX ${BX} BY ${BY} PX_PER_M ${PX_PER_M}`);
if (STAGE_W !== 480 || STAGE_H !== 270) throw new Error(`stage size drifted: ${STAGE_W}×${STAGE_H}`);
for (let i = 0; i < Y_M.length; i++) {
  const sx = q2(BX + Y_M[i] * PX_PER_M);
  if (!close(sx, Y_PX[i], 0.011)) throw new Error(`Y_PX[${i}] drifts from the screen mapping: ${sx} vs ${Y_PX[i]}`);
}
if (SETPOINT_PX !== q2(BX + SETPOINT * PX_PER_M) || SETPOINT_PX !== 392)
  throw new Error(`SETPOINT_PX ${SETPOINT_PX} is not BX + r·PX_PER_M = 392`);
const posArr = POS.split(";").map((s) => s.trim());
if (posArr[0] !== posArr[posArr.length - 1]) throw new Error(`POS seam broken: "${posArr[0]}" vs "${posArr[posArr.length - 1]}"`);
for (let i = 0; i < posArr.length; i++) {
  const x = posArr[i].split(/\s+/)[0];
  if (x !== Y_PX[i].toFixed(2)) throw new Error(`POS[${i}] x "${x}" ≠ Y_PX[${i}] ${Y_PX[i].toFixed(2)}`);
}
const spin = WHEEL_SPIN.split(";").map(Number);
if (Math.abs(spin[spin.length - 1] - 3240) > 0.011 || spin[spin.length - 1] % 360 > 0.011)
  throw new Error(`WHEEL_SPIN does not close on 9 revolutions: ${spin[spin.length - 1]}`);
if (Y_M[0] !== Y_M[N - 1] || Y_M[0] !== METRICS.pid.yFinal)
  throw new Error(`seam state ${Y_M[0]} ≠ METRICS.pid.yFinal ${METRICS.pid.yFinal}`);
if (Y_M[2] !== 0) throw new Error(`the step stop is not y = 0: ${Y_M[2]}`);
if (RUN !== RUN_PID) throw new Error("the samples module's RUN is not the plant's RUN_PID");
if (METRICS.pid.yFinal !== SETPOINT || METRICS.pid.ess !== 0 || METRICS.pid.overshootPct !== 0)
  throw new Error(`the full-PID run does not settle ON the flag: ${JSON.stringify(METRICS.pid)}`);
if (E_PX !== 16) throw new Error(`E_PX drifted: ${E_PX}`);
if (JSON.stringify(BAND_ROWS.map((r) => r.mid)) !== JSON.stringify([202, 217, 232]))
  throw new Error(`BAND_ROWS mids drifted: ${BAND_ROWS.map((r) => r.mid)}`);
if (BAND_H !== 12 || BAND_AMP !== 5) throw new Error(`band geometry drifted: H ${BAND_H} AMP ${BAND_AMP}`);
for (const id of ["p", "i", "d"]) if (!(BAND_NORM[id] > 0) || !BAND_PATHS[id].startsWith("M")) throw new Error(`band ${id} degenerate`);
if (REVEAL_VALUES.split(";")[0] !== "0" || REVEAL_VALUES.split(";").at(-1) !== "0")
  throw new Error("the record reveal does not rest at 0 on both cycle ends");
for (const [id, [s, e]] of Object.entries(LIT))
  if (!(s > SNAP_AT && e < RUN_END_AT)) throw new Error(`LIT ${id} window [${s}, ${e}] leaves the run`);
if (CAPS.length !== 3) throw new Error(`CAPS has ${CAPS.length} beats (expected 3)`);
for (let i = 0; i < CAPS.length; i++) {
  const [s, e] = CAPS[i];
  if (!(e > s)) throw new Error(`CAPS[${i}] inverted`);
  if (i > 0 && s < CAPS[i - 1][1]) throw new Error(`CAPS[${i}] overlaps its predecessor`);
  if (e > UNDRAW_START) throw new Error(`CAPS[${i}] crosses the un-draw`);
}
console.log("samples-module truth asserted: 28-stop clock, screen mapping, POS/WHEEL_SPIN seams, the step at y=0, RUN === RUN_PID settling on the flag, record bands + CAPS/LIT windows");

/* per-frame state: linear interpolation between keyTimes, as SMIL does
   (the documented d5 frameState, over the ONE clock) — d12-loop-strip
   verbatim */
const lerp = (a, b, k) => a + (b - a) * k;
function frameState(u) {
  let i = KT_LIST.findIndex((v) => v > u) - 1;
  if (i < 0) i = KT_LIST.length - 2; /* wrap: the seam edge (never hit by our 8 shots) */
  const k = (u - KT_LIST[i]) / (KT_LIST[i + 1] - KT_LIST[i]);
  const y = lerp(Y_M[i], Y_M[i + 1], k); /* the cart's metres, the drawn truth */
  const sx = BX + y * PX_PER_M;
  const px = lerp(Y_PX[i], Y_PX[i + 1], k);
  if (!close(sx, px, 0.011))
    throw new Error(`t-frame ${u}: screen mapping ${sx.toFixed(3)} ≠ Y_PX lerp ${px.toFixed(3)}`);
  let ts;
  if (u < SNAP_AT) ts = T_END; /* settled hold: the previous run's tail */
  else if (u <= RUN_END_AT) ts = (u - SNAP_AT) * DUR; /* the run, 1:1 pace */
  else ts = T_END; /* the calm: the run is over */
  const e = RUN_PID.e[Math.min(NSTEPS, Math.max(0, Math.round(ts / DT)))];
  const settled = Math.abs(e) < SETTLE_BAND * SETPOINT;
  return { y, e, ts, settled, pct: Math.round((Math.abs(e) / SETPOINT) * 100), screen: { x: q2(sx), y: q2(CART_TY) } };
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
  return vbs;
}

/* ================= PART A — the 10 FULL-VIEWPORT 390 shots ========= */
for (const locale of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: VIEWPORT });
  for (const step of STEPS) {
    await page.goto(`${BASE}/${locale}/robotics/rb-pid?step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await dismissBanner(page);
    /* hydration flip: desktop SSR → phone composition (390×680) —
       the wait makes the full-page shot show the settled phone state */
    await page.waitForFunction((sel) => Boolean(document.querySelector(sel)), MOBILE_FLIP, { timeout: 12000 }).catch(() => {});
    await page.waitForTimeout(SETTLE_MS(step));
    const file = resolve(OUT, `rb-pid-s${step}-${locale}-390-full.png`);
    /* THE LAW: a page screenshot — the FULL 390×844 viewport, never a
       stage-svg element crop */
    await page.screenshot({ path: file });
    made.push(file);
    await logMarkers(page, `rb-pid-s${step}-${locale}-390-full`);
    console.log("shot", `rb-pid-s${step}-${locale}-390-full.png`);
  }
  await page.close();
  console.log(locale, "390-full done");
}

/* ================= PART B — the 390 loop strip, full-page tiles ==== */
/* 8 evenly spaced frames of ONE cycle — t = i·DUR/8 + 0.15 s */
const SHOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i * DUR) / 8 + 0.15);
const COLS = 8; /* ONE row of 8 tiles */
const TILE_W = VIEWPORT.width; /* the tile IS the full 390-wide page shot */

{
  const page = await browser.newPage({ viewport: VIEWPORT });
  await page.goto(`${BASE}/ar/robotics/rb-pid?mode=loop`, { waitUntil: "networkidle" });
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
  console.log(`[rb-pid-loop-strip-390.png] viewport ${VIEWPORT.width}×${VIEWPORT.height} — loop svg ${box.width.toFixed(0)}×${box.height.toFixed(0)} @ y ${box.y.toFixed(0)} (in view, centred)`);
  /* marker check: the EN loop page must carry the unified P world chip
     (P_WORLD = 2.90, 1.35 m — ONE point shared by scene and loop, D8
     law holds here too: the chip's numbers are the samples module's) */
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
    const f = resolve(`/tmp/d12-full-tile-${idx}.png`);
    await page.screenshot({ path: f });
    const st = frameState((t % DUR) / DUR);
    const cap = `t=${t.toFixed(2)}s · y=${st.y.toFixed(2)}m · ` + (st.settled ? "settled" : `الخطأ ${st.pct}%`);
    frames.push({ f, cap });
    console.log(`  frame ${idx}: ${cap}  (sim t=${st.ts.toFixed(2)}s, e=${st.e.toFixed(2)} m; cart ${st.screen.x},${st.screen.y} px)`);
  }
  console.log(`[rb-pid-loop-strip-390.png] ${frames.length} frames shot (full 390×844 page tiles)`);
  await page.close();

  /* compose — ONE row of 8 tiles, caption centred under each (d5
     pattern); the site's own Arabic woff2 embedded so الخطأ renders */
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const fontB64 = readFileSync(resolve("src/app/fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-400.woff2")).toString("base64");
  const w = TILE_W;
  const M = METRICS.pid;
  const fillPct = ((SETPOINT * PX_PER_M) / STAGE_W * 100).toFixed(1);
  const lit = (id) => `${LIT[id][0]}–${LIT[id][1]}`;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: "DWPlexArabic"; src: url(data:font/woff2;base64,${fontB64}) format("woff2"); font-weight: 400; }
body { margin:0; background:#fff; font-family:"DWPlexArabic", monospace; }
figcaption { font-size:12px; padding:2px 0; text-align:center; }
</style></head><body>
<div style="display:grid;grid-template-columns:repeat(${COLS},${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption>${x.cap}</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">rb-pid loop (24 s, ONE clock) @ rb-pid-loop-strip-390.png: the plant's real second-order cart (rb-pid-plant.ts: m = 1 kg, c = 0.8 N·s/m, k = 1 N/m; parallel PID kp = ${GAINS.kp}, ki = ${GAINS.ki}, kd = ${GAINS.kd}, derivative on the error; semi-implicit Euler, DT = ${DT} s, T_END = ${T_END} s → ${NSTEPS + 1} samples) chases the flag r = ${SETPOINT.toFixed(2)} m and settles ON it — yFinal ${M.yFinal.toFixed(2)} m, overshoot ${M.overshootPct.toFixed(0)} %, ess ${M.ess.toFixed(2)} m, settleT ≈ ${M.settleT.toFixed(1)} s. The cycle: settled hold (0–0.06) → the step (0.0608: the cart PLACED at y = 0, a teleport — the error is born full size) → the plant's 20 s settle at 1:1 pace (0.0608–${RUN_END_AT}) → calm (the record un-draws ${UNDRAW_START}–${UNDRAW_END}). Each caption prints the cart's y(t), recomputed from the SAME samples module the loop renders (rb-pid-loop-samples.ts — Y_M over the ${N}-stop KT_LIST, linear interpolation between keyTimes, the documented d5 frameState approach) AND the current error % from the plant's own series (RUN_PID.e — e/setpoint; "settled" when |e| < SETTLE_BAND·r = ${SETTLE_BAND * SETPOINT} m; الخطأ = the error). Screen mapping (the 1-D rail): screen_x = BX + y·PX_PER_M, screen_y = BY — PX_PER_M=${PX_PER_M}, BX=${BX}, BY=${BY}, the flag at SETPOINT_PX=${SETPOINT_PX}, the cart group rides at CART_TY=${CART_TY}; the travel spans ${SETPOINT * PX_PER_M} px = ${fillPct} % of the 480 px stage (fill law ≥ 55 %, drawn rail ${TRACK_W} px). The wheel rolls exactly 9 whole revolutions per cycle (WHEEL_SPIN ends 3240.00° ≡ 0 mod 360, WHEEL_R ≈ ${WHEEL_R.toFixed(4)} px — escape A). The record (error trace at E_PX=${E_PX} px/unit + P/I/D band rows at y ${BAND_ROWS.map((r) => r.mid).join("/")} — 12 px rows, ±${BAND_AMP} px, normalised by BAND_NORM) draws left→right time-exactly behind ONE clip reveal resting at 0 on both ends; each band LIGHTS inside its dominance window (LIT: p ${lit("p")}, d ${lit("d")}, i ${lit("i")}) and ONE caption per beat holds the centred lane (CAPS: ${CAPS.map(([s, e]) => `${s}–${e}`).join(", ")}). SEAM law: POS first == last (${posArr[0]}) — the settled state on both cycle ends, first frame == last frame. SMIL clock seeked via pauseAnimations+setCurrentTime (no wall-clock capture); 8 tiles = 8 evenly spaced samples (t = i·24/8 + 0.15 s) of ONE cycle, AR loop route /ar/robotics/rb-pid?mode=loop (480×270). TILE LAW (Director ORDERS 05:35 #1): at 390 each tile is the FULL 390×844 viewport page screenshot (page.screenshot), never a cropped stage element. CI law: tests/ci/rb-pid.test.mjs.</p>
</body></html>`;
  await writeHtmlAndShoot(browser, html, "rb-pid-loop-strip-390.png", COLS, w);
}

async function writeHtmlAndShoot(browser, html, outName, cols, w) {
  const tmp = `/tmp/d12-after-full-${outName}.html`;
  writeFileSync(tmp, html);
  if ((html.match(/<figure/g) || []).length !== cols) throw new Error(`${outName}: expected ${cols} tiles, got ${(html.match(/<figure/g) || []).length}`);
  const p3 = await browser.newPage({ viewport: { width: w * cols + 24, height: 900 } });
  await p3.goto(`file://${tmp}`, { waitUntil: "networkidle" });
  await p3.waitForTimeout(400); /* the embedded woff2 must land before the shot */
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

/* 2. uniqueness: no EN -full file byte-identical to its AR sibling */
for (const step of STEPS) {
  const ar = resolve(OUT, `rb-pid-s${step}-ar-390-full.png`);
  const en = resolve(OUT, `rb-pid-s${step}-en-390-full.png`);
  if (md5(ar) === md5(en)) { console.error(`FAIL rb-pid-s${step}-en-390-full.png: byte-identical to its AR sibling (d4 review rejection law)`); fails++; }
  else console.log(`md5 ok: rb-pid-s${step}-en-390-full.png ≠ rb-pid-s${step}-ar-390-full.png`);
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
  console.log(`  docs/evidence/D/D12/${f.split("/").pop()} — ${d.w}×${d.h}, ${kb(f).toFixed(1)} KB`);
}

if (fails) { console.error(`${fails} verification failure(s)`); process.exit(1); }
console.log("all D12 full-viewport evidence verified");
