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
import { PY_OPERATORS_LOOP_TEXTS } from "../../src/components/animations/ambient/python/py-operators-loop-texts.ts";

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

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 4 && sizes.every((s) => s >= MIN_U));

/* ---------- the no-overlap law (Director 08:42, estimator style) ----------
   Authored coords + the bbox estimator: ~0.55 u/char latin, ~0.52
   u/char arabic, vertical half-extent 0.6 u (dominant-baseline
   middle). The machine centre, tray row, slot columns and caption
   rows parse from the component; the 44×28 badge, 52×32 result chip,
   r-13 operand circles and the y 54/80/198 headers are restated here
   and PINNED with includes() checks so the law cannot drift. */
const charW = (ch, u) => (/[\u0600-\u06FF]/.test(ch) ? 0.52 : 0.55) * u;
const textW = (s, u) => [...s].reduce((w, ch) => w + charW(ch, u), 0);
const halfH = (u) => 0.6 * u;
const span = (s, u, x) => [x - textW(s, u) / 2, x + textW(s, u) / 2];
const num = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = (\\d+)`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Number(m[1]);
};
const GATE_M = loopSrc.match(/const GATE = \{ x: (\d+), y: (\d+) \}/);
const TRAY_M = loopSrc.match(/const TRAY = \{ seatX: (\d+), yA: GATE\.y - (\d+), yB: GATE\.y \+ (\d+), r: (\d+) \}/);
ok("the machine centre and tray row parse from the component",
  GATE_M != null && Number(GATE_M[1]) === 240 && Number(GATE_M[2]) === 118 &&
  TRAY_M != null && Number(TRAY_M[1]) === 88 && Number(TRAY_M[4]) === 13);
const GY = Number(GATE_M[2]), SEATX = Number(TRAY_M[1]), TR = Number(TRAY_M[4]);
const SX0 = num("RES_SLOT_X0"), SDX = num("RES_SLOT_DX"), EQY = num("EQ_Y");
const CAPY = num("CAPTION_Y"), CAPY2 = num("CAPTION_Y2");
ok("the slot columns sit where the equation law pins them (330 + i·98)", SX0 === 330 && SDX === 98);
ok("the caption rows sit where the stack law pins them (228 / 254)", CAPY === 228 && CAPY2 === 254);
ok("the static headers are authored at the pinned rows (y 54, y 80, nameplate GATE.y + 80)",
  loopSrc.includes("x={TRAY.seatX} y={54} size={16}") &&
  loopSrc.includes("y={80} size={16}") &&
  loopSrc.includes("y={GATE.y + 80} size={16}"));
ok("the loop renders the two-row caption from the additive keys", loopSrc.includes("L.cycleA") && loopSrc.includes("L.cycleB"));
ok("the cycle split keys exist in the texts file (additive)", textsSrc.includes("cycleA:") && textsSrc.includes("cycleB:"));

/* the equations co-run (both rest 15.4 → 21.2 s) yet never touch */
ok("the co-run premise holds: both equations rest on stage together", Math.max(...evals.map((e) => e.resAt)) < clearAt);
evals.forEach((e, i) => {
  const s = `${e.a} ${e.op} ${e.b} = ${e.result}`;
  const cx = SX0 + e.index * SDX;
  const l = cx - textW(s, MIN_U) / 2, r = cx + textW(s, MIN_U) / 2;
  ok(`equation "${s}" lies inside the 480 stage (x ${l.toFixed(0)}..${r.toFixed(0)})`, l >= 4 && r <= 476);
  ok(`equation "${s}" clears the machine body above it`, EQY - halfH(MIN_U) >= GY + 40 + 2);
  if (i > 0) {
    const p = evals[i - 1];
    const prevR = SX0 + p.index * SDX + textW(`${p.a} ${p.op} ${p.b} = ${p.result}`, MIN_U) / 2;
    ok(`equation "${s}" clears its left neighbour by ≥ 8 (gap ${(l - prevR).toFixed(1)})`, l - prevR >= 8);
  }
});

/* the chips hold their 16 u labels (the py-loops bead-chord math for
   the circles: the pessimistic half-chord at ±0.5 u covers the glyph) */
ok(`the operand circles hold a 16 u digit (r ${TR} chord)`,
  evals.every((e) => [e.a, e.b].every((d) => 2 * Math.sqrt(TR * TR - (0.5 * MIN_U) ** 2) >= 0.55 * MIN_U * String(d).length)));
evals.forEach((e) => {
  ok(`the operator badge holds "${e.op}" at ${MIN_U} u (44×28, 8 padding)`, textW(e.op, MIN_U) <= 44 - 8 && 2 * halfH(MIN_U) <= 28);
  ok(`the result chip holds "${e.result}" at ${MIN_U} u (52×32, 8 padding)`, textW(String(e.result), MIN_U) <= 52 - 8 && 2 * halfH(MIN_U) <= 32);
});

/* the static captions, both locales, against the geometry they share
   rows with: headers clear the trays (y 74) / slots (y 100), the
   nameplate clears the equation row, the caption stack closes the
   stage inside the 270-tall viewBox. */
const trayTop = GY - 26 - 18, slotTop = GY - 18;
for (const lang of ["ar", "en"]) {
  const T = PY_OPERATORS_LOOP_TEXTS[lang];
  const [opl, opr] = span(T.operands, MIN_U, SEATX);
  ok(`[${lang}] "${T.operands}" lies inside the 480 stage (x ${opl.toFixed(0)}..${opr.toFixed(0)})`, opl >= 4 && opr <= 476);
  ok(`[${lang}] "${T.operands}" clears the tray row below it (≥ 6)`, 54 + halfH(MIN_U) <= trayTop - 6);
  const [rl, rr] = span(T.results, MIN_U, SX0 + SDX);
  ok(`[${lang}] "${T.results}" lies inside the 480 stage (x ${rl.toFixed(0)}..${rr.toFixed(0)})`, rl >= 4 && rr <= 476);
  ok(`[${lang}] "${T.results}" clears the slot row below it (≥ 6)`, 80 + halfH(MIN_U) <= slotTop - 6);
  const [ml, mr] = span(T.theMachine, MIN_U, 240 - 29);
  ok(`[${lang}] "${T.theMachine}" lies inside the 480 stage (x ${ml.toFixed(0)}..${mr.toFixed(0)})`, ml >= 4 && mr <= 476);
  ok(`[${lang}] the machine nameplate clears the equation row vertically (≥ 4)`, 198 - halfH(MIN_U) >= EQY + halfH(MIN_U) + 4);
  ok(`[${lang}] the machine nameplate clears caption row A vertically (≥ 6)`, CAPY - halfH(MIN_U) >= 198 + halfH(MIN_U) + 6);
  ok(`[${lang}] the cycle split is the verbatim sentence (A + " " + B)`, `${T.cycleA} ${T.cycleB}` === T.cycle);
  for (const [key, y] of [["cycleA", CAPY], ["cycleB", CAPY2]]) {
    const [l, r] = span(T[key], MIN_U, 240);
    ok(`[${lang}] "${T[key]}" lies inside the 480 stage (x ${l.toFixed(0)}..${r.toFixed(0)})`, l >= 4 && r <= 476);
    ok(`[${lang}] "${T[key]}" sits inside the 270 stage (row y ${y})`, y - halfH(MIN_U) >= 2 && y + halfH(MIN_U) <= 268);
  }
  ok(`[${lang}] the caption rows keep a ≥ 4 u vertical gap`, CAPY2 - CAPY >= 2 * halfH(MIN_U) + 4);
}

const f = failures();
if (f) {
  console.error(`✗ py-operators-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-operators-loop: all §6 loop laws green");
