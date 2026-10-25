#!/usr/bin/env node
/* ============================================================
   D11 — the rb-actuators ambient loop's sample GENERATOR.

   Runs the REAL signal mappings (src/lib/actuators/signals.ts —
   the same pure module the guided scene and the CI law run:
   pwmHigh · dutyToOmega · pulseToAngleDeg · stepsToAngleDeg ·
   scopeSamples) and emits the pure-data clock module the loop
   component renders:

     src/components/animations/ambient/robotics/rb-actuators-loop-samples.ts

   Run:   bun scripts/d11-loop-samples.mjs
   Verify the release invariant by running it TWICE and diffing —
   the output must be byte-identical (every input is authored,
   there is no stochastic source at all).

   Timeline law (task 11-b, per DIRECTOR §5 Loop + §6 L1–L6):
     · DUR = 24 s (L6: within 20–40 s), ONE clock, three
       signal→motion pairs side by side (DC | SERVO | STEPPER,
       140 px panels spanning 440 px of the 480 stage — L2):
       DC      0–24 s  the PWM duty ramps 0→1→0 (13 samples, every
                       2 s, linear); the wheel's angle is the
                       TRAPEZOID integral of dutyToOmega:
                       angle[k+1] = angle[k] + 0.5·(ωk+ωk+1)·Δt
                       (honest integration — SMIL linear through
                       those keyTimes IS the piecewise-linear
                       angle). The scope draws a static sample
                       wave (the 2 ms carrier at duty 0.6) plus a
                       moving duty bar (width = duty·100).
       SERVO   0–24 s  the pulse width steps 500→1500→2500→1500→500 µs
                       (5 holds of 4.8 s, discrete); the arm turns to
                       pulseToAngleDeg(us) — 0→90→180→90→0° — with the
                       servo's real 0.2 s linear settle AFTER each
                       command step; the scope shows the 20 ms frame
                       with the pulse bar (width = us/20000·100)
                       stepping discretely, µs ticks at 500/1500/2500.
       STEPPER 0–24 s  5 pulses (at the 4.8 s window centres
                       2.4/7.2/12/16.8/21.6 s); each advances the
                       ×40-magnified dial by STEP_DEG·40 = 72° (the
                       magnification is stated on the panel); 5
                       pulses = 360° = one full dial turn per loop
                       (discrete snaps — the contrast with the
                       servo's settle IS the lesson); the scope's 5
                       counted-pulse slots light at each pulse and
                       clear at 23.6 s (the reset beat, 400 ms
                       before the seam).
     · L4 seam, asserted below (construction, not hope):
       - the wheel's end angle == its start angle MOD 360: the
         duty curve is the symmetric 0→1→0 triangle, whose
         trapezoid integral the generator lands on EXACTLY
         23 full turns (8280°, integer degrees) by the documented
         tyre gearing scale GEAR = 23π/72 ≈ 1.0036 — the minimal
         rational-degree factor; the SHAFT mapping stays
         dutyToOmega, the scale is the N20 gearbox to the tyre;
       - the servo arm ends at its start width/angle (0°, and the
         pulse bar ends at the 500 µs width it started at);
       - the dial's end angle ≡ its start angle MOD 360
         (360 ≡ 0 — scan-smil's rotational-periodicity escape);
       - the counted slots end unlit == the first frame.
     · Captions: ONE centred slot, one per 8 s third, each ≥ 2.5 s
       FULL contrast after Timed's 2×3 % fades (measured below, L3).

   No user-visible text lives here (the texts law): this script
   prints diagnostics only, the emitted module carries numbers.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  pwmHigh, dutyToOmega, pulseToAngleDeg, stepsToAngleDeg, scopeSamples,
  PWM_PERIOD_MS, SERVO_FRAME_MS, SERVO_MIN_US, SERVO_MAX_US, OMEGA_MAX, STEP_DEG,
} from "../src/lib/actuators/signals.ts";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");
const OUT = path.join(REPO, "src/components/animations/ambient/robotics/rb-actuators-loop-samples.ts");

/* ---------- the clock ---------- */
const DUR = 24; /* L6: stated period, inside 20–40 s */
const DT = 2; /* the duty ramp's sample step (13 samples over 24 s) */
const ND = DUR / DT + 1; /* 13 duty/omega/angle samples */

