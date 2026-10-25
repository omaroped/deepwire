/*
 * RB-PID — the D12 rebuild laws as a test (Director §5 rb-pid
 * rebuild + R4, the accepted D5/D8 pattern: ONE plant shared by
 * the guided scene AND the ambient loop, geometry laws pinned in
 * CI, labels bilingual-hygienic).
 *
 *   Run: bun tests/ci/rb-pid.test.mjs   (bun imports TS natively)
 *
 * One 1 kg spring cart (y'' = (u − c·y' − k·(y − y0))/m, m = 1,
 * c = 0.8, k = 1, DT = 0.05, T_END = 20, symplectic Euler) —
 * four truth surfaces:
 *
 *   A. PLANT TRUTH (rb-pid-plant.ts): the closed loop is pinned
 *      against an INDEPENDENT hand-written integrator built ONLY
 *      from the documented form (own PID + symplectic Euler, no
 *      shared code, full precision) — |y_hand − y_module| ≤ 0.02 m
 *      on ~40 sampled steps of CASE_PID (and every one of the 401
 *      samples of all three cases; measured worst 0.0050 = the q2
 *      hydration floor); energy/stability (all series finite,
 *      |y| ≤ 2·SETPOINT); the CLASSIC-CASE teaching laws (P stalls
 *      at the analytic Kp·r/(Kp + k) = 2/3 equilibrium with a big
 *      offset, I kills the offset but overshoots, D halves the
 *      settling and lands ON the flag); the metrics re-derived by
 *      hand from the published series; pidStep's units + the
 *      documented D = 0 first tick + purity + the symplectic
 *      plantStep order; u == p+i+d at EVERY step (bit-exact pre-
 *      hydration, ≤ one q2 grid step on the published series); the
 *      Kd = 0 overshoot law with explicit runs at identical Kp/Ki;
 *      the settle-band tail law over RUN_PID's whole tail; gainsAt
 *      ends exactly on CASE_PID with monotone Ki/Kd ramps;
 *      revealAt/tickIndex clocks.
 *   B. LOOP TRUTH (rb-pid-loop-samples.ts): the CLOSED 24 s cycle
 *      — 28 keyTimes strictly increasing in [0,1]; the cart's
 *      screen mapping IS f2(BX + y·340) on the q2 grid; the seam
 *      law POS[0] == POS[last] == the settled flag; the wheel's
 *      scan-smil escape law (WHEEL_R derived so the 1 m travel
 *      rolls EXACTLY 9 revolutions: 3240.00° ≡ 0 mod 360, no roll
 *      across the snap — a placement, not motion); the error trace
 *      and the P/I/D bands re-derived from the plant's own run and
 *      contained inside their lanes; the ONE-plant law (all 28 KT
 *      stops read the SAME RUN_PID sample); caption windows hold ≥ 2.5 s
 *      after Timed's 3 % fades; the DUR lockstep with the loop tsx
 *      (the manifest greps it) + the SMIL consumption greps.
 *   C. LABEL HYGIENE (rb-pid-scene-labels.ts + rb-pid-loop-texts.ts):
 *      no ASCII hyphen-minus before a digit in any string literal;
 *      ar/en key trees mirror; each tree knows its own language.
 *   D. PLOT GEOMETRY (rb-pid-scene-steps.tsx — imports framer-motion;
 *      the dynamic import SUCCEEDS under bun, so the D4 plot law is
 *      pinned at the tsx level): boxes, inner rects, title/axis/
 *      slider lanes disjoint and ordered; extentOf/seriesExtent
 *      re-derived from the runs; raceX/raceY/laneY clamped;
 *      plotPath's clamp + upTo reveal law on real and adversarial
 *      data; fmtNum/fmtPct U+2212 + Arabic-Indic laws.
 *
 * Measured floors (worst deviations at writing time):
 *   - hand integrator vs module, ALL 401 samples × 3 cases: worst
 *     0.0050 m = exactly one q2 grid step (a wrong plant/controller
 *     form misses by O(0.1 m) — the 0.02 m law is 4× the floor);
 *   - u == p+i+d on the PUBLISHED series: worst 0.01 (PI, PID; P
 *     exact) = one q2 hydration step — bit-exact pre-hydration;
 *   - loop Y_M vs RUN_PID.y per KT stop: 0 (the SAME sample);
 *   - RUN_PID settle-band tail: worst |y−r| 0.01 vs band 0.02;
 *   - P-only tail vs the analytic 2/3 m equilibrium: 0.0033 m
 *     (the q2'd 0.67 vs 0.6667 — the ring has decayed by t = 20 s);
 *   - PID settleT / PI settleT = 7.30 / 15.25 = 0.479 (the doc's
 *     "≈ half"; law floor 0.6);
 *   - WHEEL_SPIN total: "3240.00" exactly (9 revolutions ≡ 0 mod 360);
 *   - KT_LIST[26] vs RUN_END_AT: 3.3e-5 (the 4-dec clock floor 5e-5);
 *   - every E_PATH/BAND_PATHS recompute: string-exact (the same
 *     documented ops over the same published run).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import { q2 } from "../../src/components/animations/robotics/rb-kit/units.ts";
import {
  PLANT, DT, T_END, NSTEPS, SETPOINT, SETTLE_BAND,
  pidStep, plantStep, runCase, metricsOf, gainsAt,
  CASE_P, CASE_PI, CASE_PID, RUN_P, RUN_PI, RUN_PID, METRICS,
  GAIN_MAX, REVEAL, revealAt, tickIndex, PID_STATE0,
} from "../../src/components/animations/robotics/rb-pid-plant.ts";
import {
  DUR, BX, BY, PX_PER_M, KT_LIST, N, KT, Y_M, Y_PX, POS, WHEEL_SPIN, WHEEL_R, CART_TY,
  E_PATH, E_PTS, E_PX, TRACE_MID, T_AXIS_STOPS, BAND_ROWS, BAND_H, BAND_AMP,
  BAND_NORM, BAND_PATHS, CAPS, LIT, SETPOINT_PX, SNAP_INDEX, RUN, GAINS,
  STAGE_W, STAGE_H, TRACK_X0, TRACK_X1, TRACK_W, PX_PER_SEC,
  REVEAL_VALUES, REVEAL_KEYTIMES, FLAG_PX, START_PX, TRAVEL_SPAN_PX, SCENE_SPAN_PX,
  SIM_STOPS, SNAP_AT, RUN_END_AT, UNDRAW_START, HOLD_PRE,
} from "../../src/components/animations/ambient/robotics/rb-pid-loop-samples.ts";
import { RB_PID_SCENE_LABELS } from "../../src/components/animations/robotics/rb-pid-scene-labels.ts";
import {
  RB_PID_LOOP_TEXTS, RB_PID_LOOP_LABELS,
} from "../../src/components/animations/ambient/robotics/rb-pid-loop-texts.ts";

/* the scene-steps tsx imports framer-motion — try the import; if an
 * engine can't resolve it, group D is skipped with a note (its laws
 * then live only in the tsx source review) */
let S = null;
let tsxErr = null;
try {
  S = await import("../../src/components/animations/robotics/rb-pid-scene-steps.tsx");
} catch (e) {
  tsxErr = e;
}

const HERE = dirname(fileURLToPath(import.meta.url));
const f2 = (n) => n.toFixed(2);
const MINUS = String.fromCharCode(0x2212); /* U+2212, never an ASCII hyphen */

/* assertion counter for the closing "N assertions green" line */
let total = 0;
const law = (name, cond) => { total++; return ok(name, cond); };
const lawEq = (name, got, want) => { total++; return strictEq(name, got, want); };

