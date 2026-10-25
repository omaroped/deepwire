/*
 * PY-CONDITIONS LOOP — the §6 loop laws as a test (D14-py-e).
 *
 *   Run: bun tests/ci/py-conditions-loop.test.mjs
 *
 * The loop shows the branch decision per 24 s cycle: TWO clearly
 * separated passes — the True body first, then the False body. The
 * schedule comes from src/lib/python/conditions-clock.ts — the SAME
 * pure module the component renders. This test re-derives every
 * number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real branch sequence: arrive → verdict →
 *         run → clear, twice (True first, False second), then home →
 *         armed — contiguous, each beat strictly after its cause;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes before the wrap: the fork clears, the
 *         token rides home and re-arms, so the last frame equals
 *         the first by construction;
 *   - FONT every authored label size ≥ 16 u — 11.3 px at the measured
 *         340 px render of the 390 layout (Director 08:42);
 *   - OVERLAP the docked value chip never collides with its block's
 *         body line, and the enlarged blocks hold their rows
 *         (bbox law, py-loops style);
 *   - the component file states the period, rides the SAME DUR
 *         (declared-vs-actual, gate A), keeps the SMIL inventory
 *         (7 animate + 3 animateMotion) and invents no motion-map
 *         ids (content.yaml declares none).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS,
  ARRIVE_S, VERDICT_S, VERDICT_AFTER_S, HANDOFF_S,
  RUN_TRAVEL_S, RUN_HOLD_S, CLEAR_S, HOME_S, ARMED_S,
  PASS_LEN_S, PASS_2_AT_S, RESET_AT_S, HOME_END_S,
  VERDICT_1_AT_S, RUN_1_AT_S, RUN_1_LAND_S, RUN_1_END_S,
  VERDICT_2_AT_S, RUN_2_AT_S, RUN_2_LAND_S, RUN_2_END_S,
  verdictWindow, runWindow, branchBeats,
} from "../../src/lib/python/conditions-clock.ts";
import {
  PY_CONDITIONS_LOOP_BODY_T, PY_CONDITIONS_LOOP_OUT_T,
  PY_CONDITIONS_LOOP_COND, PY_CONDITIONS_LOOP_SCORE_1,
} from "../../src/components/animations/ambient/python/py-conditions-loop-texts.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the beats ARE the real branch sequence ---------- */
const beats = branchBeats();
strictEq("the branch cycle has its ten real beats", beats.length, 10);
strictEq(
  "the beats run in the real branch order (True pass first, then False)",
  beats.map((b) => b.name).join(">"),
  "arrive>verdict>run>clear>arrive>verdict>run>clear>home>armed",
);
strictEq(
  "the True branch runs in pass 1, the False branch in pass 2",
  `${beats[1].branch},${beats[2].branch},${beats[5].branch},${beats[6].branch}`,
  "true,true,false,false",
);
ok("the sequence opens at t=0 (the armed ride begins)", beats[0].at === 0);
beats.forEach((b, i) => {
  if (i > 0) {
    ok(
      `beat ${b.name}#${i} opens when the previous beat closes (contiguous)`,
      Math.abs(b.at - beats[i - 1].until) < 1e-9,
    );
  }
});
ok("the sequence closes exactly at the 24 s wrap", Math.abs(beats[beats.length - 1].until - PY_LOOP_DUR) < 1e-9);
ok(
  "the verdict display opens strictly AFTER the token lands (cause → effect)",
  verdictWindow(1).at > ARRIVE_S && verdictWindow(2).at > PASS_2_AT_S + ARRIVE_S,
);
ok(
  "the branch departs exactly when its verdict closes (the verdict opens the lane)",
  Math.abs(RUN_1_AT_S - verdictWindow(1).until) < 1e-9 && Math.abs(RUN_2_AT_S - verdictWindow(2).until) < 1e-9,
);
ok(
  "the chip lands after the handoff and the body holds docked until the run ends",
  RUN_1_LAND_S > RUN_1_AT_S && RUN_2_LAND_S > RUN_2_AT_S &&
    Math.abs(RUN_1_END_S - (RUN_1_LAND_S + RUN_HOLD_S)) < 1e-9 &&
    Math.abs(RUN_2_END_S - (RUN_2_LAND_S + RUN_HOLD_S)) < 1e-9,
);
ok(
  "the handoff fits inside the run beat (the verdict hands the fork to the lane)",
  HANDOFF_S > 0 && HANDOFF_S < RUN_TRAVEL_S && VERDICT_AFTER_S > 0 && VERDICT_AFTER_S < VERDICT_S,
);
ok(
  "both passes are symmetric (same arrive/verdict/run lengths)",
  Math.abs(RUN_1_END_S - RUN_1_AT_S - (RUN_2_END_S - RUN_2_AT_S)) < 1e-9 &&
    Math.abs(VERDICT_1_AT_S - (VERDICT_2_AT_S - PASS_2_AT_S)) < 1e-9,
);
ok(
  "the second pass is a real second evaluation (the token is home before it arms)",
  PASS_2_AT_S - HANDOFF_S - FADE_S > RUN_1_AT_S + HANDOFF_S,
);
ok(
  "one pass + one clear fits the pass length (the grid closes on itself)",
  Math.abs(PASS_LEN_S - PASS_2_AT_S) < 1e-9 && Math.abs(2 * PASS_LEN_S - RESET_AT_S) < 1e-9,
);

