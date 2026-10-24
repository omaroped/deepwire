#!/usr/bin/env node
/* ============================================================
   D6 — the rb-localization ambient loop's sample GENERATOR.

   Runs the REAL filter (src/lib/localization/scenario.ts →
   buildLoopRun: 4 seeded cycles, kidnap opens cycle 4) and the
   kit's ONE world→screen conversion (rb-kit/units fitView), then
   emits the pure-data clock module the loop component renders:

     src/components/animations/ambient/robotics/rb-localization-loop-samples.ts

   Run:   bun scripts/d6-loop-samples.mjs
   Verify the release invariant by running it TWICE and diffing —
   the output must be byte-identical (no clock, no unseeded
   randomness; the only stochastic source is the scenario's
   mulberry32 stream).

   Timeline law (task D6-b, per DIRECTOR §5 Loop + §6 L1–L6):
     · 32 s loop = 4 cycles × 8 s; ONE cycle =
       move (0–2.5 s) → sense (2.5–5 s) → resample (5–7 s) →
       hold (7–8 s) — exactly 5+5+4+2 of the 16 keyTimes/cycle.
     · 65 keyTimes (t = i/64, i = 0..64 → 0.5 s steps), shared by
       every mover (ONE clock, L5/L1).
     · cycle 4 (k = 3) OPENS with the KIDNAP: the true robot
       teleports to loopStart() and the cloud re-spreads uniformly
       (the run's cycles[3].before), masked by a 400 ms crossfade
       between the pre/post-kidnap groups.
     · L4 seam: the loop's last frame equals its first frame —
       every emitted string satisfies values[0] == values[64].
       The kidnap cycle's resample beat therefore LANDS ON the
       loop's `first` cloud (guided resampled at loopStart); the
       generator measures how far the filter's own after₄ state
       sits from `first` (printed below) so the pin is a measured,
       documented equivalence — not a silent fudge.

   No user-visible text lives here (the texts law): this script
   prints diagnostics only, the emitted module carries numbers.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildLoopRun,
  loopStart,
  WALLS,
  LANDMARKS,
} from "../src/lib/localization/scenario.ts";
import { fitView } from "../src/components/animations/robotics/rb-kit/units.ts";
import { weightedEstimate } from "../src/lib/localization/particle-filter.ts";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");
const OUT = path.join(
  REPO,
  "src/components/animations/ambient/robotics/rb-localization-loop-samples.ts"
);

/* ---------- the screen map: ONE world→stage conversion ---------- */
/* §5 stage: an 8 × 6 m room with 0.4 m breathing room on every side,
   480×270 stage, 10 px pad — the kit picks the scale, never the hand. */
const VIEW = fitView({ minX: -0.4, minY: -0.4, maxX: 8.4, maxY: 6.4 }, 480, 270, 10);
const PXM = VIEW.pxPerM;
const S = (p) => VIEW.toScreen(p); /* q2'd inside the kit */

/* ---------- the clock: 65 keyTimes, 0.5 s steps ---------- */
const STEPS = 64;
const DUR = 32;
const KT_LIST = Array.from({ length: STEPS + 1 }, (_, i) => (i / STEPS).toFixed(4));
const KT = KT_LIST.join(";");

/* one cycle = 16 keyTimes: move 0..5, sense 5..10, resample 10..14,
   hold 14..16 (×0.5 s each = 2.5 / 2.5 / 2 / 1 s) */
const MOVE_END = 5;
const SENSE_END = 10;
const RES_END = 14;

const smooth = (u) => u * u * (3 - 2 * u);
const lerp = (a, b, u) => a + (b - a) * u;
const f2 = (v) => v.toFixed(2);

/* a world point pair → "x.xx y.yy" screen translate value */
const pairOf = (p) => {
  const s = S(p);
  return `${f2(s.x)} ${f2(s.y)}`;
};
/* lerp in world (the map is affine — identical to lerping screen),
   round ONCE at the screen boundary */
const mixPair = (a, b, u) =>
  pairOf({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) });

/* ---------- the run ---------- */
const run = buildLoopRun();
const LS = loopStart(); /* the loop's first pose == the kidnap's landing */
const first = run.first; /* the loop's first cloud (guided resampled) */
const cyc = run.cycles; /* [normal, normal, normal, KIDNAP] */
const kid = cyc[3];

