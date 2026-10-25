/*
 * PY-LISTS LOOP — the §6 loop laws as a test (D14-py-h).
 *
 *   Run: bun tests/ci/py-lists-loop.test.mjs
 *
 * The loop shows ONE real in-place mutation round-trip per 24 s
 * cycle. The schedule comes from src/lib/python/lists-clock.ts —
 * the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s, on the
 *         0.25 s grid (gate A);
 *   - L5  the beats ARE the real mutation sequence: append lands
 *         a cell at index = the list's real length (3 → 4), pop
 *         takes the real last index (4 → 3), each effect strictly
 *         after its cause, the ops in order with the grown rest
 *         between them, and the len readout honest (3 → 4 → 3);
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes before the wrap: the reset state is
 *         the initial state and holds to 24 s, so the last frame
 *         equals the first by construction;
 *   - the component file states the period, rides the SAME DUR,
 *         renders only the pure module, keeps the exact SMIL
 *         element inventory (5 <animate>, 0 <animateMotion>,
 *         0 <animateTransform>) and emits no data-motion-map
 *         (py-lists declares no motionIdeas);
 *   - the font law (Director 08:42): every authored label ≥ 16 u and
 *         every 16 u label stays inside its box / clears its row
 *         (estimator bbox law: ~0.55 u/char latin, ~0.52 u/char
 *         arabic).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "../../src/lib/python/iteration.ts";
import {
  APPEND_CAUSE_S, APPEND_LAND_S, APPEND_LEAVE_S, POP_CAUSE_S, POP_LIFT_S, POP_LEAVE_S,
  allWindows, lenSequence, listsMutations, newCellIndex,
} from "../../src/lib/python/lists-clock.ts";
import { readFileSync } from "node:fs";
import {
  BASE, NEW, PY_LISTS_LOOP_TEXTS, PY_LISTS_LOOP_APPEND, PY_LISTS_LOOP_POP,
} from "../../src/components/animations/ambient/python/py-lists-loop-texts.ts";

const BASE_LEN = 3; /* the loop's base list: three fruits */

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);
for (const t of [APPEND_CAUSE_S, APPEND_LAND_S, APPEND_LEAVE_S, POP_CAUSE_S, POP_LIFT_S, POP_LEAVE_S]) {
  ok(`beat ${t} s sits on the 0.25 s grid`, Math.abs((t * 4) % 1) < 1e-9);
}

/* ---------- L5: the beats ARE the real mutation sequence ---------- */
const [appendOp, popOp] = listsMutations(BASE_LEN);
strictEq("the append is the first op", appendOp.op, "append");
strictEq("the pop is the second op", popOp.op, "pop");
strictEq("the appended cell lands at the list's real length (index 3)", appendOp.index, BASE_LEN);
strictEq("append moves len 3 → 4", `${appendOp.lenBefore}->${appendOp.lenAfter}`, "3->4");
strictEq("pop takes the real last index (len − 1 = 3)", popOp.index, appendOp.lenAfter - 1);
strictEq("pop moves len 4 → 3", `${popOp.lenBefore}->${popOp.lenAfter}`, "4->3");
ok("the append effect is strictly after its cause (L1 cause → effect)", appendOp.effectAt > appendOp.causeAt);
ok("the pop effect is strictly after its cause (L1 cause → effect)", popOp.effectAt > popOp.causeAt);
ok("the pop can only announce after the append has landed", popOp.causeAt > appendOp.effectAt);
ok("each arrow leaves after its own effect landed", appendOp.opUntil > appendOp.effectAt && popOp.opUntil > popOp.effectAt);
strictEq("the append lands at the module's stated 4.5 s beat", appendOp.effectAt, APPEND_LAND_S);
strictEq("the pop lifts at the module's stated 15 s beat", popOp.effectAt, POP_LIFT_S);
strictEq("the appended cell's slot IS the base length", newCellIndex(BASE_LEN), BASE_LEN);

/* the len readout is the honest 3 → 4 → 3 */
const lens = lenSequence(BASE_LEN);
strictEq("the len readout shows exactly three holds", lens.length, 3);
strictEq("the len sequence is 3 → 4 → 3", lens.map((s) => s.len).join(","), `${BASE_LEN},${BASE_LEN + 1},${BASE_LEN}`);
strictEq("the wrap returns to the start len (first == last)", lens[0].len, lens[2].len);
strictEq(
  "the grown hold is exactly the between-effects window (land → lift)",
  `${lens[1].window.at}->${lens[1].window.until}`,
  `${appendOp.effectAt}->${popOp.effectAt}`,
);

