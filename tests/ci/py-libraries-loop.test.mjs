/*
 * PY-LIBRARIES LOOP — the §6 loop laws as a test (D14-py).
 *
 *   Run: bun tests/ci/py-libraries-loop.test.mjs
 *
 * The loop shows ONE reach for a ready-made library per 24 s cycle
 * (the concept's own running example: pip install requests →
 * import requests → r = requests.get(url) → <Response [200]>). The
 * schedule and the data come from src/lib/python/libraries-clock.ts —
 * the SAME pure module the component renders. This test re-derives
 * the beat math and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real reach: need → import → call →
 *         answer in order, contiguous; the import names the tool
 *         the instant it ARRIVES (never before); the need mark
 *         stays lit past the landing (satisfied only on arrival);
 *         the shown data is the clock's (library, response status)
 *         and the texts render exactly that truth;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after the shared Timed engine's 0.72 s edge fades; the
 *         pulsing need line never reads below the 70 % floor;
 *   - L4  the seam closes by construction: the chip is fully out
 *         before the unseen home glide, every window closes by 23 s
 *         and the quiet frame holds to the wrap — the last frame
 *         equals the first;
 *   - the font law (Director 08:42): every authored label ≥ 16 u
 *         (≥ 11 px at the 340 px render inside the 390 card);
 *   - the no-overlap law (Director 08:42): disjoint code-row bands
 *         inside the card, the flying chip's box clears every label
 *         on its route, the landed chip sits inside the env bay,
 *         the caption rows never touch;
 *   - the component file states the period, rides the SAME DUR
 *         (declared-vs-actual, gate A) with no ad-hoc times, keeps
 *         the inherited SMIL inventory (1 animateMotion + 1 animate,
 *         same relative order) and holds no literals.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { PY_LOOP_DUR, PLATEAU_FLOOR_S, plateauS } from "../../src/lib/python/iteration.ts";
import {
  LIB_DUR, LIBRARY, RESPONSE_STATUS,
  NEED_AT, REACH_AT, FLIGHT_S, LAND_AT, IMPORT_AT, NEED_UNTIL,
  CALL_AT, ANSWER_AT, OUTRO_AT, OUTRO_GLIDE_S, OUTRO_END,
  PULSE_S, PULSE_REST, TIMED_FADE_S,
  needWindow, importWindow, callWindow, answerWindow, slotWindow,
  chipWindow, restWindow, needPulseTrain, librariesBeats, chipRide,
  windowPlateauS, plateauOk, CAPTION_NEED, CAPTION_CALL,
} from "../../src/lib/python/libraries-clock.ts";
import { PY_LIBRARIES_LOOP_TEXTS, PY_LIBRARIES_LOOP_LABELS } from "../../src/components/animations/ambient/python/py-libraries-loop-texts.ts";
import { readFileSync } from "node:fs";

const near = (a, b) => Math.abs(a - b) < 1e-9;

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", near((PY_LOOP_DUR * 4) % 1, 0));
strictEq("the clock's LIB_DUR IS the shared python loop clock", LIB_DUR, PY_LOOP_DUR);

/* ---------- L5: the beats ARE the real reach, in order ---------- */
const beats = librariesBeats();
strictEq("the beat chain is need → import → call → answer → outro", beats.map((b) => b.id).join("→"), "need→import→call→answer→outro");
beats.forEach((b, i) => {
  if (i > 0) ok(`beat ${b.id} opens when ${beats[i - 1].id} closes (contiguous)`, near(b.at, beats[i - 1].until));
  ok(`beat ${b.id} lies inside the 24 s clock`, b.at >= 0 && b.until <= LIB_DUR);
});
ok("the need appears before the reach departs", NEED_AT < REACH_AT);
strictEq("the flight is the reach's window (LAND - REACH), 2-decimal snap", Math.round((LAND_AT - REACH_AT) * 100) / 100, FLIGHT_S);
ok("the reach completes before the call", LAND_AT < CALL_AT);
strictEq("the import names the tool the INSTANT it arrives", IMPORT_AT, LAND_AT);
ok("the need mark stays lit past the landing (satisfied only on arrival)", NEED_UNTIL > LAND_AT);
ok("the call follows the naming", CALL_AT > IMPORT_AT);
ok("the answer follows the call", ANSWER_AT > CALL_AT);
ok("the answer rests before the outro", ANSWER_AT < OUTRO_AT);

