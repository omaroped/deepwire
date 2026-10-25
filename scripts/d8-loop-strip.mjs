/* D8 — the rebuilt loop's strip: 8 frames evenly spaced in ONE cycle of
   the rb-frames loop (24 s), SMIL clock seeked via
   pauseAnimations+setCurrentTime (no wall-clock capture) — the accepted
   d5 pattern (d5-loop-strip.mjs). The §5 lesson in one picture: a rover
   laps a CLOSED path carrying the BASE and CAMERA frames while the
   point P never moves — ONE constant world chip (P_WORLD, never moves,
   never changes) and ONE riding chip whose VALUE takes over once per
   quarter cycle (CHIP_TAKEOVER windows over the ONE clock; pure SMIL
   cannot recompute text — the swaps are honest keyed truths).
   Per the d5 law each frame's caption prints the rover's WORLD position,
   recomputed from the SAME samples module the loop renders
   (rb-frames-loop-samples.ts — 17 keyTimes, linear interpolation between
   keyTimes, the documented d5 frameState approach) AND the riding chip's
   SHOWN value at that moment (the P_IN_BASE takeover snapshot), while
   P_WORLD stays constant — the number under the frame is the truth of
   that frame, not a claim. Startup asserts re-derive the module's own
   truth (screen mapping, POS strings, the takeover snapshots' forward
   map back to P_WORLD) so the captions cannot drift from the render.
   Outputs (d5 composition pattern, both widths):
     rb-frames-loop-strip.png      — frames captured at 1280×800
     rb-frames-loop-strip-390.png  — frames captured at 390×844
   both ONE row of 8 tiles, caption centred under each tile. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import {
  KT_LIST, X_M, Y_M, TH_RAD, POS, ROT, CROT, ROVER_PX, CAM_PX,
  P_WORLD, P_IN_BASE, P_IN_BASE_CHIP, CHIP_TAKEOVER, CHIP_KEYS, BASE_POSE,
  PX_PER_M, BX, BY, DUR, SEAM_TURN, LAP,
} from "../src/components/animations/ambient/robotics/rb-frames-loop-samples.ts";

const BASE_URL = process.env.DW_BASE ?? "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D8");
mkdirSync(OUT, { recursive: true });

/* ---------- the samples module's own truth, re-derived (L5: assert,
   never claim) ---------- */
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

/* ---------- per-frame state: linear interpolation between keyTimes,
   as SMIL does (the documented d5 frameState, over the lap arrays) --- */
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

/* 8 evenly spaced frames of ONE cycle — t = i·DUR/8 + 0.15 s */
const SHOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i * DUR) / 8 + 0.15);
const COLS = 8; /* ONE row of 8 tiles */

/* One strip per viewport (d5 composition pattern) */
async function shootStrip(vp, tileFrac, outName) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: vp });
  await page.goto(`${BASE_URL}/ar/robotics/rb-frames?mode=loop`, { waitUntil: "networkidle" });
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
    const f = resolve(`/tmp/d8-loop-${outName}-${idx}.png`);
    await svg.screenshot({ path: f });
    const st = frameState((t % DUR) / DUR);
    const cap = `t=${t.toFixed(2)}s · base=(${st.x.toFixed(2)}, ${st.y.toFixed(2)})m · P@rover=(${st.chip.x.toFixed(2)}, ${st.chip.y.toFixed(2)})m`;
    frames.push({ f, cap });
    console.log(`  frame ${idx}: ${cap}  (takeover ${st.takeover}, heading ${(st.th * (180 / Math.PI)).toFixed(1)}° unwrapped; rover ${st.screen.x},${st.screen.y} px; cam ${st.camScreen.x.toFixed(1)},${st.camScreen.y.toFixed(1)} px)`);
  }
  console.log(`[${outName}] ${frames.length} frames shot`);
  await browser.close();
  /* compose — ONE row of 8 tiles, caption centred under each (d5 pattern) */
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const w = Math.round(box.width * tileFrac);
  const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(${COLS},${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0">${x.cap}</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">rb-frames loop (24 s, §5) @ ${outName}: the rover laps a CLOSED path — the world ellipse centre (${LAP.cx}, ${LAP.cy}) m, semi-axes ${LAP.a} × ${LAP.b} m, CCW at constant parameter speed, seam exact (position returns on the 2-dec px grid, the heading makes exactly one full +2π turn per lap, SEAM_TURN=${SEAM_TURN} rad published unwrapped −90°→+450°). Each caption prints the rover's WORLD position, recomputed from the same samples module the loop renders (rb-frames-loop-samples.ts — 17 keyTimes, linear interpolation between keyTimes, the documented d5 frameState approach), AND the riding chip's SHOWN value at that moment (the P_IN_BASE takeover snapshot — the chip swaps once per quarter cycle at keyTimes 0/4/8/12 of 17; pure SMIL cannot recompute text, the swaps are honest keyed truths). While P@rover swings, P_WORLD=(${P_WORLD.x.toFixed(2)}, ${P_WORLD.y.toFixed(2)}) m never moves and the world chip's numbers hold every frame: the numbers move, the truth doesn't — the D8 idea. screen = (BX + x·PX_PER_M, BY − y·PX_PER_M), PX_PER_M=${PX_PER_M}, BX=${BX}, BY=${BY}. SMIL clock seeked via pauseAnimations+setCurrentTime (no wall-clock capture); 8 tiles = 8 evenly spaced samples (t = i·24/8 + 0.15 s) of ONE cycle, AR loop route /ar/robotics/rb-frames?mode=loop (480×270). CI law: tests/ci/rb-frames.test.mjs.</p>
</body></html>`;
  writeFileSync(`/tmp/d8-loop-strip-${outName}.html`, html);
  if ((html.match(/<figure/g) || []).length !== 8) throw new Error(`${outName}: expected 8 tiles, got ${(html.match(/<figure/g) || []).length}`);
  const b2 = await (await import("playwright")).chromium.launch();
  const p3 = await b2.newPage({ viewport: { width: w * COLS + 24, height: 800 } });
  await p3.goto(`file:///tmp/d8-loop-strip-${outName}.html`, { waitUntil: "networkidle" });
  await p3.screenshot({ path: resolve(OUT, outName), fullPage: true });
  await b2.close();
  const kb = statSync(resolve(OUT, outName)).size / 1024;
  if (kb <= 15) throw new Error(`${outName} = ${kb.toFixed(1)} KB (≤ 15 KB)`);
  console.log(`[${outName}] composed — 8 tiles, one row, ${(w * COLS + 7 * 4 + 12).toFixed(0)}px wide, ${kb.toFixed(1)} KB`);
}

await shootStrip({ width: 1280, height: 800 }, 0.14, "rb-frames-loop-strip.png");
await shootStrip({ width: 390, height: 844 }, 0.92, "rb-frames-loop-strip-390.png");
console.log("all strips composed");
