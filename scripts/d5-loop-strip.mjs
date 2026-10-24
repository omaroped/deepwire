/* D5f — the rebuilt loop's strip: 8 frames evenly spaced in ONE cycle of
   the rb-kinematics loop (24 s), SMIL clock seeked via
   pauseAnimations+setCurrentTime (no wall-clock capture) — the accepted
   d4 pattern (d4-loop-strip.mjs). The §5 beat plan is ONE JOINT AT A
   TIME: beat 1 sweeps q1 15°→165°→15°, beat 2 q2 0°→95°→0°, beat 3
   q3 0°→75°→0°; the other two joints sit frozen at rest every instant.
   Per the d4 law each frame's caption prints the sweeping joint's LIVE
   angle in degrees, recomputed from the SAME samples module the loop
   renders (rb-kinematics-loop-samples.ts — linear interpolation between
   keyTimes, the documented d4 frameState approach), so the number under
   the frame is the truth of that frame, not a claim.
   Outputs (D4 01:15 #1 caption safe-area precedent, both widths):
     rb-kinematics-loop-strip.png      — frames captured at 1280×800
     rb-kinematics-loop-strip-390.png  — frames captured at 390×844
   both ONE row of 8 tiles, caption centred under each tile. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import {
  KT_LIST, Q1_DEG, Q2_DEG, Q3_DEG, DUR, BEATS, LINKS_M, PX_PER_M, BX, BY,
} from "../src/components/animations/ambient/robotics/rb-kinematics-loop-samples.ts";

const BASE = process.env.DW_BASE ?? "http://localhost:3001";
const OUT = resolve("docs/evidence/D/D5");
mkdirSync(OUT, { recursive: true });

/* --- per-frame state: linear interpolation between keyTimes, as SMIL does
   --- (the documented d4 frameState, extended to the three joints) --- */
const TS = KT_LIST;
const lerp = (a, b, k) => a + (b - a) * k;
function frameState(u) {
  let i = TS.findIndex((v) => v > u) - 1;
  if (i < 0) i = TS.length - 2; /* wrap: the seam edge (never hit by our 8 shots) */
  const k = (u - TS[i]) / (TS[i + 1] - TS[i]);
  const q = [
    lerp(Q1_DEG[i], Q1_DEG[i + 1], k),
    lerp(Q2_DEG[i], Q2_DEG[i + 1], k),
    lerp(Q3_DEG[i], Q3_DEG[i + 1], k),
  ];
  /* the one-joint law from BEATS: beat 1 → θ1 sweeps, beat 2 → θ2, beat 3 → θ3
     (same ≤ semantics as the samples' beatAt) */
  const beat = BEATS.findIndex(([, b]) => u <= b) + 1;
  /* independent exact-trig screen chain over the interpolated angles — the
     samples' DRAWN TRUTH law (rotate −q about the base/child pivots on the
     y-down stage → sin negated), mapped through PX_PER_M/BX/BY — logged as
     provenance, never hand-placed */
  const rad = (d) => (d * Math.PI) / 180;
  let x = BX, y = BY;
  [rad(q[0]), rad(q[0] + q[1]), rad(q[0] + q[1] + q[2])].forEach((ang, li) => {
    x += LINKS_M[li] * PX_PER_M * Math.cos(ang);
    y -= LINKS_M[li] * PX_PER_M * Math.sin(ang);
  });
  return { q, beat, j: beat, deg: q[beat - 1], tip: { x, y } };
}

/* 8 evenly spaced frames of ONE cycle — t = i·DUR/8 + 0.15 s */
const SHOTS = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i * DUR) / 8 + 0.15);
const COLS = 8; /* ONE row of 8 tiles */

/* One strip per viewport: the caption safe-area proof (D4 01:15 #1) —
   1280 desktop and 390 phone, the fixed FABs sitting at the viewport
   corners over the loop's bottom band (the loop is scrolled low before
   shooting, exactly as d4 did). */
