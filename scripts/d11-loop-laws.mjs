/* ============================================================
   D11 loop LAWS — the assertor half of the rb-actuators sample
   generator (scripts/d11-loop-samples.mjs). Runs every loop law
   over the computed clock (scripts/d11-loop-clock.mjs) BEFORE
   anything is emitted: the generator is the assertor, so a
   broken clock can never reach the loop module.

   Checked here: the L6 20–40 s period; the DC truth (the real
   dutyToOmega mapping, honest trapezoid integration, integer
   degrees, the 23-turn rotational seam); the SERVO truth (the
   500–2500 µs window, the 0/90/180/90/0° sweep, the discrete
   frame bar); the STEPPER truth (the ×40 dial, the module's own
   200-pulse law, the counted slots); the caption plateaus (L3)
   and the L2 stage fill. problems[] blocks the emit; notes[]
   feed the summary.
   ============================================================ */

import {
  DUR, duty, omega, angleDeg, WHEEL_TURNS, WHEEL_ROT, DUTY_KT, DUTY_BAR_W,
  SERVO_US, SERVO_ANGLES, ARM_ROT, ARM_KT, PULSE_W, PULSE_KT, FRAME_TICKS,
  HOLD, SETTLE, PULSE_MS, DIAL_STEP_DEG, DIAL_ROT, DIAL_KT, SLOTS,
  CAP_DC, CAP_SERVO, CAP_STEPPER, PANEL_W, MAG,
} from "./d11-loop-clock.mjs";
import {
  stepsToAngleDeg, OMEGA_MAX, SERVO_FRAME_MS, SERVO_MIN_US, SERVO_MAX_US,
} from "../src/lib/actuators/signals.ts";

export const problems = [];
export const notes = [];
const q2 = (v) => Math.round(v * 100) / 100; /* the signals' quantizer, for the truth checks */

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
if (angleDeg[angleDeg.length - 1] % 360 !== 0) {
  problems.push(`wheel end angle ${angleDeg[angleDeg.length - 1]} not ≡ 0 mod 360 (L4)`);
}
if (WHEEL_TURNS !== 23) problems.push(`wheel turns ${WHEEL_TURNS} ≠ 23 (gearing drifted)`);
checkKt("DUTY_KT", DUTY_KT, duty.length);
/* the wheel's seam is ROTATIONAL (scan-smil escape A): end ≡ start mod 360 */
const wheelDegs = WHEEL_ROT.split(";").map((s) => s.split(" ")[0]);
if ((Number(wheelDegs[wheelDegs.length - 1]) - Number(wheelDegs[0])) % 360 !== 0)
  problems.push("WHEEL_ROT rotational seam broken");
checkSeam("DUTY_BAR_W", DUTY_BAR_W);
notes.push(
  `DC: duty ${duty[0]}→${duty[6]}→${duty[12]} (13 samples/2 s) · ` +
  `ω = dutyToOmega (0→${OMEGA_MAX}→0 rad/s at the shaft) · ` +
  `tyre gearing 23π/72 ≈ 1.0036 → trapezoid integral ` +
  `${angleDeg[angleDeg.length - 1]}° = ${WHEEL_TURNS} exact turns (L4 seam)`,
);

/* SERVO truth */
if (JSON.stringify(SERVO_ANGLES) !== JSON.stringify([0, 90, 180, 90, 0]))
  problems.push(`servo angles ${SERVO_ANGLES} ≠ [0,90,180,90,0]`);
if (SERVO_US[0] !== SERVO_MIN_US || SERVO_US[2] !== SERVO_MAX_US) problems.push("servo window ≠ 500–2500 µs");
checkKt("ARM_KT", ARM_KT, ARM_ROT.split(";").length);
checkSeam("ARM_ROT", ARM_ROT.split(";").map((s) => s.split(" ")[0]).join(";"));
checkKt("PULSE_KT", PULSE_KT, 6);
checkSeam("PULSE_W", PULSE_W);
notes.push(
  `SERVO: width steps 500→1500→2500→1500→500 µs (5 × ${HOLD} s holds, discrete) · ` +
  `arm ${SERVO_ANGLES.join("→")}° with the ${SETTLE} s linear settle · pulse bar ` +
  `${PULSE_W.split(";").slice(0, 3).join("/")} px of the ${SERVO_FRAME_MS} ms frame ` +
  `(µs ticks at ${FRAME_TICKS.join("/")})`,
);

/* STEPPER truth */
if (DIAL_STEP_DEG !== 1.8 * MAG) problems.push("dial step ≠ STEP_DEG × MAG");
if (stepsToAngleDeg(200) !== 360) problems.push("200 pulses ≠ 360° (the module's own law broke)");
if ((5 * DIAL_STEP_DEG) % 360 !== 0) problems.push("5 dial steps not a full turn");
checkKt("DIAL_KT", DIAL_KT, DIAL_ROT.split(";").length);
/* the dial's seam is ROTATIONAL (360° ≡ 0 — scan-smil escape A) */
const dialDegs = DIAL_ROT.split(";").map((s) => s.split(" ")[0]);
if ((Number(dialDegs[dialDegs.length - 1]) - Number(dialDegs[0])) % 360 !== 0)
  problems.push("DIAL_ROT rotational seam broken");
for (const s of SLOTS) {
  checkKt(`slot@${s.x}`, s.kt, 4);
  checkSeam(`slot@${s.x}`, s.op);
  if (!(Number(s.kt.split(";")[1]) < Number(s.kt.split(";")[2]))) problems.push(`slot@${s.x}: pulse after the clear`);
}
notes.push(
  `STEPPER: ${MAG}× dial — pulses at ${PULSE_MS.join("/")} s, ${DIAL_STEP_DEG}° snaps, ` +
  `5 pulses = 360° = one turn per loop (discrete) · ` +
  `5 counted slots light in order, clear at ${(DUR - 0.4).toFixed(1)} s (the reset beat)`,
);

/* captions: full-contrast plateau (window − 2 × 3 % fades, L3) */
export const plateau = (w) => (w[1] - w[0]) * DUR - 2 * 0.03 * DUR;
for (const [name, w] of [["DC", CAP_DC], ["SERVO", CAP_SERVO], ["STEPPER", CAP_STEPPER]]) {
  const p = plateau(w);
  notes.push(
    `caption ${name}: ${((w[1] - w[0]) * DUR).toFixed(2)} s window → ` +
    `${p.toFixed(2)} s full contrast (L3 needs ≥ 2.5)`,
  );
  if (p < 2.5) problems.push(`caption ${name} plateau ${p.toFixed(2)} s < 2.5`);
}

/* L2: the three-panel stage fills the 480 px stage */
const fill = (3 * PANEL_W + 2 * 10) / 480;
if (fill < 0.55) problems.push(`L2 panel span ${(fill * 100).toFixed(1)}% < 55%`);
notes.push(
  `L2: the three panels span ${(3 * PANEL_W + 2 * 10).toFixed(0)} px = ` +
  `${(fill * 100).toFixed(1)}% of the 480 stage (≥ 55%)`,
);
