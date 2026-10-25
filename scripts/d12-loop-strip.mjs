/* D12 — the rebuilt loop's strip: 8 frames evenly spaced in ONE cycle of
   the rb-pid loop (24 s), SMIL clock seeked via
   pauseAnimations+setCurrentTime (no wall-clock capture) — the accepted
   d5 pattern (d5-loop-strip.mjs, mirrored by d8). The D12 lesson in one
   picture: the plant's REAL second-order cart (rb-pid-plant.ts — the
   SAME math the guided scene runs) chases the flag r = 1.00 m and
   settles ON it — the ONE 24 s clock carries the settled hold, the
   step (the cart PLACED at y = 0), the plant's own 20 s settle at 1:1
   pace (the error trace + P/I/D bands draw time-exactly, each band
   LIGHTS in its dominance window) and the calm.
   Per the d5/d8 law each frame's caption prints the cart's y(t),
   recomputed from the SAME samples module the loop renders
   (rb-pid-loop-samples.ts — Y_M over the 28-stop KT_LIST, linear
   interpolation between keyTimes, the documented d5 frameState
   approach) AND the current error % from the plant's own series
   (RUN_PID.e — e/setpoint; "settled" when |e| < SETTLE_BAND·r) —
   the number under the frame is the truth of that frame, not a claim.
   Startup asserts re-derive the module's own truth (the screen
   mapping, the POS/WHEEL_SPIN seams, the plant metrics behind the
   settle story) so the captions cannot drift from the render.
   Captions mix Latin numbers with Arabic (الخطأ = the error) — the
   composing page embeds the site's own IBM Plex Sans Arabic woff2
   (base64 @font-face) so no tofu: the same family the AR route uses.
   Outputs (d5 composition pattern, both widths):
     rb-pid-loop-strip.png      — frames captured at 1280×800
     rb-pid-loop-strip-390.png  — frames captured at 390×844
   both ONE row of 8 tiles, caption centred under each tile, and the
   trailing law paragraph. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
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

const BASE_URL = process.env.DW_BASE ?? "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D12");
mkdirSync(OUT, { recursive: true });

/* ---------- the samples module's own truth, re-derived (L5: assert,
   never claim) ---------- */
const q2 = (v) => +(v.toFixed(2));
const close = (a, b, tol) => Math.abs(a - b) <= tol;

/* 1. the ONE clock: 28 stops, first == last == the seam, == 24 s */
if (KT_LIST.length !== 28 || N !== 28) throw new Error(`KT_LIST has ${KT_LIST.length} stops (expected 28)`);
if (KT_LIST[0] !== 0 || KT_LIST[N - 1] !== 1) throw new Error("KT_LIST is not the circular window [0..1]");
if (DUR !== 24) throw new Error(`DUR = ${DUR} (expected 24 — the ONE-cycle rhythm)`);
/* 2. the screen mapping (1-D rail): screen_x = BX + y·PX_PER_M */
if (BX !== 52 || BY !== 150 || PX_PER_M !== 340) throw new Error(`stage mapping drifted: BX ${BX} BY ${BY} PX_PER_M ${PX_PER_M}`);
if (STAGE_W !== 480 || STAGE_H !== 270) throw new Error(`stage size drifted: ${STAGE_W}×${STAGE_H}`);
for (let i = 0; i < Y_M.length; i++) {
  const sx = q2(BX + Y_M[i] * PX_PER_M);
  if (!close(sx, Y_PX[i], 0.011)) throw new Error(`Y_PX[${i}] drifts from the screen mapping: ${sx} vs ${Y_PX[i]}`);
}
if (SETPOINT_PX !== q2(BX + SETPOINT * PX_PER_M) || SETPOINT_PX !== 392)
  throw new Error(`SETPOINT_PX ${SETPOINT_PX} is not BX + r·PX_PER_M = 392`);
/* 3. the seam law (L4): POS first == last (settled on the flag both
   cycle ends) and every POS x IS the Y_PX stop; the wheel closes on
   exactly 9 whole revolutions (escape A: 3240.00° ≡ 0 mod 360) */
const posArr = POS.split(";").map((s) => s.trim());
if (posArr[0] !== posArr[posArr.length - 1]) throw new Error(`POS seam broken: "${posArr[0]}" vs "${posArr[posArr.length - 1]}"`);
for (let i = 0; i < posArr.length; i++) {
  const x = posArr[i].split(/\s+/)[0];
  if (x !== Y_PX[i].toFixed(2)) throw new Error(`POS[${i}] x "${x}" ≠ Y_PX[${i}] ${Y_PX[i].toFixed(2)}`);
}
const spin = WHEEL_SPIN.split(";").map(Number);
if (Math.abs(spin[spin.length - 1] - 3240) > 0.011 || spin[spin.length - 1] % 360 > 0.011)
  throw new Error(`WHEEL_SPIN does not close on 9 revolutions: ${spin[spin.length - 1]}`);
