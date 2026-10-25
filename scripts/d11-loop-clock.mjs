/* ============================================================
   D11 loop CLOCK — the deterministic computation half of the
   rb-actuators sample generator (scripts/d11-loop-samples.mjs).

   Runs the REAL signal mappings (src/lib/actuators/signals.ts —
   the same pure module the guided scene and the CI law run:
   pwmHigh · dutyToOmega · pulseToAngleDeg · stepsToAngleDeg ·
   scopeSamples) and computes every number the loop component
   renders. Exported here; scripts/d11-loop-laws.mjs asserts
   the loop laws over it and scripts/d11-loop-samples.mjs emits
   it. Every input is authored — there is no stochastic source.

   Timeline law (task 11-b, per DIRECTOR §5 Loop + §6 L1–L6):
     · DUR = 24 s (L6: within 20–40 s), ONE clock, three
       signal→motion pairs side by side (DC | SERVO | STEPPER,
       140 px panels spanning 440 px of the 480 stage — L2):
       DC      0–24 s  the PWM duty ramps 0→1→0 (13 samples,
                       every 2 s, linear); the wheel's angle is
                       the TRAPEZOID integral of dutyToOmega.
       SERVO   0–24 s  the pulse width steps 500→1500→2500→1500→500
                       µs (5 holds of 4.8 s, discrete) with the
                       servo's real 0.2 s linear settle.
       STEPPER 0–24 s  5 pulses (window centres 2.4/7.2/12/16.8/
                       21.6 s); each advances the ×40-magnified
                       dial by STEP_DEG·40 = 72°; 5 pulses = one
                       full turn per loop (discrete snaps).
     · L4 seam: the wheel closes on EXACTLY 23 turns by the
       documented tyre gearing GEAR = 23π/72 ≈ 1.0036 (the
       minimal rational-degree factor); the arm/pulse bar end at
       their start values; the dial ends at 360° ≡ 0; the
       counted slots clear 400 ms before the seam.
     · Captions: ONE centred slot, one per 8 s third.
   ============================================================ */

import {
  pwmHigh, dutyToOmega, pulseToAngleDeg, scopeSamples,
  PWM_PERIOD_MS, SERVO_FRAME_MS, STEP_DEG,
} from "../src/lib/actuators/signals.ts";

/* ---------- the clock ---------- */
export const DUR = 24; /* L6: stated period, inside 20–40 s */
const DT = 2; /* the duty ramp's sample step (13 samples over 24 s) */
const ND = DUR / DT + 1; /* 13 duty/omega/angle samples */

/* ---------- stage geometry (480×270, three 140 px panels) ---------- */
export const CARD_XS = [20, 170, 320];
export const PANEL_W = 140;
export const CARD_Y = 44;
export const CARD_H = 178;
export const ICON_CY = 106;
export const SCOPE_Y = 158;
export const SCOPE_H = 50;
export const BOX_INSET = 12; /* the 116 px scope box inset inside the 140 px panel */
export const SCOPE_IN_PAD = 8;
export const SCOPE_IN_W = 100; /* inner trace width inside each 116 px box */
export const WAVE_Y_HI = SCOPE_Y + 12;
export const WAVE_Y_LO = SCOPE_Y + 36;
export const DUTY_BAR_Y = SCOPE_Y + 41;
export const DUTY_BAR_H = 6;
export const PULSE_TRACK_Y = SCOPE_Y + 14;
export const PULSE_TRACK_H = 18;
export const SLOT_Y = SCOPE_Y + 14;
export const SLOT_H = 16;
const SLOT_W = 16;
const SLOT_GAP = 5;
export const MAG = 40; /* the stated dial magnification: 1.8° × 40 = 72° */

/* ---------- shared numeric helpers (the emit + laws need them) ---------- */
export const f2 = (v) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? 0 : r;
};
export const kt4 = (v) => v.toFixed(4);

/* ---------- DC: the duty triangle → trapezoid-integrated wheel ---------- */
export const duty = [];
for (let k = 0; k < ND; k++) duty.push(Number((k <= 6 ? k / 6 : (12 - k) / 6).toFixed(4)));
export const omega = duty.map((d) => dutyToOmega(d)); /* the REAL mapping */
/* tyre gearing: the shaft's dutyToOmega stays untouched; the wheel the
   loop draws reads the geared tyre. The scale is the minimal
   rational-degree factor that closes the symmetric ramp's trapezoid
   integral on a whole number of turns — the L4 seam by construction:
   DEG_PER_SUM = 57.5 °/rad  ⇔  GEAR = 23π/72 ≈ 1.0036 (× the shaft ω). */