/* ---------- stage geometry (480×270, three 140 px panels) ---------- */
const CARD_XS = [20, 170, 320];
const PANEL_W = 140;
const CARD_Y = 44;
const CARD_H = 178;
const ICON_CY = 106;
const SCOPE_Y = 158;
const SCOPE_H = 50;
const BOX_INSET = 12; /* the 116 px scope box inset inside the 140 px panel */
const SCOPE_IN_PAD = 8;
const SCOPE_IN_W = 100; /* inner trace width inside each 116 px box */
const WAVE_Y_HI = SCOPE_Y + 12;
const WAVE_Y_LO = SCOPE_Y + 36;
const DUTY_BAR_Y = SCOPE_Y + 41;
const DUTY_BAR_H = 6;
const PULSE_TRACK_Y = SCOPE_Y + 14;
const PULSE_TRACK_H = 18;
const SLOT_Y = SCOPE_Y + 14;
const SLOT_H = 16;
const SLOT_W = 16;
const SLOT_GAP = 5;
const MAG = 40; /* the stated dial magnification: 1.8° × 40 = 72° */

const f2 = (v) => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? 0 : r; };
const f4 = (v) => Number(v.toFixed(4));
const kt4 = (v) => v.toFixed(4);
const q2 = (v) => Math.round(v * 100) / 100; /* the signals' quantizer, for the truth checks */

/* ---------- DC: the duty triangle → trapezoid-integrated wheel ---------- */
const duty = [];
for (let k = 0; k < ND; k++) duty.push(f4(k <= 6 ? k / 6 : (12 - k) / 6));
const omega = duty.map((d) => dutyToOmega(d)); /* the REAL mapping */
/* tyre gearing: the shaft's dutyToOmega stays untouched; the wheel the
   loop draws reads the geared tyre. The scale is the minimal
   rational-degree factor that closes the symmetric ramp's trapezoid
   integral on a whole number of turns — the L4 seam by construction:
   DEG_PER_SUM = 57.5 °/rad  ⇔  GEAR = 23π/72 ≈ 1.0036 (× the shaft ω). */
const DEG_PER_SUM = (23 * 180) / 72; /* 57.5 — EXACT rational, integer angles */
const GEAR = (DEG_PER_SUM / 180) * Math.PI; /* ≈ 1.0036, documentation */
const angleDeg = [0];
for (let k = 0; k < ND - 1; k++)
  angleDeg.push(angleDeg[k] + 0.5 * (omega[k] + omega[k + 1]) * DT * DEG_PER_SUM);
const WHEEL_TURNS = angleDeg[ND - 1] / 360;

const WHEEL_CX = CARD_XS[0] + PANEL_W / 2;
const WHEEL_ROT = angleDeg.map((a) => `${a} ${WHEEL_CX} ${ICON_CY}`).join(";");
const DUTY_KT = Array.from({ length: ND }, (_, i) => kt4(i / (ND - 1))).join(";");
const DUTY_BAR_W = duty.map((d) => f2(d * SCOPE_IN_W)).join(";");

/* the static sample wave: the REAL 2 ms carrier at duty 0.6 (the
   content's worked example), 3 periods, sampled by scopeSamples */
const WAVE_N = 49;
const WAVE_DUTY = 0.6;
const waveSamples = scopeSamples((tMs) => pwmHigh(WAVE_DUTY, tMs), 3 * PWM_PERIOD_MS, WAVE_N);
const waveX0 = WHEEL_CX - PANEL_W / 2 + BOX_INSET + SCOPE_IN_PAD;
const PWM_WAVE_PTS = waveSamples
  .map((v, i) => `${f2(waveX0 + (i / (WAVE_N - 1)) * SCOPE_IN_W)},${v ? WAVE_Y_HI : WAVE_Y_LO}`)
  .join(" ");

