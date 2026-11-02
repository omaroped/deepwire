/*
 * PACKETS SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-packets).
 *
 *   Run: bun tests/ci/packets-scene.test.mjs
 *
 * The guided packets scene renders an authored phone composition
 * below 640 px (packets-scene-mobile.tsx + -steps.tsx). This test
 * pins the rendered-px laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MPacketsStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - the dissolve is honest: the 5×3 tile grid clips the real
 *     diagonal (Liang–Barsky in the steps module) and 15 packets scatter;
 *   - the anatomy keeps the real header fields (192.168.1.10 →
 *     93.184.216.34, #7) label-above-value;
 *   - per-packet routing: three real polylines through the cloud;
 *   - arrival is out of order (#4,#1,#3,#5,#2 — the desktop law) and the
 *     slots shelve #1..#5 in order;
 *   - loss → timeout card with the timer arc → retransmit request →
 *     replacement (#3) lands with the completion check;
 *   - the completion check sits clear of the arrived strip (the vpn law);
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/packets-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/packets-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/packets-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MPacketsStage when narrow", SCENE.includes("<MPacketsStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-05 · PACKETS"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 14);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: the dissolve is honest ---------- */
strictEq("the phone grid keeps 5 × 3 tiles", STEPS.includes("cols: 5, rows: 3"), true);
ok("the diagonal is clipped exactly (Liang–Barsky rides the steps module)", STEPS.includes("function clipToRect"));
ok("15 packets scatter (the desktop's index law)", (STEPS.match(/\[\d+, \d+, -?\d+\]/g) || []).length >= 15);
ok("one picture → the packet swarm (both states ride the fade)", STEPS.includes("{L.onePicture}") && STEPS.includes("opacity: [0, 0, 1, 1]"));

/* ---------- Law 4: the anatomy keeps the real fields ---------- */
ok("the header keeps the real addresses and seq", STEPS.includes("192.168.1.10") && STEPS.includes("93.184.216.34") && STEPS.includes('"#7"'));
/* 2026-11-02T0640Z w2c5 amendment (w7c precedent — TIGHTER, never looser): the old pin froze the colliding constants themselves (46 u within-pair pitch under ~51 u rendered boxes — the FL1 addendum caught it as 4 label-crosses-label rows at 390, both langs). The re-pitched constants (within-pair 54 u, pair pitch 110 u) carry 3 u of air, re-proved by the FL1 law 0/0 at 390+360; the pin now holds the FIXED geometry. */
ok("header fields ride label-above-value (FL1 r1 re-pitch: 54 u within-pair air)", STEPS.includes("y={f.y - 30}") && STEPS.includes("y={f.y + 24}"));
/* 2026-11-02T0930Z w2c5 — the Director's 08:30 assert (360 REJECT), r2:
   the narration card's top at 360 is NOT stable — 386 px on a benign load,
   367 px on the rejected shot (hint wrap race). Worst case 367 px − stage
   top 230.6 px = 136.4 px / unit 0.32083 = 425 u. The r1 rhythm (fields
   250/360/470) put «الترتيب/#7» (box bottom 515 u) and the caption (461 u)
   under the cut; the r2 block (cards 62..386, pairs 92/199/306, bands
   100+58k, caption 340) ends every s2 text at ≤ 381 u — 44 u under the
   worst cut. TIGHTER: the law holds the fit against the WORST measured
   cut, not the benign one. */
const PK_VISIBLE_360 = 425;
const PK_FIT = [[145, 360], [252, 360], [359, 360]];
ok("the s2 anatomy fits the 360 stage at the WORST measured cut (every box bottom ≤ 425)",
   PK_FIT.every(([fy, cap]) => fy + 24 + 21 <= PK_VISIBLE_360 && cap + 21 <= PK_VISIBLE_360) &&
   STEPS.includes("y: 145") && STEPS.includes("y: 252") && STEPS.includes("y: 359") &&
   STEPS.includes("y={130 + k * 58}") && STEPS.includes("y={360}") &&
   STEPS.includes("y={30}") && STEPS.includes("height={380}"));
ok("the payload card keeps its three bands", (STEPS.match(/360 - k \* 90/g) || []).length === 1);