const DEG_PER_SUM = (23 * 180) / 72; /* 57.5 — EXACT rational, integer angles */
export const GEAR = (DEG_PER_SUM / 180) * Math.PI; /* ≈ 1.0036, documentation */
export const angleDeg = [0];
for (let k = 0; k < ND - 1; k++)
  angleDeg.push(angleDeg[k] + 0.5 * (omega[k] + omega[k + 1]) * DT * DEG_PER_SUM);
export const WHEEL_TURNS = angleDeg[ND - 1] / 360;

const WHEEL_CX = CARD_XS[0] + PANEL_W / 2;
export const WHEEL_ROT = angleDeg.map((a) => `${a} ${WHEEL_CX} ${ICON_CY}`).join(";");
export const DUTY_KT = Array.from({ length: ND }, (_, i) => kt4(i / (ND - 1))).join(";");
export const DUTY_BAR_W = duty.map((d) => f2(d * SCOPE_IN_W)).join(";");

/* the static sample wave: the REAL 2 ms carrier at duty 0.6 (the
   content's worked example), 3 periods, sampled by scopeSamples */
const WAVE_N = 49;
export const WAVE_DUTY = 0.6;
const waveSamples = scopeSamples((tMs) => pwmHigh(WAVE_DUTY, tMs), 3 * PWM_PERIOD_MS, WAVE_N);
const waveX0 = WHEEL_CX - PANEL_W / 2 + BOX_INSET + SCOPE_IN_PAD;
export const PWM_WAVE_PTS = waveSamples
  .map((v, i) => `${f2(waveX0 + (i / (WAVE_N - 1)) * SCOPE_IN_W)},${v ? WAVE_Y_HI : WAVE_Y_LO}`)
  .join(" ");

/* ---------- SERVO: 5 pulse-width steps, 0.2 s settle each ---------- */
export const HOLD = 4.8; /* 5 holds tile the 24 s loop exactly */
export const SETTLE = 0.2; /* the servo's real slewing time after a command step */
export const SERVO_US = [500, 1500, 2500, 1500, 500];
export const SERVO_ANGLES = SERVO_US.map((us) => pulseToAngleDeg(us)); /* 0/90/180/90/0 */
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
export const ARM_ROT = armV.join(";");
export const ARM_KT = armKt.join(";");

/* the 20 ms frame scope: pulse bar width = us/20000·inner, discrete */
const pulseW = (us) => f2((us / 1000 / SERVO_FRAME_MS) * SCOPE_IN_W);
export const PULSE_W = [pulseW(500), pulseW(1500), pulseW(2500), pulseW(1500), pulseW(500), pulseW(500)].join(";");
export const PULSE_KT = "0.0000;0.2000;0.4000;0.6000;0.8000;1.0000";
export const PULSE_W0 = pulseW(500);
export const FRAME_TICKS = [0.5, 1.5, 2.5].map((ms) => f2((ms / SERVO_FRAME_MS) * SCOPE_IN_W));

/* ---------- STEPPER: 5 counted pulses, ×40 dial ---------- */
export const PULSE_MS = [0, 1, 2, 3, 4].map((i) => f2((i + 0.5) * HOLD)); /* window centres */
export const DIAL_STEP_DEG = STEP_DEG * MAG; /* 72° — stated on the panel */
const ST_CX = CARD_XS[2] + PANEL_W / 2;
const dialV = [0];
for (let p = 1; p <= 5; p++) dialV.push(p * DIAL_STEP_DEG);
dialV.push(5 * DIAL_STEP_DEG); /* hold the full turn to the wrap */
export const DIAL_ROT = dialV.map((a) => `${a} ${ST_CX} ${ICON_CY}`).join(";");
export const DIAL_KT = `0.0000;${PULSE_MS.map((t) => kt4(t / DUR)).join(";")};1.0000`;

/* the counted-pulse slots: slot p lights (discrete) at its pulse and
   the whole count clears at 23.6 s — the reset beat 400 ms before
   the seam, so the wrap lands on the empty counter (L4) */
const CLEAR_KT = kt4((DUR - 0.4) / DUR); /* 0.9833 */
export const SLOTS = Array.from({ length: 5 }, (_, p) => ({
  x: f2(p * (SLOT_W + SLOT_GAP)),
  w: SLOT_W,
  op: "0;1;0;0",
  kt: `0.0000;${kt4(PULSE_MS[p] / DUR)};${CLEAR_KT};1.0000`,
}));

/* ---------- captions: ONE centred slot, one per 8 s third ---------- */
const capFrac = (s) => Number((s / DUR).toFixed(4));
export const CAP_DC = [0, capFrac(8)];
export const CAP_SERVO = [capFrac(8), capFrac(16)];
export const CAP_STEPPER = [capFrac(16), 1];

/* the last dial value (the summary prints the wrap angle) */
export const DIAL_LAST = dialV[dialV.length - 1];
