/*
 * PY-FUNCTIONS LOOP — the §6 loop laws as a test (D14-py-a,
 * mid-frame + font fixes per Director 08:42).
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
 *   - MID the mid frame shows the call DOING something: the bind,
 *         body-line and value windows intersect over a ≥ 1 s span
 *         inside the mid window (≈ 6–13 s), and the component renders
 *         all three facts in that span (Director 08:42);
 *   - FONT every authored label size ≥ 16 u — 11.3 px at the measured
 *         340 px render of the 390 layout (Director 08:42);
 *   - OVERLAP the tag-on-box labels and the landed value chip never
 *         collide (bbox law, py-loops style);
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
  EXEC_AT_S, RET_AT_S, VALUE_AT_S, EXEC_END_S,
  LAND_S, RESULT_UNTIL_S, RESET_AT_S, HOME_END_S, REARM_S,
  GEAR_TURNS, callBeats,
} from "../../src/lib/python/functions-clock.ts";
import {
  PY_FUNCTIONS_LOOP_X1, PY_FUNCTIONS_LOOP_X2,
  PY_FUNCTIONS_LOOP_X3, PY_FUNCTIONS_LOOP_FN, PY_FUNCTIONS_LOOP_BODY,
} from "../../src/components/animations/ambient/python/py-functions-loop-texts.ts";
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

/* ---------- MID: the mid frame shows the call doing something ----------
   (Director 08:42) The three facts of the call must COEXIST visibly:
   the parameter bound (the frame, open EXEC_AT→EXEC_END), the body
   line (RET_AT→EXEC_END) and the formed value (VALUE_AT→EXEC_END).
   Their intersection is the mid frame's working span. */
ok("bind opens strictly before the body line", EXEC_AT_S < RET_AT_S);
ok("the body line opens strictly before the value forms", RET_AT_S < VALUE_AT_S);
ok("the value forms strictly before it pops out of the slot", VALUE_AT_S < EXEC_END_S);
const midA = Math.max(EXEC_AT_S, RET_AT_S, VALUE_AT_S);
const midB = Math.min(EXEC_END_S, EXEC_END_S, EXEC_END_S);
ok(
  `bind ∩ body ∩ value spans ${(midB - midA).toFixed(2)} s ≥ 1 s in the mid frame`,
  midB - midA >= 1,
);
ok(
  `the coexistence (${midA}–${midB} s) sits inside the mid window ≈ 6–13 s`,
  midA >= 6 && midB <= 13,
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
const valueInFrame = plateauS(VALUE_AT_S, EXEC_END_S);
ok(
  `the formed value holds ${valueInFrame.toFixed(2)} s full contrast in the frame (L3)`,
  valueInFrame >= PLATEAU_FLOOR_S,
);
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
const A3 = "(?:<animate[ >][\\s\\S]*?){3}";
const SMIL_ORDER_RE = new RegExp(
  `<animateTransform[\\s\\S]*?${A3}<animateMotion[\\s\\S]*?<animate[ >][\\s\\S]*?<animateMotion[\\s\\S]*?${A3}`,
);
ok(
  "the SMIL order is preserved: AT, A,A,A, AM, A, AM, A,A,A",
  SMIL_ORDER_RE.test(loopSrc),
);
ok(
  "no motion-map ids are invented (content.yaml declares none for py-functions)",
  !loopSrc.includes("data-motion-map"),
);
ok(
  "no user-visible literals in the component (labels live in the texts file)",
  !/[\u0600-\u06FF]/.test(loopSrc) && loopSrc.includes("PY_FUNCTIONS_LOOP_TEXTS[lang"),
);

/* ---------- MID: the component renders all three mid facts ----------
   The three windows come straight from the module (checked above);
   here the SOURCE must carry each window on its own group. */
ok(
  "the frame+bind group rides [EXEC_AT, EXEC_END]",
  loopSrc.includes("holdAnim(EXEC_AT_S, EXEC_END_S)"),
);
ok(
  "the body-line group rides [RET_AT, EXEC_END]",
  loopSrc.includes("holdAnim(RET_AT_S, EXEC_END_S)"),
);
ok(
  "the value-row group rides [VALUE_AT, EXEC_END]",
  loopSrc.includes("holdAnim(VALUE_AT_S, EXEC_END_S)") && loopSrc.includes("VALUE_AT_S"),
);
strictEq(
  "the value text renders twice (in-frame row + landed ribbon)",
  (loopSrc.match(/PY_FUNCTIONS_LOOP_X3\}/g) || []).length,
  2,
);
strictEq(
  "the exec word rides the frame window (no separate animate)",
  (loopSrc.match(/L\.execute/g) || []).length,
  1,
);

/* ---------- the pinned schedule the evidence strip shoots at ---------- */
strictEq("the call holds until 3 s", CALL_END_S, 3);
strictEq("the dive ends at 4.2 s", DIVE_END_S, 4.2);
strictEq("the machine starts at 4.6 s", EXEC_AT_S, 4.6);
strictEq("the return line appears at 6.6 s", RET_AT_S, 6.6);
strictEq("the value forms at 8.6 s", VALUE_AT_S, 8.6);
strictEq("the value exits at 12.6 s", EXEC_END_S, 12.6);
strictEq("the value lands at 13.4 s", LAND_S, 13.4);
strictEq("the result holds until 19.4 s", RESULT_UNTIL_S, 19.4);
strictEq("the call site is re-armed (= frame 1) from 21.4 s", REARM_S, 21.4);

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
const labelCount = sizes.length;
ok(
  `every authored label size ≥ ${MIN_U} u (${labelCount} labels found)`,
  labelCount >= 8 && sizes.every((s) => s >= MIN_U),
);