/* ============================================================
   A. PLANT TRUTH — the documented canonical form, re-derived
   ============================================================ */

/* ---------- the documented constants (the hand integrator below
   hardcodes the SAME published numbers — if the module's PLANT
   constant drifts from the doc, group A's comparison catches it) ---------- */
lawEq("DT is the documented 0.05 s fixed tick", DT, 0.05);
lawEq("T_END is the documented 20 s horizon", T_END, 20);
lawEq("NSTEPS == round(T_END/DT) == 400 integration steps", NSTEPS, 400);
lawEq("SETPOINT is the flag at 1 m", SETPOINT, 1);
lawEq("SETTLE_BAND is ±2 % of setpoint", SETTLE_BAND, 0.02);
lawEq("PLANT is the documented cart (m=1, c=0.8, k=1, y0=0)",
  JSON.stringify(PLANT), JSON.stringify({ m: 1, c: 0.8, k: 1, y0: 0 }));
lawEq("the three classic cases are the authored gain sets",
  JSON.stringify([CASE_P, CASE_PI, CASE_PID]),
  JSON.stringify([{ kp: 2, ki: 0, kd: 0 }, { kp: 2, ki: 0.8, kd: 0 }, { kp: 2, ki: 0.8, kd: 1.5 }]));
lawEq("every published run carries 401 samples (nsteps + 1)",
  JSON.stringify([RUN_P.y.length, RUN_PI.y.length, RUN_PID.y.length]),
  JSON.stringify([401, 401, 401]));

/* ---------- the INDEPENDENT hand integrator — built ONLY from the
   header's documented form. Controller: parallel PID, derivative on
   the error, forward-Euler integral, D = 0 on the first tick. Plant:
   y'' = (u − c·y' − k·(y − y0))/m integrated with symplectic Euler
   (v first, then y with the NEW v). No shared code with pidStep/
   plantStep — the independent recomputation the D8 test style
   demands. ---------- */
function handRun(g, setpoint, steps) {
  const m = 1.0, c = 0.8, k = 1.0, dt = 0.05; /* the documented plant */
  let y = 0, v = 0, iAcc = 0, ePrev = 0, hasPrev = false;
  const ys = [];
  for (let n = 0; n <= steps; n++) {
    const e = setpoint - y;
    const p = g.kp * e;
    iAcc += e * dt;
    const i = g.ki * iAcc;
    const d = hasPrev ? g.kd * ((e - ePrev) / dt) : 0;
    const u = p + i + d;
    ys.push(y); /* the sample AT t = n·dt is the pre-step state */
    const a = (u - c * v - k * y) / m;
    v += dt * a; /* v first … */
    y += dt * v; /* … then y with the NEW v */
    ePrev = e;
    hasPrev = true;
  }
  return ys;
}

/* the ~40 sampled steps law (the brief's shape): every 10th sample
   of CASE_PID, hand vs module ≤ 0.02 m */
{
  const hand = handRun(CASE_PID, SETPOINT, NSTEPS);
  let worst = 0;
  for (let i = 0; i <= NSTEPS; i += 10) worst = Math.max(worst, Math.abs(hand[i] - RUN_PID.y[i]));
  law(`CASE_PID over the 41 sampled steps (every 10th): |y_hand − y_module| ≤ 0.02 m (worst ${worst.toFixed(5)})`,
    worst <= 0.02);
}
/* the stronger form: EVERY sample of ALL THREE cases */
{
  let worst = 0;
  for (const [g, run] of [[CASE_P, RUN_P], [CASE_PI, RUN_PI], [CASE_PID, RUN_PID]]) {
    const hand = handRun(g, SETPOINT, NSTEPS);
    for (let i = 0; i <= NSTEPS; i++) worst = Math.max(worst, Math.abs(hand[i] - run.y[i]));
  }
  law(`hand integrator vs module on ALL 401 samples × 3 cases: worst ${worst.toFixed(5)} m ≤ 0.02`
    + " (measured floor = the 0.005 q2 hydration step — the drawn run IS the documented form)",
    worst <= 0.02);
}

/* ---------- energy / stability ---------- */
law("every t/y/e/p/i/d/u entry of all three runs is FINITE (no divergence anywhere)",
  [RUN_P, RUN_PI, RUN_PID].every((r) =>
    [...r.t, ...r.y, ...r.e, ...r.p, ...r.i, ...r.d, ...r.u].every(Number.isFinite)));
law(`every run stays inside |y| ≤ 2·SETPOINT (measured peaks P ${Math.max(...RUN_P.y.map(Math.abs))},`
  + ` PI ${Math.max(...RUN_PI.y.map(Math.abs))}, PID ${Math.max(...RUN_PID.y.map(Math.abs))})`,
  [RUN_P, RUN_PI, RUN_PID].every((r) => r.y.every((v) => Math.abs(v) <= 2 * SETPOINT)));
law("the time axis is exact at the ends and strictly increasing (t[n] == q2(n·DT))",
  RUN_PID.t[0] === 0 && RUN_PID.t[NSTEPS] === 20
  && RUN_PID.t.every((t, i) => i === 0 || t > RUN_PID.t[i - 1])
  && RUN_PID.t.every((t, i) => t === q2(i * DT)));

/* ---------- the CLASSIC-CASE laws (the teaching point) ---------- */
law(`P-only stalls with a BIG offset: METRICS.p.essPct = ${METRICS.p.essPct} ≥ 25 (the spring wins)`,
  METRICS.p.essPct >= 25);
law(`the analytic stall point: RUN_P's tail == Kp·r/(Kp + k) = 2/3 m within 0.01 (measured ${RUN_P.y[NSTEPS]})`,
  Math.abs(RUN_P.y[NSTEPS] - (CASE_P.kp * SETPOINT) / (CASE_P.kp + PLANT.k)) <= 0.01);
law(`I wipes the offset but OVERSHOOTS: METRICS.pi.overshootPct = ${METRICS.pi.overshootPct} ≥ 15`,
  METRICS.pi.overshootPct >= 15);
law(`I wipes the offset: METRICS.pi.essPct = ${METRICS.pi.essPct} < 2`,
  METRICS.pi.essPct < 2);
law(`D brakes the swing: PID overshoot ${METRICS.pid.overshootPct} < PI overshoot ${METRICS.pi.overshootPct}`,
  METRICS.pid.overshootPct < METRICS.pi.overshootPct);
law(`PID parks on the flag with no overshoot (documented): overshoot ${METRICS.pid.overshootPct} ≤ 2`,
  METRICS.pid.overshootPct <= 2);

/* ---------- the Kd = 0 law: damping, not the case label, decides
   the overshoot (CASE_PI IS Kd = 0 at Kp 2 / Ki 0.8) ---------- */
