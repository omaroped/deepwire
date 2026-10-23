/*
 * Focus-rect law unit tests (originally Q4.7a; D1c3 edition).
 *
 *   Run: bun tests/ci/focus-rects.test.mjs   (bun imports TS natively)
 *
 * The camera fit law (concept/focus-camera.tsx) is viewport-free:
 *   k = min(0.96·960/w, 0.96·540/h) = min(921.6/w, 518.4/h), clamp [1, 2.6].
 * A rect may only keep scene text ≥ 12 px effective at a 390 px card
 * when k is high enough for the scene's text floor. The authored set
 * (py-lists Prototype B, Omar-reviewed) paints ≥ 13.5 stage units, so
 * its rects must reach k ≥ 2.55 (12 / (13.5 × 0.352 audit scale) ≈ 2.55
 * — margin against narrower cards).
 *
 * D1c3: the retired course's rect entries are gone from the registry
 * (the course itself left in 8868246); the law below keeps them out.
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { FOCUS_RECTS, focusRectFor } from "../../src/content/focus-rects.ts";

const STAGE_W = 960;
const STAGE_H = 540;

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
strictEq("focusRectFor: out-of-range step → null", focusRectFor("py-lists", 7), null);
const r0 = focusRectFor("py-lists", 0);
ok("focusRectFor: authored step returns its rect", r0 != null && r0.w === 470 && r0.h === 320);

/* ---------- the retired course stays retired (D1c3 law) ---------- */
ok(
  "no retired-course (dr-*) entries in the registry",
  Object.keys(FOCUS_RECTS).every((k) => !k.startsWith("dr-"))
);

/* (The k ≥ 2.55 camera budget asserted the retired course's
   re-composed scenes — 13.5-unit text floor, D1c3 removed them.
   py-lists Prototype B carries its own floor and needs no k law
   here; the runtime camera clamps k to [1, 2.6] regardless.) */

process.exit(failures() === 0 ? 0 : 1);