/* ---------- SERVO: 5 pulse-width steps, 0.2 s settle each ---------- */
const HOLD = 4.8; /* 5 holds tile the 24 s loop exactly */
const SETTLE = 0.2; /* the servo's real slewing time after a command step */
const SERVO_US = [500, 1500, 2500, 1500, 500];
const SERVO_ANGLES = SERVO_US.map((us) => pulseToAngleDeg(us)); /* 0/90/180/90/0 */
const SV_CX = CARD_XS[1] + PANEL_W / 2;

const armKt = ["0.0000"];
const armV = [`${SERVO_ANGLES[0]} ${SV_CX} ${ICON_CY}`];
for (let s = 1; s < 5; s++) {
  const b = (s * HOLD) / DUR;
  armKt.push(kt4(b), kt4(b + SETTLE / DUR));
  armV.push(`${SERVO_ANGLES[s - 1]} ${SV_CX} ${ICON_CY}`, `${SERVO_ANGLES[s]} ${SV_CX} ${ICON_CY}`);
}
armKt.push("1.0000");
armV.push(`${SERVO_ANGLES[4]} ${SV_CX} ${ICON_CY}`);
const ARM_ROT = armV.join(";");
const ARM_KT = armKt.join(";");

/* the 20 ms frame scope: pulse bar width = us/20000·inner, discrete */
const pulseW = (us) => f2((us / 1000 / SERVO_FRAME_MS) * SCOPE_IN_W);
const PULSE_W = [pulseW(500), pulseW(1500), pulseW(2500), pulseW(1500), pulseW(500), pulseW(500)].join(";");
const PULSE_KT = "0.0000;0.2000;0.4000;0.6000;0.8000;1.0000";
const PULSE_W0 = pulseW(500);
const FRAME_TICKS = [0.5, 1.5, 2.5].map((ms) => f2((ms / SERVO_FRAME_MS) * SCOPE_IN_W));

/* ---------- STEPPER: 5 counted pulses, ×40 dial ---------- */
const PULSE_MS = [0, 1, 2, 3, 4].map((i) => f2((i + 0.5) * HOLD)); /* window centres: 2.4/7.2/12/16.8/21.6 */
const DIAL_STEP_DEG = STEP_DEG * MAG; /* 72° — stated on the panel */
const ST_CX = CARD_XS[2] + PANEL_W / 2;
const dialV = [0];
for (let p = 1; p <= 5; p++) dialV.push(p * DIAL_STEP_DEG);
dialV.push(5 * DIAL_STEP_DEG); /* hold the full turn to the wrap */
const DIAL_ROT = dialV.map((a) => `${a} ${ST_CX} ${ICON_CY}`).join(";");
const DIAL_KT = `0.0000;${PULSE_MS.map((t) => kt4(t / DUR)).join(";")};1.0000`;

/* the counted-pulse slots: slot p lights (discrete) at its pulse and
   the whole count clears at 23.6 s — the reset beat 400 ms before
   the seam, so the wrap lands on the empty counter (L4) */
const CLEAR_KT = kt4((DUR - 0.4) / DUR); /* 0.9833 */
const SLOTS = Array.from({ length: 5 }, (_, p) => ({
  x: f2(p * (SLOT_W + SLOT_GAP)),
  w: SLOT_W,
  op: "0;1;0;0",
  kt: `0.0000;${kt4(PULSE_MS[p] / DUR)};${CLEAR_KT};1.0000`,
}));

/* ---------- captions: ONE centred slot, one per 8 s third ---------- */
const capFrac = (s) => Number((s / DUR).toFixed(4));
const CAP_DC = [0, capFrac(8)];
const CAP_SERVO = [capFrac(8), capFrac(16)];
const CAP_STEPPER = [capFrac(16), 1];

/* ---------- the seam & law checks (generator = the assertor) ---------- */
const problems = [];
const notes = [];

function checkKt(name, ktStr, nVals) {
  const parts = ktStr.split(";");
  if (parts.length !== nVals) problems.push(`${name}: ${parts.length} keyTimes vs ${nVals} values`);
  if (Number(parts[0]) !== 0 || Number(parts[parts.length - 1]) !== 1) problems.push(`${name}: span`);
  for (let i = 1; i < parts.length; i++)
    if (!(Number(parts[i]) > Number(parts[i - 1]))) problems.push(`${name}: mono @${i}`);
}
function checkSeam(name, vStr) {
  const parts = vStr.split(";");
  if (parts[0] !== parts[parts.length - 1]) problems.push(`${name}: seam (${parts[0]} → ${parts[parts.length - 1]})`);
}

