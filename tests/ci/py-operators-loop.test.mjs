/*
 * PY-OPERATORS LOOP — the §6 loop laws as a test (D14-py-n).
 *
 *   Run: bun tests/ci/py-operators-loop.test.mjs
 *
 * The loop shows ONE operator machine running TWO real evaluations per
 * 24 s cycle. The schedule AND the arithmetic come from
 * src/lib/python/operators-clock.ts — the SAME pure module the component
 * renders. This test re-derives every number independently and pins the
 * laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s, on the 0.25 s
 *         grid;
 *   - L5  the arithmetic is REAL: each result equals the true computation
 *         of its operands and operator (7 + 3 = 10, 6 * 4 = 24), the two
 *         evaluations are disjoint, and the beats run cause → effect
 *         (roll in → seat → the operator applies → the machine takes the
 *         operands → the result pops out and rests);
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s after its
 *         0.2 s edge fades;
 *   - L4  the outro closes before the wrap: the results fade by 21.2 s
 *         and the stage rests empty until 24, so the last frame equals
 *         the first by construction;
 *   - the component file states the period, rides the SAME DUR
 *         (declared-vs-actual, gate A), keeps the SMIL inventory EXACTLY
 *         (4 animate + 3 animateMotion + 1 animateTransform, in the
 *         original order) and invents no motion-map ids (content.yaml
 *         declares none for py-operators).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS,
  OP_INTRO_S, EVAL_S, ROLL_IN_S, ROLL_GAP_S, STAGGER_S, APPLY_AFTER_S,
  SLIDE_S, SLIDE_TAIL_S, RESULT_AFTER_S, RES_ROLL_S,
  BADGE_HOLD_S, OUTRO_CLEAR_S, GEAR_TURN_DEG,
  operatorEvals, operatorsOutroStart, resultsClearAt, applyOperator,
} from "../../src/lib/python/operators-clock.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);
strictEq("the period is the shared 24 s python loop clock", PY_LOOP_DUR, 24);

/* ---------- L5: the arithmetic is REAL ---------- */
const evals = operatorEvals();
strictEq("two evaluations per cycle", evals.length, 2);
const truth = (op, a, b) => (op === "+" ? a + b : op === "*" ? a * b : NaN);
evals.forEach((e, i) => {
  ok(`eval ${i} result is computed by the module's own applyOperator`, e.result === applyOperator(e.op, e.a, e.b));
  ok(`eval ${i} result equals the TRUE computation of ${e.a} ${e.op} ${e.b}`, e.result === truth(e.op, e.a, e.b));
});
strictEq("eval 0 is the addition 7 + 3 = 10", `${evals[0].a} ${evals[0].op} ${evals[0].b} = ${evals[0].result}`, "7 + 3 = 10");
strictEq("eval 1 is the multiplication 6 * 4 = 24", `${evals[1].a} ${evals[1].op} ${evals[1].b} = ${evals[1].result}`, "6 * 4 = 24");
ok(
  "the two evaluations are disjoint (different operator AND operands)",
  evals[0].op !== evals[1].op && !(evals[0].a === evals[1].a && evals[0].b === evals[1].b),
);

/* ---------- L5: the beats run cause → effect ---------- */
evals.forEach((e, i) => {
  const opens = i === 0
    ? Math.abs(e.at - OP_INTRO_S) < 1e-9
    : Math.abs(e.at - evals[i - 1].until) < 1e-9;
  ok(`eval ${i} opens ${i === 0 ? "after the intro rest" : "when the previous evaluation closes (contiguous)"}`, opens);
  ok(`eval ${i}: operand A starts rolling after the eval opens`, Math.abs(e.aAt - (e.at + ROLL_GAP_S)) < 1e-9 && e.aAt > e.at);
  ok(`eval ${i}: operand B rolls in staggered after A`, Math.abs(e.bAt - (e.aAt + STAGGER_S)) < 1e-9 && e.bAt > e.aAt);
  ok(`eval ${i}: operand A seats after its ${ROLL_IN_S} s roll`, Math.abs(e.aSeat - (e.aAt + ROLL_IN_S)) < 1e-9);
  ok(`eval ${i}: operand B seats after its roll`, Math.abs(e.bSeat - (e.bAt + ROLL_IN_S)) < 1e-9);
  ok(`eval ${i}: the operator fires only after BOTH operands seat (cause)`, Math.abs(e.applyAt - (e.bSeat + APPLY_AFTER_S)) < 1e-9 && e.applyAt > e.bSeat);
  ok(`eval ${i}: the machine finishes taking the operands in after the apply`, Math.abs(e.slideDone - (e.applyAt + SLIDE_S)) < 1e-9);
  ok(`eval ${i}: the result pops only after the slide completes (effect)`, Math.abs(e.resAt - (e.slideDone + RESULT_AFTER_S)) < 1e-9 && e.resAt > e.applyAt);
  ok(`eval ${i}: the result settles after its ${RES_ROLL_S} s travel`, Math.abs(e.resSeat - (e.resAt + RES_ROLL_S)) < 1e-9);
  ok(`eval ${i}: every beat lands inside the ${EVAL_S} s window`, e.until === e.at + EVAL_S && e.resSeat < e.until);
});

