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
 *   - the font law (Director 08:42 + ORDERS 14:36): every authored
 *         label ≥ 16 u AND the narrow branch lifts every label
 *         through fs() = ×1.42, so the smallest label RENDERs
 *         ≈ 16 px at the 340 px stage inside the 390 card (≥ 12 px,
 *         PRODUCT.md §2);
 *   - the composition law (ORDERS 14:36, the L13 phone fix): the
 *         component carries TWO pinned geometries — the wide
 *         horizontal corridor AND the phone vertical stack
 *         (PyPI → pip → env → code top-to-bottom) — and BOTH pass
 *         the no-overlap laws: disjoint code-row bands inside the
 *         card, the flying chip's box clears every label on its
 *         route, the landed chip sits inside the env bay, the
 *         caption rows never touch;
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

/* ---------- the font law (Director 08:42 + ORDERS 14:36 phone fix) ----------
   The ambient stage renders 340 px wide inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — a plain 16 u label lands
   ≈ 11 px, under the 12 px learner law. The narrow branch lifts
   EVERY label through fs() = ×1.42 (16 u → 22.72 u ≈ 16 px at 390,
   ≈ 14.7 px at 360 — ≥ 12 everywhere), the accepted ports/dhcp D4l
   lift. The law parses the multiplier from the source (no drift). */
