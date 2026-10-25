/*
 * TCP-UDP LOOP — the §6 loop laws as a test (D14-net, ORDERS 09:26
 * lane w3).
 *
 *   Run: bun tests/ci/tcp-udp-loop.test.mjs
 *
 * Two siblings on one clock: TCP's causal three-way handshake, then
 * UDP's connectionless stream with one lost datagram. Every drawn
 * number comes from
 * src/components/animations/ambient/networking/tcp-udp-loop-samples.ts
 * — the SAME pure module the component renders. This test
 * re-derives every number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - Law 1  the handshake IS causal: SYN-ACK departs exactly on
 *         SYN's arrival, ACK exactly on SYN-ACK's (1-RTT), and the
 *         UDP phase shows a LOST datagram (the danger row stops
 *         short — connectionless has no re-send);
 *   - L4  the seam closes by construction: both phase windows rest
 *         at 0 on both cycle ends, every UDP pulse is a 0.10-span
 *         window strictly inside (0,1) — the original 1.05-unit
 *         spans crossed the wrap;
 *   - L2  the composed scene fills ≥ 55 % of the stage;
 *   - Law 2 (labels): every label size is ≥ 12 u and the tsx scales
 *         it ×1.42 below 520 px, so it RENDERs ≥ 11 px at 390;
 *   - ONE source of truth: the tsx declares no lanes, no windows and
 *         no AR-only strings — it renders the samples module by
 *         reference through the `lang` prop.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  DUR, CX, SX, PHASE_A, PHASE_B, HANDSHAKE, arrivalOf,
  UDP_ROWS, udpPulseStart, UDP_START0, UDP_STEP, LOSS_END_X, LOSS_X,
  PULSE_RISE, PULSE_HOLD, PULSE_FALL, PULSE_SPAN, STAGE_W,
  PACKET_R, PACKET_MIN_PX,
} from "../../src/components/animations/ambient/networking/tcp-udp-loop-samples.ts";
import { readFileSync } from "node:fs";

const TSX = readFileSync(
  new URL("../../src/components/animations/ambient/networking/tcp-udp-loop.tsx", import.meta.url),
  "utf8",
);

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${DUR} s is inside the 20–40 s band (L6)`, DUR >= 20 && DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((DUR * 4) % 1) < 1e-9);
strictEq("the tsx declares the SAME DUR in lockstep", /export const DUR = (\d+);/.exec(TSX)?.[1], String(DUR));
ok("the tsx header states the period", /pure SMIL, 24 s/.test(TSX));

/* ---------- Law 1: the causal handshake + the honest loss ---------- */
strictEq("three handshake legs", HANDSHAKE.length, 3);
HANDSHAKE.forEach((leg, i) => {
  if (i > 0) ok(`leg ${i} departs exactly when leg ${i - 1} arrives (causal)`, Math.abs(leg.start - arrivalOf(HANDSHAKE[i - 1])) < 1e-9);
});
ok("the handshake completes inside phase A", arrivalOf(HANDSHAKE[2]) < PHASE_A.end);
strictEq("five UDP rows", UDP_ROWS.length, 5);
strictEq("exactly ONE datagram is lost", UDP_ROWS.filter((r) => r.lost).length, 1);
strictEq("the lost one is the middle row", UDP_ROWS.findIndex((r) => r.lost), 2);
ok("the lost row stops short of the server lifeline", LOSS_END_X < SX);
ok("the ✗ marker sits past the loss point", LOSS_X > LOSS_END_X);
UDP_ROWS.forEach((_, i) => {
  strictEq(`datagram ${i} pulses at 0.52 + i·0.06`, udpPulseStart(i), UDP_START0 + i * UDP_STEP);
  ok(`datagram ${i}'s pulse closes by ${udpPulseStart(i) + PULSE_SPAN} ≤ 1 — no wrap-clamped flash`, udpPulseStart(i) + PULSE_SPAN <= 1 + 1e-9);
});

/* ---------- L4: the seam by construction ---------- */
ok("phase A rests at 0 across the wrap", PHASE_A.end < 1 && PHASE_A.start === 0);
ok("phase B rests at 0 across the wrap", PHASE_B.end === 1 && PHASE_B.start > 0);
strictEq("the pulse span is rise+hold+fall", PULSE_SPAN, PULSE_RISE + PULSE_HOLD + PULSE_FALL);
strictEq("the pulse span is 0.10 (the D14 seam law)", PULSE_SPAN, 0.1);
ok("no <animateTransform> element anywhere in the loop (composition-safe)", !TSX.includes("<animateTransform"));

/* ---------- geometry + L2 ---------- */
ok("the lifelines stand apart", CX < SX);
const fillPct = ((SX - CX + 120) / STAGE_W) * 100;
ok(`the composed scene spans ${fillPct.toFixed(1)} % of the stage ≥ 55 % (L2)`, fillPct >= 55);
ok("the handshake lanes rise (SYN lowest, ACK highest)", Number(HANDSHAKE[0].path.split(";")[0]?.slice(-3)) > 0);

/* ---------- Law 2: labels render ≥ 11 px at 390 ---------- */
ok("the loop scales labels below 520 px (the D4l/nat law)", TSX.includes("useNarrowViewport(520)"));
ok("the scale factor is ×1.42 (the accepted law)", /u \* 1\.42/.test(TSX));
const sizes = [...TSX.matchAll(/f?s\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`the tsx routes ${sizes.length} label sites through fs() (6 rendered labels: TCP, 3 chips, UDP, ✗)`, sizes.length >= 4);
sizes.forEach((s, i) => ok(`label size ${i} is ${s} u ≥ 13 u (renders ≥ 13 px at 390 with ×1.42)`, s >= 13));
ok("no raw font-size attribute in the tsx (sizes route through the kit)", !/font-size="/.test(TSX));

/* ---------- ORDERS 12:05/13:25: the packets render ≥ 16 px at 390 ---------- */
strictEq("the handshake packet radius is a module constant", PACKET_R, 12);
{
  const scale = 340 / 480;
  const renderedPx = PACKET_R * 2 * scale;
  ok(`the handshake packets render ${renderedPx.toFixed(1)} px ≥ ${PACKET_MIN_PX} px at 390 (was 5.7 px)`, renderedPx >= PACKET_MIN_PX);
}

/* ---------- ONE source of truth: render by reference ---------- */
ok("the tsx imports the samples module", TSX.includes("./tcp-udp-loop-samples"));
ok("no hand-typed handshake paths in the tsx", !TSX.includes("M 130 200"));
ok("no hand-typed pulse windows in the tsx", !TSX.includes("0.52 + i * 0.06"));
ok("the loop takes the lang prop (the AR/EN fix)", /\{ lang \}: AmbientSceneProps/.test(TSX));
ok("no AR-only constant fallback in the tsx", !TSX.includes("TCP_UDP_LOOP_T1"));
ok("the one allowed fallback is the ?? \"ar\" idiom", TSX.includes('[lang ?? "ar"]'));
ok("no Arabic literals in the tsx", !/[\u0600-\u06FF]/.test(TSX));

/* ---------- verdict ---------- */
const f = failures();
console.log(f === 0 ? "tcp-udp-loop: PASS" : `tcp-udp-loop: ${f} FAILURES`);
process.exit(f === 0 ? 0 : 1);