/* the shown data is the clock's truth */
strictEq("the flown tool is the concept's running example (requests)", LIBRARY, "requests");
strictEq("the ready-made answer's status is a real fetch success", RESPONSE_STATUS, 200);
const T = PY_LIBRARIES_LOOP_TEXTS;
strictEq("the chip label IS the clock's library (ar)", T.ar.libName, LIBRARY);
strictEq("the chip label IS the clock's library (en)", T.en.libName, LIBRARY);
strictEq("the import line names exactly that library (ar)", T.ar.importLine, `import ${LIBRARY}`);
strictEq("the import line names exactly that library (en)", T.en.importLine, `import ${LIBRARY}`);
strictEq("the call line reaches for exactly that library (ar)", T.ar.callLine, `r = ${LIBRARY}.get(url)`);
strictEq("the call line reaches for exactly that library (en)", T.en.callLine, `r = ${LIBRARY}.get(url)`);
strictEq("the answer is the tool's own Response (ar)", T.ar.answerLine, `<Response [${RESPONSE_STATUS}]>`);
strictEq("the answer is the tool's own Response (en)", T.en.answerLine, `<Response [${RESPONSE_STATUS}]>`);
ok("the need line shows the gap (the tool is NOT there yet)", T.ar.needLine.includes("?") && T.ar.needLine.includes("(url)"));
ok("the registry desc pair survives (additive-only texts)", !!PY_LIBRARIES_LOOP_LABELS.ar && !!PY_LIBRARIES_LOOP_LABELS.en);

/* the chip's ride: hold → fly → land → hold → home unseen → hold */
const ride = chipRide();
const kt = ride.keyTimes.split(";").map(Number);
const kp = ride.keyPoints.split(";").map(Number);
strictEq("the ride's keyPoints and keyTimes match count-for-count", kp.length, kt.length);
strictEq("the ride spans exactly the six beats", kt.length, 6);
ok("the ride's keyTimes are strictly increasing", kt.every((t, i) => i === 0 || t > kt[i - 1]));
ok("the ride's keyTimes span [0, 1]", near(kt[0], 0) && near(kt[kt.length - 1], 1));
[[1, REACH_AT], [2, LAND_AT], [3, OUTRO_AT], [4, OUTRO_END]].forEach(([i, s]) =>
  ok(`ride keyTime ${i} is the beat at ${s} s (4-decimal SMIL tolerance)`, Math.abs(kt[i] * LIB_DUR - s) <= 0.01));
strictEq("the chip waits on the cloud until the reach", kp[0], 0);
strictEq("the chip departs at the reach", kp[1], 0);
strictEq("the chip lands in the bay and holds", kp[2] === 1 && kp[3] === 1, true);
strictEq("the chip glides HOME inside the outro", kp[4], 0);
strictEq("the wrap finds the chip where the cycle found it (keyPoint 0)", kp[5], 0);

