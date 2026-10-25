/*
 * PY-OOP LOOP — the §6 loop laws as a test (D14-py-d).
 *
 *   Run: bun tests/ci/py-oop-loop.test.mjs
 *
 * The loop shows ONE method call on ONE object per 24 s cycle. The
 * schedule comes from src/lib/python/oop-clock.ts — the SAME pure
 * module the component renders. This test re-derives every number
 * independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real method-call sequence: the call is
 *         placed before the press moves, the call lands at the
 *         execute beat, the body runs on the object's own data, and
 *         ONLY THEN does the attribute change (apply opens strictly
 *         after the execute window closes);
 *   - L3  every readable window holds FULL contrast ≥ 2.5 s after
 *         its edge fades;
 *   - L4  the seam closes by construction: the reset fades finish
 *         before the wrap and the card's path glides home empty, so
 *         the last frame equals the first;
 *   - the component file states the period, renders ONLY from the
 *         pure module, and keeps the source SMIL inventory (5
 *         animate + 1 animateMotion + 2 animateTransform, same
 *         relative order) with the declared motion ideas intact;
 *   - the font law (Director 08:42): every authored label ≥ 16 u
 *         (the stage renders 340 px inside the 390 phone card →
 *         ≥ 11 px rendered), the frame/card/bubble honestly sized
 *         for 16 u text, and the call-line tag clear of the dipped
 *         class frame (tag-on-box, 0.55 u/char estimator).
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  OOP_DUR, oopBeats, oopReadWindows, oopPlateau, OOP_PLATEAU_FLOOR_S,
  BIRTH_AT, RIDE_AT, RIDE_UNTIL, CALL_TEXT_AT, CALL_TEXT_UNTIL, RAM_DOWN_AT, CONTACT,
  RAM_HOLD_UNTIL, RAM_UP_UNTIL, FIRE_AT, FIRE_UNTIL, APPLY_AT,
  ROLL_OUT_AT, CARD_UNTIL, GLIDE_HOME_UNTIL, pressTimeline, cardPath,
} from "../../src/lib/python/oop-clock.ts";
import { FADE_S, PLATEAU_FLOOR_S, PY_LOOP_DUR } from "../../src/lib/python/iteration.ts";
import { readFileSync } from "node:fs";

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${OOP_DUR} s is inside the 20–40 s band (L6)`, OOP_DUR >= 20 && OOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((OOP_DUR * 4) % 1) < 1e-9);
strictEq("the oop clock inherits the python standard's 24 s", OOP_DUR, PY_LOOP_DUR);

const GRID = 0.25;
const onGrid = (t) => Math.abs(t / GRID - Math.round(t / GRID)) < 1e-9;
const ALL_TIMES = [
  BIRTH_AT, RIDE_AT, RIDE_UNTIL, CALL_TEXT_AT, RAM_DOWN_AT, CONTACT,
  RAM_HOLD_UNTIL, RAM_UP_UNTIL, FIRE_AT, FIRE_UNTIL, APPLY_AT,
  ROLL_OUT_AT, CARD_UNTIL, GLIDE_HOME_UNTIL,
];
ok("every module time sits on the 0.25 s grid", ALL_TIMES.every(onGrid));

/* ---------- L5: the beats ARE the real method call ---------- */
const B = oopBeats();
const seq = [B.intro, B.call, B.execute, B.apply, B.outro];
strictEq("five beats: intro, call, execute, apply, outro", seq.length, 5);
ok("the cycle opens at t=0", B.intro.at === 0);
ok("the cycle closes at the wrap", B.outro.until === OOP_DUR);
for (let i = 1; i < seq.length; i++) {
  ok(`beat ${i} opens when beat ${i - 1} closes (contiguous)`, Math.abs(seq[i].at - seq[i - 1].until) < 1e-9);
}
ok("INTRO + call + execute + apply + outro tile the 24 s clock", Math.abs(seq.reduce((a, b) => a + (b.until - b.at), 0) - OOP_DUR) < 1e-9);
ok("the call line is PLACED before the press moves (call → land)", CALL_TEXT_AT < RAM_DOWN_AT);
strictEq("the call LANDS exactly at the execute beat (ram bottoms at contact)", CONTACT, B.execute.at);
strictEq("the fire window opens at the exact contact moment", FIRE_AT, CONTACT);
ok("the body finishes inside the execute beat", FIRE_UNTIL <= B.execute.until);
ok("the press holds through the body run and releases after it", CONTACT < RAM_HOLD_UNTIL && RAM_HOLD_UNTIL < RAM_UP_UNTIL && RAM_UP_UNTIL >= FIRE_UNTIL);
ok("THE LAW: the attribute change lands strictly after the body ran", APPLY_AT >= B.execute.until && APPLY_AT > FIRE_UNTIL);
ok("the apply window opens inside the apply beat", APPLY_AT >= B.apply.at && APPLY_AT < B.apply.until);
ok("the object is born inside the intro", BIRTH_AT >= B.intro.at && BIRTH_AT < B.intro.until);
ok("the ride starts after birth completes and ends before the call beat", RIDE_AT > BIRTH_AT && RIDE_UNTIL <= B.call.at);