law(`Kd = 0 IS the PI case: METRICS.pi.overshootPct = ${METRICS.pi.overshootPct} > 0`
  + ` AND > METRICS.pid.overshootPct = ${METRICS.pid.overshootPct}`,
  METRICS.pi.overshootPct > 0 && METRICS.pi.overshootPct > METRICS.pid.overshootPct);
{
  const kd0 = runCase({ kp: 2, ki: 0.8, kd: 0 });
  const kd15 = runCase({ kp: 2, ki: 0.8, kd: 1.5 });
  const m0 = metricsOf(kd0);
  const m15 = metricsOf(kd15);
  law(`an explicit Kd = 0 run (Kp 2 · Ki 0.8) overshoots the flag: ${m0.overshootPct} % > 0 (peak ${m0.peak} m)`,
    m0.overshootPct > 0);
  law(`Kd = 0 vs Kd = 1.5 at IDENTICAL Kp/Ki: overshoot ${m0.overshootPct} % > ${m15.overshootPct} % (adding D brakes the swing)`,
    m0.overshootPct > m15.overshootPct);
  let worst = 0;
  for (let i = 0; i <= NSTEPS; i++) {
    worst = Math.max(worst, Math.abs(kd0.y[i] - RUN_PI.y[i]), Math.abs(kd15.y[i] - RUN_PID.y[i]));
  }
  law(`the explicit Kd runs ARE the published ones, all 401 samples × 2 (worst Δ ${worst.toExponential(1)} — runCase is deterministic)`,
    worst === 0);
}
law(`D halves-ish the settling: PID ${METRICS.pid.settleT} s ≤ 0.6 × PI ${METRICS.pi.settleT} s`
  + ` (ratio ${(METRICS.pid.settleT / METRICS.pi.settleT).toFixed(3)})`,
  METRICS.pid.settleT <= 0.6 * METRICS.pi.settleT);
law(`yFinal(PID) is inside the settle band of SETPOINT: |${METRICS.pid.yFinal} − 1| ≤ ${SETTLE_BAND}`,
  Math.abs(METRICS.pid.yFinal - SETPOINT) <= SETTLE_BAND * SETPOINT);

/* ---------- the metrics re-derived by hand from the published
   series (metricsOf vs the documented definitions) ---------- */
function handMetrics(run) {
  const n = run.y.length;
  const yFinal = run.y[n - 1];
  let peak = -Infinity;
  let lastBad = -1;
  for (let k = 0; k < n; k++) {
    if (run.y[k] > peak) peak = run.y[k];
    if (Math.abs(run.y[k] - yFinal) > SETTLE_BAND * SETPOINT) lastBad = k;
  }
  const ess = Math.abs(SETPOINT - yFinal);
  return {
    yFinal: q2(yFinal), peak: q2(peak),
    overshootPct: q2(Math.max(0, ((peak - SETPOINT) / SETPOINT) * 100)),
    ess: q2(ess), essPct: q2((ess / SETPOINT) * 100),
    settleT: q2(lastBad < 0 ? 0 : run.t[Math.min(n - 1, lastBad + 1)]),
  };
}
for (const [name, run, m] of [["P", RUN_P, METRICS.p], ["PI", RUN_PI, METRICS.pi], ["PID", RUN_PID, METRICS.pid]]) {
  const h = handMetrics(run);
  const d = Math.max(
    Math.abs(h.yFinal - m.yFinal), Math.abs(h.peak - m.peak), Math.abs(h.ess - m.ess),
    Math.abs(h.essPct - m.essPct), Math.abs(h.overshootPct - m.overshootPct),
    Math.abs(h.settleT - m.settleT),
  );
  law(`METRICS.${name.toLowerCase()} == the hand re-derivation from the published series (six fields, worst ${d.toExponential(1)})`,
    d <= 1e-9);
}
lawEq("metricsOf is deterministic on a fresh run: runCase(CASE_PID) → the same metrics",
  JSON.stringify(metricsOf(runCase(CASE_PID))), JSON.stringify(METRICS.pid));

/* ---------- the settle-band law: the error sits inside the stated
   band from the shown settle time on (RUN_PID; yFinal == SETPOINT
   there, so metricsOf's |y − yFinal| tail and |y − SETPOINT| agree).
   settleT is re-derived by hand the way metricsOf does: the last
   band violation, then the NEXT sample's time. ---------- */
{
  const n = RUN_PID.y.length;
  const yFinal = RUN_PID.y[n - 1];
  let lastBad = -1;
  for (let k = 0; k < n; k++) if (Math.abs(RUN_PID.y[k] - yFinal) > SETTLE_BAND * SETPOINT) lastBad = k;
  const settleT = lastBad < 0 ? 0 : RUN_PID.t[Math.min(n - 1, lastBad + 1)];
  lawEq(`RUN_PID settleT re-derived by hand the way metricsOf does: ${settleT} s`, settleT, METRICS.pid.settleT);
  let nTail = 0;
  let worstTail = 0;
  for (let i = 0; i < n; i++) {
    if (RUN_PID.t[i] >= settleT) {
      nTail++;
      worstTail = Math.max(worstTail, Math.abs(RUN_PID.y[i] - SETPOINT));
    }
  }
  law(`the error settles within the stated band by the shown time: all ${nTail} samples at t ≥ ${settleT} s keep`
    + ` |y − SETPOINT| ≤ ${SETTLE_BAND * SETPOINT} (worst ${worstTail.toFixed(4)})`,
    worstTail <= SETTLE_BAND * SETPOINT);
  law(`the shown settle time is TIGHT: the band is still violated at t = ${RUN_PID.t[lastBad]} s (y = ${RUN_PID.y[lastBad]}) just before it`,
    lastBad >= 0 && Math.abs(RUN_PID.y[lastBad] - SETPOINT) > SETTLE_BAND * SETPOINT);
}

/* ---------- pidStep's units: the controller contract ---------- */
{
  const o = pidStep(0, SETPOINT, CASE_PID, PID_STATE0, DT);
  law("pidStep first tick: d == 0 EXACTLY (documented: no previous error → no kick)",
    o.d === 0);
  law("pidStep first tick: e == setpoint − pose EXACTLY at t = 0 (1 − 0 = 1)",
    o.e === SETPOINT - 0);
  law("pidStep first tick: u/p/i/d all finite and u == p + i + d",
    [o.u, o.p, o.i, o.d].every(Number.isFinite) && Math.abs(o.u - (o.p + o.i + o.d)) <= 1e-9);
  law("pidStep first tick: p == Kp·e and i == Ki·(0 + e·dt) (the forward-Euler integral)",
    Math.abs(o.p - CASE_PID.kp * o.e) <= 1e-9 && Math.abs(o.i - CASE_PID.ki * o.e * DT) <= 1e-9);
  law("pidStep is PURE: the caller's state object is never mutated (st.i still 0, hasPrev still false)",
    PID_STATE0.i === 0 && PID_STATE0.hasPrev === false && PID_STATE0.ePrev === 0);
  const o2 = pidStep(0.1, SETPOINT, CASE_PID, o.next, DT);
  law("pidStep second tick: d == Kd·(e − ePrev)/dt (backward difference, finite, negative — braking)",
    Number.isFinite(o2.d) && Math.abs(o2.d - CASE_PID.kd * ((o2.e - o.next.ePrev) / DT)) <= 1e-9 && o2.d < 0);
  law("pidStep second tick: the returned state carries iAcc and ePrev exactly",
    Math.abs(o2.next.i - (o.next.i + o2.e * DT)) <= 1e-9 && o2.next.ePrev === o2.e && o2.next.hasPrev === true);
  /* the direct plantStep probe: symplectic ORDER (y integrates with the NEW v) */
  const s1 = plantStep({ y: 0, v: 0 }, 1, DT);
  const s2 = plantStep({ y: 1, v: 2 }, 0, DT);
  law("plantStep is the documented form: a = (u − c·v − k·y)/m, v first, y with the NEW v (2 probes ≤ 1e-12)",
    Math.abs(s1.v - 0.05) <= 1e-12 && Math.abs(s1.y - 0.0025) <= 1e-12
    && Math.abs(s2.v - 1.87) <= 1e-12 && Math.abs(s2.y - 1.0935) <= 1e-12 && s2.y !== 1.1);
}
law("the published d series starts at exactly 0 in ALL three runs (the no-kick law leaves the module)",
  RUN_P.d[0] === 0 && RUN_PI.d[0] === 0 && RUN_PID.d[0] === 0);