/* 4. the step: the cart is PLACED at y = 0 (SNAP_INDEX 2); both hold
   stops and the end hold are the SAME settled state */
if (Y_M[0] !== Y_M[N - 1] || Y_M[0] !== METRICS.pid.yFinal)
  throw new Error(`seam state ${Y_M[0]} ≠ METRICS.pid.yFinal ${METRICS.pid.yFinal}`);
if (Y_M[2] !== 0) throw new Error(`the step stop is not y = 0: ${Y_M[2]}`);
/* 5. the settle story the captions tell — the plant's own metrics */
if (RUN !== RUN_PID) throw new Error("the samples module's RUN is not the plant's RUN_PID");
if (METRICS.pid.yFinal !== SETPOINT || METRICS.pid.ess !== 0 || METRICS.pid.overshootPct !== 0)
  throw new Error(`the full-PID run does not settle ON the flag: ${JSON.stringify(METRICS.pid)}`);
/* 6. the record: E_PX, the three band rows, ONE clip reveal resting
   at 0 on BOTH ends (the seam), lit windows + captions inside the run */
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

/* ---------- per-frame state: linear interpolation between keyTimes,
   as SMIL does (the documented d5 frameState, over the ONE clock) -- */
const lerp = (a, b, k) => a + (b - a) * k;
function frameState(u) {
  let i = KT_LIST.findIndex((v) => v > u) - 1;
  if (i < 0) i = KT_LIST.length - 2; /* wrap: the seam edge (never hit by our 8 shots) */
  const k = (u - KT_LIST[i]) / (KT_LIST[i + 1] - KT_LIST[i]);
  const y = lerp(Y_M[i], Y_M[i + 1], k); /* the cart's metres, the drawn truth */
  /* the drawn px of the interpolated pose, cross-checked against the
     module's Y_PX interpolation (the drawn-truth law) */
  const sx = BX + y * PX_PER_M;
  const px = lerp(Y_PX[i], Y_PX[i + 1], k);
  if (!close(sx, px, 0.011))
    throw new Error(`t-frame ${u}: screen mapping ${sx.toFixed(3)} ≠ Y_PX lerp ${px.toFixed(3)}`);
  /* the plant's error at this cycle instant — sim time from the cycle
     phase; the hold and the calm are the run's tail state (settled) */
  let ts;
  if (u < SNAP_AT) ts = T_END; /* settled hold: the previous run's tail */
  else if (u <= RUN_END_AT) ts = (u - SNAP_AT) * DUR; /* the run, 1:1 pace */
  else ts = T_END; /* the calm: the run is over */
  const e = RUN_PID.e[Math.min(NSTEPS, Math.max(0, Math.round(ts / DT)))];
  const settled = Math.abs(e) < SETTLE_BAND * SETPOINT;
  return { y, e, ts, settled, pct: Math.round((Math.abs(e) / SETPOINT) * 100), screen: { x: q2(sx), y: q2(CART_TY) } };
}

/* 8 evenly spaced frames of ONE cycle — t = i·DUR/8 + 0.15 s */
const SHOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i * DUR) / 8 + 0.15);
const COLS = 8; /* ONE row of 8 tiles */