/* ---------- L3: full-contrast plateaus ---------- */
for (const w of allWindows()) {
  const p = plateauS(w.at, w.until);
  ok(`window [${w.at}, ${w.until}] holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S);
}
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
const [, , grown, , restOutro] = allWindows();
strictEq("the reset state opens exactly when the cell lifts off", restOutro.at, POP_LIFT_S);
strictEq("the reset state holds all the way to the wrap", restOutro.until, PY_LOOP_DUR);
strictEq("the reset state IS the initial state (same len)", lens[2].len, lens[0].len);
ok(`the reset state rests a readable ${(restOutro.until - restOutro.at).toFixed(1)} s before the wrap`, restOutro.until - restOutro.at >= 3);
strictEq(
  "the len windows tile the whole cycle with no gap",
  `${lens[0].window.until},${lens[1].window.until},${lens[2].window.until}`,
  `${grown.at},${restOutro.at},${PY_LOOP_DUR}`,
);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-lists-loop.tsx", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = PY_LOOP_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", loopSrc.includes("listsMutations(BASE.length)") && loopSrc.includes("lenSequence(BASE.length)"));
ok("the landed cell's index is the module's real index math", loopSrc.includes("newCellIndex(BASE.length)"));
ok("the arrows ride the module's cause → leave windows", loopSrc.includes("appendOp.causeAt") && loopSrc.includes("popOp.causeAt") && loopSrc.includes("opUntil"));
ok("the grown state rides the module's between-effects window", loopSrc.includes("grownWindow.at") && loopSrc.includes("grownWindow.until"));
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")));
strictEq("five windows ride the one clock (5 × dur={`${DUR}s`})", (loopSrc.match(/dur=\{`\$\{DUR\}s`\}/g) ?? []).length, 5);
strictEq("the SMIL inventory is exactly 5 <animate>", (loopSrc.match(/<animate(?![A-Za-z])/g) ?? []).length, 5);
strictEq("the inventory carries 0 <animateMotion>", (loopSrc.match(/<animateMotion(?![A-Za-z])/g) ?? []).length, 0);
strictEq("the inventory carries 0 <animateTransform>", (loopSrc.match(/<animateTransform(?![A-Za-z])/g) ?? []).length, 0);
strictEq("no data-motion-map attrs (py-lists declares no motionIdeas)", (loopSrc.match(/data-motion-map="/g) ?? []).length, 0);
ok("no Arabic literals in the component (prose lives in the texts file)", !/[\u0600-\u06FF]/.test(loopSrc));

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px wide inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 4 && sizes.every((s) => s >= MIN_U));

/* ---------- the no-overlap law (estimator style, Director 08:42) ----------
   bbox law: ~0.55 u/char latin, ~0.52 u/char arabic at the authored
   size; half-height = u/2. The STRINGS come from the texts module —
   the same source the component renders; the COORDS are the authored
   geometry, regex-pinned below against drift. */
const W = (s, u = 16) =>
  [...s].reduce(
    (w, ch) => w + (ch.codePointAt(0) >= 0x0600 && ch.codePointAt(0) <= 0x06ff ? 0.52 : 0.55),
    0,
  ) * u;
const CELL = 106;
const X0 = 46;
const CELL_W = 96;
ok(
  "the law's geometry is the component's authored geometry (D14-py-font-2)",
  /const CELL = 106;/.test(loopSrc) &&
    /const X0 = 46;/.test(loopSrc) &&
    /const Y = 150;/.test(loopSrc) &&
    /x=\{210\} y=\{230\}/.test(loopSrc) &&
    /x=\{390\} y=\{230\}/.test(loopSrc) &&
    /x=\{90\} y=\{230\}/.test(loopSrc) &&
    /x=\{240\} y=\{258\}/.test(loopSrc),
);

/* every cell label fits its cell (the cells carry BASE/NEW in both languages) */
for (const b of [...BASE, NEW]) {
  ok(`cell "${b}" fits its ${CELL_W} u cell (w ${W(b).toFixed(0)} ≤ ${CELL_W - 12})`, W(b) <= CELL_W - 12);
}

/* the bottom readout row (y 230): state | fruits[3] | len(fruits) — one row, no collisions */
const fruitsLine = `fruits[${newCellIndex(BASE.length)}] = "${NEW}"`;
const lenLine = `len(fruits) = ${BASE.length + 1}`; /* the widest hold of the readout */
const stateHalf = Math.max(W(PY_LISTS_LOOP_TEXTS.ar.state), W(PY_LISTS_LOOP_TEXTS.en.state)) / 2;
ok(
  `the state caption clears the fruits line (gap ${(210 - W(fruitsLine) / 2 - (90 + stateHalf)).toFixed(1)} u)`,
  210 - W(fruitsLine) / 2 - (90 + stateHalf) >= 8,
);
ok(
  `the fruits line clears the len readout (gap ${(390 - W(lenLine) / 2 - (210 + W(fruitsLine) / 2)).toFixed(1)} u)`,
  390 - W(lenLine) / 2 - (210 + W(fruitsLine) / 2) >= 8,
);
ok(
  `the len readout stays inside the stage (right edge ${(390 + W(lenLine) / 2).toFixed(0)} ≤ 474)`,
  390 + W(lenLine) / 2 <= 480 - 6,
);

/* the vertical label bands clear one another: cells (151) / index row (194) / readout row (230) / caption (258) */
for (const [a, b] of [[151, 194], [194, 230], [230, 258]]) {
  ok(`the label bands ${a}→${b} clear vertically (gap ${b - a - 16} u)`, b - a >= 16 + 8);
}

/* the two cause chips never share the stage (disjoint windows), and each sits inside it */
ok("the append and pop chips never co-appear (disjoint windows)", allWindows()[1].until <= allWindows()[3].at);
const chipX = X0 + newCellIndex(BASE.length) * CELL + 34; /* the authored newX + 34 */
const chipHalf = Math.max(W(PY_LISTS_LOOP_APPEND), W(PY_LISTS_LOOP_POP)) / 2;
ok(
  `the cause chips sit inside the stage (x ${(chipX - chipHalf).toFixed(0)}..${(chipX + chipHalf).toFixed(0)})`,
  chipX - chipHalf >= 6 && chipX + chipHalf <= 480 - 6,
);

/* L2 fill, re-pinned on the authored geometry: the grown chain spans 414 u of 480 */
ok(
  `the grown chain keeps the L2 fill floor (${(((X0 + BASE.length * CELL + CELL_W - X0) / 480) * 100).toFixed(1)} % ≥ 55 %)`,
  (X0 + BASE.length * CELL + CELL_W - X0) / 480 >= 0.55,
);

const f = failures();
if (f) {
  console.error(`✗ py-lists-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-lists-loop: all §6 loop laws green");