law("the published e series starts at the full error (e[0] == 1) and PID ends settled (|e[400]| ≤ 0.01)",
  RUN_P.e[0] === 1 && RUN_PI.e[0] === 1 && RUN_PID.e[0] === 1 && Math.abs(RUN_PID.e[NSTEPS]) <= 0.01);

/* ---------- the merged-command law: u == p + i + d at EVERY step.
   The published series are q2-hydrated (the four terms round
   INDEPENDENTLY), so on the 0.01 grid the identity holds to one
   hydration step (measured worst 0.01 — P is exact, i ≡ d ≡ 0
   there); pre-hydration it is BIT-EXACT, pinned below by replaying
   the module's own pidStep/plantStep over the same 401 steps × 3
   gain sets (the 1e-9 law lives there). ---------- */
for (const [nm, r] of [["P", RUN_P], ["PI", RUN_PI], ["PID", RUN_PID]]) {
  let worst = 0;
  for (let i = 0; i < r.u.length; i++) worst = Math.max(worst, Math.abs(r.u[i] - (r.p[i] + r.i[i] + r.d[i])));
  law(`u == p + i + d at EVERY one of the ${r.u.length} published samples of RUN_${nm}`
    + ` (worst ${worst.toFixed(4)} ≤ 0.01 + 1e-9 float slack = one q2 hydration step)`,
    worst <= 0.01 + 1e-9);
}
{
  let worst = 0;
  for (const g of [CASE_P, CASE_PI, CASE_PID]) {
    const plant = { y: PLANT.y0, v: 0 };
    let st = PID_STATE0;
    for (let n = 0; n <= NSTEPS; n++) {
      const out = pidStep(plant.y, SETPOINT, g, st, DT);
      worst = Math.max(worst, Math.abs(out.u - (out.p + out.i + out.d)));
      const nxt = plantStep(plant, out.u, DT);
      plant.y = nxt.y;
      plant.v = nxt.v;
      st = out.next;
    }
  }
  law(`the controller contract at FULL precision, every step × 3 gain sets: |u − (p + i + d)| ≤ 1e-9 (measured ${worst} — bit-exact)`,
    worst <= 1e-9);
}

/* ---------- the step-4 clocks: gainsAt / revealAt / tickIndex ---------- */
lawEq("gainsAt(0) is CASE_P exactly (phase 1 shows P alone)",
  JSON.stringify(gainsAt(0)), JSON.stringify({ kp: 2, ki: 0, kd: 0 }));
lawEq("gainsAt(1) lands EXACTLY on CASE_PID (kp 2 · ki 0.8 · kd 1.5 — the slide ends on the authored knobs)",
  JSON.stringify(gainsAt(1)), JSON.stringify({ kp: 2, ki: 0.8, kd: 1.5 }));
law("gainsAt clamps outside [0,1]: gainsAt(−1) == gainsAt(0), gainsAt(2) == gainsAt(1)",
  JSON.stringify(gainsAt(-1)) === JSON.stringify(gainsAt(0))
  && JSON.stringify(gainsAt(2)) === JSON.stringify(gainsAt(1)));
{
  let kiOk = true;
  let kdOk = true;
  let kpOk = true;
  let prevKi = -1;
  let prevKd = -1;
  for (let k = 0; k <= 200; k++) {
    const t = k / 200;
    const g = gainsAt(t);
    kpOk = kpOk && g.kp === 2;
    if (t >= 0.35 && t <= 0.7) { kiOk = kiOk && g.ki >= prevKi; prevKi = g.ki; }
    if (t >= 0.7) { kdOk = kdOk && g.kd >= prevKd; prevKd = g.kd; }
  }
  law("the Ki ramp is monotone over its window [0.35 → 0.7], ending at CASE_PI.ki = 0.8 (measured end " + prevKi + ")",
    kiOk && prevKi === CASE_PI.ki);
  law("the Kd ramp is monotone over its window [0.7 → 1], ending at CASE_PID.kd = 1.5 (measured end " + prevKd + ")",
    kdOk && prevKd === CASE_PID.kd);
  law("Kp holds at 2 across the whole slider story (only Ki/Kd slide)",
    kpOk);
}
law("REVEAL's three phases are ordered and disjoint in stepT (0→0.3, 0.35→0.65, 0.7→0.98)",
  REVEAL.length === 3
  && REVEAL.every((r) => r.span > 0)
  && REVEAL[0].at + REVEAL[0].span <= REVEAL[1].at
  && REVEAL[1].at + REVEAL[1].span <= REVEAL[2].at
  && REVEAL[2].at + REVEAL[2].span <= 1);
{
  let inRange = true;
  let monotone = true;
  for (let ph = 0; ph < 3; ph++) {
    let prev = -1;
    for (let k = 0; k <= 100; k++) {
      const v = revealAt(ph, k / 100);
      inRange = inRange && v >= 0 && v <= 1;
      monotone = monotone && v >= prev;
      prev = v;
    }
  }
  law("revealAt ∈ [0,1] and is monotone in stepT for all three phases (101-point grid)",
    inRange && monotone);
}
law("revealAt's phase boundaries are exact: (0,0)→0, (0,0.3)→1, (1,0.35)→0, (2,0.7)→0, (2,1)→1",
  revealAt(0, 0) === 0 && revealAt(0, 0.3) === 1
  && revealAt(1, 0.35) === 0 && revealAt(2, 0.7) === 0 && revealAt(2, 1) === 1);
law("tickIndex maps the slider to the series grid: (0,0.5,1) → (0, 200, 400 == NSTEPS)",
  tickIndex(0) === 0 && tickIndex(0.5) === 200 && tickIndex(1) === NSTEPS);
{
  let idxOk = true;
  let prev = -1;
  for (let k = 0; k <= 100; k++) {
    const i = tickIndex(k / 100);
    idxOk = idxOk && Number.isInteger(i) && i >= 0 && i <= NSTEPS && i >= prev;
    prev = i;
  }
  law("tickIndex is integer, in-bounds and monotone over the stepT grid",
    idxOk);
}
lawEq("GAIN_MAX is one honest scale per gain (4/4/4)", JSON.stringify(GAIN_MAX), JSON.stringify({ kp: 4, ki: 4, kd: 4 }));
law("every authored gain fits under GAIN_MAX (the sliders can always reach the authored knobs)",
  [CASE_P, CASE_PI, CASE_PID].every((g) =>
    g.kp <= GAIN_MAX.kp && g.ki <= GAIN_MAX.ki && g.kd <= GAIN_MAX.kd));

/* ============================================================
   B. LOOP TRUTH — the ambient 24 s cycle (the closed lap)
   ============================================================ */

