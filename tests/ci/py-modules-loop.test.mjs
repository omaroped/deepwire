/*
 * PY-MODULES LOOP — the §6 loop laws as a test (D14-py-i).
 *
 *   Run: bun tests/ci/py-modules-loop.test.mjs
 *
 * The loop shows ONE real import→call→result per 24 s cycle. The
 * schedule comes from src/lib/python/modules-clock.ts — the SAME
 * pure module the component renders. This test re-derives every
 * number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real import→call→result sequence:
 *         rest → import → call → run → result → outro → reset,
 *         contiguous, each phase strictly after its cause;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades — the flying chips included;
 *   - L4  the outro closes before the wrap and the reset hold
 *         reaches it, so the last frame equals the first;
 *   - the component file states the period, renders the SAME
 *         module (no ad-hoc times at any window call site),
 *         keeps the SMIL inventory (3 animate + 1 animateMotion,
 *         same relative order as before the rebuild) and invents
 *         no motion-map ids (content.yaml declares none).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS,
  IMPORT_AT_S, FLY_AT_S, STAGGER_S, FLY_TRAVEL_S, IMPORT_END_S,
  CALL_AT_S, RUN_AT_S, RESULT_AT_S, OUTRO_AT_S, RESET_AT_S,
  flights, nameWindows, stageWindows, moduleBeats, plateauOk,
} from "../../src/lib/python/modules-clock.ts";
import {
  PY_MODULES_LOOP_TEXTS,
  PY_MODULES_LOOP_SYMBOLS,
  PY_MODULES_LOOP_NAMES,
  PY_MODULES_LOOP_STMT,
  PY_MODULES_LOOP_CALL,
  PY_MODULES_LOOP_RES,
} from "../../src/components/animations/ambient/python/py-modules-loop-texts.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the beats ARE the real import→call→result ---------- */
const beats = moduleBeats();
strictEq("the import cycle has its seven real beats", beats.length, 7);
strictEq(
  "the beats run in the real import order",
  beats.map((b) => b.name).join(">"),
  "rest>import>call>run>result>outro>reset",
);
ok("the sequence opens at t=0 (the resting stage)", beats[0].at === 0);
beats.forEach((b, i) => {
  if (i > 0) {
    ok(
      `beat ${b.name} opens when ${beats[i - 1].name} closes (contiguous)`,
      Math.abs(b.at - beats[i - 1].until) < 1e-9,
    );
  }
});
ok("the sequence closes exactly at the 24 s wrap", Math.abs(beats[beats.length - 1].until - PY_LOOP_DUR) < 1e-9);
ok("the stage rests before the statement stamps", IMPORT_AT_S > 0);
ok("the first name departs AFTER the statement lands (the import IS the cause)", FLY_AT_S > IMPORT_AT_S);

const N = PY_MODULES_LOOP_SYMBOLS.length;
const trips = flights(N);
strictEq("one crossing per tool, in module order", trips.length, N);
trips.forEach((f, i) => {
  if (i > 0) ok(`crossing ${i} departs after crossing ${i - 1} (names cross one by one)`, f.flyAt > trips[i - 1].flyAt);
  ok(`crossing ${i} lands after it departs`, f.landAt > f.flyAt);
  ok(`crossing ${i} takes exactly the module's travel time`, Math.abs(f.landAt - f.flyAt - FLY_TRAVEL_S) < 1e-9);
});
ok(
  "the import beat closes exactly when the LAST name lands",
  Math.abs(trips[N - 1].landAt - IMPORT_END_S) < 1e-9 && Math.abs(IMPORT_END_S - (FLY_AT_S + 2 * STAGGER_S + FLY_TRAVEL_S)) < 1e-9,
);
ok("the call is written only after import delivered the names (cause → effect)", CALL_AT_S > IMPORT_END_S);
ok("the call line is written before the lookup runs", CALL_AT_S < RUN_AT_S);
const wins = stageWindows();
const glow = wins.find((w) => w.id === "run-glow");
const result = wins.find((w) => w.id === "result");
ok("the lookup glow opens strictly after the call is written", glow.at > CALL_AT_S);
ok("the result lands the instant the run closes (effect of the run)", Math.abs(result.at - glow.until) < 1e-9);
ok("the result rests strictly before the outro fades it", OUTRO_AT_S > RESULT_AT_S);