if (DUR < 20 || DUR > 40) problems.push(`period ${DUR} outside 20–40 (L6)`);

/* DC truth: the REAL signals, honest integration, exact seam */
if (duty[0] !== 0 || duty[6] !== 1 || duty[12] !== 0) problems.push("duty ramp ≠ symmetric 0→1→0");
if (omega.some((w, k) => w !== q2(12 * duty[k]))) problems.push("ω ≠ dutyToOmega(duty)");
if (!omega.every((w) => Number.isInteger(w))) problems.push("ω samples not integers");
if (Math.max(...omega) !== OMEGA_MAX) problems.push(`peak ω ≠ OMEGA_MAX (${OMEGA_MAX})`);
if (!angleDeg.every((a) => Number.isInteger(a))) problems.push("wheel angles not integer degrees");
if (angleDeg[ND - 1] % 360 !== 0) problems.push(`wheel end angle ${angleDeg[ND - 1]} not ≡ 0 mod 360 (L4)`);
if (WHEEL_TURNS !== 23) problems.push(`wheel turns ${WHEEL_TURNS} ≠ 23 (gearing drifted)`);
checkKt("DUTY_KT", DUTY_KT, ND);
/* the wheel's seam is ROTATIONAL (scan-smil escape A): end ≡ start mod 360 */
const wheelDegs = WHEEL_ROT.split(";").map((s) => s.split(" ")[0]);
if ((Number(wheelDegs[wheelDegs.length - 1]) - Number(wheelDegs[0])) % 360 !== 0)
  problems.push("WHEEL_ROT rotational seam broken");
checkSeam("DUTY_BAR_W", DUTY_BAR_W);
notes.push(`DC: duty ${duty[0]}→${duty[6]}→${duty[12]} (13 samples/2 s) · ω = dutyToOmega (0→${OMEGA_MAX}→0 rad/s at the shaft) · tyre gearing 23π/72 ≈ 1.0036 → trapezoid integral ${angleDeg[ND - 1]}° = ${WHEEL_TURNS} exact turns (L4 seam)`);

/* SERVO truth */
if (JSON.stringify(SERVO_ANGLES) !== JSON.stringify([0, 90, 180, 90, 0]))
  problems.push(`servo angles ${SERVO_ANGLES} ≠ [0,90,180,90,0]`);
if (SERVO_US[0] !== SERVO_MIN_US || SERVO_US[2] !== SERVO_MAX_US) problems.push("servo window ≠ 500–2500 µs");
checkKt("ARM_KT", ARM_KT, armV.length);
checkSeam("ARM_ROT", ARM_ROT.split(";").map((s) => s.split(" ")[0]).join(";"));
checkKt("PULSE_KT", PULSE_KT, 6);
checkSeam("PULSE_W", PULSE_W);
notes.push(`SERVO: width steps 500→1500→2500→1500→500 µs (5 × ${HOLD} s holds, discrete) · arm ${SERVO_ANGLES.join("→")}° with the ${SETTLE} s linear settle · pulse bar ${PULSE_W.split(";").slice(0, 3).join("/")} px of the ${SERVO_FRAME_MS} ms frame (µs ticks at ${FRAME_TICKS.join("/")})`);

/* STEPPER truth */
if (DIAL_STEP_DEG !== STEP_DEG * MAG) problems.push("dial step ≠ STEP_DEG × MAG");
if (stepsToAngleDeg(200) !== 360) problems.push("200 pulses ≠ 360° (the module's own law broke)");
if ((5 * DIAL_STEP_DEG) % 360 !== 0) problems.push("5 dial steps not a full turn");
checkKt("DIAL_KT", DIAL_KT, dialV.length);
/* the dial's seam is ROTATIONAL (360° ≡ 0 — scan-smil escape A) */
const dialDegs = DIAL_ROT.split(";").map((s) => s.split(" ")[0]);
if ((Number(dialDegs[dialDegs.length - 1]) - Number(dialDegs[0])) % 360 !== 0)
  problems.push("DIAL_ROT rotational seam broken");