/* ---------- the clock ---------- */
lawEq("DUR = 24 s (the settled hold, the step, the 20 s settle at 1:1, the calm — §6 rhythm)", DUR, 24);
{
  const loopTsx = readFileSync(join(HERE, "../../src/components/animations/ambient/robotics/rb-pid-loop.tsx"), "utf8");
  const durInTsx = Number((loopTsx.match(/export const DUR = (\d+)/) || [])[1]);
  lawEq("the loop tsx declares the SAME DUR (the manifest greps it — lockstep law)", durInTsx, DUR);
  law("the loop tsx consumes the ONE clock verbatim: values={POS}, values={WHEEL_SPIN}, keyTimes={KT} ×2 (translate + rotate)",
    (loopTsx.match(/values=\{POS\}/g) || []).length === 1
    && (loopTsx.match(/values=\{WHEEL_SPIN\}/g) || []).length === 1
    && (loopTsx.match(/keyTimes=\{KT\}/g) || []).length === 2);
  law("the loop tsx drives the record's clip from the samples' reveal strings",
    (loopTsx.match(/values=\{REVEAL_VALUES\}/g) || []).length === 1
    && (loopTsx.match(/keyTimes=\{REVEAL_KEYTIMES\}/g) || []).length === 1);
}
lawEq("28 keyTimes (≥ 13 stops law: hold + snap + 24 sim stops + end)", N, 28);
law("KT_LIST spans [0,1]: starts at 0, ends at 1, strictly increasing",
  KT_LIST[0] === 0 && KT_LIST[N - 1] === 1
  && KT_LIST.every((t, i) => i === 0 || (t > KT_LIST[i - 1] && t >= 0 && t <= 1)));
lawEq("KT string == KT_LIST at SMIL's 4-decimal keyTimes", KT, KT_LIST.map((t) => t.toFixed(4)).join(";"));
law("the clock's authored stops land on their beats: KT_LIST[1] == HOLD_PRE, KT_LIST[SNAP_INDEX] == SNAP_AT,"
  + ` KT_LIST[26] within 5e-5 of RUN_END_AT (measured ${Math.abs(KT_LIST[26] - RUN_END_AT).toExponential(1)})`,
  KT_LIST[1] === HOLD_PRE && KT_LIST[SNAP_INDEX] === SNAP_AT
  && Math.abs(KT_LIST[26] - RUN_END_AT) <= 5e-5);
law("SIM_STOPS: 24 strictly increasing sim times inside (0, T_END], ending exactly at T_END",
  SIM_STOPS.length === 24 && SIM_STOPS.every((t, i) => i === 0 || t > SIM_STOPS[i - 1])
  && SIM_STOPS[0] > 0 && SIM_STOPS[23] === T_END);
law("RUN === RUN_PID and GAINS === CASE_PID by reference (the loop rides the plant's OWN run — one math, zero copies)",
  Object.is(RUN, RUN_PID) && Object.is(GAINS, CASE_PID));

/* ---------- the seam (L4: first frame == last frame) ---------- */
law(`the metres seam is EXACT: Y_M[0] == Y_M[${N - 1}] == METRICS.pid.yFinal (the settled tail IS the seam state)`,
  Y_M[0] === Y_M[N - 1] && Y_M[0] === METRICS.pid.yFinal);
const posFields = POS.split(";");
law("the position seam is exact on the 2-dec px grid: POS first field == POS last field",
  posFields[0] === posFields[N - 1]);
law("the step's snap stop places the cart at y = 0 (Y_M[SNAP_INDEX] == 0 — the teleport)",
  Y_M[SNAP_INDEX] === 0);
law("every published Y_M is finite and inside |y| ≤ 2·SETPOINT (stability on the drawn samples)",
  Y_M.every((y) => Number.isFinite(y) && Math.abs(y) <= 2 * SETPOINT));

/* ---------- the ONE-plant law: the loop's metres ARE the scene's
   run — every KT_LIST stop reads the SAME RUN_PID sample. The
   documented mapping: stop i sits at sim time (KT_LIST[i] − SNAP_AT)
   ·DUR on the 0.05 s grid; before the snap the circular window
   carries the PREVIOUS lap's settled tail, at the snap the cart is
   PLACED at y[0], after T_END the tail holds. ---------- */
{
  let worst = 0;
  let exact = true;
  for (let i = 0; i < N; i++) {
    const simT = (KT_LIST[i] - SNAP_AT) * DUR;
    const j = simT < 0 ? NSTEPS : simT === 0 ? 0 : Math.min(NSTEPS, Math.round(simT / DT));
    worst = Math.max(worst, Math.abs(Y_M[i] - RUN_PID.y[j]));
    exact = exact && Y_M[i] === RUN_PID.y[j];
  }
  law(`ONE plant, not two: all ${N} KT_LIST stops read the SAME RUN_PID sample (exact on the q2 grid, worst Δ ${worst.toExponential(1)} m)`,
    exact);
  law(`the loop-vs-scene series deviation stays under the q2 floor: worst ${worst.toFixed(5)} m ≤ 0.005 m`,
    worst <= 0.005);
}

/* ---------- the screen mapping law ---------- */
/* the stage constants as HARD numbers first (the mapping laws below
   are shape laws recomputed from these imports — this pins the
   constants themselves so an edited px/metre or E_PX cannot slide) */
lawEq("the stage geometry is the documented one: 480 × 270 stage, BX 52, BY 150, 340 px per metre",
  JSON.stringify([STAGE_W, STAGE_H, BX, BY, PX_PER_M]),
  JSON.stringify([480, 270, 52, 150, 340]));
lawEq("the track is the documented 400 px rail (40 → 440) at 20 px per sim second",
  JSON.stringify([TRACK_X0, TRACK_X1, TRACK_W, PX_PER_SEC]),
  JSON.stringify([40, 440, 400, 20]));
lawEq("the trace lane constants are the documented ones: E_PX 16 px per unit error, zero line at y 172",
  JSON.stringify([E_PX, TRACE_MID]),
  JSON.stringify([16, 172]));
lawEq("the band constants are the documented ones: rows P 202 / I 217 / D 232, 12 px rows, ±5 px amplitude",
  JSON.stringify([...BAND_ROWS.map((r) => r.mid), BAND_H, BAND_AMP]),
  JSON.stringify([202, 217, 232, 12, 5]));
law("Y_PX == the documented 1-D mapping per stop: q2(BX + Y_M·PX_PER_M) (exact on the q2 grid, all 28)",
  Y_PX.every((x, i) => x === q2(BX + Y_M[i] * PX_PER_M)));
lawEq("SETPOINT_PX == q2(BX + SETPOINT·PX_PER_M) == 392 (the flag on the rail)",
  SETPOINT_PX, q2(BX + SETPOINT * PX_PER_M));
law("the cart's whole ride stays on the rail: every Y_PX inside [TRACK_X0, TRACK_X1]",
  Y_PX.every((x) => x >= TRACK_X0 && x <= TRACK_X1));
lawEq("POS == f2(Y_PX) + \" \" + f2(CART_TY) per keyTime (the SMIL string IS the mapping)",
  POS, Y_PX.map((x) => `${f2(x)} ${f2(CART_TY)}`).join(";"));
lawEq("CART_TY == q2(BY − WHEEL_R) (the wheels rest ON the rail)",
  CART_TY, q2(BY - WHEEL_R));
lawEq("FLAG_PX/START_PX are derived, never hand-placed: flag == (SETPOINT_PX, BY), start == (BX, BY)",
  JSON.stringify([FLAG_PX, START_PX]),
  JSON.stringify([{ x: SETPOINT_PX, y: BY }, { x: BX, y: BY }]));

/* ---------- the wheel's scan-smil escape A (rotational periodicity) ---------- */
lawEq("WHEEL_R is DERIVED from the travel: SETPOINT·PX_PER_M / (2π·9) — NOT q2 (the 9-rev closure needs the exact radius)",
  WHEEL_R, (SETPOINT * PX_PER_M) / (2 * Math.PI * 9));
const wsFields = WHEEL_SPIN.split(";");
law("WHEEL_SPIN carries exactly one field per keyTime, starting at \"0.00\"",
  wsFields.length === N && wsFields[0] === "0.00");