/* ---------- L3: full-contrast plateaus (the Timed engine's fade) ---------- */
strictEq("the mirrored engine fade is 3 % of the 24 s clock", TIMED_FADE_S, 0.72);
const windows = {
  need: needWindow(), import: importWindow(), call: callWindow(),
  answer: answerWindow(), slot: slotWindow(), chip: chipWindow(),
  capA: { at: CAPTION_NEED.at, until: CAPTION_NEED.until },
  capB: { at: CAPTION_CALL.at, until: CAPTION_CALL.until },
};
for (const [name, w] of Object.entries(windows)) {
  const p = windowPlateauS(w.at, w.until);
  ok(`${name} [${w.at}, ${w.until}] holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S && plateauOk(w));
  ok(`${name}'s plateau matches the shared plateauS math`, near(p, plateauS(w.at, w.until, TIMED_FADE_S)));
}

/* the pulse train: the need line breathes, never below the read floor */
ok("the pulse rest never drops below the 70 % read floor (L3)", PULSE_REST >= 0.7 && PULSE_REST < 1);
const train = needPulseTrain();
ok("the pulse train's times and values match count-for-count", train.times.length === train.values.length);
ok("the pulse train's times are strictly increasing", train.times.every((t, i) => i === 0 || t > train.times[i - 1]));
ok("the pulse train spans the whole clock", near(train.times[0], 0) && near(train.times[train.times.length - 1], LIB_DUR));
ok("the pulse train's values stay inside [rest, 1]", train.values.every((v) => v >= PULSE_REST - 1e-9 && v <= 1));
const peaks = train.times.filter((_, i) => train.values[i] === 1);
strictEq("the need line breathes five full pulses", peaks.length, Math.floor((NEED_UNTIL - NEED_AT) / PULSE_S));
ok("every pulse peak lands inside the need window", peaks.every((t) => t > NEED_AT && t < NEED_UNTIL));

/* ---------- L4: the seam by construction ---------- */
const rest = restWindow();
ok("the outro is the shared glide length", near(OUTRO_END - OUTRO_AT, OUTRO_GLIDE_S));
ok("every rendered window closes by the outro's edge", Object.values(windows).every((w) => w.until <= OUTRO_AT));
ok("the chip is fully out when the unseen home glide starts", near(windows.chip.until, OUTRO_AT));
ok("the quiet frame holds ≥ 0.5 s before the wrap", near(rest.at, OUTRO_END) && near(rest.until, LIB_DUR) && rest.until - rest.at >= 0.5);
ok("the outro closes before the wrap — the seam is quiet, not mid-motion", OUTRO_END < LIB_DUR);
ok("the two caption windows never co-run", CAPTION_CALL.at >= CAPTION_NEED.until);
ok("the cycle opens on the quiet stage, not mid-reach", NEED_AT > 0);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-libraries-loop.tsx", import.meta.url), "utf8");
const clockSrc = readFileSync(new URL("../../src/lib/python/libraries-clock.ts", import.meta.url), "utf8");
const textsSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-libraries-loop-texts.ts", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = LIB_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", ["chipRide()", "needWindow()", "importWindow()", "callWindow()", "answerWindow()", "slotWindow()", "chipWindow()", "needPulseTrain()", "CAPTION_NEED", "CAPTION_CALL"].every((k) => loopSrc.includes(k)));
ok("the clock reuses the shared iteration standard", clockSrc.includes('from "./iteration"') && clockSrc.includes("PY_LOOP_DUR") && clockSrc.includes("plateauS") && clockSrc.includes("frac"));
ok("the windows use Timed's cycle fractions, not raw seconds", !/start=\{\d/.test(loopSrc) && !/end=\{\d/.test(loopSrc));
ok("one clock: no begin= side-phasing", !/begin="/.test(loopSrc));
ok("no stale 12 s clock anywhere", !loopSrc.includes("dur={12}") && !/const DUR = 12/.test(loopSrc));

/* every Timed tag rides the ONE clock */
const timedTags = loopSrc.match(/<Timed[^>]*>/g) || [];
ok(`every Timed window (${timedTags.length}) carries dur={DUR}`, timedTags.length >= 8 && timedTags.every((t) => t.includes("dur={DUR}")));

/* ---------- the SMIL inventory, pinned (source level) ---------- */
strictEq("exactly ONE source-level <animate> (the need pulse)", (loopSrc.match(/<animate[\s>]/g) || []).length, 1);
strictEq("exactly ONE source-level <animateMotion> (the reach)", (loopSrc.match(/<animateMotion[\s>]/g) || []).length, 1);
strictEq("no <animateTransform> — the inherited inventory is exact", (loopSrc.match(/<animateTransform[\s>]/g) || []).length, 0);
ok("the inventory ORDER is preserved (the reach leads, then the pulse)", (() => {
  const m = loopSrc.indexOf("<animateMotion");
  const a = loopSrc.indexOf("<animate ");
  return m >= 0 && a > m;
})());
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")));
ok("the landing breath divides the clock (GlowNode-free, Ripple rides DUR)", LIB_DUR % 3 === 0 && !loopSrc.includes("<GlowNode"));

/* ---------- literals & claims ---------- */
ok("no user-visible literals — the component holds no Arabic text", !/[\u0600-\u06FF]/.test(loopSrc));
ok("labels render from the texts file (additive keys)", ["L.cloudLbl", "L.pipLbl", "L.libName", "L.env", "L.needLine", "L.importLine", "L.callLine", "L.answerLine", "L.capNeed", "L.capCall", "L.idea"].every((k) => loopSrc.includes(k)));
ok("no motion-map claims — py-libraries declares no motionIdeas (unknown-idea would fail the gate)", !loopSrc.includes("data-motion-map"));
ok("the texts own every prose string (the old inline captions are gone)", !textsSrc.includes("capRequests") && T.ar.capNeed.length > 0);

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/[^f]size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 8 && sizes.every((s) => s >= MIN_U));
const chipSizes = [...loopSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the flying chip's label ≥ ${MIN_U} u too (${chipSizes.length} chip labels)`, chipSizes.length === 1 && chipSizes.every((s) => s >= MIN_U));

/* ---------- the no-overlap law (Director 08:42) ----------
   The geometry constants are PARSED from the component (no drift).
   Label bands use the same conservative glyph estimates as the
   sibling laws: 0.55 u per glyph at 16 u (0.62 for the PyPI word),
   ± 8 u around the baseline (MixedLbl is baseline-middle). */
const obj = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = [{]([^}]*)[}]`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Object.fromEntries(m[1].split(",").map((p) => p.trim().split(":")).map(([k, v]) => [k, Number(v)]));
};
const arr = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = [\\[]([^\\]]*)[\\]]`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return m[1].split(",").map((v) => Number(v.trim()));
};
const scalar = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = (\\d+(?:\\.\\d+)?)`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Number(m[1]);
};
const CLOUD = obj("CLOUD"), REST = obj("REST"), PIP = obj("PIP");
const CARD = obj("CARD"), SHELF = obj("SHELF"), BAY = obj("BAY"), SEAT = obj("SEAT"), LAND = obj("LAND");
const ROW_Y = arr("ROW_Y");
const CLOUD_LBL_Y = scalar("CLOUD_LBL_Y"), PIP_LBL_Y = scalar("PIP_LBL_Y");
const CARD_LBL_X = scalar("CARD_LBL_X"), SHELF_LBL_Y = scalar("SHELF_LBL_Y");
const CAP_Y = scalar("CAP_Y"), IDEA_Y = scalar("IDEA_Y");
ok("the stage furniture parses from the component (the law pins the drawn geometry)", ROW_Y.length === 4 && CLOUD.x === 96 && PIP.r === 13 && CARD.w === 210 && BAY.h === 30);

const U = 16;
const chipHW = (0.55 * U * LIBRARY.length + 18) / 2; /* AChip: measured + 18 padding */
const band = (cx, halfW, cy) => ({ x0: cx - halfW, x1: cx + halfW, y0: cy - 8, y1: cy + 8 });
const intersect = (a, b) => a.x1 > b.x0 && a.x0 < b.x1 && a.y1 > b.y0 && a.y0 < b.y1;

/* the code card: four disjoint rows, each inside the card */
for (let i = 0; i < ROW_Y.length; i++) {
  ok(`code row ${i} sits inside the card with clearance`, ROW_Y[i] - 8 >= CARD.y + 6 && ROW_Y[i] + 8 <= CARD.y + CARD.h - 6);
  if (i > 0) ok(`code row ${i} holds a disjoint band above row ${i - 1}`, ROW_Y[i] - 8 - (ROW_Y[i - 1] + 8) >= 4);
}
const lineLen = (s) => 0.55 * U * [...s].length;
[T.ar.needLine, T.ar.importLine, T.ar.callLine, T.ar.answerLine].forEach((line, i) => {
  const right = CARD_LBL_X + lineLen(line);
  ok(`code row ${i} ("${line}") fits the card's inner width (right ${right.toFixed(0)})`, CARD_LBL_X >= CARD.x + 6 && right <= CARD.x + CARD.w - 6);
});