for (const s of SLOTS) {
  checkKt(`slot@${s.x}`, s.kt, 4);
  checkSeam(`slot@${s.x}`, s.op);
  if (!(Number(s.kt.split(";")[1]) < Number(s.kt.split(";")[2]))) problems.push(`slot@${s.x}: pulse after the clear`);
}
notes.push(`STEPPER: ${MAG}× dial — pulses at ${PULSE_MS.join("/")} s, ${DIAL_STEP_DEG}° snaps, 5 pulses = 360° = one turn per loop (discrete) · 5 counted slots light in order, clear at ${(DUR - 0.4).toFixed(1)} s (the reset beat)`);

/* captions: full-contrast plateau (window − 2 × 3 % fades, L3) */
const plateau = (w) => (w[1] - w[0]) * DUR - 2 * 0.03 * DUR;
for (const [name, w] of [["DC", CAP_DC], ["SERVO", CAP_SERVO], ["STEPPER", CAP_STEPPER]]) {
  const p = plateau(w);
  notes.push(`caption ${name}: ${((w[1] - w[0]) * DUR).toFixed(2)} s window → ${p.toFixed(2)} s full contrast (L3 needs ≥ 2.5)`);
  if (p < 2.5) problems.push(`caption ${name} plateau ${p.toFixed(2)} s < 2.5`);
}

/* L2: the three-panel stage fills the 480 px stage */
const fill = (3 * PANEL_W + 2 * 10) / 480;
if (fill < 0.55) problems.push(`L2 panel span ${(fill * 100).toFixed(1)}% < 55%`);
notes.push(`L2: the three panels span ${(3 * PANEL_W + 2 * 10).toFixed(0)} px = ${(fill * 100).toFixed(1)}% of the 480 stage (≥ 55%)`);

if (problems.length) {
  console.error("✗ d11-loop-samples: the loop violates the loop laws — NOT emitted:");
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}