law(`the scan-smil escape law: the total roll is ${wsFields[N - 1]}° — EXACTLY 9 revolutions,`
  + " ≡ 0 (mod 360) at the 0.01° string precision (the wrap is invisible)",
  parseFloat(wsFields[N - 1]) === 3240 && Math.abs(parseFloat(wsFields[N - 1]) % 360) <= 0.01);
law("the snap is a PLACEMENT, not motion: the wheel's spin field does not move across the snap",
  wsFields[SNAP_INDEX] === wsFields[SNAP_INDEX - 1]);
{
  /* independent recompute of the whole spin string from Y_PX */
  const K = 180 / (Math.PI * ((SETPOINT * PX_PER_M) / (2 * Math.PI * 9)));
  const out = [0];
  for (let i = 1; i < N; i++) {
    const dx = i === SNAP_INDEX ? 0 : Y_PX[i] - Y_PX[i - 1];
    out.push(out[i - 1] + dx * K);
  }
  lawEq("WHEEL_SPIN == the hand recompute (degrees per px of roll × the mapped travel, snap skipped)",
    WHEEL_SPIN, out.map((v) => v.toFixed(2)).join(";"));
}

/* ---------- the error trace: re-derived from the plant's own run ---------- */
law("the trace's time axis: 81 stops, 0 → 20 s at 0.25 s (the 20 px/s axis shares the reveal clock)",
  T_AXIS_STOPS.length === 81 && T_AXIS_STOPS[0] === 0 && T_AXIS_STOPS[80] === 20
  && T_AXIS_STOPS.every((ts, i) => i === 0 || ts > T_AXIS_STOPS[i - 1]));
lawEq("PX_PER_SEC == TRACK_W / T_END == 20 px per sim second (time-exact with the reveal)",
  PX_PER_SEC, TRACK_W / T_END);
{
  const mine = T_AXIS_STOPS.map((ts) => ({
    x: q2(TRACK_X0 + ts * PX_PER_SEC),
    y: q2(TRACE_MID + RUN_PID.e[Math.round(ts / DT)] * E_PX),
  }));
  lawEq("E_PATH == the hand recompute from RUN_PID.e (x on the time axis, y == TRACE_MID + e·E_PX)",
    E_PATH, mine.map((p, i) => `${i === 0 ? "M" : "L"} ${f2(p.x)} ${f2(p.y)}`).join(" "));
}
law(`every E_PATH point sits inside its lane box: x on [TRACK_X0, TRACK_X1], |y − TRACE_MID| ≤ E_PX`
  + ` (measured y range ${Math.min(...E_PTS.map((p) => p.y))}..${Math.max(...E_PTS.map((p) => p.y))})`,
  E_PTS.every((p) => p.x >= TRACK_X0 && p.x <= TRACK_X1
    && p.y >= TRACE_MID - E_PX && p.y <= TRACE_MID + E_PX));
law("the trace is born at full error and dies on its zero line: E_PTS[0] == (40, 188), E_PTS[80] == (440, 172)",
  E_PTS[0].x === TRACK_X0 && E_PTS[0].y === TRACE_MID + E_PX
  && E_PTS[80].x === TRACK_X1 && E_PTS[80].y === TRACE_MID);

/* ---------- the P/I/D sparkline bands ---------- */
{
  const mine = {
    p: q2(Math.max(1e-9, ...T_AXIS_STOPS.map((ts) => Math.abs(RUN_PID.p[Math.round(ts / DT)])))),
    i: q2(Math.max(1e-9, ...T_AXIS_STOPS.map((ts) => Math.abs(RUN_PID.i[Math.round(ts / DT)])))),
    d: q2(Math.max(1e-9, ...T_AXIS_STOPS.map((ts) => Math.abs(RUN_PID.d[Math.round(ts / DT)])))),
  };
  law(`BAND_NORM == the hand recompute of each term's drawn extreme (p ${mine.p}, i ${mine.i}, d ${mine.d})`
    + " — never zero (safeNorm guards a degenerate term)",
    mine.p === BAND_NORM.p && mine.i === BAND_NORM.i && mine.d === BAND_NORM.d
    && BAND_NORM.p > 0 && BAND_NORM.i > 0 && BAND_NORM.d > 0);
}
{
  let okAll = true;
  for (const r of BAND_ROWS) {
    const term = (ts) => (r.id === "p" ? RUN_PID.p : r.id === "i" ? RUN_PID.i : RUN_PID.d)[Math.round(ts / DT)];
    const want = T_AXIS_STOPS.map((ts, k) => {
      const y = q2(r.mid - (term(ts) / BAND_NORM[r.id]) * BAND_AMP);
      return `${k === 0 ? "M" : "L"} ${f2(q2(TRACK_X0 + ts * PX_PER_SEC))} ${f2(y)}`;
    }).join(" ");
    okAll = okAll && BAND_PATHS[r.id] === want;
  }
  law("BAND_PATHS == the hand recompute per row (mid − term/norm·BAND_AMP on the shared time axis)",
    okAll);
}
law("every band curve stays inside its 12 px row (|y − mid| ≤ BAND_AMP): the rows can never collide",
  BAND_ROWS.every((r) => BAND_PATHS[r.id].split(" ")
    .filter((_, i) => i % 3 === 2)
    .every((s) => Math.abs(parseFloat(s) - r.mid) <= BAND_AMP + 1e-9)));
law("the three band rows are disjoint and inside the stage: pitch 15 ≥ BAND_H 12, last row bottom ≤ STAGE_H",
  BAND_ROWS.length === 3
  && BAND_ROWS[1].mid - BAND_ROWS[0].mid >= BAND_H
  && BAND_ROWS[2].mid - BAND_ROWS[1].mid >= BAND_H
  && BAND_ROWS[2].mid + BAND_H / 2 <= STAGE_H);

/* ---------- the record reveal (ONE clip, time-exact, seam-safe) ---------- */
lawEq("REVEAL_VALUES rests at 0 on BOTH cycle ends and holds the full track width through the calm",
  REVEAL_VALUES, `0;0;${TRACK_W};${TRACK_W};0;0`);
lawEq("REVEAL_KEYTIMES == the documented six stops (0, snap, run end, undraw in/out, 1)",
  REVEAL_KEYTIMES,
  [0, SNAP_AT, RUN_END_AT, 0.9, 0.94, 1].map((t) => t.toFixed(4)).join(";"));
law("the clip's full width IS the track: REVEAL_VALUES' peak == TRACK_W == SCENE_SPAN_PX (400)",
  Number(REVEAL_VALUES.split(";")[2]) === TRACK_W && SCENE_SPAN_PX === TRACK_W);

/* ---------- captions + dominance windows ---------- */
law("each caption holds ≥ 2.5 s at full contrast after Timed's 3 % fades (measured holds "
  + CAPS.map(([s, e]) => ((e - s - 0.06) * DUR).toFixed(2)).join(" / ") + " s)",
  CAPS.length === 3 && CAPS.every(([s, e]) => (e - s - 0.06) * DUR >= 2.5));
law("the caption windows are ordered, non-overlapping, inside [0,1], and end before the calm (no caption at the wrap)",
  CAPS.every(([s, e], i) => (i === 0 || s > CAPS[i - 1][1]) && s >= 0 && e <= 1)
  && CAPS[2][1] < UNDRAW_START);
law("the dominance windows live inside the run span (after the snap, before the run ends)",
  Object.values(LIT).every(([s, e]) => s >= SNAP_AT && e <= RUN_END_AT + 5e-5));
