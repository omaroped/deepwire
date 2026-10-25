/*
 * PACKETS LOOP — the §6 loop laws as a test (D14-net, ORDERS
 * 09:26 lane w3).
 *
 *   Run: bun tests/ci/packets-loop.test.mjs
 *
 * Five packets ride one wire through one router; the router pulses
 * once per crossing; the SEQ strip counts the packets in as they
 * enter. Every drawn number comes from
 * src/components/animations/ambient/networking/packets-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L1  the causal chain: SEQ number i+1 stamps at the exact
 *         phase packet i ENTERS the wire (i/5); packet i crosses
 *         the router at (0.5 + i/5) mod 1 — computed, never eyeballed;
 *   - L4  the seam closes by construction: the convoy is continuous
 *         across the wrap, and EVERY router pulse window lives
 *         strictly inside (0,1) — the old 0.9-unit fall crossed the
 *         wrap and its clamped keyTimes jumped at the seam (the
 *         defect this sweep exists to kill);
 *   - the router sits ON the path (the exact cubic midpoint);
 *   - L2  the wire fills ≥ 55 % of the stage;
 *   - L3  every packet and every SEQ number holds full contrast
 *         ≥ 2.5 s;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no path, no clocks and
 *         no AR-only strings — it renders the samples module by
 *         reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, COUNT, AMBER_INDEX, PATH_D, MID, P0, P3, WIRE_SPAN_PX,
  entryPhase, crossingPhase, beginS, PACKET_OP,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL, PULSE_SPAN,
  SEQ_STARTS, plateauS, MIN_CAPTION_S, STAGE_W,
} from "../../src/components/animations/ambient/networking/packets-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/packets-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- the convoy geometry ---------- */
strictEq("five packets", COUNT, 5);
strictEq("the amber payload is packet 2", AMBER_INDEX, 2);
ok("the wire is a cubic Bézier", /^M [\d.]+ [\d.]+ C [\d. -]+ [\d. -]+ [\d. -]+ [\d. -]+$/.test(PATH_D));
const midX = 0.125 * (P0[0] + 3 * 150 + 3 * 330 + P3[0]);
ok("the router sits at the computed cubic midpoint (re-derived here)", Math.abs(MID[0] - midX) < 1e-9);
const fillPct = (WIRE_SPAN_PX / STAGE_W) * 100;
ok(`the wire spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok(`the wire spans ${fillPct.toFixed(1)} % ≥ 80 % for the phone (L2)`, fillPct >= 80);

/* ---------- L1: the causal chain (entry → SEQ, crossing → glow) ---------- */
for (let i = 0; i < COUNT; i++) {
  strictEq(`packet ${i} enters at i/5`, entryPhase(i), i / 5);
  strictEq(`SEQ number ${i + 1} stamps exactly when packet ${i} enters`, SEQ_STARTS[i], entryPhase(i));
  strictEq(`packet ${i} crosses at (0.5 + i/5) mod 1`, crossingPhase(i), (0.5 + i / COUNT) % 1);
  strictEq(`packet ${i} begins at −i·DUR/5`, beginS(i), -(i * (DUR / COUNT)));
  ok(`packet ${i}'s begin is a staggered negative offset`, beginS(i) <= 0 && (i === 0 || beginS(i) < beginS(i - 1)));
}

/* ---------- L4: the seam by construction ---------- */
ok("the packet opacity window rests at 0 on BOTH ends", PACKET_OP.values.startsWith("0;") && PACKET_OP.values.endsWith("0"));
strictEq("the packet opacity window is 4 stops", PACKET_OP.values.split(";").length, 4);
const maxCrossing = Math.max(...Array.from({ length: COUNT }, (_, i) => crossingPhase(i)));
ok(`the largest crossing is ${maxCrossing}`, Math.abs(maxCrossing - 0.9) < 1e-9);
ok(
  `every pulse window closes by t=1 (max start ${maxCrossing} + span ${PULSE_SPAN} ≤ 1) — no wrap-clamped glow`,
  maxCrossing + PULSE_SPAN <= 1 + 1e-9,
);
strictEq("the pulse span is rise+hold+fall", PULSE_SPAN, PULSE_RISE + PULSE_HOLD + PULSE_FALL);
ok("SEQ_STARTS rest empty at the wrap (last stamp fades before 1)", SEQ_STARTS[4] + 2 * 0.03 < 1);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- L3: full-contrast plateaus ---------- */
const visible = (Number(PACKET_OP.keyTimes.split(";")[2]) - Number(PACKET_OP.keyTimes.split(";")[1])) * DUR;
ok(`each packet holds ${visible.toFixed(1)} s full contrast ≥ ${MIN_CAPTION_S} (L3)`, visible >= MIN_CAPTION_S);
const lastSeq = plateauS(SEQ_STARTS[4]);
ok(`the last SEQ number holds ${lastSeq.toFixed(2)} s full contrast ≥ ${MIN_CAPTION_S} (L3)`, lastSeq >= MIN_CAPTION_S);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (2 chips + 5 SEQ numbers)`, sizes.length >= 3);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 12 u (renders ≥ 12 px at 390 with ×1.42)`, s >= 12));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./packets-loop-samples"));
ok("no hand-typed path in the tsx (the wire comes from the module)", !TSX.includes("M 30 150"));
ok("no hand-typed begin offsets in the tsx (begins come from beginS)", !TSX.includes('begin="-'));
ok("no hand-typed crossing math in the tsx", !TSX.includes("0.5 + i / COUNT"));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("PACKETS_LOOP_T1"));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "packets-loop: PASS" : `packets-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