/* ---------- emit ---------- */
const q = (v) => JSON.stringify(v);
const lines = [];
lines.push("/* ============================================================");
lines.push("   Rb-actuators loop samples — GENERATED by");
lines.push("   scripts/d11-loop-samples.mjs (bun scripts/d11-loop-samples.mjs).");
lines.push("   DO NOT HAND-TUNE — regenerate instead; run it twice and diff:");
lines.push("   the output is byte-identical by construction (every input is");
lines.push("   authored — no stochastic source at all).");
lines.push("");
lines.push("   Provenance (L5 — the real signals, seeded): every number below");
lines.push("   is computed from src/lib/actuators/signals.ts — the SAME pure");
lines.push("   module the guided scene and the CI law run: dutyToOmega for the");
lines.push("   wheel, pulseToAngleDeg for the arm, STEP_DEG for the dial,");
lines.push("   pwmHigh + scopeSamples for the static carrier wave. Nothing is");
lines.push("   hand-animated.");
lines.push("");
lines.push("   The clock (L1/L5 — ONE clock, §6): DUR = 24 s. THREE panels");
lines.push("   side by side (DC | SERVO | STEPPER, 140 px each):");
lines.push("   · DC — the duty ramps 0→1→0 (13 linear samples, every 2 s); the");
lines.push("     wheel angle is the TRAPEZOID integral of dutyToOmega");
lines.push("     (angle[k+1] = angle[k] + 0.5·(ωk+ωk+1)·2 s, honest) — the");
lines.push("     geared tyre (23π/72 ≈ 1.0036, the minimal rational-degree");
lines.push("     factor) closes it on EXACTLY 23 turns so the seam wraps; the");
lines.push("     scope holds a static sample wave (the 2 ms carrier at duty");
lines.push("     0.6) plus the moving duty bar.");
lines.push("   · SERVO — the pulse width steps 500→1500→2500→1500→500 µs");
lines.push("     (5 holds of 4.8 s, discrete); the arm turns to");
lines.push("     pulseToAngleDeg(us) = 0→90→180→90→0° with the servo's real");
lines.push("     0.2 s linear settle after each command step; the scope shows");
lines.push("     the 20 ms frame with the pulse bar stepping discretely");
lines.push("     (width = us/20000·inner) over µs ticks at 500/1500/2500.");
lines.push("   · STEPPER — 5 pulses at the window centres 2.4/7.2/12/16.8/");
lines.push("     21.6 s; the ×40 dial snaps 72° per pulse (STEP_DEG × 40,");
lines.push("     discrete — the contrast with the servo's settle IS the");
lines.push("     lesson); 5 pulses = 360° = one full dial turn per loop; the");
lines.push("     scope's 5 counted slots light in order and clear at 23.6 s");
lines.push("     (the reset beat, 400 ms before the seam).");
lines.push("");
lines.push("   L4 seam, asserted at generation (construction, not hope): the");
lines.push("   wheel's end angle == its start angle MOD 360 (8280° = 23 exact");
lines.push("   turns, integer degrees); the arm and the pulse bar end at their");
lines.push("   start values; the dial ends at 360° ≡ 0 (the rotational-");
lines.push("   periodicity escape) and the counted slots end unlit == frame 1.");
lines.push("");
lines.push("   Captions CAP_DC/CAP_SERVO/CAP_STEPPER — ONE centred slot, one");
lines.push("   per 8 s third (each holds ≥ 2.5 s FULL contrast after Timed's");
lines.push("   3 % fades, L3 — measured at generation). No user-visible text");
lines.push("   lives in this module (the texts law).");
lines.push("   ============================================================ */");
lines.push("");
lines.push(`export const DUR = ${DUR};`);
lines.push("");
lines.push("/* stage geometry: three 140 px panels (DC | SERVO | STEPPER) */");
lines.push(`export const CARD_XS: Array<number> = [${CARD_XS.join(", ")}];`);
lines.push(`export const PANEL_W = ${PANEL_W};`);
lines.push(`export const CARD_Y = ${CARD_Y};`);
lines.push(`export const CARD_H = ${CARD_H};`);
lines.push(`export const ICON_CY = ${ICON_CY};`);
lines.push(`export const SCOPE_Y = ${SCOPE_Y};`);
lines.push(`export const SCOPE_H = ${SCOPE_H};`);
lines.push(`export const BOX_INSET = ${BOX_INSET};`);
lines.push(`export const SCOPE_IN_PAD = ${SCOPE_IN_PAD};`);
lines.push(`export const SCOPE_IN_W = ${SCOPE_IN_W};`);
lines.push("");
lines.push("/* DC — the duty triangle, the REAL ω, and the trapezoid-integrated");
lines.push("   wheel angles (all integer degrees, 23 exact turns) */");
lines.push(`export const DUTY: Array<number> = [${duty.join(", ")}];`);
lines.push(`export const OMEGA: Array<number> = [${omega.join(", ")}];`);
lines.push(`export const ANGLE: Array<number> = [${angleDeg.map((a) => `${a}`).join(", ")}];`);
lines.push(`export const WHEEL_TURNS = ${WHEEL_TURNS};`);
lines.push(`export const GEAR = ${Number(GEAR.toFixed(6))}; /* 23π/72 — the tyre gearing */`);
lines.push(`export const DUTY_KT = ${q(DUTY_KT)};`);
lines.push(`export const WHEEL_ROT = ${q(WHEEL_ROT)};`);
lines.push(`export const DUTY_BAR_W = ${q(DUTY_BAR_W)};`);
lines.push(`export const WAVE_Y_HI = ${WAVE_Y_HI};`);
lines.push(`export const WAVE_Y_LO = ${WAVE_Y_LO};`);
lines.push(`export const DUTY_BAR_Y = ${DUTY_BAR_Y};`);
lines.push(`export const DUTY_BAR_H = ${DUTY_BAR_H};`);
lines.push(`export const PWM_WAVE_PTS = ${q(PWM_WAVE_PTS)}; /* static sample wave: 2 ms carrier @ duty ${WAVE_DUTY} */`);
lines.push("");
lines.push("/* SERVO — 5 holds of 4.8 s, the arm's 0.2 s settle, the frame bar */");
lines.push(`export const SERVO_US: Array<number> = [${SERVO_US.join(", ")}];`);
lines.push(`export const SERVO_ANGLES: Array<number> = [${SERVO_ANGLES.join(", ")}];`);
lines.push(`export const ARM_ROT = ${q(ARM_ROT)};`);
lines.push(`export const ARM_KT = ${q(ARM_KT)};`);
lines.push(`export const PULSE_W = ${q(PULSE_W)};`);
lines.push(`export const PULSE_KT = ${q(PULSE_KT)};`);
lines.push(`export const PULSE_W0 = ${PULSE_W0}; /* the no-SMIL first frame */`);
lines.push(`export const FRAME_TICKS: Array<number> = [${FRAME_TICKS.join(", ")}];`);
lines.push(`export const PULSE_TRACK_Y = ${PULSE_TRACK_Y};`);
lines.push(`export const PULSE_TRACK_H = ${PULSE_TRACK_H};`);
lines.push("");
lines.push("/* STEPPER — 5 counted pulses, the ×40 dial, the count slots */");
lines.push(`export const MAG = ${MAG};`);
lines.push(`export const DIAL_STEP_DEG = ${DIAL_STEP_DEG};`);
lines.push(`export const PULSE_MS: Array<number> = [${PULSE_MS.join(", ")}];`);
lines.push(`export const DIAL_ROT = ${q(DIAL_ROT)};`);
lines.push(`export const DIAL_KT = ${q(DIAL_KT)};`);
lines.push("/* the counted-pulse slots: x/w relative to the scope's inner left */");
lines.push("export const SLOTS: Array<{ x: number; w: number; op: string; kt: string }> = [");
for (const s of SLOTS) lines.push(`  { x: ${s.x}, w: ${s.w}, op: ${q(s.op)}, kt: ${q(s.kt)} },`);
lines.push("];");
lines.push(`export const SLOT_Y = ${SLOT_Y};`);
lines.push(`export const SLOT_H = ${SLOT_H};`);
lines.push("");
lines.push("/* caption windows (loop fractions) — ONE centred slot */");
lines.push(`export const CAP_DC: [number, number] = [${CAP_DC[0]}, ${CAP_DC[1]}];`);
lines.push(`export const CAP_SERVO: [number, number] = [${CAP_SERVO[0]}, ${CAP_SERVO[1]}];`);
lines.push(`export const CAP_STEPPER: [number, number] = [${CAP_STEPPER[0]}, ${CAP_STEPPER[1]}];`);
lines.push("");

