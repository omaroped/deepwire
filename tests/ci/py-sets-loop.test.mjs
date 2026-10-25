/*
 * PY-SETS LOOP — the §6 loop laws as a test (D14-py-j).
 *
 *   Run: bun tests/ci/py-sets-loop.test.mjs
 *
 * The loop shows ONE real dedup pass per 24 s cycle. The schedule
 * comes from src/lib/python/sets-clock.ts — the SAME pure module
 * the component renders. This test re-derives every number
 * independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s, on the
 *         0.25 s grid (gate A);
 *   - L5  the beats ARE the real add → reject → check sequence:
 *         the seats are new Set over the source's prefixes, the
 *         refused copy is the real second index, the rejection is
 *         strictly after the duplicate's arrival and the set size
 *         does not move through it, the last value lands only
 *         after the refusal clears, and the `in` probe answers
 *         True for the duplicated value;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes before the wrap: the size sequence
 *         returns to 0 and the empty pool holds to 24 s, so the
 *         last frame equals the first by construction;
 *   - the component file states the period, rides the SAME DUR,
 *         renders only the pure module, keeps the exact SMIL
 *         element inventory (7 <animate>, 0 <animateMotion>,
 *         0 <animateTransform>) and emits no data-motion-map
 *         (py-sets declares no motionIdeas).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS } from "../../src/lib/python/iteration.ts";
import {
  SOURCE, UNIQUE, DUP, setAfter, membershipProbe,
  ARRIVE_AT, DUP_AT, REJECT_AT, DUP_UNTIL, LAST_AT, CHECK_AT, OUTRO_AT,
  arriveWindow, grownWindow, attemptWindow, rejectWindow, completeWindow, checkWindow,
  allWindows, windowPlateau, isReadable, sizeSequence, outroClose,
} from "../../src/lib/python/sets-clock.ts";
import { PY_SETS_LOOP_TEXTS } from "../../src/components/animations/ambient/python/py-sets-loop-texts.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);
for (const t of [ARRIVE_AT, DUP_AT, REJECT_AT, DUP_UNTIL, LAST_AT, CHECK_AT, OUTRO_AT]) {
  ok(`beat ${t} s sits on the 0.25 s grid`, Math.abs((t * 4) % 1) < 1e-9);
}

/* ---------- L5: the beats ARE the real add → reject → check ---------- */
strictEq("the source is the step scene's walk-in order (one duplicate)", `${SOURCE.join(",")}|${new Set(SOURCE).size}`, "3,7,3,9|3");
strictEq("the seats ARE new Set(SOURCE)", UNIQUE.join(","), [...new Set(SOURCE)].join(","));
strictEq("the dedup really shrinks four values to three seats", UNIQUE.length, SOURCE.length - 1);
strictEq("the refused copy is the source's real third iteration", DUP.secondIndex, 2);
ok("the duplicated value really occurs twice in the source", SOURCE.filter((v) => v === DUP.value).length === 2);

strictEq("the grown state is the real set after two adds", setAfter(SOURCE, 2).join(","), "3,7");
strictEq("after the REFUSED add the set is STILL {3, 7} (the lesson)", setAfter(SOURCE, 3).join(","), "3,7");
ok("the refused add changes nothing at all", JSON.stringify(setAfter(SOURCE, 3)) === JSON.stringify(setAfter(SOURCE, 2)));
strictEq("the completed state is the real full dedup", setAfter(SOURCE, SOURCE.length).join(","), UNIQUE.join(","));

ok("the values arrive before the duplicate's attempt (L1 beginning → middle)", ARRIVE_AT < DUP_AT);
ok("the rejection is strictly after the duplicate's arrival (L1 cause → effect)", REJECT_AT > DUP_AT);
ok("the refusal vignette outlives its cause", DUP_UNTIL > REJECT_AT);
ok("the last value lands only after the refused copy clears", LAST_AT >= DUP_UNTIL);
ok("the membership check runs after the set is complete", CHECK_AT > LAST_AT);
strictEq("the check probes the duplicated value", membershipProbe(SOURCE).value, DUP.value);
strictEq("the check verdict is True (the value IS in — once)", membershipProbe(SOURCE).found, true);
strictEq("the probe's found IS the real `in` answer", membershipProbe(SOURCE).found, new Set(SOURCE).has(DUP.value));