/* ---------- L3: full-contrast plateaus ---------- */
const R = oopReadWindows();
for (const [name, w] of Object.entries(R)) {
  const p = oopPlateau(w);
  ok(`the ${name} window holds ${p.toFixed(2)} s full contrast ≥ ${OOP_PLATEAU_FLOOR_S} (L3)`, p >= OOP_PLATEAU_FLOOR_S);
}
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);
strictEq("the oop floor is the shared python floor", OOP_PLATEAU_FLOOR_S, PLATEAU_FLOOR_S);

/* ---------- L4: the seam by construction ---------- */
ok("every readable window closes before the wrap", [R.callText.until, R.fire.until, R.apply.until, R.card.until].every((u) => u <= OOP_DUR));
ok("the changed object departs only after the change landed", ROLL_OUT_AT > APPLY_AT);
ok("the empty-belt glide home fits inside the cycle", GLIDE_HOME_UNTIL > CARD_UNTIL && GLIDE_HOME_UNTIL <= OOP_DUR);
const ride = cardPath(0.2609);
const rideKps = ride.keyPoints.split(";");
ok("the card's path closes on itself (keyPoints[0] == keyPoints[-1])", rideKps[0] === rideKps[rideKps.length - 1]);
const rideKts = ride.keyTimes.split(";").map(Number);
ok("the ride keyTimes span [0,1], strictly increasing", rideKts[0] === 0 && rideKts[rideKts.length - 1] === 1 && rideKts.every((t, i) => i === 0 || t > rideKts[i - 1]));