fs.writeFileSync(OUT, lines.join("\n"), "utf8");
const bytes = Buffer.byteLength(lines.join("\n"), "utf8");

/* ---------- the summary ---------- */
console.log("d11-loop-samples: emitted", path.relative(REPO, OUT));
console.log(`  clock ${DUR} s · duty 13 samples · servo 5 holds · stepper 5 pulses · bytes ${bytes}`);
console.log(`  SEAM wheel: ${angleDeg[ND - 1]}° = ${WHEEL_TURNS} exact turns (≡ 0 mod 360, gearing 23π/72 ≈ 1.0036)`);
console.log(`  SEAM servo: arm ${SERVO_ANGLES[0]}°→…→${SERVO_ANGLES[4]}°, pulse bar ${PULSE_W.split(";")[0]} px →…→${PULSE_W.split(";").slice(-1)[0]} px`);
console.log(`  SEAM stepper: dial ${dialV[dialV.length - 1]}° ≡ 0 mod 360 · slots clear at 23.6 s → empty counter at the wrap`);
console.log(`  captions full-contrast plateaus (s): DC ${plateau(CAP_DC).toFixed(2)} · SERVO ${plateau(CAP_SERVO).toFixed(2)} · STEPPER ${plateau(CAP_STEPPER).toFixed(2)}`);
for (const n of notes) console.log("  · " + n);
console.log("  ✓ all loop laws checked at generation");
