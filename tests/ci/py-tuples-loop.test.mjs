/*
 * PY-TUPLES LOOP — the §6 loop laws as a test (D14-py-b).
 *
 *   Run: bun tests/ci/py-tuples-loop.test.mjs
 *
 * The loop shows ONE real pack → freeze → unpack cycle per 24 s
 * period. The schedule comes from src/lib/python/tuples-clock.ts —
 * the SAME pure module the component renders. This test re-derives
 * every number independently and pins the laws:
 *   - L6  the period is stated (24 s, the shared PY_LOOP_DUR) and
 *         inside 20–40 s, on the 0.25 s grid;
 *   - L5  the beats ARE the real pack/unpack sequence: values
 *         gather single-file, the parentheses close only after the
 *         last value lands, one unpack station per name in order,
 *         each hop landing inside its station;
 *   - L3  every caption/readout window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes before the wrap: the plates let go and
 *         the reset rest begins early enough that the last frame
 *         equals the first by construction;
 *   - the component file states the period, rides the SAME DUR
 *         (declared-vs-actual, gate A) with no ad-hoc times, keeps
 *         the SMIL inventory (6 <animate> + 2 <animateMotion>, in
 *         the baseline's order) and makes no undeclared motion-map
 *         claims (py-tuples declares no motionIdeas);
 *   - the font law (Director 08:42): every authored label ≥ 16 u
 *         (the stage renders 340 px inside the 390 phone card →
 *         ≥ 11 px rendered), the value circles chord-hold their
 *         16 u labels, and the landed value never leaves its name
 *         plate nor meets the name label (tag-on-box, bbox + the
 *         0.55 u/char estimator).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { PY_LOOP_DUR } from "../../src/lib/python/iteration.ts";
import {
  TUPLES_DUR, INTRO_S, PACK_S, HOLD_S, UNPACK_STATION_S, OUTRO_S,
  PACK_STAGGER_S, PACK_TRAVEL_S, PARENS_DELAY_S, HOP_DELAY_S, HOP_TRAVEL_S,
  CLEAR_DELAY_S, CLEAR_STAGGER_S, FADE_S, PLATEAU_FLOOR_S, plateauS, frac,
  packAt, holdAt, unpackAt, outroAt, resetAt,
  packSteps, parensCloseAt, unpackStations, frozenWindow, captionWindows,
} from "../../src/lib/python/tuples-clock.ts";
import { readFileSync } from "node:fs";

const N = 3; /* the tuple arity: (10, 20, 30) → x, y, z */

