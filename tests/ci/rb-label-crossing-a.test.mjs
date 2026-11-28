/*
 * RB LABEL-CROSSING LAW, FIRST HALF (alphabetical): bbox and polyline never
 * intersect, and no two labels intersect, at 1440 / 390 / 360, AR + EN, every
 * guided step.
 *
 *   Run: bun tests/ci/rb-label-crossing-a.test.mjs
 *   Other list: RB_A_CONCEPTS=rb-pid,rb-ik bun tests/ci/rb-label-crossing-a.test.mjs
 *   Dev server: RB_BASE_URL=http://localhost:3114 bun tests/ci/rb-label-crossing-a.test.mjs
 *
 * Takes a concept list and judges it with the one detector in
 * rb-label-crossing.test.mjs (same probe, occlusion truth, ratchet, driver
 * bounds). The second half (rb-planning ... rb-vision) is rb-label-crossing-b.
 */
const RB_A_CONCEPTS = [
  "rb-actuators", "rb-ai", "rb-frames", "rb-fsm",
  "rb-ik", "rb-kinematics", "rb-localization", "rb-pid",
];
if (!process.env.CONCEPTS) process.env.CONCEPTS = process.env.RB_A_CONCEPTS || RB_A_CONCEPTS.join(",");
await import("./rb-label-crossing.test.mjs");