law("the relay story: D brakes inside P's window (P+D early), I takes over only after P lets go",
  LIT.d[0] >= LIT.p[0] && LIT.d[1] <= LIT.p[1] && LIT.i[0] > LIT.p[1]);
lawEq("the I window ends WITH the last caption beat (0.69 — the integral finishes as the caption says it)",
  LIT.i[1], CAPS[2][1]);

/* ---------- the fill law (documented in the module header) ---------- */
law(`the fill law: travel ${TRAVEL_SPAN_PX} px = ${(100 * TRAVEL_SPAN_PX / STAGE_W).toFixed(1)} %`
  + `, scene ${SCENE_SPAN_PX} px = ${(100 * SCENE_SPAN_PX / STAGE_W).toFixed(1)} % of the ${STAGE_W} px stage (both ≥ 55 %)`,
  TRAVEL_SPAN_PX === q2(SETPOINT * PX_PER_M) && SCENE_SPAN_PX === TRACK_W
  && TRAVEL_SPAN_PX / STAGE_W >= 0.55 && SCENE_SPAN_PX / STAGE_W >= 0.55);

/* ============================================================
   C. LABEL HYGIENE (bilingual)
   ============================================================ */

/* extract ONLY string literals (comments may legitimately contain
   hyphen-digits, e.g. "(ADR-0015)") */
function stringLiterals(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === "/" && src[i + 1] === "*") {
      i += 2;
      while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++;
      i += 2;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      let body = "";
      i++;
      while (i < src.length && src[i] !== c) {
        if (src[i] === "\\") { body += src[i + 1] ?? ""; i += 2; continue; }
        body += src[i];
        i++;
      }
      i++;
      out.push(body);
      continue;
    }
    i++;
  }
  return out;
}
const sceneLabelSrc = readFileSync(join(HERE, "../../src/components/animations/robotics/rb-pid-scene-labels.ts"), "utf8");
const loopTextsSrc = readFileSync(join(HERE, "../../src/components/animations/ambient/robotics/rb-pid-loop-texts.ts"), "utf8");
const hyphenDigit = (src) => stringLiterals(src).filter((s) => /-\d/.test(s));
lawEq("scene labels: no ASCII hyphen-minus before a digit in ANY string literal (U+2212 law)",
  hyphenDigit(sceneLabelSrc).length, 0);
lawEq("loop texts: no ASCII hyphen-minus before a digit in ANY string literal",
  hyphenDigit(loopTextsSrc).length, 0);
/* the structural mirror: every key in both trees */
const keyMirror = (a, b) => JSON.stringify(Object.keys(a).sort()) === JSON.stringify(Object.keys(b).sort());
law("scene labels: ar and en trees mirror key-for-key",
  keyMirror(RB_PID_SCENE_LABELS.ar, RB_PID_SCENE_LABELS.en));
law("loop texts: ar and en trees mirror key-for-key",
  keyMirror(RB_PID_LOOP_TEXTS.ar, RB_PID_LOOP_TEXTS.en));
law("each label tree knows its own language (the formatters depend on it)",
  RB_PID_SCENE_LABELS.ar.lang === "ar" && RB_PID_SCENE_LABELS.en.lang === "en"
  && RB_PID_LOOP_TEXTS.ar && RB_PID_LOOP_TEXTS.en);
law("loop ARIA labels: non-empty ar and en strings present",
  typeof RB_PID_LOOP_LABELS.ar === "string" && typeof RB_PID_LOOP_LABELS.en === "string"
  && RB_PID_LOOP_LABELS.ar.length > 0 && RB_PID_LOOP_LABELS.en.length > 0);
law("every label string in both trees is non-empty (no blank keys ship)",
  [...Object.values(RB_PID_SCENE_LABELS.ar), ...Object.values(RB_PID_SCENE_LABELS.en),
    ...Object.values(RB_PID_LOOP_TEXTS.ar), ...Object.values(RB_PID_LOOP_TEXTS.en)]
    .every((s) => typeof s !== "string" || s.length > 0));
lawEq("the Latin math token survives translation: legend \"P + I\" is language-neutral (ar == en)",
  RB_PID_SCENE_LABELS.ar.legendPI, RB_PID_SCENE_LABELS.en.legendPI);

/* ============================================================
   D. PLOT GEOMETRY (rb-pid-scene-steps.tsx) — pinned only if the
   framer-motion import resolves in this engine
   ============================================================ */

