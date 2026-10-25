/*
 * PY-FUNCTIONS LOOP — the §6 loop laws as a test (D14-py-a).
 *
 *   Run: bun tests/ci/py-functions-loop.test.mjs
 *
 * The loop shows ONE real function call per 24 s cycle. The schedule
 * comes from src/lib/python/functions-clock.ts — the SAME pure module
 * the component renders. This test re-derives every number
 * independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real call sequence: armed call → dive →
 *         bind → return-line → pop → hold → fade → reset → armed,
 *         contiguous, each phase strictly after its cause;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes before the wrap: the result fades, the
 *         argument rides home and re-arms, so the last frame equals
 *         the first by construction;
 *   - the component file states the period, rides the SAME DUR
 *         (declared-vs-actual, gate A), keeps the SMIL inventory
 *         (7 animate + 2 animateMotion + 1 animateTransform) and
 *         invents no motion-map ids (content.yaml declares none).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS,
  CALL_END_S, CALL_WORD_UNTIL_S, DIVE_S, DIVE_END_S,
  EXEC_AT_S, RET_AT_S, EXEC_END_S,
  LAND_S, RESULT_UNTIL_S, RESET_AT_S, HOME_END_S, REARM_S,
  GEAR_TURNS, callBeats,
} from "../../src/lib/python/functions-clock.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the beats ARE the real call sequence ---------- */
const beats = callBeats();
strictEq("the call cycle has its nine real beats", beats.length, 9);
strictEq(
  "the beats run in the real call order",
  beats.map((b) => b.name).join(">"),
  "call>dive>bind>return-line>pop>hold>fade>reset>armed",
);
ok("the sequence opens at t=0 (the armed call)", beats[0].at === 0);
beats.forEach((b, i) => {
  if (i > 0) {
    ok(
      `beat ${b.name} opens when ${beats[i - 1].name} closes (contiguous)`,
      Math.abs(b.at - beats[i - 1].until) < 1e-9,
    );
  }
});
ok("the sequence closes exactly at the 24 s wrap", Math.abs(beats[beats.length - 1].until - PY_LOOP_DUR) < 1e-9);
ok(
  "the dive starts when the call window closes (cause → effect)",
  Math.abs(DIVE_END_S - DIVE_S - CALL_END_S) < 1e-9 && CALL_END_S > 0,
);
ok("the machine reacts strictly AFTER the argument lands", EXEC_AT_S > DIVE_END_S);
ok("the return line appears inside the execution window", EXEC_AT_S < RET_AT_S && RET_AT_S < EXEC_END_S);
ok("the value exits when the body ends, and lands after it pops", LAND_S > EXEC_END_S && EXEC_END_S > RET_AT_S);
ok(
  "the gear turns whole revolutions only — it rests at its start angle (L4)",
  GEAR_TURNS >= 1 && (GEAR_TURNS * 360) % 360 === 0,
);

/* ---------- L3: full-contrast plateaus ---------- */
const callWord = plateauS(FADE_S, CALL_WORD_UNTIL_S);
ok(
  `the call word holds ${callWord.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`,
  callWord >= PLATEAU_FLOOR_S,
);
const execWord = plateauS(EXEC_AT_S, EXEC_END_S);
ok(
  `the exec word/frame holds ${execWord.toFixed(2)} s full contrast (L3)`,
  execWord >= PLATEAU_FLOOR_S,
);
const retWord = plateauS(EXEC_END_S, RESULT_UNTIL_S);
ok(`the return word holds ${retWord.toFixed(2)} s full contrast (L3)`, retWord >= PLATEAU_FLOOR_S);
const retLine = plateauS(RET_AT_S, EXEC_END_S);
ok(`the return line holds ${retLine.toFixed(2)} s full contrast (L3)`, retLine >= PLATEAU_FLOOR_S);
const binding = plateauS(EXEC_AT_S + FADE_S, EXEC_END_S - FADE_S);
ok(`the binding holds ${binding.toFixed(2)} s full contrast (L3)`, binding >= PLATEAU_FLOOR_S);
const result = plateauS(EXEC_END_S + FADE_S, RESULT_UNTIL_S);
ok(`the landed result holds ${result.toFixed(2)} s full contrast (L3)`, result >= PLATEAU_FLOOR_S);
const rearmHold = PY_LOOP_DUR - REARM_S;
ok(`the re-armed call site holds ${rearmHold.toFixed(2)} s full contrast (L3)`, rearmHold >= PLATEAU_FLOOR_S);
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
ok("the result fades before the reset beat", RESULT_UNTIL_S < RESET_AT_S);
ok("the argument rides home hidden, then re-arms", RESET_AT_S < HOME_END_S && HOME_END_S < REARM_S);
ok(
  "the re-arm lands before the wrap — the last frame equals the first",
  REARM_S <= PY_LOOP_DUR,
);
ok("the outro closes strictly before the 24 s wrap", RESET_AT_S < PY_LOOP_DUR);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(
  new URL("../../src/components/animations/ambient/python/py-functions-loop.tsx", import.meta.url),
  "utf8",
);
ok(
  "the loop file states the 24 s period in its header (L6)",
  /DUR = PY_LOOP_DUR/.test(loopSrc) && /DUR = 24 s/.test(loopSrc),
);
ok(
  "the loop renders the pure module (no ad-hoc schedule)",
  loopSrc.includes("@/lib/python/functions-clock") && loopSrc.includes("EXEC_AT_S") && loopSrc.includes("EXEC_END_S"),
);
ok("the gear rotation is the module's whole turns", loopSrc.includes("GEAR_TURNS * 360"));
ok(
  "every SMIL element rides the ONE 24 s clock",
  !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")),
);
strictEq("the SMIL inventory is preserved: 7 <animate>", (loopSrc.match(/<animate[ >]/g) ?? []).length, 7);
strictEq(
  "the SMIL inventory is preserved: 2 <animateMotion>",
  (loopSrc.match(/<animateMotion/g) ?? []).length,
  2,
);
strictEq(
  "the SMIL inventory is preserved: 1 <animateTransform>",
  (loopSrc.match(/<animateTransform/g) ?? []).length,
  1,
);
ok(
  "no motion-map ids are invented (content.yaml declares none for py-functions)",
  !loopSrc.includes("data-motion-map"),
);
ok(
  "no user-visible literals in the component (labels live in the texts file)",
  !/[\u0600-\u06FF]/.test(loopSrc) && loopSrc.includes("PY_FUNCTIONS_LOOP_TEXTS[lang"),
);

/* ---------- the pinned schedule the evidence strip shoots at ---------- */
strictEq("the call holds until 3 s", CALL_END_S, 3);
strictEq("the dive ends at 4.2 s", DIVE_END_S, 4.2);
strictEq("the machine starts at 4.6 s", EXEC_AT_S, 4.6);
strictEq("the return line appears at 8.6 s", RET_AT_S, 8.6);
strictEq("the value exits at 12 s", EXEC_END_S, 12);
strictEq("the value lands at 12.8 s", LAND_S, 12.8);
strictEq("the result holds until 19.4 s", RESULT_UNTIL_S, 19.4);
strictEq("the call site is re-armed (= frame 1) from 21.4 s", REARM_S, 21.4);

const f = failures();
if (f) {
  console.error(`✗ py-functions-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-functions-loop: all §6 loop laws green");