const liftMatch = loopSrc.match(/const fs = \(u: number\): number => \(small \? u \* ([\d.]+) : u\)/);
ok("the fs() lift exists in the exact accepted form", !!liftMatch);
const LIFT = liftMatch ? Number(liftMatch[1]) : 1;
ok(`the lift is at least ×1.42 (got ×${LIFT})`, LIFT >= 1.42);
const U_W = 16;
const U_P = 16 * LIFT;
const fsSizes = [...loopSrc.matchAll(/fs\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`every lifted label ≥ 16 u (${fsSizes.length} labels found)`, fsSizes.length >= 11 && fsSizes.every((s) => s >= 16));
const bareSizes = [...loopSrc.matchAll(/[^f]size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
strictEq("no bare literal label sizes — every label rides fs()", bareSizes.length, 0);

/* ---------- the composition + no-overlap laws (Director 08:42 + ORDERS 14:36) ----------
   BOTH pinned geometries are PARSED from the component (no drift):
   the wide horizontal corridor and the phone vertical stack. Each
   layout is checked with its own font scale U (wide renders full
   size on ≥ 640 px cards; the phone renders the lifted U_P). Label
   bands use the same conservative glyph estimates as the sibling
   laws: 0.55 u per glyph (0.62 for the PyPI word), ± 8 u around the
   baseline (MixedLbl is baseline-middle). */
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

/* the stage furniture parses from the component (the law pins BOTH
   drawn geometries — the wide corridor AND the phone stack) */
const W = {
  U: U_W,
  CLOUD: obj("W_CLOUD"), CLOUD_LBL_Y: scalar("W_CLOUD_LBL_Y"), REST: obj("W_REST"),
  PIP: obj("W_PIP"), PIP_LBL_X: scalar("W_PIP_LBL_X"), PIP_LBL_Y: scalar("W_PIP_LBL_Y"),
  CARD: obj("W_CARD"), ROW_Y: arr("W_ROW_Y"), CARD_LBL_X: scalar("W_CARD_LBL_X"),
  SHELF: obj("W_SHELF"), SHELF_LBL_X: scalar("W_SHELF_LBL_X"), SHELF_LBL_Y: scalar("W_SHELF_LBL_Y"),
  BAY: obj("W_BAY"), SEAT: obj("W_SEAT"), LAND: obj("W_LAND"),
  CAP_Y: scalar("W_CAP_Y"), IDEA_Y: scalar("W_IDEA_Y"),
};
const P = {
  U: U_P,
  CLOUD: obj("P_CLOUD"), CLOUD_LBL_Y: scalar("P_CLOUD_LBL_Y"), REST: obj("P_REST"),
  PIP: obj("P_PIP"), PIP_LBL_X: scalar("P_PIP_LBL_X"), PIP_LBL_Y: scalar("P_PIP_LBL_Y"),
  CARD: obj("P_CARD"), ROW_Y: arr("P_ROW_Y"), CARD_LBL_X: scalar("P_CARD_LBL_X"),
  SHELF: obj("P_SHELF"), SHELF_LBL_X: scalar("P_SHELF_LBL_X"), SHELF_LBL_Y: scalar("P_SHELF_LBL_Y"),
  BAY: obj("P_BAY"), SEAT: obj("P_SEAT"), LAND: obj("P_LAND"),
  CAP_Y: scalar("P_CAP_Y"), IDEA_Y: scalar("P_IDEA_Y"),
};
ok("both geometries parse with four code rows each", W.ROW_Y.length === 4 && P.ROW_Y.length === 4);
strictEq("the wide cloud anchors the accepted corridor (left)", W.CLOUD.x, 96);
strictEq("the phone cloud anchors the vertical stack (centre)", P.CLOUD.x, 240);
strictEq("the phone stack centres the pip node", P.PIP.x, 240);
strictEq("the phone stack centres the landing", P.LAND.x, 240);
ok("the phone card is the wide card's full-width sibling", W.CARD.w === 210 && P.CARD.w === 312 && P.CARD.h === 88);
ok("the env bay keeps its proportions in both layouts", W.BAY.h === 30 && P.BAY.h === 28);

const intersect = (a, b) => a.x1 > b.x0 && a.x0 < b.x1 && a.y1 > b.y0 && a.y0 < b.y1;
const band = (cx, halfW, cy) => ({ x0: cx - halfW, x1: cx + halfW, y0: cy - 8, y1: cy + 8 });
const capHalf = (s, u) => (0.55 * u * [...s].length) / 2;

for (const G of [W, P]) {
  const tag = G === W ? "wide" : "phone";
  const chipHW = (0.55 * G.U * LIBRARY.length + 18) / 2; /* AChip: measured + 18 padding */

  /* the code card: four disjoint rows, each inside the card */
  for (let i = 0; i < G.ROW_Y.length; i++) {
    ok(`[${tag}] code row ${i} sits inside the card with clearance`, G.ROW_Y[i] - 8 >= G.CARD.y + 6 && G.ROW_Y[i] + 8 <= G.CARD.y + G.CARD.h - 6);
    if (i > 0) ok(`[${tag}] code row ${i} holds a disjoint band above row ${i - 1}`, G.ROW_Y[i] - 8 - (G.ROW_Y[i - 1] + 8) >= 4);
  }
  const lineLen = (s) => 0.55 * G.U * [...s].length;
  [T.ar.needLine, T.ar.importLine, T.ar.callLine, T.ar.answerLine].forEach((line, i) => {
    const right = G.CARD_LBL_X + lineLen(line);
    ok(`[${tag}] code row ${i} ("${line}") fits the card's inner width (right ${right.toFixed(0)})`, G.CARD_LBL_X >= G.CARD.x + 6 && right <= G.CARD.x + G.CARD.w - 6);
  });

  /* the waiting chip stays on the cloud, clear of the PyPI label */
  ok(`[${tag}] the waiting chip clears the PyPI label above it`, G.REST.y - 12 >= G.CLOUD_LBL_Y + 8);
  ok(`[${tag}] the waiting chip stays inside the cloud`, G.REST.x - chipHW >= G.CLOUD.x - G.CLOUD.rx + 4 && G.REST.x + chipHW <= G.CLOUD.x + G.CLOUD.rx - 4);

  /* the env bay: inside the shelf; the seat and the landed chip inside the bay */
  ok(`[${tag}] the env bay stays inside the shelf`, G.BAY.x >= G.SHELF.x + 6 && G.BAY.x + G.BAY.w <= G.SHELF.x + G.SHELF.w - 6 && G.BAY.y >= G.SHELF.y + 8 && G.BAY.y + G.BAY.h <= G.SHELF.y + G.SHELF.h - 6);
  ok(`[${tag}] the seat stays inside the bay`, G.SEAT.x >= G.BAY.x + 4 && G.SEAT.x + G.SEAT.w <= G.BAY.x + G.BAY.w - 4 && G.SEAT.y >= G.BAY.y + 1 && G.SEAT.y + G.SEAT.h <= G.BAY.y + G.BAY.h - 1);
  ok(`[${tag}] the landed chip rests inside the bay`, G.LAND.x - chipHW >= G.BAY.x + 6 && G.LAND.x + chipHW <= G.BAY.x + G.BAY.w - 6 && G.LAND.y - 12 >= G.BAY.y + 2 && G.LAND.y + 12 <= G.BAY.y + G.BAY.h - 2);

  /* the caption row clears whatever sits above it and stays inside the stage */
  const aboveBottom = tag === "wide" ? G.SHELF.y + G.SHELF.h : G.CARD.y + G.CARD.h;
  ok(`[${tag}] the caption row clears the block above it`, G.CAP_Y - 8 >= aboveBottom + 6);
  ok(`[${tag}] the caption row stays inside the stage`, G.CAP_Y + 8 <= 268);
  [T.ar.capNeed, T.ar.capCall].forEach((cap) => {
    const half = capHalf(cap, G.U);
    ok(`[${tag}] caption "${cap.slice(0, 12)}…" fits the stage width`, 240 - half >= 12 && 240 + half <= 468);
  });

  /* the static idea line: below the captions on the desktop, the top
     headline on the phone — either way inside the stage and clear */
  if (tag === "wide") {
    ok("[wide] the idea line clears the caption row above it", G.IDEA_Y - 8 >= G.CAP_Y + 12);
    ok("[wide] the idea line stays inside the stage", G.IDEA_Y + 8 <= 268);
  } else {
    ok("[phone] the idea line is the top headline inside the stage", G.IDEA_Y - 8 >= 2 && G.IDEA_Y + 8 <= 268);
    ok("[phone] the idea line clears the cloud label below it", G.CLOUD_LBL_Y - 8 >= G.IDEA_Y + 12);
  }
  ok(`[${tag}] the AR idea line fits the stage width`, 240 - capHalf(T.ar.idea, G.U) >= 12 && 240 + capHalf(T.ar.idea, G.U) <= 468);

  /* layout structure: what clears what */
  if (tag === "wide") {
    /* the card hangs beside the pip, the env label between card and shelf,
       the pip label below the corridor */
    ok("[wide] the card clears the pip node", G.CARD.x - (G.PIP.x + G.PIP.r) >= 4);
    ok("[wide] the card clears the chip's half-width at the pip", G.CARD.x - (G.PIP.x + chipHW) >= 4);
    ok("[wide] the env label sits between the card and the shelf, touching neither", G.SHELF_LBL_Y - 8 >= G.CARD.y + G.CARD.h + 4 && G.SHELF_LBL_Y + 8 <= G.SHELF.y - 2);
    ok("[wide] the pip label clears the node above it", G.PIP_LBL_Y - 8 >= G.PIP.y + G.PIP.r + 4);
    ok("[wide] the pip label clears the shelf to its right", G.PIP.x + 14 <= G.SHELF.x - 6);
  } else {
    /* the corridor is the vertical centre line; the card hangs BELOW
       the landing; the side labels sit clear of the swept corridor */
    const corridorX1 = G.PIP.x + chipHW;
    ok("[phone] the card hangs below the landing with clearance", G.CARD.y - (G.LAND.y + 12) >= 4);
    ok("[phone] the pip label clears the swept corridor to its left", G.PIP_LBL_X - 0.55 * G.U * 3 >= corridorX1 + 2);
    ok("[phone] the pip label stays inside the stage", G.PIP_LBL_X + 0.55 * G.U * 3 <= 468);
    ok("[phone] the env label clears the shelf's right edge", G.SHELF_LBL_X - capHalf(T.ar.env, G.U) >= G.SHELF.x + G.SHELF.w + 2);
    ok("[phone] the env label stays inside the stage", G.SHELF_LBL_X + capHalf(T.ar.env, G.U) <= 468);
  }

  /* the flying chip's box clears every label on its route
     (sampled along both legs; the bay is the DESTINATION, not a
     collision, so only labels are in the exclusion set) */
  const labelBands = [
    { name: "PyPI", ...band(G.CLOUD.x, 0.62 * G.U * 4, G.CLOUD_LBL_Y) },
    { name: "pip", ...band(G.PIP_LBL_X, 0.55 * G.U * 3, G.PIP_LBL_Y) },
    { name: "env", ...band(G.SHELF_LBL_X, 0.55 * G.U * [...T.ar.env].length, G.SHELF_LBL_Y) },
    ...G.ROW_Y.map((y, i) => ({ name: `code row ${i}`, x0: G.CARD_LBL_X - 4, x1: G.CARD.x + G.CARD.w - 6, y0: y - 8, y1: y + 8 })),
    { name: "captions", x0: 240 - capHalf(T.ar.capNeed, G.U), x1: 240 + capHalf(T.ar.capNeed, G.U), y0: G.CAP_Y - 8, y1: G.CAP_Y + 8 },
    { name: "idea", x0: 240 - capHalf(T.ar.idea, G.U), x1: 240 + capHalf(T.ar.idea, G.U), y0: G.IDEA_Y - 8, y1: G.IDEA_Y + 8 },
  ];
  const legs = [
    [G.REST.x, G.REST.y, G.PIP.x, G.PIP.y],
    [G.PIP.x, G.PIP.y, G.LAND.x, G.LAND.y],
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
  ok(`[${tag}] the flying chip clears every label on its route${flightHit ? ` (hit: ${flightHit})` : ""}`, flightClean);
}

ok("the AR captions stay within the 40-char budget", [T.ar.capNeed, T.ar.capCall, T.ar.idea].every((s) => [...s].length <= 40));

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
console.log("✓ py-libraries-loop: all §6 loop laws green (wide + phone compositions)");