/* the visible cloud = indices 0..47 of each state array (deterministic) */
const N_VIS = 48;

/* ---------- per-keyTime phase value of a standard cycle ---------- */
function cycleValue(st, j, idx) {
  if (idx <= MOVE_END) return mixPair(st.before[j], st.moved[j], smooth(idx / MOVE_END));
  if (idx <= SENSE_END)
    return mixPair(st.moved[j], st.sensed[j], (idx - MOVE_END) / (SENSE_END - MOVE_END));
  if (idx <= RES_END)
    return mixPair(st.sensed[j], st.after[j], smooth((idx - SENSE_END) / (RES_END - SENSE_END)));
  return pairOf(st.after[j]);
}

/* ---------- cloud A (cycles 1–3 group): first → 3 cycles → first.
   After the kidnap steals the stage the group is at opacity 0; it
   rides an invisible return to its kt-0 cloud so the string itself
   is L4-seamed (values[0] == values[64]). ---------- */
const P_VALUES = Array.from({ length: N_VIS }, (_, j) => {
  const vals = [];
  for (let i = 0; i <= STEPS; i++) {
    if (i <= 47) {
      const c = Math.floor(i / 16);
      vals.push(cycleValue(cyc[c], j, i % 16));
    } else if (i <= 56) {
      vals.push(pairOf(cyc[2].after[j]));
    } else if (i <= 63) {
      vals.push(mixPair(cyc[2].after[j], first[j], (i - 56) / 7));
    } else {
      vals.push(pairOf(first[j]));
    }
  }
  return vals.join(";");
});

/* ---------- cloud B (the kidnap group): invisible until the kidnap,
   shows cycles[3] (uniform re-spread → move → sense → resample),
   landing on `first` — the SEAM PIN (see header). Its pre-kidnap
   filler is `first` too (invisible), so values[0] == values[64]. ---------- */
const P_VALUES_KID = Array.from({ length: N_VIS }, (_, j) => {
  const vals = [];
  for (let i = 0; i <= STEPS; i++) {
    if (i <= 47) {
      vals.push(pairOf(first[j]));
    } else {
      const idx = i - 48; /* the kidnap cycle's own 16 keyTimes */
      if (idx <= MOVE_END) vals.push(mixPair(kid.before[j], kid.moved[j], smooth(idx / MOVE_END)));
      else if (idx <= SENSE_END)
        vals.push(mixPair(kid.moved[j], kid.sensed[j], (idx - MOVE_END) / (SENSE_END - MOVE_END)));
      else if (idx <= RES_END)
        vals.push(mixPair(kid.sensed[j], first[j], smooth((idx - SENSE_END) / (RES_END - SENSE_END))));
      else vals.push(pairOf(first[j]));
    }
  }
  return vals.join(";");
});

/* ---------- robot A (pre-kidnap): drives the truth chain of cycles
   1–3 (straight mid-heading leg between the run's exact poses, the
   same shape the motion model integrates), rests during sense/
   resample/hold, then rides the invisible return to loopStart. ---------- */
const poseMix = (a, b, u) => ({
  x: lerp(a.x, b.x, u),
  y: lerp(a.y, b.y, u),
  th: lerp(a.th, b.th, u),
});
function robotPose(i) {
  if (i >= 56) {
    if (i <= 63) return poseMix(cyc[2].truth, LS, (i - 56) / 7);
    return LS;
  }
  if (i >= 48) return cyc[2].truth;
  const c = Math.floor(i / 16);
  const tb = c === 0 ? LS : cyc[c - 1].truth;
  const ta = cyc[c].truth;
  const idx = i % 16;
  if (idx <= MOVE_END) return poseMix(tb, ta, smooth(idx / MOVE_END));
  return ta;
}
const R_T_LIST = [];
const R_ROT_LIST = [];
for (let i = 0; i <= STEPS; i++) {
  const p = robotPose(i);
  const s = S(p);
  R_T_LIST.push(`${f2(s.x)} ${f2(s.y)}`);
  R_ROT_LIST.push(f2(-p.th * (180 / Math.PI))); /* screen-space degrees (y-down) */
}
const R_T = R_T_LIST.join(";");
const R_ROT = R_ROT_LIST.join(";");