if (S) {
  /* ---------- the D4 boxes + lanes ---------- */
  lawEq("RACE_BOX is the documented strip-chart box (70, 160, 480 × 240)",
    JSON.stringify(S.RACE_BOX), JSON.stringify({ x: 70, y: 160, w: 480, h: 240 }));
  lawEq("CONTRIB_BOX is the documented contributions box (580, 160, 310 × 240)",
    JSON.stringify(S.CONTRIB_BOX), JSON.stringify({ x: 580, y: 160, w: 310, h: 240 }));
  lawEq("PLOT_INNER is the documented inset (14 / 8 / 10) and TITLE_LANE_H is 14",
    JSON.stringify(S.PLOT_INNER) + "/" + S.TITLE_LANE_H, JSON.stringify({ padX: 14, padTop: 8, padBottom: 10 }) + "/14");
  law("the two plot boxes are disjoint: the race's right edge (550) never reaches the contributions box (x 580)",
    S.RACE_BOX.x + S.RACE_BOX.w <= S.CONTRIB_BOX.x);
  lawEq("innerRect(RACE_BOX) is the exact PLOT_INNER derivation (the S5 pattern)",
    JSON.stringify(S.RACE_INNER),
    JSON.stringify({
      x: S.RACE_BOX.x + S.PLOT_INNER.padX,
      y: S.RACE_BOX.y + S.PLOT_INNER.padTop,
      w: S.RACE_BOX.w - 2 * S.PLOT_INNER.padX,
      h: S.RACE_BOX.h - S.PLOT_INNER.padTop - S.PLOT_INNER.padBottom,
    }));
  {
    const tl = S.titleLane(S.RACE_BOX);
    law("titleLane rides ABOVE its box: y == box.y − TITLE_LANE_H, same x/w, bottom == box top (units live where curves cannot enter)",
      tl.y === S.RACE_BOX.y - S.TITLE_LANE_H && tl.h === S.TITLE_LANE_H
      && tl.x === S.RACE_BOX.x && tl.w === S.RACE_BOX.w
      && tl.y + tl.h === S.RACE_BOX.y);
  }
  law("AXIS_LANE sits below BOTH boxes (y 404 ≥ 400), spanning their union (70 → 890)",
    S.AXIS_LANE.y >= S.RACE_BOX.y + S.RACE_BOX.h && S.AXIS_LANE.y >= S.CONTRIB_BOX.y + S.CONTRIB_BOX.h
    && S.AXIS_LANE.x <= S.RACE_BOX.x && S.AXIS_LANE.x + S.AXIS_LANE.w >= S.CONTRIB_BOX.x + S.CONTRIB_BOX.w);
  law("SLIDER_LANE sits below the axis lane (the slider zone traces cannot enter)",
    S.SLIDER_LANE.y >= S.AXIS_LANE.y + S.AXIS_LANE.h);
  law("the three contribution lanes tile inside CONTRIB_BOX without overlapping (pitch 74 > lane 62)",
    S.CONTRIB_LANES.length === 3
    && S.CONTRIB_LANES.every((l) => l.x >= S.CONTRIB_BOX.x && l.x + l.w <= S.CONTRIB_BOX.x + S.CONTRIB_BOX.w
      && l.y >= S.CONTRIB_BOX.y && l.y + l.h <= S.CONTRIB_BOX.y + S.CONTRIB_BOX.h)
    && S.CONTRIB_LANES.every((l, i) => i === 0 || l.y >= S.CONTRIB_LANES[i - 1].y + S.CONTRIB_LANES[i - 1].h));
  law("laneInner reserves the RIGHT letter pad on every lane: w − 6 − LANE_LABEL_W, inside the lane",
    S.LANE_INNERS.every((inner, i) => {
      const l = S.CONTRIB_LANES[i];
      return inner.w === l.w - 6 - S.LANE_LABEL_W
        && inner.x >= l.x && inner.x + inner.w <= l.x + l.w - S.LANE_LABEL_W
        && inner.y >= l.y && inner.y + inner.h <= l.y + l.h;
    }));

  /* ---------- extents + mappers, re-derived from the runs ---------- */
  {
    let hi = 0;
    for (const r of [RUN_P, RUN_PI, RUN_PID]) for (const v of r.y) if (v > hi) hi = v;
    law(`RACE_EXTENT == the hand derivation: lo 0, hi q2(maxY·1.08) (maxY ${hi.toFixed(2)} → hi ${S.RACE_EXTENT.hi})`
      + " — the setpoint flag fits inside the view",
      S.RACE_EXTENT.lo === 0 && S.RACE_EXTENT.hi === q2(hi * 1.08) && S.RACE_EXTENT.hi >= SETPOINT);
  }
  law("LANE_SERIES are the REAL terms of the authored cases, by reference: P from RUN_P, I from RUN_PI, D from RUN_PID",
    Object.is(S.LANE_SERIES[0], RUN_P.p) && Object.is(S.LANE_SERIES[1], RUN_PI.i)
    && Object.is(S.LANE_SERIES[2], RUN_PID.d));
  law("LANE_EXTENTS == the hand seriesExtent recompute (always spans the honest zero)",
    S.LANE_EXTENTS.every((e, i) => {
      let lo = 0; let hi = 0;
      for (const v of S.LANE_SERIES[i]) { if (v < lo) lo = v; if (v > hi) hi = v; }
      return e.lo === q2(lo * (lo < 0 ? 1.08 : 1)) && e.hi === q2(Math.max(hi, 1e-6) * 1.08)
        && e.lo <= 0 && e.hi >= 0;
    }));
  law("raceX is the time mapping with clamps: (0 → inner left, T_END → inner right, out-of-range clamped)",
    S.raceX(0) === S.RACE_INNER.x && S.raceX(T_END) === S.RACE_INNER.x + S.RACE_INNER.w
      && S.raceX(-1) === S.RACE_INNER.x && S.raceX(99) === S.RACE_INNER.x + S.RACE_INNER.w);
  law("raceY clamps into the race inner box on both sides (the D4 law at the mapper level)",
    S.raceY(0) === S.RACE_INNER.y + S.RACE_INNER.h
      && S.raceY(S.RACE_EXTENT.hi) === S.RACE_INNER.y
      && S.raceY(-1) === S.RACE_INNER.y + S.RACE_INNER.h && S.raceY(99) === S.RACE_INNER.y);
  law("the setpoint line lives strictly inside the race box (raceY(1) between inner top and bottom)",
    S.raceY(SETPOINT) > S.RACE_INNER.y && S.raceY(SETPOINT) < S.RACE_INNER.y + S.RACE_INNER.h);
  law("laneY clamps into its lane inner on both sides (3 lanes)",
    S.LANE_INNERS.every((b, i) =>
      S.laneY(i, 99) === b.y && S.laneY(i, -99) === b.y + b.h
      && S.laneY(i, 0) >= b.y && S.laneY(i, 0) <= b.y + b.h));

  /* ---------- plotPath: the clamp + reveal laws ---------- */
  {
    const adv = S.plotPath([-5, 10, 0], S.RACE_INNER, S.RACE_EXTENT, 1);
    const ys = adv.split(" ").filter((_, i) => i % 3 === 2).map(Number);
    const xs = adv.split(" ").filter((_, i) => i % 3 === 1).map(Number);
    let xsMono = true;
    for (let i = 1; i < xs.length; i++) xsMono = xsMono && xs[i] > xs[i - 1];
    law("plotPath CLAMPS adversarial data into the box (the D4 law): every y of [−5, 10, 0] inside the inner rect, x strictly increasing",
      ys.every((y) => y >= S.RACE_INNER.y - 1e-9 && y <= S.RACE_INNER.y + S.RACE_INNER.h + 1e-9) && xsMono);
  }
  {
    const four = [1, 2, 3, 4];
    const p0 = S.plotPath(four, S.RACE_INNER, S.RACE_EXTENT, 0);
    const p1 = S.plotPath(four, S.RACE_INNER, S.RACE_EXTENT, 1);
    const pMid = S.plotPath(four, S.RACE_INNER, S.RACE_EXTENT, 0.5);
    const pOver = S.plotPath(four, S.RACE_INNER, S.RACE_EXTENT, 5);
    const pts = (s) => s.split(" L").length;
    law("plotPath's upTo reveal law: 0 → 2 points, 0.5 → the first half + 1, 1 → all 4, over-range clamps to n",
      pts(p0) === 2 && pts(pMid) === 3 && pts(p1) === 4 && pts(pOver) === 4);
  }
  {
    const real = S.plotPath(RUN_PID.y, S.RACE_INNER, S.RACE_EXTENT, 1);
    const ys = real.split(" ").filter((_, i) => i % 3 === 2).map(Number);
    law(`plotPath over the REAL PID series: all 401 points inside the race inner rect (measured y range`
      + ` ${Math.min(...ys).toFixed(1)}..${Math.max(...ys).toFixed(1)} in [${S.RACE_INNER.y}, ${S.RACE_INNER.y + S.RACE_INNER.h}])`,
      real.split(" L").length === 401
        && ys.every((y) => y >= S.RACE_INNER.y - 1e-9 && y <= S.RACE_INNER.y + S.RACE_INNER.h + 1e-9));
  }

  /* ---------- the localized number forms ---------- */
  lawEq("fmtNum renders U+2212 for negatives, never an ASCII hyphen: fmtNum(−0.5, en) == −0.5",
    S.fmtNum(-0.5, "en"), `${MINUS}0.5`);
  lawEq("fmtNum in AR: Arabic-Indic digits (fmtNum(2, ar) == ٢)", S.fmtNum(2, "ar"), "\u0662");
  lawEq("fmtNum rounds to one decimal and drops the trailing .0 (2.05 → 2.1, 3.96 → 4, 0 → 0)",
    JSON.stringify([S.fmtNum(2.05, "en"), S.fmtNum(3.96, "en"), S.fmtNum(0, "en")]),
    JSON.stringify(["2.1", "4", "0"]));
  lawEq("fmtPct renders the signed integer percent with U+2212 (−12.4 → −12 %)",
    S.fmtPct(-12.4, "en"), `${MINUS}12%`);
  lawEq("fmtPct in AR: Arabic-Indic digits + the % (100 → ١٠٠%)", S.fmtPct(100, "ar"), "\u0661\u0660\u0660%");
  lawEq("fmtPct rounds to integers (33.3 → 33 %)", S.fmtPct(33.3, "en"), "33%");
} else {
  console.log(`— tsx group D SKIPPED: rb-pid-scene-steps.tsx did not import (${String(tsxErr).slice(0, 120)})`);
}

/* ---------- the verdict ---------- */
const fails = failures();
console.log(fails === 0 ? `${total} assertions green` : `${total} assertions, ${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