/* ---------- Law 5: per-packet routing ---------- */
strictEq("three real polylines ride the cloud", (STEPS.match(/pts: \[\[/g) || []).length, 3);
ok("the routers sit at the waypoints", (STEPS.match(/circle cx=\{r\[0\]\} cy=\{r\[1\]\}/g) || []).length === 2);
ok("the packets travel polyline keyframes, linear", STEPS.includes("ease: \"linear\"") && STEPS.includes("times"));

/* ---------- Law 6: arrival out of order, shelved in order ---------- */
ok("the arrival law is the desktop's: #4,#1,#3,#5,#2", JSON.stringify([...STEPS.matchAll(/seq: (\d), t: /g)].map((m) => Number(m[1]))) === "[4,1,3,5,2]");
ok("the slots shelve #1..#5 in order", STEPS.includes("[1, 2, 3, 4, 5].map"));
ok("the queue→slots arrow rides the middle", STEPS.includes("M 470 242 L 486 242"));

/* ---------- Law 7: loss → timeout → retransmit → completion ---------- */
ok("the arrived strip misses #3 (five packets + one dashed slot)", STEPS.includes("slots = [1, 2, 4, 5, 6]"));
ok("the loss cross and the lost-packet label ride the cloud", STEPS.includes("{L.lostPacket}"));
ok("the timeout card is text-only (the bare timer arc read as a stray dot sitting on the card — ORDERS 16:44 Oct 29 reject; the «…» carry the waiting)", !STEPS.includes("pathLength") && STEPS.includes("{L.timeoutWait}"));
ok("the retransmit request rides the reverse arrow", STEPS.includes("{L.retransmitAsk}"));
ok("the replacement lands and #3 completes", STEPS.includes("{L.replacement}") && STEPS.includes("seq={3} showSeq color={AMBER}"));

/* ---------- Law 8 (R7): authored geometry stays disjoint ---------- */
{
  const HALF = 22; /* the 38 u label half-height with Arabic ascenders */
  const CHIP_HALF = 27; /* the 54 u chip */
  /* s4: the two column labels must clear the packet row */
  const colLblY = Number(STEPS.match(/Lbl x=\{265\} y=\{(\d+)\} size=\{38\} fill="var\(--ink-2\)"/)[1]);
  ok("the arrival/slot labels clear the packet row (label bottom < packets top)", colLblY + HALF < 220 - 22, `bottom ${colLblY + HALF} vs top 198`);
  /* s4: the seq-short caption must clear the slot numerals */
  const seqShortY = Number(STEPS.match(/Lbl x=\{480\} y=\{(\d+)\} size=\{38\} fill="var\(--ink-2\)" anchor="middle">\s*\n\s*\{L\.seqShort\}/)[1]);
  ok("the seq-short caption clears the slot numerals (numerals bottom < caption top)", 300 + HALF < seqShortY - HALF, `numerals bottom ${300 + HALF} vs caption top ${seqShortY - HALF}`);
  /* s5: the completion check rides ABOVE the arrived strip (y-disjoint, the vpn law) */
  const checkY = Number(STEPS.match(/Check x=\{\d+\} y=\{(\d+)\} size=\{38\}/)[1]);
  ok("the completion check rides above the strip (icon bottom < strip top 96)", checkY + (11 * (38 / 18)) < 96, `icon bottom ${checkY + (11 * (38 / 18))}`);
  /* s5: the timeout text must sit inside its card */
  const timeoutLblX = Number(STEPS.match(/Lbl x=\{(\d+)\} y=\{452\} size=\{38\} fill="var\(--ink-2\)"/)[1]);
  ok("the timeout label sits inside its card (text center within 480..950)", timeoutLblX > 480 && timeoutLblX < 950, `center ${timeoutLblX}`);
}

/* ---------- Law 9: deterministic + barrel complete + budgets ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepDissolve", "MStepAnatomy", "MStepPaths", "MStepReorder", "MStepLoss"].every((s) => BARREL.includes(s)));
ok("the desktop scene stays within its 467-line baseline (ratchet: shrink only)", SCENE.split("\n").length <= 467, `got ${SCENE.split("\n").length}`);
ok("no mobile-steps line exceeds 160 chars (readable headers law)", STEPS.split("\n").every((l) => l.length <= 160));

/* ---------- Law 10 (R7, un-hide audit 2026-10-31): the mobile steps
   file keeps ≥ 20 lines of headroom under the 400-line budget (the
   ORDERS 06:15 headroom rule — the 402-line file blocked the shared
   file-size gate's spirit and left no room for the un-hide round).
   RED on the live tree at 402. ---------- */
ok(
  `the packets mobile steps file stays ≤ 380 lines (≥ 20 headroom under 400; got ${STEPS.split("\n").length})`,
  STEPS.split("\n").length <= 380
);

process.exit(failures() === 0 ? 0 : 1);