/* ---------- L3: full-contrast plateaus ---------- */
const v1 = verdictWindow(1);
const v2 = verdictWindow(2);
const r1 = runWindow(1);
const r2 = runWindow(2);
const verdict1 = plateauS(v1.at, v1.until);
ok(
  `the True verdict readout holds ${verdict1.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`,
  verdict1 >= PLATEAU_FLOOR_S,
);
const verdict2 = plateauS(v2.at, v2.until);
ok(
  `the False verdict readout holds ${verdict2.toFixed(2)} s full contrast (L3)`,
  verdict2 >= PLATEAU_FLOOR_S,
);
const chip1 = plateauS(r1.at, r1.until + HANDOFF_S);
ok(
  `the docked True value chip holds ${chip1.toFixed(2)} s full contrast (L3)`,
  chip1 >= PLATEAU_FLOOR_S,
);
const chip2 = plateauS(r2.at, r2.until + HANDOFF_S);
ok(
  `the docked False value chip holds ${chip2.toFixed(2)} s full contrast (L3)`,
  chip2 >= PLATEAU_FLOOR_S,
);
const armedPlateau = PY_LOOP_DUR - (HOME_END_S + FADE_S) + (RUN_1_AT_S + HANDOFF_S);
ok(
  `the armed token wraps the seam: ${armedPlateau.toFixed(2)} s full contrast (L3)`,
  armedPlateau >= PLATEAU_FLOOR_S,
);
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
ok("the outro closes before the wrap: the fork is fully cleared in-cycle", RESET_AT_S < PY_LOOP_DUR);
ok("the token rides home hidden, then re-arms", RESET_AT_S < HOME_END_S && HOME_END_S < PY_LOOP_DUR);
ok("the re-armed hold is a real hold, not a flash", ARMED_S >= 0.8);
ok(
  "the re-arm fade-in completes before the wrap — the last frame equals the first",
  HOME_END_S + FADE_S <= PY_LOOP_DUR,
);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(
  new URL("../../src/components/animations/ambient/python/py-conditions-loop.tsx", import.meta.url),
  "utf8",
);
ok(
  "the loop file states the 24 s period in its header (L6)",
  /DUR = PY_LOOP_DUR/.test(loopSrc) && /DUR = 24 s/.test(loopSrc),
);
ok(
  "the loop renders the pure module (no ad-hoc schedule)",
  loopSrc.includes("@/lib/python/conditions-clock") &&
    loopSrc.includes("verdictWindow(1)") &&
    loopSrc.includes("runWindow(2)"),
);
ok(
  "every SMIL element rides the ONE 24 s clock",
  !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")),
);
strictEq("the SMIL inventory is preserved: 7 <animate>", (loopSrc.match(/<animate[ >]/g) ?? []).length, 7);
strictEq(
  "the SMIL inventory is preserved: 3 <animateMotion>",
  (loopSrc.match(/<animateMotion/g) ?? []).length,
  3,
);
ok(
  "no motion-map ids are invented (content.yaml declares none for py-conditions)",
  !loopSrc.includes("data-motion-map"),
);
ok(
  "no user-visible literals in the component (labels live in the texts file)",
  !/[\u0600-\u06FF]/.test(loopSrc) && loopSrc.includes("PY_CONDITIONS_LOOP_TEXTS[lang"),
);

