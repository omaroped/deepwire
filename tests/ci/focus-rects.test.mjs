/*
 * Q4.7a unit tests: the authored focus-rect law.
 *
 *   Run: bun tests/ci/focus-rects.test.mjs   (bun imports TS natively)
 *
 * The camera fit law (concept/focus-camera.tsx) is viewport-free:
 *   k = min(0.96·960/w, 0.96·540/h) = min(921.6/w, 518.4/h), clamp [1, 2.6].
 * A rect may only keep scene text ≥ 12 px effective at a 390 px card
 * when k is high enough for the scene's text floor. The Q4.7a
 * re-composed scenes paint ≥ 13.5 stage units, so their rects must
 * reach k ≥ 2.55 (12 / (13.5 × 0.352 audit scale) ≈ 2.55 — margin
 * against narrower cards).
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { FOCUS_RECTS, focusRectFor } from "../../src/content/focus-rects.ts";

const STAGE_W = 960;
const STAGE_H = 540;
const kW = (r) => (0.96 * STAGE_W) / r.w;
const kH = (r) => (0.96 * STAGE_H) / r.h;
const kOf = (r) => Math.max(1, Math.min(2.6, kW(r), kH(r)));

/* ---------- registry shape: 5 rects per concept, in-bounds ---------- */
for (const [concept, rects] of Object.entries(FOCUS_RECTS)) {
  strictEq(`${concept}: one rect per guided step (5)`, rects.length, 5);
  rects.forEach((r, i) => {
    ok(
      `${concept} s${i + 1}: in-bounds ${JSON.stringify(r)}`,
      r.x >= 0 && r.y >= 0 && r.w > 0 && r.h > 0 && r.x + r.w <= STAGE_W && r.y + r.h <= STAGE_H
    );
  });
}

/* ---------- focusRectFor: authored-or-null, never a guess ---------- */
strictEq("focusRectFor: unknown concept → null", focusRectFor("no-such-concept", 0), null);
strictEq("focusRectFor: out-of-range step → null", focusRectFor("dr-four-forces", 7), null);
const r0 = focusRectFor("dr-four-forces", 0);
ok("focusRectFor: authored step returns its rect", r0 != null && r0.w === 340 && r0.h === 198);

/* ---------- the Q4.7a re-composition law: k ≥ 2.55 ---------- */
const recomposed = ["dr-four-forces", "dr-power-grid", "dr-rc-chain", "dr-propulsion-choice", "dr-gcs", "dr-anatomy", "dr-control-modes", "dr-flight-controller"];
for (const concept of recomposed) {
  FOCUS_RECTS[concept].forEach((r, i) => {
    ok(
      `${concept} s${i + 1}: camera k ${kOf(r).toFixed(2)} ≥ 2.55 (12px-law budget)`,
      kOf(r) >= 2.55
    );
  });
}

/* the re-composed scene's text floor pins the law's other half */
strictEq("dr-four-forces rects stay under the k cap on both axes", FOCUS_RECTS["dr-four-forces"].every((r) => kW(r) >= 2.55 && kH(r) >= 2.55), true);

process.exit(failures() === 0 ? 0 : 1);
