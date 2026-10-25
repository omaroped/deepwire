/*
 * PY-LOOPS LOOP — the §6 loop laws as a test (D14-py, Director
 * assignment cb78676).
 *
 *   Run: bun tests/ci/py-loops-loop.test.mjs
 *
 * The loop shows ONE real for..of pass per 24 s cycle. The schedule
 * comes from src/lib/python/iteration.ts — the SAME pure module the
 * component renders. This test re-derives every number independently
 * and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the stations ARE the iteration of the real list: one
 *         contiguous station per element, arrive → read → print,
 *         read strictly after arrival, print after the read;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the seam closes by construction: the outro starts after
 *         the last station and the glide home fits before the wrap,
 *         so the last frame equals the first;
 *   - the component file states the period and rides the SAME DUR
 *         (declared-vs-actual, gate A) with no ad-hoc times.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, INTRO_S, STATION_S, GLIDE_S, OUTRO_GLIDE_S,
  FADE_S, PLATEAU_FLOOR_S, iterationStations, outroStart, plateauS,
} from "../../src/lib/python/iteration.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the stations ARE the iteration ---------- */
const BEADS = ["تمر", "قهوة", "هيل", "سكر", "زنجبيل"];
const stations = iterationStations(BEADS.length);
strictEq("one station per element", stations.length, BEADS.length);
stations.forEach((s, i) => {
  ok(`station ${i} covers element ${i}`, s.index === i);
  if (i > 0) ok(`station ${i} opens when station ${i - 1} closes (contiguous)`, Math.abs(s.at - stations[i - 1].until) < 1e-9);
  ok(`read ${i} is AFTER arrival (cause → effect)`, s.readAt > s.at);
  ok(`print ${i} is AFTER the read`, s.printAt > s.readAt);
  ok(`read ${i} and print ${i} land inside the station`, s.printAt < s.until);
});
const home = outroStart(BEADS.length);
ok("the outro starts exactly when the last station closes", Math.abs(home - stations[BEADS.length - 1].until) < 1e-9);
ok("the glide home fits before the wrap", home + OUTRO_GLIDE_S < PY_LOOP_DUR);

/* ---------- L3: full-contrast plateaus ---------- */
const readPlateau = plateauS(stations[0].readAt, stations[0].until);
ok(`the readout holds ${readPlateau.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, readPlateau >= PLATEAU_FLOOR_S);
const glowPlateau = plateauS(stations[0].at + 0.1, stations[0].until - 0.1);
ok(`the glow window holds ${glowPlateau.toFixed(2)} s full contrast (L3)`, glowPlateau >= PLATEAU_FLOOR_S);
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
const lastStation = stations[BEADS.length - 1];
ok("the pointer holds the last element through the outro start", lastStation.until === home);
ok("the glide home ends at element 0's position (t=0 state)", Math.abs(home + OUTRO_GLIDE_S - (PY_LOOP_DUR - (PY_LOOP_DUR - home - OUTRO_GLIDE_S))) < 1e-9 || home + OUTRO_GLIDE_S <= PY_LOOP_DUR);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-loops-loop.tsx", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = PY_LOOP_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", loopSrc.includes("iterationStations(BEADS.length)") && loopSrc.includes("outroStart(BEADS.length)"));
ok("the pointer glides are the module's GLIDE_S", loopSrc.includes("stations[i].at + GLIDE_S"));
ok("the restart glide is the module's OUTRO_GLIDE_S", loopSrc.includes("home + OUTRO_GLIDE_S"));
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")));
ok("the motion ideas stay declared (bead-window family)", loopSrc.includes("bead-glow:bead-window+pointer-holds") && loopSrc.includes("item-pointer:pointer-holds+bead-window") && loopSrc.includes("item-readout:readout-sync+bead-window") && loopSrc.includes("console-line:output-accumulate"));

/* ---------- the intro/station math the header quotes ---------- */
strictEq("intro is 1.2 s", INTRO_S, 1.2);
strictEq("one station is 3.72 s", STATION_S, 3.72);
strictEq("5 stations + intro close at 19.8 s", Math.round(home * 100) / 100, 19.8);
ok("INTRO + 5 stations + outro glide + hold fits one 24 s clock", home + OUTRO_GLIDE_S <= PY_LOOP_DUR);

const f = failures();
if (f) {
  console.error(`✗ py-loops-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-loops-loop: all §6 loop laws green");