/* the post-kidnap robot parks at loopStart (it relocalizes while
   stationary — and the L4 wrap pose is pinned by construction) */
const LS_S = S(LS);
const ROBOT_B = { x: Number(f2(LS_S.x)), y: Number(f2(LS_S.y)), rot: Number(f2(-LS.th * (180 / Math.PI))) };

/* ---------- the room, precomputed to screen ---------- */
const WALLS_S = WALLS.map((w) => {
  const a = S(w.a);
  const b = S(w.b);
  return [Number(f2(a.x)), Number(f2(a.y)), Number(f2(b.x)), Number(f2(b.y))];
});
const LM_S = LANDMARKS.map((lm) => {
  const s = S(lm);
  return { id: lm.id, x: Number(f2(s.x)), y: Number(f2(s.y)) };
});

/* robot glyph dims: the kit's metre-true 0.40 × 0.30 m chassis */
const CH_W = Number(f2(0.4 * PXM));
const CH_H = Number(f2(0.3 * PXM));

/* ---------- windows (fractions of the 32 s loop) ---------- */
/* captions: ONE centred slot, one caption per cycle (L3: each holds
   ≥ 2.5 s FULL contrast after Timed's 3 % fades — measured below) */
const CAP_MOVE = [0, 0.25];
const CAP_SENSE = [0.25, 0.5];
const CAP_RES = [0.5, 0.75];
const CAP_KID = [0.77, 1];
/* the kidnap crossfade: 400 ms exact (0.0125 of the loop) */
const KID = [0.75, 0.7625];
/* the wrap handback: the A groups fade in over the coincident B
   groups (identical pixels — the seam is invisible), 400 ms */
const WRAP = [0.9875, 1];
/* the two opacity masks (5-point [0,1] windows, one clock each) */
const OP_KT = "0;0.75;0.7625;0.9875;1";
const OP_A = "1;1;0;0;1";
const OP_B = "0;0;1;1;0";

/* ---------- the seam & law checks (generator = the assertor) ---------- */
const problems = [];
const notes = [];

const strVals = (s) => s.split(";");
if (KT_LIST.length !== STEPS + 1) problems.push("keyTimes count");
if (KT_LIST[0] !== "0.0000" || KT_LIST[STEPS] !== "1.0000") problems.push("keyTimes span");
for (let i = 1; i < KT_LIST.length; i++) {
  if (!(Number(KT_LIST[i]) > Number(KT_LIST[i - 1]))) problems.push(`keyTimes mono @${i}`);
}
const seamStrings = [...P_VALUES, ...P_VALUES_KID, R_T, R_ROT];
const seamed = seamStrings.filter((s) => strVals(s)[0] === strVals(s)[64]).length;
if (seamed !== seamStrings.length) problems.push(`per-string L4 seam (${seamed}/${seamStrings.length})`);
for (const s of seamStrings) {
  if (strVals(s).length !== STEPS + 1) problems.push("values count ≠ keyTimes count");
}
/* robot A's wrap pose IS the post-kidnap robot's static pose */
if (strVals(R_T)[0] !== `${f2(ROBOT_B.x)} ${f2(ROBOT_B.y)}` || strVals(R_ROT)[0] !== f2(ROBOT_B.rot)) {
  problems.push("robot wrap pose ≠ the post-kidnap robot's pose");
}
/* the visible wrap cloud: A[i][0] must equal B[i][64] pixel-for-pixel */
for (let j = 0; j < N_VIS; j++) {
  if (strVals(P_VALUES[j])[0] !== strVals(P_VALUES_KID[j])[64]) problems.push(`visible cloud seam @${j}`);
}
/* every cycle converges (the D6 law: ≤ 0.7 m) */
const cycleErrs = cyc.map((c) => {
  const e = weightedEstimate(c.after);
  return Math.hypot(e.x - c.truth.x, e.y - c.truth.y);
});
cycleErrs.forEach((e, i) => {
  if (e > 0.7) problems.push(`loop cycle ${i + 1} converges (${e.toFixed(2)} > 0.7)`);
});
/* the pin's honesty: the filter's own after₄ vs the pinned `first` */
const estFirst = weightedEstimate(first);
const estAfter4 = weightedEstimate(kid.after);
const estDist = Math.hypot(estAfter4.x - estFirst.x, estAfter4.y - estFirst.y);
let hopSq = 0;
for (let j = 0; j < 200; j++) {
  hopSq += (kid.after[j].x - first[j].x) ** 2 + (kid.after[j].y - first[j].y) ** 2;
}
const rmsHopM = Math.sqrt(hopSq / 200);
const rmsHopPx = rmsHopM * PXM;
notes.push(`est(after4) − est(first) = ${estDist.toFixed(3)} m (both = the converged belief at loopStart)`);
notes.push(`rms per-particle hop after4→first = ${rmsHopM.toFixed(3)} m = ${rmsHopPx.toFixed(1)} px (spread inside the 2 s converge glide)`);
if (estDist > 0.7) problems.push(`seam-pin equivalence (${estDist.toFixed(2)} m > 0.7)`);
/* caption plateaus at full contrast (window − 2 × 3 % fades) */
const plateau = (w) => (w[1] - w[0]) * DUR - 2 * 0.03 * DUR;
for (const [name, w] of [["MOVE", CAP_MOVE], ["SENSE", CAP_SENSE], ["RES", CAP_RES], ["KID", CAP_KID]]) {
  const p = plateau(w);
  notes.push(`caption ${name}: window ${(w[1] - w[0]).toFixed(4)} of the loop → ${p.toFixed(2)} s full contrast (L3 needs ≥ 2.5)`);
  if (p < 2.5) problems.push(`caption ${name} plateau ${p.toFixed(2)} s < 2.5`);
}
if (Math.round((KID[1] - KID[0]) * DUR * 1000) !== 400) problems.push("kidnap crossfade ≠ 400 ms");
if (Math.round((WRAP[1] - WRAP[0]) * DUR * 1000) !== 400) problems.push("wrap handback ≠ 400 ms");