/* ---------- L3: full-contrast plateaus ---------- */
wins.forEach((w) => {
  const p = plateauS(w.at, w.until);
  ok(`the ${w.id} window holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, plateauOk(w));
});
nameWindows(N).forEach((w, i) => {
  const p = plateauS(w.at, w.until);
  ok(`the landed name ${i} holds ${p.toFixed(2)} s full contrast (L3)`, plateauOk(w));
});
trips.forEach((f, i) => {
  const p = plateauS(f.at, f.until);
  ok(`the flying chip ${i} reads for ${p.toFixed(2)} s full contrast (L3)`, plateauOk(f));
});
const restHold = plateauS(RESET_AT_S, PY_LOOP_DUR, 0);
ok(`the resting stage holds ${restHold.toFixed(2)} s before the wrap (L3)`, restHold >= PLATEAU_FLOOR_S);
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
ok("the outro is exactly the symmetric fade (2 × FADE_S)", Math.abs(RESET_AT_S - (OUTRO_AT_S + 2 * FADE_S)) < 1e-9);
ok("the outro closes strictly before the 24 s wrap", RESET_AT_S < PY_LOOP_DUR);
ok("the reset hold reaches the wrap — the last frame equals the first", Math.abs(beats[beats.length - 1].until - PY_LOOP_DUR) < 1e-9);
const alive = wins.filter((w) => w.id !== "run-glow").map((w) => w.until).concat(nameWindows(N).map((w) => w.until));
ok("every dynamic layer is gone by the outro instant (nothing alive at the seam)", Math.max(...alive) <= OUTRO_AT_S + 1e-9 && glow.until < OUTRO_AT_S);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(
  new URL("../../src/components/animations/ambient/python/py-modules-loop.tsx", import.meta.url),
  "utf8",
);
ok(
  "the loop file states the 24 s period in its header (L6)",
  /DUR = PY_LOOP_DUR/.test(loopSrc) && /DUR = 24 s/.test(loopSrc),
);
ok(
  "the loop renders the pure module (no ad-hoc schedule)",
  loopSrc.includes("@/lib/python/modules-clock") && loopSrc.includes("stageWindows()") && loopSrc.includes("flights(") && loopSrc.includes("nameWindows("),
);
const callSites = [...loopSrc.matchAll(/holdAnim\(([^)]*)\)/g)].map((m) => m[1]);
ok(
  `every window call site is module-fed (${callSites.length} sites, no literal seconds)`,
  callSites.length >= 4 && callSites.every((a) => !/\d/.test(a)),
);
ok(
  "every SMIL element rides the ONE 24 s clock",
  !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")),
);
strictEq("the SMIL inventory is preserved: 3 <animate>", (loopSrc.match(/<animate[ >]/g) ?? []).length, 3);
strictEq(
  "the SMIL inventory is preserved: 1 <animateMotion>",
  (loopSrc.match(/<animateMotion/g) ?? []).length,
  1,
);
const seq = [...loopSrc.matchAll(/<(animateMotion|animate)(?=[ \n>])/g)].map((m) => m[1]);
strictEq(
  "the SMIL inventory keeps its exact relative order",
  seq.join(","),
  "animate,animate,animateMotion,animate",
);
ok(
  "no motion-map ids are invented (content.yaml declares none for py-modules)",
  !loopSrc.includes("data-motion-map"),
);
ok(
  "no user-visible literals in the component (labels live in the texts file)",
  !/[\u0600-\u06FF]/.test(loopSrc) && loopSrc.includes("PY_MODULES_LOOP_TEXTS[lang"),
);

/* ---------- the texts file: old keys intact, new keys additive ---------- */
strictEq("the namespace names are the symbols' full dotted paths", PY_MODULES_LOOP_NAMES.join("|"), "math.pi|math.sqrt|math.floor");
ok(
  "the landed names match the flying chips they replace",
  PY_MODULES_LOOP_NAMES.every((n, i) => n === `math.${PY_MODULES_LOOP_SYMBOLS[i].replace("()", "")}`),
);
strictEq("the written call is the real one", PY_MODULES_LOOP_CALL, "math.sqrt(16)");
strictEq("the returned value is the real one", PY_MODULES_LOOP_RES, "4.0");
strictEq("the written statement is the real one", PY_MODULES_LOOP_STMT, "import math");
ok("the old caption keys survive (additive change only)", "program" in PY_MODULES_LOOP_TEXTS.ar && "importMathSymbols" in PY_MODULES_LOOP_TEXTS.ar);
ok("the new cycle caption exists in AR truth and EN mirror", Boolean(PY_MODULES_LOOP_TEXTS.ar.cycle) && Boolean(PY_MODULES_LOOP_TEXTS.en.cycle));

/* ---------- the pinned schedule the evidence strip shoots at ---------- */
strictEq("the statement stamps at 1.2 s", IMPORT_AT_S, 1.2);
strictEq("the first name departs at 1.4 s", FLY_AT_S, 1.4);
strictEq("the departure stagger is 0.9 s", STAGGER_S, 0.9);
strictEq("one crossing takes 3 s", FLY_TRAVEL_S, 3);
strictEq("the import closes at 6.2 s", IMPORT_END_S, 6.2);
strictEq("the call line is written at 8 s", CALL_AT_S, 8);
strictEq("the lookup glow opens at 9.4 s", RUN_AT_S, 9.4);
strictEq("the result lands at 13.2 s", RESULT_AT_S, 13.2);
strictEq("the outro fades at 19 s", OUTRO_AT_S, 19);
strictEq("the stage rests (= frame 1) from 19.4 s", RESET_AT_S, 19.4);
strictEq(
  "the crossings are pinned",
  trips.map((f) => `${f.flyAt}->${f.landAt}`).join(" "),
  "1.4->4.4 2.3->5.3 3.2->6.2",
);

const f = failures();
if (f) {
  console.error(`✗ py-modules-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-modules-loop: all §6 loop laws green");