async function shootStrip(vp, tileFrac, outName) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: vp });
  await page.goto(`${BASE}/ar/robotics/rb-kinematics?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
  /* scroll the loop low in the viewport so the fixed FABs genuinely
     overlap its bottom band — the clipping condition being disproven */
  await page.evaluate(() => {
    const el = document.querySelector('svg[viewBox="0 0 480 270"]');
    const r = el.getBoundingClientRect();
    window.scrollBy(0, r.bottom - window.innerHeight + 40);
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
    const f = resolve(`/tmp/d5-loop-${outName}-${idx}.png`);
    await svg.screenshot({ path: f });
    const st = frameState((t % DUR) / DUR);
    const cap = `t=${t.toFixed(2)}s · θ${st.j}=${Math.round(st.deg)}°`;
    frames.push({ f, cap });
    console.log(`  frame ${idx}: ${cap}  (beat ${st.beat}, others frozen; tip ${st.tip.x.toFixed(1)},${st.tip.y.toFixed(1)} px)`);
  }
  console.log(`[${outName}] ${frames.length} frames shot`);
  await browser.close();
  /* compose — ONE row of 8 tiles, caption centred under each (d4 pattern) */
  const b64 = (p) => "data:image/png;base64," + readFileSync(p).toString("base64");
  const w = Math.round(box.width * tileFrac);
  const html = `<!doctype html><html><body style="margin:0;background:#fff;font-family:monospace">
<div style="display:grid;grid-template-columns:repeat(${COLS},${w}px);gap:4px;padding:6px">
${frames.map((x) => `<figure style="margin:0;text-align:center"><img src="${b64(x.f)}" style="width:${w}px;display:block;border:1px solid #ddd"><figcaption style="font:12px monospace;padding:2px 0">${x.cap}</figcaption></figure>`).join("\n")}
</div>
<p style="padding:0 8px">rb-kinematics loop (24 s, §5) @ ${outName}: ONE JOINT AT A TIME — beat 1 sweeps θ1 15°→165°→15°, beat 2 θ2 0°→95°→0°, beat 3 θ3 0°→75°→0°; the other two joints frozen at rest every instant. Each caption's θ is the sweeping joint's LIVE angle, recomputed from the same samples module the loop renders (rb-kinematics-loop-samples.ts — 13 keyTimes, linear interpolation between keyTimes, the documented d4 frameState approach): the number under the frame is that frame's truth, not a claim. SMIL clock seeked via pauseAnimations+setCurrentTime (no wall-clock capture); 8 tiles = 8 evenly spaced samples (t = i·24/8 + 0.15 s) of ONE cycle, captured with the loop scrolled low so the fixed FABs sit over its bottom band — captions clear at ${vp.width} px (D4 01:15 #1). CI law: tests/ci/rb-kinematics.test.mjs.</p>
</body></html>`;
  writeFileSync(`/tmp/d5-loop-strip-${outName}.html`, html);
  if ((html.match(/<figure/g) || []).length !== 8) throw new Error(`${outName}: expected 8 tiles, got ${(html.match(/<figure/g) || []).length}`);
  const b2 = await (await import("playwright")).chromium.launch();
  const p3 = await b2.newPage({ viewport: { width: w * COLS + 24, height: 800 } });
  await p3.goto(`file:///tmp/d5-loop-strip-${outName}.html`, { waitUntil: "networkidle" });
  await p3.screenshot({ path: resolve(OUT, outName), fullPage: true });
  await b2.close();
  const kb = statSync(resolve(OUT, outName)).size / 1024;
  console.log(`[${outName}] composed — 8 tiles, one row, ${(w * COLS + 7 * 4 + 12).toFixed(0)}px wide, ${kb.toFixed(1)} KB`);
}

await shootStrip({ width: 1280, height: 800 }, 0.14, "rb-kinematics-loop-strip.png");
await shootStrip({ width: 390, height: 844 }, 0.92, "rb-kinematics-loop-strip-390.png");
console.log("all strips composed");
