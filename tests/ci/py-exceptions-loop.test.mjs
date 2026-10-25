/*
 * PY-EXCEPTIONS LOOP — the §6 loop laws as a test (D14-py-f2).
 *
 *   Run: bun tests/ci/py-exceptions-loop.test.mjs
 *
 * The loop shows ONE real try → raise → except pass per 24 s cycle.
 * The schedule comes from src/lib/python/exceptions-clock.ts — the SAME
 * pure module the component renders. This test re-derives every number
 * independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s, on the grid;
 *   - L5  the beats ARE the real control flow: try executes first, the
 *         raise fires at the statement, the handler runs STRICTLY after
 *         the raise with no beat between (the traceback is skipped),
 *         and nothing of the try lives between the raise and the reset
 *         (the statements after the raise never run);
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s after its
 *         edge fades;
 *   - L4  the outro closes before the wrap and the first frame is
 *         restored before t = 24 — the seam closes by construction;
 *   - the component file states the period, rides the SAME DUR (gate A)
 *         with no ad-hoc times, and keeps the SMIL element inventory,
 *         the texts imports and the (absent) motion-map claims intact.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, FADE_S, PLATEAU_FLOOR_S, plateauS,
  TRY_AT, RAISE_AT, NET_AT, RESULT_AT, OUTRO_AT, RESTORE_AT,
  RETURN_S, ROLL_S, DIP_AT, DIP_PEAK, DIP_UNTIL,
  exceptionBeats, tryLiveSegments,
} from "../../src/lib/python/exceptions-clock.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);
strictEq("the loop rides the shared 24 s iteration clock", PY_LOOP_DUR, 24);

/* ---------- the grid: every beat boundary is deterministic ---------- */
const EDGES = [
  TRY_AT, RAISE_AT, NET_AT, RESULT_AT, OUTRO_AT, RESTORE_AT,
  DIP_AT, DIP_PEAK, DIP_UNTIL, RETURN_S, ROLL_S,
];
EDGES.forEach((t, i) => ok(`edge ${i} (${t} s) sits on the 0.25 s grid`, Math.abs((t * 4) % 1) < 1e-9));

/* ---------- L5: the beats ARE the control flow ---------- */
const beats = exceptionBeats();
strictEq("one beat per control-flow step (try, raise, handler, result, reset)", beats.length, 5);
strictEq("the beats run in the real order", beats.map((b) => b.id).join(">"), "try>raise>handler>result>reset");
beats.forEach((b, i) => {
  if (i > 0) {
    ok(
      `beat ${b.id} opens when beat ${beats[i - 1].id} closes (contiguous)`,
      Math.abs(b.at - beats[i - 1].until) < 1e-9,
    );
  }
});
ok("the try block executes BEFORE the raise (cause → effect)", beats[1].at > beats[0].at);
ok("the handler runs STRICTLY after the raise", beats[2].at > RAISE_AT && beats[2].at > beats[1].at);
ok(
  "no beat sits between the raise and the handler (the traceback is skipped)",
  Math.abs(beats[2].at - beats[1].until) < 1e-9,
);
ok("the jump is a visible flight, not an instant teleport", beats[1].until - beats[1].at >= 2.5);
ok("the result lands only after the handler ran", beats[3].at >= beats[2].until);
ok("the reset is the last beat and closes exactly at the wrap", Math.abs(beats[4].until - PY_LOOP_DUR) < 1e-9);

/* the statements after the raise inside try never run */
const [live, back] = tryLiveSegments();
ok("the try-live window closes exactly at the raise", Math.abs(live.until - RAISE_AT) < 1e-9);
ok(
  "the try-live state returns only at the reset, after the handling",
  Math.abs(back.at - RESTORE_AT) < 1e-9 && back.at > RESULT_AT,
);
ok(
  "nothing of the try executes between the raise and the reset",
  live.until <= RAISE_AT && back.at >= RESULT_AT,
);