/* ---------- emit ---------- */
const q = (v) => JSON.stringify(v);
const lines = [];
lines.push("/* ============================================================");
lines.push("   Rb-localization loop samples — GENERATED by");
lines.push("   scripts/d6-loop-samples.mjs (bun scripts/d6-loop-samples.mjs).");
lines.push("   DO NOT HAND-TUNE — regenerate instead; run it twice and diff:");
lines.push("   the output is byte-identical by construction (seeded).");
lines.push("");
lines.push("   Provenance (L5 — the real algorithm, seeded):");
lines.push("   · the filter run is buildLoopRun() from src/lib/localization/");
lines.push("     scenario.ts — 4 seeded cycles of the REAL particle filter");
lines.push("     (motion model, Gaussian landmark-range likelihood, low-");
lines.push("     variance resampling, roughening); the kidnap opens cycle 4:");
lines.push("     the true robot teleports to loopStart() and cycles[3].before");
lines.push("     re-spreads uniformly over the free space.");
lines.push("   · the screen map is the kit's ONE conversion (rb-kit/units.ts):");
lines.push(`     fitView({minX:-0.4,minY:-0.4,maxX:8.4,maxY:6.4}, 480, 270, 10)`);
lines.push(`     → PXM = ${PXM} px/m, ORIGIN = (${q(Number(f2(VIEW.origin.x)))}, ${q(Number(f2(VIEW.origin.y)))}).`);
lines.push("   · the visible cloud = particle indices 0..47 of each state");
lines.push(`     array (deterministic subset), N_PARTICLES_VIS = ${N_VIS}.`);
lines.push("");
lines.push("   The clock (L5/L1 — ONE clock, §6): DUR = 32 s, 65 keyTimes");
lines.push("   (t = i/64 → 0.5 s steps). One cycle = 8 s = 16 keyTimes:");
lines.push("   move 0–2.5 s (kt 0..5, smoothstep) → sense 2.5–5 s (kt 5..10 —");
lines.push("   sensing WEIGHS, it never moves a particle: the values rest) →");
lines.push("   resample 5–7 s (kt 10..14, smoothstep converge) → hold 7–8 s.");
lines.push("   The 32 s loop = 4 cycles; cycle 4 OPENS with the KIDNAP, masked");
lines.push("   by a 400 ms crossfade (KID) between the pre/post-kidnap groups,");
lines.push("   and closes with a 400 ms wrap handback (WRAP) between groups");
lines.push("   whose pixels coincide — no frame jumps anywhere (L4).");
lines.push("");
lines.push("   L4 seam, measured at generation (asserted, not claimed):");
lines.push(`   · per-string seam: ${seamed}/${seamStrings.length} emitted strings satisfy`);
lines.push("     values[0] == values[64] (both clouds, robot translate+rotate).");
lines.push("   · the kidnap cycle's resample beat LANDS ON the loop's `first`");
lines.push("     cloud (the guided resampled state at loopStart) so the wrap is");
lines.push(`     pixel-exact; the filter's own after4 estimate sits ${estDist.toFixed(3)} m`);
lines.push("     from first's estimate — the same converged belief at loopStart");
lines.push("     (D6 law: every cycle converges ≤ 0.7 m; measured cycle errors:");
lines.push(`     ${cycleErrs.map((e) => e.toFixed(2)).join(", ")} m). The pin redirects each`);
lines.push(`     particle a mean ${rmsHopM.toFixed(2)} m (${rmsHopPx.toFixed(0)} px) inside the 2 s`);
lines.push("     converge glide — invisible at cloud scale, and it is what makes");
lines.push("     the last frame EQUAL the first (L4's letter, not a crossfade).");
lines.push("   · the wrap pose: robot A's values[0] == the static post-kidnap");
lines.push("     robot (ROBOT_B) == loopStart on screen — checked at generation.");
lines.push("");
lines.push("   Windows (fractions of the 32 s loop): captions CAP_MOVE/");
lines.push("   CAP_SENSE/CAP_RES/CAP_KID — ONE centred slot, one caption per");
lines.push("   cycle (each holds ≥ 2.5 s FULL contrast after Timed's 3 % fades,");
lines.push("   L3 — measured at generation); KID = the kidnap crossfade,");
lines.push("   WRAP = the wrap handback (both 400 ms); OP_KT/OP_A/OP_B are the");
lines.push("   two 5-point opacity masks (the component inlines them as literal");
lines.push("   strings so the SMIL scanners can verify them — keep in sync).");
lines.push("   No user-visible text lives in this module (the texts law).");
lines.push("   ============================================================ */");
lines.push("");
lines.push("export const DUR = 32;");
lines.push(`export const KT = ${q(KT)};`);
lines.push(`export const N_PARTICLES_VIS = ${N_VIS};`);
lines.push("");
lines.push("/* the fitView map (world m, y-up → stage px, y-down) — for tests */");
lines.push(`export const PXM = ${PXM};`);
lines.push(`export const ORIGIN = { x: ${Number(f2(VIEW.origin.x))}, y: ${Number(f2(VIEW.origin.y))} };`);
lines.push("");
lines.push("/* the room: 4 wall segments as screen lines [x1, y1, x2, y2] */");
lines.push(`export const WALLS_S: Array<[number, number, number, number]> = [`);
for (const w of WALLS_S) lines.push(`  [${w.map(f2).join(", ")}],`);
lines.push("];");
lines.push("/* the 4 numbered landmarks (beacons), screen px */");
lines.push(`export const LM_S: Array<{ id: number; x: number; y: number }> = [`);
for (const lm of LM_S) lines.push(`  { id: ${lm.id}, x: ${f2(lm.x)}, y: ${f2(lm.y)} },`);
lines.push("];");
lines.push("");
lines.push("/* the robot glyph's metre-true chassis, in px (0.40 × 0.30 m) */");
lines.push(`export const CH_W = ${CH_W};`);
lines.push(`export const CH_H = ${CH_H};`);
lines.push("/* the post-kidnap robot's static pose (== loopStart on screen ==");
lines.push("   robot A's values[0] — the L4 wrap pose, checked at generation) */");
lines.push(`export const ROBOT_B = { x: ${f2(ROBOT_B.x)}, y: ${f2(ROBOT_B.y)}, rot: ${f2(ROBOT_B.rot)} };`);
lines.push("");
lines.push("/* cloud A — cycles 1–3: the loop's `first` cloud scatters, is");
lines.push("   weighed, converges; ×3; after the kidnap it rides an invisible");
lines.push("   return to its kt-0 cloud (opacity 0) so the string is seamed. */");
lines.push("export const P_VALUES: string[] = [");
for (const s of P_VALUES) lines.push(`  ${q(s)},`);
lines.push("];");
lines.push("/* cloud B — the kidnap cycle: the uniform re-spread (cycles[3].before)");
lines.push("   → move → sense → resample, LANDING ON `first` (the seam pin). */");
lines.push("export const P_VALUES_KID: string[] = [");
for (const s of P_VALUES_KID) lines.push(`  ${q(s)},`);
lines.push("];");
lines.push("");
lines.push("/* the pre-kidnap robot: translate (screen px) + rotate (screen");
lines.push("   degrees = -th·180/π); after kt 0.75 it rides the invisible return");
lines.push("   to its kt-0 pose — the string is seamed (values[0]==values[64]). */");
lines.push(`export const R_T = ${q(R_T)};`);
lines.push(`export const R_ROT = ${q(R_ROT)};`);
lines.push("");
lines.push("/* caption windows — ONE centred slot, one caption per cycle */");
lines.push(`export const CAP_MOVE: [number, number] = [${CAP_MOVE.join(", ")}];`);
lines.push(`export const CAP_SENSE: [number, number] = [${CAP_SENSE.join(", ")}];`);
lines.push(`export const CAP_RES: [number, number] = [${CAP_RES.join(", ")}];`);
lines.push(`export const CAP_KID: [number, number] = [${CAP_KID.join(", ")}];`);
lines.push("/* the kidnap crossfade (400 ms) and the wrap handback (400 ms) */");
lines.push(`export const KID: [number, number] = [${KID.join(", ")}];`);
lines.push(`export const WRAP: [number, number] = [${WRAP.join(", ")}];`);
lines.push("/* the opacity masks (5-point [0,1] windows on the same 32 s clock):");
lines.push("   OP_A visible at the wrap-in and out during KID; OP_B mirrored. */");
lines.push(`export const OP_KT = ${q(OP_KT)};`);
lines.push(`export const OP_A = ${q(OP_A)};`);
lines.push(`export const OP_B = ${q(OP_B)};`);
lines.push("");