/* ---------- the press timeline is the landed call ---------- */
const press = pressTimeline();
const pressKts = press.keyTimes.split(";").map(Number);
ok("the press keyTimes span [0,1], strictly increasing", pressKts[0] === 0 && pressKts[pressKts.length - 1] === 1 && pressKts.every((t, i) => i === 0 || t > pressKts[i - 1]));
strictEq("the frame's first state equals its last (seam)", press.frameValues.split(";")[0], press.frameValues.split(";").pop());
strictEq("the ram's first state equals its last (seam)", press.ramValues.split(";")[0], press.ramValues.split(";").pop());
const ci = pressKts.indexOf(Math.round((CONTACT / OOP_DUR) * 1e5) / 1e5);
ok("the frame is fully dipped AT contact", press.frameValues.split(";")[ci] === "0 34");
ok("the ram is fully stroked AT contact", press.ramValues.split(";")[ci] === "0 10");

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-oop-loop.tsx", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = OOP_DUR/.test(loopSrc) && /DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", loopSrc.includes("@/lib/python/oop-clock") && loopSrc.includes("oopReadWindows()") && loopSrc.includes("pressTimeline()") && loopSrc.includes("cardPath("));
const stripped = loopSrc.replace(/dur=\{`\$\{DUR\}s`\}/g, "");
ok("every SMIL element rides the ONE 24 s clock", !/\bdur=(\"|\{)/.test(stripped));

/* the source-level SMIL inventory, preserved from the stamping-press build */
const tags = [];
const re = /<(animateTransform|animateMotion|animate)\b/g;
let m;
while ((m = re.exec(loopSrc))) tags.push(m[1] === "animate" ? "A" : m[1] === "animateMotion" ? "AM" : "AT");
strictEq("source SMIL inventory preserved (same counts, same order)", tags.join(","), "AT,AT,A,A,A,A,AM,A");
strictEq("5 plain <animate> elements", (loopSrc.match(/<animate\b/g) || []).length, 5);
strictEq("1 <animateMotion> element", (loopSrc.match(/<animateMotion\b/g) || []).length, 1);
strictEq("2 <animateTransform> elements", (loopSrc.match(/<animateTransform\b/g) || []).length, 2);

/* the motion ideas stay declared (content.yaml motionIdeas).
   D14 gate fix: the claims ride the elements that OWN the SMIL child —
   card-flash moved from the static border rect (a tombstone: the rect
   itself never moves) onto the fire window group, and the call-line
   window group gained its own claim (its animate was unmapped before). */
const MAPS = [
  "press-frame:class-stamp",
  "press-ram:class-stamp",
  "belt-roller:belt-flow",
  "card-appear:card-birth",
  "card-body:card-birth",
  "card-attributes:attribute-stamp",
  "card-flash:impact-flash",
  "call-line:impact-flash",
];
for (const map of MAPS) ok(`motion idea claim intact: ${map}`, loopSrc.includes(`data-motion-map="${map}"`));
ok("no tombstone claim: the flash border rect carries no claim itself", !loopSrc.includes("<rect data-motion-map=\"card-flash"));

/* the literals law: all labels live in the texts file */
ok("no Arabic literals in the component (labels come from the texts file)", !/[\u0600-\u06FF]/.test(loopSrc));
const textsSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-oop-loop-texts.ts", import.meta.url), "utf8");
for (const key of ["klass", "attrsLine", "objName", "attrName", "attrBattery", "attrBatteryNew", "attrBatteryCard", "attrBatteryNewCard", "callLine", "speech"]) {
  ok(`texts key present (additive): ${key}`, new RegExp(`${key}:`).test(textsSrc));
}
ok("the call names the object's own method (r1.speak)", textsSrc.includes("r1.speak()"));
ok("the attribute change is the real state change (battery = 100 → 90)", textsSrc.includes("battery = 100") && textsSrc.includes("battery = 90"));

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 4 && sizes.every((s) => s >= MIN_U));

/* the containers grew honestly for their 16 u texts (0.55 u/char
   latin, pessimistic): the 232-wide frame holds the 24-char attrs
   line, and the 120-wide card holds its widest row battery=100 */
const U_O = 16, LATIN_O = 0.55;
const attrsLine = (textsSrc.match(/attrsLine: "([^"]+)"/) || [])[1] ?? "";
const attrsHalf = (LATIN_O * U_O * [...attrsLine].length) / 2;
ok(`the attrs line (${[...attrsLine].length} chars, w ${(attrsHalf * 2).toFixed(1)}) fits the widened 232 frame with ≥ 8 u margins`,
  loopSrc.includes("FRAME.x - 116") && loopSrc.includes("width={232}") && 116 - attrsHalf >= 8);
const battCard = (textsSrc.match(/attrBatteryCard: "([^"]+)"/) || [])[1] ?? "";
const battHalf = (LATIN_O * U_O * [...battCard].length) / 2;
ok("the card widens to 120×86 (roll-out right edge 415 + 60 = 475 ≤ 480)",
  loopSrc.includes("width={120}") && loopSrc.includes("height={86}"));
ok(`the widest card row "${battCard}" (w ${(battHalf * 2).toFixed(1)}) fits the 120 card with ≥ 8 u margins`, 60 - battHalf >= 8);

/* ---------- the tag-on-box law (Director 08:42) ----------
   The most collision-prone pair: the call-line tag vs the DIPPED
   class frame box. Authored (restated + pinned): the frame rect
   spans FRAME.x ± 116 (44..276 at rest) and dips 34 when the call
   lands (pinned above: the landed frame value is "0 34"), so its
   body reaches y = 148 — exactly the band where the call line
   (r1.speak(), card-local (180, −64), 16 u, 10 latin chars) reads.
   While the line is visible the card is parked at x = FRAME.x
   (belt y 200), so the line centres (340, 136); the roll-out tail
   only carries it RIGHT, away from the frame. */
const fm = loopSrc.match(/const FRAME = \{ x: (\d+), y: (\d+) \}/);
ok("the class frame anchor parses from the component", Array.isArray(fm) && fm !== null);
const FX = Number(fm[1]), FY = Number(fm[2]);
ok("the call line is authored at card-local (180, −64)", loopSrc.includes("x={180} y={-64}"));
ok("the belt path ends are authored 70 → 415", loopSrc.includes("PATH_X0 = 70") && loopSrc.includes("PATH_X1 = 415"));
const CALL_CX = FX + 180, CALL_CY = 200 - 64;
const callHalf = (LATIN_O * U_O * 10) / 2; /* r1.speak() */
const frameDipBottom = FY + 40 + 34; /* DIP_PX 34, pinned by the "0 34" law above */
ok(`the premise holds: the call line's band (${CALL_CY - 8}..${CALL_CY + 8}) overlaps the dipped frame's body (top ${FY - 40}, bottom ${frameDipBottom}) vertically`,
  CALL_CY + 8 > FY - 40 && CALL_CY - 8 < frameDipBottom);
ok(`the call line (x ${(CALL_CX - callHalf).toFixed(0)}..${CALL_CX + callHalf}) clears the dipped frame's right edge ${FX + 116} by ≥ 8 u`,
  CALL_CX - callHalf >= FX + 116 + 8);
ok("the call line stays inside the 480×270 stage at park",
  CALL_CX + callHalf <= 480 - 8 && CALL_CY - 8 >= 0 && CALL_CY + 8 <= 270);

/* and at its LAST visible instant (the call text reads until
   CALL_TEXT_UNTIL, a quarter second into the roll-out) the card has
   carried the line 25 % of the way to the belt end — still inside */
const reachO = (FX - 70) / (415 - 70);
const tailF = reachO + (1 - reachO) * ((CALL_TEXT_UNTIL - ROLL_OUT_AT) / (CARD_UNTIL - ROLL_OUT_AT));
const tailCx = 70 + (415 - 70) * tailF + 180;
ok(`the call line's roll-out tail (right edge ${(tailCx + callHalf).toFixed(0)}) stays inside the 480 stage`, tailCx + callHalf <= 480 - 4);

/* ---------- the intro/call math the header quotes ---------- */
strictEq("intro is 6 s (born, rides, parks)", B.intro.until, 6);
strictEq("the call beat is 4.5 s", Math.round((B.call.until - B.call.at) * 100) / 100, 4.5);
strictEq("the execute beat is 5 s", Math.round((B.execute.until - B.execute.at) * 100) / 100, 5);

const f = failures();
if (f) {
  console.error(`✗ py-oop-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-oop-loop: all §6 loop laws green");