/* ---------- L3: full-contrast plateaus ---------- */
const WINDOWS = [
  ["try-live hold", TRY_AT, RAISE_AT],
  ["restored try-live", RESTORE_AT, PY_LOOP_DUR],
  ["exception", RAISE_AT, RESULT_AT],
  ["handler window", NET_AT, RESULT_AT],
  ["graceful end", RESULT_AT, OUTRO_AT],
];
WINDOWS.forEach(([name, from, to]) => {
  const p = plateauS(from, to);
  ok(`${name} holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S);
});
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
ok("the outro closes before the wrap", OUTRO_AT + FADE_S < PY_LOOP_DUR);
ok("the first frame is restored before the wrap", RESTORE_AT + FADE_S < PY_LOOP_DUR);
ok("the reset begins after the graceful end closes", RESTORE_AT > OUTRO_AT);
ok("the ball's home glide fits before the wrap", RESTORE_AT + RETURN_S < PY_LOOP_DUR);
ok("the value's home glide fits before the wrap", OUTRO_AT + RETURN_S < PY_LOOP_DUR);
ok(
  "the net's dip is part of the catch, not of the result",
  DIP_AT > RAISE_AT && DIP_UNTIL < RESULT_AT,
);
ok("the dip straddles the landing", DIP_AT < NET_AT && NET_AT < DIP_PEAK);
ok("the value rolls out while the graceful end is open", ROLL_S > 0 && RESULT_AT + ROLL_S < OUTRO_AT);

/* ---------- the component file rides the same truth ---------- */
const LOOP_URL = "../../src/components/animations/ambient/python/py-exceptions-loop.tsx";
const loopSrc = readFileSync(new URL(LOOP_URL, import.meta.url), "utf8");
ok(
  "the loop file states the 24 s period in its header (L6)",
  /DUR = PY_LOOP_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc),
);
ok(
  "the loop renders the pure module (no ad-hoc schedule)",
  loopSrc.includes('from "@/lib/python/exceptions-clock"') && loopSrc.includes("tryLiveSegments()"),
);
[
  "RAISE_AT", "NET_AT", "RESULT_AT", "OUTRO_AT", "RESTORE_AT",
  "RETURN_S", "ROLL_S", "DIP_AT", "DIP_PEAK", "DIP_UNTIL",
].forEach((k) => ok(`the schedule rides the module's ${k}`, loopSrc.includes(k)));
const durRides = loopSrc.match(/dur=\{\`\$\{DUR\}s\`\}/g) ?? [];
strictEq("every SMIL element rides the ONE 24 s clock (7 elements)", durRides.length, 7);
ok("no literal dur= survives beside the module clock", !/\bdur="/.test(loopSrc.replace(/dur=\{\`\$\{DUR\}s\`\}/g, "")));

/* the SMIL element inventory is preserved exactly (source law) */
const tags = [...loopSrc.matchAll(/<animate(Motion|Transform)?\b/g)].map((m) => m[1] ?? "");
strictEq("4 <animate> elements", tags.filter((t) => t === "").length, 4);
strictEq("2 <animateMotion> elements", tags.filter((t) => t === "Motion").length, 2);
strictEq("1 <animateTransform> element", tags.filter((t) => t === "Transform").length, 1);
strictEq("the element order is preserved", tags.join(">"), ">Motion>Transform>>>Motion>");

/* the motion-map surface is unchanged: this loop declares no ideas and
   claims no elements (content.yaml has no motionIdeas section) */
ok("no data-motion-map claims exist to drift", !loopSrc.includes("data-motion-map"));

/* the literals law: the component renders labels by reference only */
ok("no Arabic literals leak into the component", !/[\u0600-\u06FF]/.test(loopSrc));
ok(
  "every label comes from the texts tree",
  loopSrc.includes("PY_EXCEPTIONS_LOOP_TEXTS[lang") && loopSrc.includes("L.bottomLine"),
);
ok("the labels re-export survives for the registry", /export \{ PY_EXCEPTIONS_LOOP_LABELS \}/.test(loopSrc));

/* the texts file carries the additive keys with AR truth + EN mirror */
const TEXTS_URL = "../../src/components/animations/ambient/python/py-exceptions-loop-texts.ts";
const textsSrc = readFileSync(new URL(TEXTS_URL, import.meta.url), "utf8");
[
  "tryKw", "stmtRisky", "stmtNext", "ballLbl", "tryExec",
  "handlerRuns", "resultValue", "finallyCall", "bottomLine",
].forEach((k) => ok(`the texts carry the ${k} key`, new RegExp(`${k}\\s*:`).test(textsSrc)));
ok("the texts keep their AR truth", /[\u0600-\u06FF]/.test(textsSrc));

/* ---------- the header-quoted math ---------- */
strictEq("the raise fires at 7 s", RAISE_AT, 7);
strictEq("the ball lands at 10.25 s", NET_AT, 10.25);
strictEq("the result lands at 14 s", RESULT_AT, 14);
strictEq("the graceful end closes at 18.75 s", OUTRO_AT, 18.75);
strictEq("the first frame is restored at 21 s", RESTORE_AT, 21);
ok(
  "try + jump + handler + grace + reset tile the one 24 s clock",
  TRY_AT < RAISE_AT && RAISE_AT < NET_AT && NET_AT < RESULT_AT
    && RESULT_AT < OUTRO_AT && OUTRO_AT < RESTORE_AT && RESTORE_AT < PY_LOOP_DUR,
);

const f = failures();
if (f) {
  console.error(`✗ py-exceptions-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-exceptions-loop: all §6 loop laws green");