/* One strip per viewport (d5 composition pattern) */
async function shootStrip(vp, tileFrac, outName) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: vp });
  await page.goto(`${BASE_URL}/ar/robotics/rb-pid?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
  /* keep the loop in view so the ambient suspension never latches its clock */
  await page.evaluate(() => {
    const el = document.querySelector('svg[viewBox="0 0 480 270"]');
    el?.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(300);
  const svg = page.locator('svg[viewBox="0 0 480 270"]').first();
  const box = await svg.boundingBox();
  console.log(`[${outName}] viewport ${vp.width}×${vp.height} — loop svg ${box.width.toFixed(0)}×${box.height.toFixed(0)} @ y ${box.y.toFixed(0)}`);
  const frames = [];
  for (const t of SHOTS) {
    const idx = frames.length;
    await page.evaluate((tt) => {
      const el = document.querySelector('svg[viewBox="0 0 480 270"]');
      el.pauseAnimations?.();
      el.setCurrentTime?.(tt);
    }, t);
    await page.waitForTimeout(120);
    const f = resolve(`/tmp/d12-loop-${outName}-${idx}.png`);
    await svg.screenshot({ path: f });
    const st = frameState((t % DUR) / DUR);
    const cap = `t=${t.toFixed(2)}s · y=${st.y.toFixed(2)}m · ` + (st.settled ? "settled" : `الخطأ ${st.pct}%`);
    frames.push({ f, cap });
    console.log(`  frame ${idx}: ${cap}  (sim t=${st.ts.toFixed(2)}s, e=${st.e.toFixed(2)} m; cart ${st.screen.x},${st.screen.y} px)`);
  }
  console.log(`[${outName}] ${frames.length} frames shot`);
  await browser.close();
  /* compose — ONE row of 8 tiles, caption centred under each (d5
     pattern); the site's own Arabic woff2 embedded so الخطأ renders */
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const fontB64 = readFileSync(resolve("src/app/fonts/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-400.woff2")).toString("base64");
  const w = Math.round(box.width * tileFrac);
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
<p style="padding:0 8px">rb-pid loop (24 s, ONE clock) @ ${outName}: the plant's real second-order cart (rb-pid-plant.ts: m = 1 kg, c = 0.8 N·s/m, k = 1 N/m; parallel PID kp = ${GAINS.kp}, ki = ${GAINS.ki}, kd = ${GAINS.kd}, derivative on the error; semi-implicit Euler, DT = ${DT} s, T_END = ${T_END} s → ${NSTEPS + 1} samples) chases the flag r = ${SETPOINT.toFixed(2)} m and settles ON it — yFinal ${M.yFinal.toFixed(2)} m, overshoot ${M.overshootPct.toFixed(0)} %, ess ${M.ess.toFixed(2)} m, settleT ≈ ${M.settleT.toFixed(1)} s. The cycle: settled hold (0–0.06) → the step (0.0608: the cart PLACED at y = 0, a teleport — the error is born full size) → the plant's 20 s settle at 1:1 pace (0.0608–${RUN_END_AT}) → calm (the record un-draws ${UNDRAW_START}–${UNDRAW_END}). Each caption prints the cart's y(t), recomputed from the SAME samples module the loop renders (rb-pid-loop-samples.ts — Y_M over the ${N}-stop KT_LIST, linear interpolation between keyTimes, the documented d5 frameState approach) AND the current error % from the plant's own series (RUN_PID.e — e/setpoint; "settled" when |e| < SETTLE_BAND·r = ${SETTLE_BAND * SETPOINT} m; الخطأ = the error). Screen mapping (the 1-D rail): screen_x = BX + y·PX_PER_M, screen_y = BY — PX_PER_M=${PX_PER_M}, BX=${BX}, BY=${BY}, the flag at SETPOINT_PX=${SETPOINT_PX}, the cart group rides at CART_TY=${CART_TY}; the travel spans ${SETPOINT * PX_PER_M} px = ${fillPct} % of the 480 px stage (fill law ≥ 55 %, drawn rail ${TRACK_W} px). The wheel rolls exactly 9 whole revolutions per cycle (WHEEL_SPIN ends 3240.00° ≡ 0 mod 360, WHEEL_R ≈ ${WHEEL_R.toFixed(4)} px — escape A). The record (error trace at E_PX=${E_PX} px/unit + P/I/D band rows at y ${BAND_ROWS.map((r) => r.mid).join("/")} — 12 px rows, ±${BAND_AMP} px, normalised by BAND_NORM) draws left→right time-exactly behind ONE clip reveal resting at 0 on both ends; each band LIGHTS inside its dominance window (LIT: p ${lit("p")}, d ${lit("d")}, i ${lit("i")}) and ONE caption per beat holds the centred lane (CAPS: ${CAPS.map(([s, e]) => `${s}–${e}`).join(", ")}). SEAM law: POS first == last (${posArr[0]}) — the settled state on both cycle ends, first frame == last frame. SMIL clock seeked via pauseAnimations+setCurrentTime (no wall-clock capture); 8 tiles = 8 evenly spaced samples (t = i·24/8 + 0.15 s) of ONE cycle, AR loop route /ar/robotics/rb-pid?mode=loop (480×270). CI law: tests/ci/rb-pid.test.mjs.</p>
</body></html>`;
  writeFileSync(`/tmp/d12-loop-strip-${outName}.html`, html);
  if ((html.match(/<figure/g) || []).length !== 8) throw new Error(`${outName}: expected 8 tiles, got ${(html.match(/<figure/g) || []).length}`);
  const b2 = await (await import("playwright")).chromium.launch();
  const p3 = await b2.newPage({ viewport: { width: w * COLS + 24, height: 800 } });
  await p3.goto(`file:///tmp/d12-loop-strip-${outName}.html`, { waitUntil: "networkidle" });
  await p3.waitForTimeout(400); /* the embedded woff2 must land before the shot */
  await p3.screenshot({ path: resolve(OUT, outName), fullPage: true });
  await b2.close();
  const kb = statSync(resolve(OUT, outName)).size / 1024;
  if (kb <= 15) throw new Error(`${outName} = ${kb.toFixed(1)} KB (≤ 15 KB)`);
  console.log(`[${outName}] composed — 8 tiles, one row, ${(w * COLS + 7 * 4 + 12).toFixed(0)}px wide, ${kb.toFixed(1)} KB`);
}

await shootStrip({ width: 1280, height: 800 }, 0.14, "rb-pid-loop-strip.png");
await shootStrip({ width: 390, height: 844 }, 0.92, "rb-pid-loop-strip-390.png");
console.log("all strips composed");