/* ---------- L6: the stated rhythm ---------- */
strictEq("the tuples clock rides the shared PY_LOOP_DUR", TUPLES_DUR, PY_LOOP_DUR);
ok(`period ${TUPLES_DUR} s is inside the 20–40 s band (L6)`, TUPLES_DUR >= 20 && TUPLES_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((TUPLES_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the beats ARE the real pack/unpack ---------- */
strictEq("the intro is 2.4 s", INTRO_S, 2.4);
strictEq("the pack window is 3.0 s", PACK_S, 3.0);
strictEq("the frozen hold is 3.6 s", HOLD_S, 3.6);
strictEq("one unpack station is 3.0 s", UNPACK_STATION_S, 3.0);
strictEq("the outro is 3.0 s", OUTRO_S, 3.0);
ok("the beats run in story order: pack → hold → unpack → outro → reset",
  packAt() < holdAt() && holdAt() < unpackAt() && unpackAt() < outroAt(N) && outroAt(N) < resetAt(N));
strictEq("the beats close at 9.0 s (unpack opens)", Math.round(unpackAt() * 100) / 100, 9.0);
strictEq("the outro opens at 18.0 s", Math.round(outroAt(N) * 100) / 100, 18.0);
strictEq("the reset rest opens at 21.0 s", Math.round(resetAt(N) * 100) / 100, 21.0);

const pack = packSteps(N);
strictEq("one pack step per value", pack.length, N);
pack.forEach((s, i) => {
  ok(`pack step ${i} covers value ${i}`, s.index === i);
  ok(i === 0 ? "pack 0 departs first (the queue's head)" : `pack ${i} departs after pack ${i - 1} (single-file queue)`,
    i === 0 || s.depart > pack[i - 1].depart);
  ok(`pack ${i} lands after it departs (cause → effect)`, s.arrive > s.depart);
  ok(`pack ${i} uses one glide of the module's travel time`,
    Math.abs(s.arrive - s.depart - PACK_TRAVEL_S) < 1e-9);
});
ok("the LAST value lands before the parentheses close (packing causes closing)",
  pack[N - 1].arrive < parensCloseAt(N));
ok("the parentheses close exactly PARENS_DELAY_S after the last landing",
  Math.abs(parensCloseAt(N) - pack[N - 1].arrive - PARENS_DELAY_S) < 1e-9);
ok("the tuple is fully closed before the freeze beat ends", parensCloseAt(N) <= holdAt());

const frozen = frozenWindow(N);
ok("the frozen window opens exactly when the parentheses close", Math.abs(frozen.from - parensCloseAt(N)) < 1e-9);
ok("the frozen window closes exactly when the unpack opens", Math.abs(frozen.until - unpackAt()) < 1e-9);

const stations = unpackStations(N);
strictEq("one station per name", stations.length, N);
stations.forEach((s, i) => {
  ok(`station ${i} covers name ${i}`, s.index === i);
  ok(i === 0 ? "station 0 opens at the unpack beat" : `station ${i} opens when station ${i - 1} closes (contiguous)`,
    i === 0 || Math.abs(s.at - stations[i - 1].until) < 1e-9);
  ok(`hop ${i} departs after its station opens`, s.depart > s.at);
  ok(`hop ${i} is one hop of the module's travel time`,
    Math.abs(s.land - s.depart - HOP_TRAVEL_S) < 1e-9);
  ok(`hop ${i} lands inside its station`, s.land < s.until);
  ok(`plate ${i} clears only after its value landed (cause → effect)`, s.clearAt > s.land);
  ok(i === 0 ? `plate ${i} is the first to let go` : `plate ${i} clears after plate ${i - 1} (ordered let-go)`,
    i === 0 || s.clearAt > stations[i - 1].clearAt);
});
ok("the unpack opens exactly when the freeze ends", Math.abs(stations[0].at - unpackAt()) < 1e-9);
ok("the last station closes exactly when the outro opens", Math.abs(stations[N - 1].until - outroAt(N)) < 1e-9);
ok("the plate clears walk the module's stagger",
  Math.abs(stations[1].clearAt - stations[0].clearAt - CLEAR_STAGGER_S) < 1e-9);

/* ---------- L3: full-contrast plateaus ---------- */
const caps = captionWindows(N);
const packCap = plateauS(caps.pack.from, caps.pack.until);
const frozenCap = plateauS(caps.frozen.from, caps.frozen.until);
const unpackCap = plateauS(caps.unpack.from, caps.unpack.until);
const capOk = (name, s) => ok(
  `${name} holds ${s.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, s >= PLATEAU_FLOOR_S);
capOk("the pack caption", packCap);
capOk("the frozen caption", frozenCap);
capOk("the unpack caption", unpackCap);
const frozenPlateau = plateauS(frozen.from, frozen.until);
ok(`the frozen tuple holds ${frozenPlateau.toFixed(2)} s full contrast (L3)`, frozenPlateau >= PLATEAU_FLOOR_S);
const platePlateau = plateauS(stations[0].land, stations[0].clearAt);
ok(`a bound value holds ${platePlateau.toFixed(2)} s on its plate (L3)`, platePlateau >= PLATEAU_FLOOR_S);
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
const lastClear = stations[N - 1].clearAt + FADE_S;
ok("the last plate lets go before the reset rest opens", lastClear <= resetAt(N));
ok("every caption closes before the reset rest opens",
  caps.pack.until <= resetAt(N) && caps.frozen.until <= resetAt(N) && caps.unpack.until <= resetAt(N));
ok("the reset rest fits before the wrap (last frame == first frame)", resetAt(N) < TUPLES_DUR);
ok("INTRO + PACK + HOLD + 3 stations + OUTRO fit one 24 s clock", resetAt(N) <= TUPLES_DUR);

/* ---------- fractions are SMIL-safe ---------- */
ok("every beat fraction is a 4-decimal string on [0,1]",
  [pack[0].depart, pack[2].arrive, stations[0].depart, stations[2].land, resetAt(N)]
    .every((t) => /^0\.\d{4}$|^1\.0000$/.test(frac(t, TUPLES_DUR))));

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(
  new URL("../../src/components/animations/ambient/python/py-tuples-loop.tsx", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)",
  /DUR = TUPLES_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)",
  loopSrc.includes("packSteps(TUPLE_VALS.length)") &&
  loopSrc.includes("unpackStations(TUPLE_NAMES.length)") &&
  loopSrc.includes("frozenWindow(TUPLE_NAMES.length)") &&
  loopSrc.includes("captionWindows(TUPLE_NAMES.length)"));
ok("the opacity windows ride the module's FADE_S", loopSrc.includes("s.depart - FADE_S"));
ok("every SMIL element rides the ONE 24 s clock",
  !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")));

/* the source-level SMIL inventory: 6 <animate> + 2 <animateMotion>,
 * in the same relative order the motion-map baseline records
 * (animate:1, animate:2, animateMotion:1, animate:3, animateMotion:2,
 * animate:4, animate:5, animate:6) */
const animates = loopSrc.match(/<animate(?!Motion)/g)?.length ?? 0;
const motions = loopSrc.match(/<animateMotion/g)?.length ?? 0;
strictEq("6 <animate> elements preserved (source level)", animates, 6);
strictEq("2 <animateMotion> elements preserved (source level)", motions, 2);
const seq = [...loopSrc.matchAll(/<animateMotion|<animate(?!Motion)/g)]
  .map((m) => (m[0] === "<animateMotion" ? "M" : "A"))
  .join("");
strictEq("the SMIL inventory keeps its relative order A,A,M,A,M,A,A,A", seq, "AAMAMAAA");

/* the motion-map law: py-tuples declares no motionIdeas, so the loop
 * must keep making NO claims (no unknown-idea findings for the gate) */
ok("the loop makes no undeclared motion-map claims", !loopSrc.includes("data-motion-map"));

/* the literals law: the component carries no Arabic prose at all */
ok("the component has no Arabic literals (labels come from the texts file)",
  !/[\u0600-\u06FF]/.test(loopSrc));

/* the texts file feeds the loop: data tokens + the caption keys */
const textsSrc = readFileSync(
  new URL("../../src/components/animations/ambient/python/py-tuples-loop-texts.ts", import.meta.url), "utf8");
ok("the texts file carries the tuple data (values + names)",
  textsSrc.includes("export const TUPLE_VALS") && textsSrc.includes("export const TUPLE_NAMES"));
ok("the texts file keeps the caption keys the loop renders",
  ["pack:", "frozen:", "unpack:", "packFreezeUnpack:"].every((k) => textsSrc.includes(k)));

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 4 && sizes.every((s) => s >= MIN_U));

/* the loop's data, parsed from the texts file (no drift) */
const TUP_VALS = [...(textsSrc.match(/export const TUPLE_VALS = \[([^\]]*)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const TUP_NAMES = [...(textsSrc.match(/export const TUPLE_NAMES = \[([^\]]*)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
strictEq("the tuple values parse from the texts file", TUP_VALS.length, N);
strictEq("the binding names parse from the texts file", TUP_NAMES.length, N);

/* the value circles hold their 16 u labels (the py-loops bead-chord
   math at the SMALLER landed radius r 12, label offset dy 1 — the
   pessimistic half-chord must still cover 0.55 u/char latin) */
ok(`the value circles hold a 16 u label (chord ${(2 * Math.sqrt(12 * 12 - 1)).toFixed(1)} ≥ half-width of ${TUP_VALS.join(", ")})`,
  TUP_VALS.every((v) => 2 * Math.sqrt(12 * 12 - 1 * 1) >= 0.55 * 16 * v.length));

/* ---------- the tag-on-box law (Director 08:42) ----------
   The most collision-prone pair: the unpacked value circle landing
   ON its name plate, right beside the plate's name label. Authored
   geometry (restated + pinned to the source): cells CW=104 wide,
   GAP=20 apart, the row starting at ROW_X=64 → cellCx(i) =
   116 + 124·i; the hop lands the r-12 circle at (cellCx + 26,
   PLATE_Y + 15) with PLATE_Y = TY + 58 = 208; each plate spans
   cellCx ± 55 × 208..238 and the name label centres
   (cellCx − 26, 223) at 16 u. Widths: 0.55 u/char latin
   (pessimistic, the py-loops precedent). */
const num = (name) => {
  const m = loopSrc.match(new RegExp("const " + name + " = (\\d+)"));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Number(m[1]);
};
const TY_C = num("TY"), CW_C = num("CW"), GAP_C = num("GAP"), ROW_X_C = num("ROW_X");
ok("the plate band is authored in the source (PLATE_Y = TY + 58, plates 110×30, hop → cellCx + 26, name at cellCx − 26, landed circle r 12)",
  loopSrc.includes("const PLATE_Y = TY + 58") &&
  loopSrc.includes("width={110} height={30}") &&
  loopSrc.includes("cellCx(i) + 26") &&
  loopSrc.includes("cellCx(i) - 26") &&
  loopSrc.includes("r={12}"));
const PLATE_Y_C = TY_C + 58, LAND_Y = PLATE_Y_C + 15, R_C = 12, U_C = 16;
const nameHalf = (0.55 * U_C * Math.max(...TUP_NAMES.map((n) => n.length))) / 2;
for (let i = 0; i < N; i++) {
  const cx = ROW_X_C + i * (CW_C + GAP_C) + CW_C / 2;
  const l = cx + 26 - R_C, r = cx + 26 + R_C;
  ok(`landed value ${TUP_VALS[i]} sits inside plate ${i} (x ${l}..${r}, y ${LAND_Y - R_C}..${LAND_Y + R_C})`,
    l >= cx - 55 + 2 && r <= cx + 55 - 2 && LAND_Y - R_C >= PLATE_Y_C + 2 && LAND_Y + R_C <= PLATE_Y_C + 30 - 2);
  ok(`landed value ${TUP_VALS[i]} clears its name label by ≥ 8 u (gap ${(l - (cx - 26 + nameHalf)).toFixed(1)})`,
    l - (cx - 26 + nameHalf) >= 8);
}

const f = failures();
if (f) {
  console.error(`✗ py-tuples-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-tuples-loop: all §6 loop laws green");