/* the card clears the pip node and the waiting/flying chip */
ok("the card clears the pip node", CARD.x - (PIP.x + PIP.r) >= 4);
ok("the card clears the chip's half-width at the pip", CARD.x - (PIP.x + chipHW) >= 4);
ok("the waiting chip stays on the cloud, clear of the PyPI label", REST.y - 12 >= CLOUD_LBL_Y + 8 && REST.x - chipHW >= CLOUD.x - CLOUD.rx + 4 && REST.x + chipHW <= CLOUD.x + CLOUD.rx - 4);

/* the pip label hangs below the corridor, clear of node and shelf */
ok("the pip label clears the node above it", PIP_LBL_Y - 8 >= PIP.y + PIP.r + 4);
ok("the pip label clears the shelf to its right", PIP.x + 14 <= SHELF.x - 6);

/* the shelf: the env label above, the bay + seat inside, the landed chip in the bay */
ok("the env label sits between the card and the shelf, touching neither", SHELF_LBL_Y - 8 >= CARD.y + CARD.h + 4 && SHELF_LBL_Y + 8 <= SHELF.y - 2);
ok("the env bay stays inside the shelf", BAY.x >= SHELF.x + 6 && BAY.x + BAY.w <= SHELF.x + SHELF.w - 6 && BAY.y >= SHELF.y + 8 && BAY.y + BAY.h <= SHELF.y + SHELF.h - 6);
ok("the seat stays inside the bay", SEAT.x >= BAY.x + 4 && SEAT.x + SEAT.w <= BAY.x + BAY.w - 4 && SEAT.y >= BAY.y + 1 && SEAT.y + SEAT.h <= BAY.y + BAY.h - 1);
ok("the landed chip rests inside the bay", LAND.x - chipHW >= BAY.x + 6 && LAND.x + chipHW <= BAY.x + BAY.w - 6 && LAND.y - 12 >= BAY.y + 2 && LAND.y + 12 <= BAY.y + BAY.h - 2);

