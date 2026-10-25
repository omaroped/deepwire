/* ============================================================
   TCP-UDP loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE TWO SIBLINGS (documented canonical form — ONE source):
     Phase A (0–0.5): TCP's three-way handshake with causal truth —
       SYN departs, SYN-ACK departs EXACTLY on SYN's arrival, ACK
       departs exactly on SYN-ACK's arrival, each on its own rising
       lane (connection = a stateful, ordered conversation).
     Phase B (0.5–1): UDP datagrams stream fast and free, no
       handshake — and ONE of them is lost (the danger row stops
       short; the ✗ marks the loss).

   THE 24 s CYCLE (24 s = the ONE dur; the §6 20–40 s rhythm):

     t 0.00–12.00    Phase A — SYN (0.02–0.14), SYN-ACK (0.14–0.26),
                     ACK (0.26–0.38)
     t 12.00–24.00   Phase B — five datagram streaks flash in
                     sequence (0.52 + i·0.06), one lost

   SEAM LAW (L4): both phase windows are Timed (rest at 0 on BOTH
   cycle ends — A fades out by 0.5, B fades out before 1); every
   UDP pulse is a 0.10-span window strictly inside (0,1) — the
   ORIGINAL 1.05-unit spans crossed the wrap and their clamped
   keyTimes jumped at the seam. No animateTransform anywhere.

   FILL LAW (§6 L2): the conversation spans SX − CX = 220 px between
   lifelines; the composed scene with its labels spans 340 px
   = 70.8 % of the 480 px stage (≥ 55 %).

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside tcp-udp-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- geometry ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const STAGE_H = 270; /* AMB_H */
export const CX = 130;
export const SX = 350;
export const LIFELINE = { top: 60, bottom: 240 };

/* ---- Phase A: the causal handshake ---- */
export const PHASE_A = { start: 0, end: 0.5 };
export const SYN = { path: `M ${CX} 200 L ${SX} 150`, start: 0.02, travel: 0.12, chipY: 186 };
export const SYNACK = { path: `M ${SX} 150 L ${CX} 120`, start: 0.14, travel: 0.12, chipY: 138 };
export const ACK = { path: `M ${CX} 120 L ${SX} 90`, start: 0.26, travel: 0.12, chipY: 100 };
export const HANDSHAKE = [SYN, SYNACK, ACK] as const;
/* causal law: each leg departs exactly on the previous arrival */
export function arrivalOf(leg: { start: number; travel: number }): number {
  return leg.start + leg.travel;
}

/* ---- Phase B: the connectionless stream ---- */
export const PHASE_B = { start: 0.5, end: 1 };
export interface UdpRow {
  y: number;
  color: "amber" | "danger";
  lost: boolean;
}
export const UDP_ROWS: ReadonlyArray<UdpRow> = [
  { y: 210, color: "amber", lost: false },
  { y: 190, color: "amber", lost: false },
  { y: 170, color: "danger", lost: true },
  { y: 150, color: "amber", lost: false },
  { y: 130, color: "amber", lost: false },
];
export const UDP_START0 = 0.52;
export const UDP_STEP = 0.06;
export function udpPulseStart(i: number): number {
  return UDP_START0 + i * UDP_STEP;
}
/* the handshake packets — ORDERS 12:05/13:25: packets render >= 16 px
   at 390 (the 480-wide stage ~ 340 px -> scale 0.708; r = 12 -> 24 u
   -> 17 px). The original r = 4 rendered a 5.7 px dot. */
export const PACKET_R = 12;
export const PACKET_MIN_PX = 16;
export const LOSS_END_X = 250; /* the lost datagram's streak stops short */
export const LOSS_X = 288; /* the ✗ marker */

/* ---- the causal streak pulses (0.10 span, strictly inside (0,1)) ---- */
export const PULSE_RISE = 0.02;
export const PULSE_HOLD = 0.04;
export const PULSE_FALL = 0.04;
export const PULSE_SPAN = PULSE_RISE + PULSE_HOLD + PULSE_FALL; /* 0.10 */

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.02, cap: "TCP: the lifelines wait" },
  { until: 0.14, cap: "SYN — may I open a connection?" },
  { until: 0.26, cap: "SYN-ACK — yes; departs the moment SYN lands" },
  { until: 0.38, cap: "ACK — confirmed; the stream opens" },
  { until: 0.5, cap: "ordered, acknowledged bytes flow" },
  { until: 0.58, cap: "UDP: datagrams just go — no handshake" },
  { until: 0.82, cap: "fast, free, and one is LOST (no re-send)" },
  { until: 1.001, cap: "the wire rests — TCP reconnects, UDP forgets" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