if (problems.length) {
  console.error("✗ d6-loop-samples: the run violates the loop laws — NOT emitted:");
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}

fs.writeFileSync(OUT, lines.join("\n"), "utf8");
const bytes = Buffer.byteLength(lines.join("\n"), "utf8");

/* ---------- the summary ---------- */
console.log("d6-loop-samples: emitted", path.relative(REPO, OUT));
console.log(`  particles(visual) ${N_VIS} of ${first.length} · keyframes ${KT_LIST.length} (0.5 s steps over ${DUR} s) · bytes ${bytes}`);
console.log(`  cycles: move 2.5 s → sense 2.5 s → resample 2 s → hold 1 s · kidnap opens cycle 4 (KID ${KID[0]}–${KID[1]} = 400 ms)`);
console.log(`  convergence per loop cycle (m): ${cycleErrs.map((e) => e.toFixed(2)).join(", ")}  (law ≤ 0.7)`);
console.log(`  SEAM per-string values[0]==values[64]: ${seamed}/${seamStrings.length} strings`);
console.log(`  SEAM pin equivalence: est(after4)-est(first) = ${estDist.toFixed(3)} m · rms hop ${rmsHopM.toFixed(3)} m (${rmsHopPx.toFixed(1)} px)`);
console.log(`  SEAM wrap pose: robot A[0] == ROBOT_B (${f2(ROBOT_B.x)}, ${f2(ROBOT_B.y)}, ${f2(ROBOT_B.rot)}°) == loopStart`);
console.log(`  captions full-contrast plateaus (s): ${[["MOVE", CAP_MOVE], ["SENSE", CAP_SENSE], ["RES", CAP_RES], ["KID", CAP_KID]].map(([n, w]) => `${n} ${plateau(w).toFixed(2)}`).join(" · ")}`);
for (const n of notes) console.log("  · " + n);
console.log("  ✓ all loop laws checked at generation");
