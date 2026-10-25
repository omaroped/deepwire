/*
 * RB-ACTUATORS SIGNALS — the D11 laws as a test (Director §5).
 *
 *   Run: bun tests/ci/rb-actuators-signals.test.mjs
 *
 * Pins the pure signal mappings the scene and loop display:
 *   - SERVO: 500 µs → 0°, 1500 µs → 90°, 2500 µs → 180° (the hobby
 *     standard), monotone, clamped outside the window;
 *   - PWM: the measured duty cycle of the wave equals the commanded
 *     duty (the scope never lies), duty 0 never high, duty 1 always;
 *   - DC SPEED: ω is proportional to duty (0 → 0, 1 → ω_MAX), the
 *     wheel angle integrates it exactly;
 *   - STEPPER: pulses × 1.8° exactly, the count from time is exact;
 *   - DETERMINISM: identical inputs → identical sample arrays.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  pwmHigh, dutyToOmega, wheelAngle, measuredDuty, OMEGA_MAX, PWM_PERIOD_MS,
  pulseToAngleDeg, servoHigh, SERVO_MIN_US, SERVO_MAX_US, SERVO_FRAME_MS,
  STEP_DEG, stepsToAngleDeg, pulsesAt, scopeSamples,
} from "../../src/lib/actuators/signals.ts";

const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

/* ---------- servo: the hobby standard ---------- */
strictEq("500 µs → 0°", pulseToAngleDeg(500), 0);
strictEq("1500 µs → 90°", pulseToAngleDeg(1500), 90);
strictEq("2500 µs → 180°", pulseToAngleDeg(2500), 180);
strictEq("2000 µs → 135°", pulseToAngleDeg(2000), 135);
ok("servo clamps below 500 µs", pulseToAngleDeg(100) === 0);
ok("servo clamps above 2500 µs", pulseToAngleDeg(4000) === 180);
ok("servo mapping is monotone", pulseToAngleDeg(600) < pulseToAngleDeg(1200) && pulseToAngleDeg(1200) < pulseToAngleDeg(2400));

/* ---------- PWM: the scope never lies ---------- */
for (const d of [0.1, 0.25, 0.5, 0.75, 0.9]) {
  const m = measuredDuty(d);
  ok(`measured duty of the wave == commanded (${d} → ${m.toFixed(3)})`, near(m, d, 0.01));
}
ok("duty 0 is never HIGH", !Array.from({ length: 40 }, (_, i) => pwmHigh(0, i * 0.1)).some(Boolean));
ok("duty 1 is always HIGH", Array.from({ length: 40 }, (_, i) => pwmHigh(1, i * 0.1)).every(Boolean));
ok("the wave repeats with the documented period",
  pwmHigh(0.3, 0.2) === pwmHigh(0.3, 0.2 + PWM_PERIOD_MS) && pwmHigh(0.3, 1.4) === pwmHigh(0.3, 1.4 + 3 * PWM_PERIOD_MS));

/* ---------- DC speed: proportional, integrated exactly ---------- */
strictEq("duty 0 → ω 0", dutyToOmega(0), 0);
strictEq(`duty 1 → ω_MAX (${OMEGA_MAX})`, dutyToOmega(1), OMEGA_MAX);
strictEq("duty 0.5 → half ω_MAX", dutyToOmega(0.5), OMEGA_MAX / 2);
ok("ω is monotone in duty", dutyToOmega(0.2) < dutyToOmega(0.6) && dutyToOmega(0.6) < dutyToOmega(0.9));
strictEq("wheel angle integrates ω·t", wheelAngle(0.4, 2.5), q2ish(dutyToOmega(0.4) * 2.5));
function q2ish(v) { return Math.round(v * 100) / 100; }

/* ---------- stepper: counted steps ---------- */
strictEq("1.8° per step", STEP_DEG, 1.8);
strictEq("10 pulses → 18°", stepsToAngleDeg(10), 18);
strictEq("200 pulses → 360° (a full turn)", stepsToAngleDeg(200), 360);
strictEq("−7 pulses → −12.6° (direction sign)", stepsToAngleDeg(-7), -12.6);
ok("pulsesAt counts whole intervals only", pulsesAt(3, 9.9) === 3 && pulsesAt(3, 9.0) === 3 && pulsesAt(3, 8.99) === 2);

/* ---------- the servo frame ---------- */
ok("servo pulse rides a 20 ms frame", servoHigh(600, 0.3) === servoHigh(600, SERVO_FRAME_MS + 0.3));
ok("a 1500 µs pulse is HIGH for 3 % of its frame", near(
  Array.from({ length: 2000 }, (_, i) => servoHigh(1500, i * 0.01)).filter(Boolean).length / 2000,
  1.5 / SERVO_FRAME_MS, 0.005));

/* ---------- determinism ---------- */
{
  const a = scopeSamples((t) => pwmHigh(0.35, t), 6);
  const b = scopeSamples((t) => pwmHigh(0.35, t), 6);
  strictEq("same signal → identical trace", JSON.stringify(a), JSON.stringify(b));
  const rising = scopeSamples((t) => pwmHigh(0.35, t), 6);
  ok("the trace is binary", rising.every((v) => v === 0 || v === 1));
  const servo = scopeSamples((t) => servoHigh(2000, t), 40);
  const dutyMeasured = servo.reduce((s, v) => s + v, 0) / servo.length;
  ok(`servo trace duty == pulse/frame (${(dutyMeasured).toFixed(3)} ≈ ${(2000 / 1000) / SERVO_FRAME_MS})`,
    near(dutyMeasured, 2 / SERVO_FRAME_MS, 0.02));
}

process.exit(failures() === 0 ? 0 : 1);