/* ---------- L3: full-contrast plateaus ---------- */
for (const w of allWindows()) {
  const p = plateauS(w.at, w.until, FADE_S);
  ok(`window [${w.at}, ${w.until}] holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S);
  strictEq(`windowPlateau agrees with iteration.plateauS for [${w.at}, ${w.until}]`, windowPlateau(w), p);
  ok(`window [${w.at}, ${w.until}] is readable (isReadable)`, isReadable(w));
}
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
ok(`the outro closes at ${outroClose()} s, before the ${PY_LOOP_DUR} s wrap`, outroClose() <= PY_LOOP_DUR);
const sizes = sizeSequence();
strictEq("the size narrative is 0 → 2 → 3 → 0", sizes.map((s) => s.size).join(","), "0,2,3,0");
strictEq("the wrap returns to the start size (first == last)", sizes[0].size, sizes[sizes.length - 1].size);
for (let i = 1; i < sizes.length; i++) {
  ok(`size window ${i} opens when window ${i - 1} closes (contiguous)`, Math.abs(sizes[i].window.at - sizes[i - 1].window.until) < 1e-9);
}
strictEq("the size narrative holds to the wrap", sizes[sizes.length - 1].window.until, PY_LOOP_DUR);
ok(
  "the set size is unchanged across the whole rejection window",
  DUP_AT >= grownWindow.at && DUP_UNTIL <= grownWindow.until && setAfter(SOURCE, 3).length === setAfter(SOURCE, 2).length,
);
ok(`the dedup set rests a readable ${(OUTRO_AT - CHECK_AT).toFixed(1)} s before the fade`, OUTRO_AT - CHECK_AT >= 3);
ok(`the empty pool holds ${(PY_LOOP_DUR - OUTRO_AT).toFixed(1)} s to the wrap (the reset state)`, PY_LOOP_DUR - OUTRO_AT >= 2.5);
strictEq("the grown readout swaps exactly when the last value lands", grownWindow.until, completeWindow.at);
strictEq("the seated arrivals hold to the same outro fade as the completed set", arriveWindow.until, completeWindow.until);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-sets-loop.tsx", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = PY_LOOP_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop imports the pure module", loopSrc.includes("@/lib/python/sets-clock"));
ok("the loop renders the module's windows (no ad-hoc schedule)", ["arriveWindow", "grownWindow", "attemptWindow", "rejectWindow", "completeWindow", "checkWindow"].every((w) => loopSrc.includes(w)));
ok("the seats and readouts come from the module's real set math", loopSrc.includes("setAfter(SOURCE") && loopSrc.includes("membershipProbe(SOURCE)") && loopSrc.includes("DUP.value"));
ok("every hold rides a module window pair", (loopSrc.match(/holdAnim\((\w+)\.at, \1\.until\)/g) ?? []).length === 6);
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")));
strictEq("seven windows ride the one clock (7 × dur={`${DUR}s`})", (loopSrc.match(/dur=\{`\$\{DUR\}s`\}/g) ?? []).length, 7);
strictEq("the SMIL inventory is exactly 7 <animate>", (loopSrc.match(/<animate(?![A-Za-z])/g) ?? []).length, 7);
strictEq("the inventory carries 0 <animateMotion>", (loopSrc.match(/<animateMotion(?![A-Za-z])/g) ?? []).length, 0);
strictEq("the inventory carries 0 <animateTransform>", (loopSrc.match(/<animateTransform(?![A-Za-z])/g) ?? []).length, 0);
strictEq("no data-motion-map attrs (py-sets declares no motionIdeas)", (loopSrc.match(/data-motion-map="/g) ?? []).length, 0);
ok("no Arabic literals in the component (prose lives in the texts file)", !/[\u0600-\u06FF]/.test(loopSrc));

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const labelSizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${labelSizes.length} labels found)`, labelSizes.length >= 4 && labelSizes.every((s) => s >= MIN_U));

/* ---------- the no-overlap law (Director 08:42, estimator style) ----------
   Authored coords + the shared estimator: ~0.55 u/char latin,
   ~0.52 u/char arabic, at the authored 16 u. For the bigger type
   the gate vignette was re-anchored (gate 190/134, attempt caption
   140/106, s.add call 184/166, verdict 160/190) and the readout row
   re-spaced (grown/complete centred 220, check end-anchored 472). */
const estHalf = (text) => ((/[\u0600-\u06FF]/.test(text) ? 0.52 : 0.55) * 16 * text.length) / 2;
const POOL_C = { cx: 330, cy: 134, rx: 112, ry: 72 }; /* authored ellipse */
const rimLeft = (y) => POOL_C.cx - POOL_C.rx * Math.sqrt(1 - ((y - POOL_C.cy) / POOL_C.ry) ** 2);
ok("the pool and gate are authored where this law reads them",
  loopSrc.includes("const POOL = { cx: 330, cy: 134, rx: 112, ry: 72 }") && loopSrc.includes("const GATE = { x: 190, y: 134 }"));
ok("the vignette anchors are authored where this law reads them",
  loopSrc.includes("x={GATE.x - 50} y={GATE.y - 28}") && loopSrc.includes("x={GATE.x - 6} y={GATE.y + 32}") && loopSrc.includes("x={GATE.x - 30} y={GATE.y + 56}"));

/* digits hold inside their circles (the py-loops bead-chord math) */
const digitHalf = estHalf("3");
ok(`a 16 u digit fits the r-15 queue circles (chord ${(2 * Math.sqrt(15 * 15 - 8 * 8)).toFixed(1)} u)`, 2 * digitHalf <= 2 * Math.sqrt(15 * 15 - 8 * 8));
ok(`a 16 u digit fits the r-16 seat/gate circles (chord ${(2 * Math.sqrt(16 * 16 - 8 * 8)).toFixed(1)} u)`, 2 * digitHalf <= 2 * Math.sqrt(16 * 16 - 8 * 8));

/* the seats stay inside the pool (authored SEAT coords) */
ok("the three seats sit inside the pool ellipse",
  [[292, 112], [368, 112], [330, 162]].every(([sx, sy]) => ((sx - POOL_C.cx) / POOL_C.rx) ** 2 + ((sy - POOL_C.cy) / POOL_C.ry) ** 2 <= 1));

/* the top rows: the code line (centred 114, band 10..26) clears the
   queue caption (centred 114, band 30..46), both above the circles */
ok("the code row clears the queue caption below it (y bands)", 18 + 8 <= 38 - 8);
ok("the queue caption clears the queue circles below it", 38 + 8 <= 76 - 15);

/* the left corridor stack, top to bottom (glyph bands ≈ ±8 u at 16 u):
   queue row (76±15) · attempt caption 98..114 · gate circle 118..150 ·
   s.add() call 158..174 · verdict 182..198 · readout row 220..236 */
const attemptHalf = Math.max(estHalf(PY_SETS_LOOP_TEXTS.ar.attempt), estHalf(PY_SETS_LOOP_TEXTS.en.attempt));
ok("the attempt caption clears the queue row above it", 106 - 8 >= 76 + 15 + 4);
ok("the attempt caption clears the gate circle below it", 106 + 8 <= 134 - 16 - 2);
ok(`the attempt caption clears the pool rim at y 106 (${rimLeft(106).toFixed(0)})`, 140 + attemptHalf + 6 <= rimLeft(106));
const callHalf = estHalf("s.add(3)");
ok("the s.add() call clears the gate circle above it", 166 - 8 >= 134 + 16 + 2);
ok(`the s.add() call clears the pool rim at y 166 (${rimLeft(166).toFixed(0)})`, 184 + callHalf + 6 <= rimLeft(166));
const rejectedHalf = Math.max(estHalf(PY_SETS_LOOP_TEXTS.ar.rejected), estHalf(PY_SETS_LOOP_TEXTS.en.rejected));
ok("the verdict clears the s.add() call above it", 190 - 8 >= 166 + 8 + 2);
ok(`the verdict clears the pool rim at y 190 (${rimLeft(190).toFixed(0)})`, 160 + rejectedHalf + 6 <= rimLeft(190));

/* the readout row: the completed readout (centred 220) clears the
   end-anchored membership check (ends at 472), all inside the stage */
const completeHalf = estHalf("my_set = {3, 7, 9}");
const checkHalf = estHalf("3 in my_set → True");
ok(`the completed readout clears the check line (gap ${(472 - 2 * checkHalf - (220 + completeHalf)).toFixed(0)} u)`, 220 + completeHalf + 8 <= 472 - 2 * checkHalf);
ok("the check line ends ≥ 6 u inside the stage's right edge", 472 <= 480 - 6);
ok("the readout row clears the pool above it", 228 - 8 >= 134 + 72);

/* the bottom lesson stays inside the stage */
const lessonHalf = Math.max(estHalf(PY_SETS_LOOP_TEXTS.ar.lesson), estHalf(PY_SETS_LOOP_TEXTS.en.lesson));
ok(`the lesson (w ${(2 * lessonHalf).toFixed(0)} u) stays inside the 480 u stage`, 240 - lessonHalf >= 0 && 240 + lessonHalf <= 480);

const f = failures();
if (f) {
  console.error(`✗ py-sets-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-sets-loop: all §6 loop laws green");