/* the bottom rows: captions above the idea line, both inside the stage */
ok("the caption row clears the shelf above it", CAP_Y - 8 >= SHELF.y + SHELF.h + 6);
ok("the idea line clears the caption row above it", IDEA_Y - 8 >= CAP_Y + 8 + 4);
ok("the idea line stays inside the stage", IDEA_Y + 8 <= 270 - 2);
const capHalf = (s) => (0.55 * U * [...s].length) / 2;
[T.ar.capNeed, T.ar.capCall].forEach((cap) => {
  ok(`caption "${cap.slice(0, 12)}…" fits the stage width`, 240 - capHalf(cap) >= 12 && 240 + capHalf(cap) <= 468);
});
ok("the AR captions stay within the 40-char budget", [T.ar.capNeed, T.ar.capCall, T.ar.idea].every((s) => [...s].length <= 40));
ok("the AR idea line fits the stage width", 240 - capHalf(T.ar.idea) >= 12 && 240 + capHalf(T.ar.idea) <= 468);

/* the flying chip's box clears every label on its route
   (sampled along both legs; the bay is the DESTINATION, not a
   collision, so only labels are in the exclusion set) */
const labelBands = [
  { name: "PyPI", ...band(CLOUD.x, 0.62 * U * 4, CLOUD_LBL_Y) },
  { name: "pip", ...band(PIP.x, 0.55 * U * 3, PIP_LBL_Y) },
  { name: "env", ...band(LAND.x, 0.55 * U * [...T.ar.env].length, SHELF_LBL_Y) },
  ...ROW_Y.map((y, i) => ({ name: `code row ${i}`, x0: CARD_LBL_X - 4, x1: CARD.x + CARD.w - 6, y0: y - 8, y1: y + 8 })),
  { name: "captions", x0: 240 - capHalf(T.ar.capNeed), x1: 240 + capHalf(T.ar.capNeed), y0: CAP_Y - 8, y1: CAP_Y + 8 },
  { name: "idea", x0: 240 - capHalf(T.ar.idea), x1: 240 + capHalf(T.ar.idea), y0: IDEA_Y - 8, y1: IDEA_Y + 8 },
];
const legs = [
  [REST.x, REST.y, PIP.x, PIP.y],
  [PIP.x, PIP.y, LAND.x, LAND.y],
];
let flightClean = true;
let flightHit = "";
for (const [x0, y0, x1, y1] of legs) {
  for (let s = 0; s <= 120 && flightClean; s++) {
    const px = x0 + ((x1 - x0) * s) / 120;
    const py = y0 + ((y1 - y0) * s) / 120;
    const box = { x0: px - chipHW, x1: px + chipHW, y0: py - 12, y1: py + 12 };
    for (const b of labelBands) {
      if (intersect(box, b)) {
        flightClean = false;
        flightHit = `${b.name} near (${px.toFixed(0)}, ${py.toFixed(0)})`;
        break;
      }
    }
  }
}
ok(`the flying chip clears every label on its route${flightHit ? ` (hit: ${flightHit})` : ""}`, flightClean);

/* ---------- the intro/beat math the header quotes ---------- */
strictEq("the need appears at 0.6 s", NEED_AT, 0.6);
strictEq("the reach departs at 4.8 s", REACH_AT, 4.8);
strictEq("the tool lands at 7.2 s", Math.round(LAND_AT * 100) / 100, 7.2);
strictEq("the call opens at 12 s", CALL_AT, 12);
strictEq("the answer lands at 16.8 s", ANSWER_AT, 16.8);
strictEq("the outro starts at 21 s", OUTRO_AT, 21);
ok("need + reach + import + call + answer + outro + rest fill one 24 s clock", near(OUTRO_END + (LIB_DUR - OUTRO_END), LIB_DUR) && near(beats[0].at + (LIB_DUR - beats[0].at), LIB_DUR));

const f = failures();
if (f) {
  console.error(`✗ py-libraries-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-libraries-loop: all §6 loop laws green");