/* ---------- the pinned schedule the evidence strip shoots at ---------- */
strictEq("the armed ride lasts 1.8 s", ARRIVE_S, 1.8);
strictEq("the lamp evaluates for 3.4 s", VERDICT_S, 3.4);
strictEq("the True verdict readout opens at 2.2 s", verdictWindow(1).at, 2.2);
strictEq("the True branch departs at 5.2 s", RUN_1_AT_S, 5.2);
strictEq("the True chip docks at 7.0 s", RUN_1_LAND_S, 7.0);
strictEq("the True body ends at 9.8 s", RUN_1_END_S, 9.8);
strictEq("the False pass opens at 10.6 s", PASS_2_AT_S, 10.6);
strictEq("the False verdict readout opens at 12.8 s", verdictWindow(2).at, 12.8);
strictEq("the False branch departs at 15.8 s", RUN_2_AT_S, 15.8);
strictEq("the False chip docks at 17.6 s", RUN_2_LAND_S, 17.6);
strictEq("the False body ends at 20.4 s", RUN_2_END_S, 20.4);
strictEq("the fork clears and the token rides home from 21.2 s", RESET_AT_S, 21.2);
strictEq("the fork is re-armed (= frame 1) from 22.8 s", HOME_END_S, 22.8);
strictEq("the re-armed hold lasts 1.2 s", ARMED_S, 1.2);
strictEq("the hidden ride home lasts 1.6 s", HOME_S, 1.6);
strictEq("the inter-pass clear lasts 0.8 s", CLEAR_S, 0.8);

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(
  `every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`,
  sizes.length >= 4 && sizes.every((s) => s >= MIN_U),
);

/* ---------- the no-overlap law (Director 08:42, py-loops bbox style) ----------
   The most collision-prone pair: the value chip (72×24, it RIDES the
   lane and DOCKS inside its block) vs the body line parked above the
   dock spot. Geometry restated from the component (480×270 u):
   blocks 32..168 / 312..448 × 192..248, body lines centred y 204,
   chips dock at the lane ends (100/380, 232); the block captions sit
   on the y 180 row, the stage caption on the y 260 row. Widths:
   ~0.55 u/char latin, ~0.52 u/char arabic — the py-loops measured
   bound (≤ 0.52 real arabic) with margin; a 16 u line's glyph
   half-height ≈ 8. */
const wOf = (s, size) => {
  const ar = (s.match(/[\u0600-\u06FF]/g) || []).length;
  return (ar * 0.52 + (s.length - ar) * 0.55) * size;
};
const BLOCK = { x0: 32, x1: 168, fx0: 312, fx1: 448, y0: 192, y1: 248, tCx: 100, fCx: 380 };
const BODY_Y = 204;
const CHIP = { w: 72, h: 24, dockY: 232 };
const bodyHalf = wOf(PY_CONDITIONS_LOOP_BODY_T, 16) / 2;
ok(
  `the True body line (${(BLOCK.tCx - bodyHalf).toFixed(1)}..${(BLOCK.tCx + bodyHalf).toFixed(1)}) lies inside its block with ≥ 6 clearance`,
  BLOCK.tCx - bodyHalf >= BLOCK.x0 + 6 && BLOCK.tCx + bodyHalf <= BLOCK.x1 - 6,
);
ok(
  "the False body line lies inside its block with ≥ 6 clearance (mirrored)",
  BLOCK.fCx - bodyHalf >= BLOCK.fx0 + 6 && BLOCK.fCx + bodyHalf <= BLOCK.fx1 - 6,
);
ok("the body lines clear the blocks' top border", BODY_Y - 8 >= BLOCK.y0 + 4);
ok(
  `the docked chip clears the body line above it (gap ${(CHIP.dockY - CHIP.h / 2 - (BODY_Y + 8)).toFixed(0)} u)`,
  CHIP.dockY - CHIP.h / 2 >= BODY_Y + 8 + 8,
);
ok("the docked chip stays inside its block (bottom margin ≥ 4)", CHIP.dockY + CHIP.h / 2 <= BLOCK.y1 - 4);
const outHalf = wOf(PY_CONDITIONS_LOOP_OUT_T, 16) / 2;
ok("the chip's value text sits inside the 72 u chip with ≥ 4 clearance", outHalf <= CHIP.w / 2 - 4);
ok("the block captions (y 180 row) clear the blocks' top border", 180 + 8 <= BLOCK.y0 - 4);
ok("the stage caption (y 260 row) clears the blocks' bottom border", 260 - 8 >= BLOCK.y1 + 4);
ok(
  "the two top readouts never meet the condition label (gap ≥ 8 u)",
  400 - wOf(PY_CONDITIONS_LOOP_SCORE_1, 16) / 2 - (240 + wOf(PY_CONDITIONS_LOOP_COND, 16) / 2) >= 8,
);
ok(
  "the enlarged blocks and chip are stated in the source (136×56 blocks, 72×24 chip)",
  loopSrc.includes("width={136}") &&
    loopSrc.includes("height={56}") &&
    loopSrc.includes("width={72}") &&
    loopSrc.includes("height={24}"),
);

const f = failures();
if (f) {
  console.error(`✗ py-conditions-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-conditions-loop: all §6 loop laws green");