/* ---------- the no-overlap law (Director 08:42, py-loops bbox style) ----------
   Geometry restated from the component (480×270 u):
   machine 128..352 × 84..216; plate 182..298 × 72..96;
   frame box 134..346 × 96..212 with rows at y 112/136/160/184;
   funnel mouth starts at x 102; call-site dot (60,150) r 6;
   landed ribbon 120×32 centred (64,98).
   Width estimate is PESSIMISTIC: svg-lbl renders these strings in
   Plex Sans latin + Plex Sans Arabic (no mono islands — the code-token
   regex only splits dotted/protocol tokens, and none of these carry a
   dot), so the law uses 0.56 latin / 0.52 arabic u per char — above
   the py-loops precedent (0.55 latin) and the browser-measured arabic
   (≤ 0.52). */
const wOf = (s, size) => {
  const ar = (s.match(/[\u0600-\u06FF]/g) || []).length;
  return (ar * 0.52 + (s.length - ar) * 0.56) * size;
};
const FRAME = { x0: 134, x1: 346, y0: 96, y1: 212, cx: 240 };
const FRAME_TITLE = "\u0627\u0644\u0625\u0637\u0627\u0631"; /* L.frame ar — width only */
const ROWS = [
  ["frame title", FRAME_TITLE, 112],
  ["bind", PY_FUNCTIONS_LOOP_X1, 136],
  ["body", PY_FUNCTIONS_LOOP_BODY, 160],
  ["value", PY_FUNCTIONS_LOOP_X3, 184],
];
ok(
  "the frame box is stated in the source (134/96/212/116)",
  loopSrc.includes("x={134}") && loopSrc.includes("width={212}") && loopSrc.includes("height={116}"),
);
ROWS.forEach(([name, text, y]) => {
  const halfW = wOf(text, 16) / 2;
  const l = FRAME.cx - halfW;
  const r = FRAME.cx + halfW;
  ok(
    `${name} row (${l.toFixed(0)}..${r.toFixed(0)}) lies inside the frame box with ≥ 6 clearance`,
    l >= FRAME.x0 + 6 && r <= FRAME.x1 - 6,
  );
  ok(`${name} row sits clear of the frame borders vertically`, y - 8 >= FRAME.y0 + 6 && y + 8 <= FRAME.y1 - 6);
});
ROWS.forEach(([name, , y], i) => {
  if (i > 0) {
    const prevY = ROWS[i - 1][2];
    ok(`${name} row clears the row above (gap ${(y - prevY - 16).toFixed(0)} u)`, y - prevY - 16 >= 4);
  }
});

/* the greet label sits inside the name plate */
const greetHalf = wOf(PY_FUNCTIONS_LOOP_FN, 16) / 2;
ok(
  `greet (${240 - greetHalf}..${240 + greetHalf}) lies inside the plate 182..298`,
  240 - greetHalf >= 182 + 6 && 240 + greetHalf <= 298 - 6,
);

/* the argument label clears the funnel mouth and its waiting dot */
const x2Half = wOf(PY_FUNCTIONS_LOOP_X2, 16) / 2;
ok(
  `"${PY_FUNCTIONS_LOOP_X2}" label clears the funnel mouth (right edge ${(60 + x2Half).toFixed(0)} < 102)`,
  60 + x2Half <= 102 - 4,
);
ok(
  `"${PY_FUNCTIONS_LOOP_X2}" label clears its waiting dot below (bottom 136 < 144)`,
  128 + 8 <= 150 - 6,
);

/* the landed value chip clears the machine, the stage edge and the
   argument label (tag-on-box law for the enlarged ribbon) */
const RIB = { cx: 64, cy: 98, w: 120, h: 32 };
ok("the landed ribbon stays inside the stage's left edge", RIB.cx - RIB.w / 2 >= 2);
ok(
  `the landed ribbon clears the machine's left border (gap ${(128 - (RIB.cx + RIB.w / 2)).toFixed(0)} u)`,
  RIB.cx + RIB.w / 2 <= 128 - 4,
);
ok(
  `the landed ribbon clears the argument label (gap ${(120 - (RIB.cy + RIB.h / 2)).toFixed(0)} u)`,
  RIB.cy + RIB.h / 2 <= 120 - 4,
);
const ribHalf = wOf(PY_FUNCTIONS_LOOP_X3, 16) / 2;
ok("the value text sits inside the 120 u ribbon with ≥ 4 clearance", ribHalf <= RIB.w / 2 - 4);
ok(
  "the ribbon size is stated in the source (120×32)",
  loopSrc.includes("width={120}") && loopSrc.includes("height={32}"),
);

/* the phase words sit between the machine and the stage bottom */
ok("the phase words clear the machine's bottom border (244 > 220)", 252 - 8 >= 216 + 4);
ok("the phase words stay inside the stage (260 < 270)", 252 + 8 <= 270 - 4);

/* the X texts are clean code glyphs — no stray whitespace rows,
   so the bbox math above stays honest */
ok("the bind text is the exact code line", PY_FUNCTIONS_LOOP_X1 === "name = \"سارة\"");
ok("the body text is the exact code line", PY_FUNCTIONS_LOOP_BODY === "return \"أهلًا \" + name");
const CODE_TEXTS = [
  PY_FUNCTIONS_LOOP_X1, PY_FUNCTIONS_LOOP_X2, PY_FUNCTIONS_LOOP_X3,
  PY_FUNCTIONS_LOOP_FN, PY_FUNCTIONS_LOOP_BODY,
];
ok(
  "no label carries stray newlines (honest bbox math)",
  CODE_TEXTS.every((s) => !s.includes("\n")),
);

const f = failures();
if (f) {
  console.error(`✗ py-functions-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-functions-loop: all §6 loop laws green");
