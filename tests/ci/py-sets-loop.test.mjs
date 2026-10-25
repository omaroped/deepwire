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

const f = failures();
if (f) {
  console.error(`✗ py-sets-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-sets-loop: all §6 loop laws green");