/* ---------- L3: full-contrast plateaus ---------- */
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);
evals.forEach((e, i) => {
  const badgeP = plateauS(e.applyAt, e.resSeat + BADGE_HOLD_S);
  ok(`the badge window holds ${badgeP.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, badgeP >= PLATEAU_FLOOR_S);
  const aP = plateauS(e.aAt, e.slideDone + SLIDE_TAIL_S);
  ok(`operand A holds ${aP.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, aP >= PLATEAU_FLOOR_S);
  const bP = plateauS(e.bAt, e.slideDone + SLIDE_TAIL_S);
  ok(`operand B holds ${bP.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, bP >= PLATEAU_FLOOR_S);
  const rP = plateauS(e.resAt, resultsClearAt());
  ok(`result ${i} rests ${rP.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, rP >= PLATEAU_FLOOR_S);
});

/* ---------- L4: the seam by construction ---------- */
const outro = operatorsOutroStart();
const clearAt = resultsClearAt();
ok("the outro starts exactly when the last evaluation closes", Math.abs(outro - evals[evals.length - 1].until) < 1e-9);
ok("the outro fade is the module's OUTRO_CLEAR_S", Math.abs(clearAt - (outro + OUTRO_CLEAR_S)) < 1e-9);
ok(`the resting results fade by ${clearAt} s, before the wrap`, clearAt < PY_LOOP_DUR);
ok(`the stage rests empty for ${(PY_LOOP_DUR - clearAt).toFixed(2)} s before the wrap (≥ 2 fades)`, PY_LOOP_DUR - clearAt >= 2 * FADE_S);
ok("the gear tiles the cycle: 120° per apply + one final turn = a whole 360 ≡ 0 at the wrap", GEAR_TURN_DEG * (evals.length + 1) === 360);

/* ---------- the pinned schedule the evidence strip shoots at ---------- */
strictEq("the intro rest ends at 1.2 s", OP_INTRO_S, 1.2);
strictEq("eval 0 opens at 1.2 s", Math.round(evals[0].at * 100) / 100, 1.2);
strictEq("eval 0's operator applies at 4 s", Math.round(evals[0].applyAt * 100) / 100, 4);
strictEq("eval 0's result pops at 5.8 s", Math.round(evals[0].resAt * 100) / 100, 5.8);
strictEq("eval 1 opens at 10.8 s", Math.round(evals[1].at * 100) / 100, 10.8);
strictEq("eval 1's operator applies at 13.6 s", Math.round(evals[1].applyAt * 100) / 100, 13.6);
strictEq("eval 1's result pops at 15.4 s", Math.round(evals[1].resAt * 100) / 100, 15.4);
strictEq("intro + 2 evaluations close at 20.4 s", Math.round(outro * 100) / 100, 20.4);
strictEq("the results clear at 21.2 s", Math.round(clearAt * 100) / 100, 21.2);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-operators-loop.tsx", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = PY_LOOP_DUR/.test(loopSrc) && /DUR = 24 s/.test(loopSrc));
ok(
  "the loop renders the pure module (no ad-hoc schedule or arithmetic)",
  loopSrc.includes("operatorEvals()") && loopSrc.includes("operatorsOutroStart()") && loopSrc.includes("resultsClearAt()"),
);
ok("the component imports the operators clock from @/lib/python", loopSrc.includes(`from "@/lib/python/operators-clock"`));
ok("DUR is the shared PY_LOOP_DUR", loopSrc.includes("const DUR = PY_LOOP_DUR;"));
ok(
  "every SMIL element rides the ONE 24 s clock (no literal dur)",
  !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")),
);
ok("the roll-ins are the module's ROLL_IN_S", loopSrc.includes("atS + ROLL_IN_S"));

/* the SMIL element inventory is preserved EXACTLY — counts AND kind order */
strictEq("the SMIL inventory is preserved: 4 <animate>", (loopSrc.match(/<animate[\s>]/g) ?? []).length, 4);
strictEq("the SMIL inventory is preserved: 3 <animateMotion>", (loopSrc.match(/<animateMotion/g) ?? []).length, 3);
strictEq("the SMIL inventory is preserved: 1 <animateTransform>", (loopSrc.match(/<animateTransform/g) ?? []).length, 1);
const kinds = [...loopSrc.matchAll(/<animate(Transform|Motion)?\b/g)].map((m) => (m[1] ? `animate${m[1]}` : "animate"));
strictEq(
  "the inventory keeps the original kind order",
  kinds.join(","),
  "animateTransform,animate,animate,animateMotion,animate,animateMotion,animate,animateMotion",
);

ok("no motion-map ids are invented (content.yaml declares none for py-operators)", !loopSrc.includes("data-motion-map"));
ok(
  "no user-visible literals in the component (labels live in the texts file)",
  !/[\u0600-\u06FF]/.test(loopSrc) && loopSrc.includes("PY_OPERATORS_LOOP_TEXTS[lang"),
);

/* ---------- the texts file stays additive (AR truth + EN mirror) ---------- */
const textsSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-operators-loop-texts.ts", import.meta.url), "utf8");
ok("the pre-existing keys stay (additive only)", textsSrc.includes("theMachine:") && textsSrc.includes("operands:") && textsSrc.includes("results:"));
ok("the cycle caption exists in both locales (additive key)", textsSrc.includes("cycle:"));
const enTexts = textsSrc.match(/en:\s*\{[^}]*\}/);
ok("the EN mirror carries no Arabic", enTexts != null && !/[\u0600-\u06FF]/.test(enTexts[0]));

/* ---------- the module is the L5 truth (computed, not decorated) ---------- */
const clockSrc = readFileSync(new URL("../../src/lib/python/operators-clock.ts", import.meta.url), "utf8");
ok("the module computes results with applyOperator (no hardcoded result strings)", /result:\s*applyOperator\(/.test(clockSrc));
ok("the module reuses the shared iteration clock", clockSrc.includes(`from "./iteration`));

const f = failures();
if (f) {
  console.error(`✗ py-operators-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-operators-loop: all §6 loop laws green");
