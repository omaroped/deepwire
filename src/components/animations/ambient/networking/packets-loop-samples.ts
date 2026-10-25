/* ============================================================
   PACKETS loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE CONVOY (documented canonical form — ONE source): five packets
   (a header cap over a payload body, packet 2's payload amber among
   cyan) ride ONE wire through ONE router. The wire is the cubic
   Bézier M P0 C P1 P2 P3; the router sits EXACTLY on the path at the
   cubic midpoint 0.125·(P0+3P1+3P2+P3) — computed, never eyeballed.

   THE 24 s CYCLE — ONE convoy on ONE clock (24 s = the ONE dur; the
   §6 20–40 s rhythm):

     packet i (begin = −i·DUR/5) is at wire fraction
         f_i(t) = (t/24 + i/5) mod 1
     — packet i ENTERS the wire at global phase i/5, which is EXACTLY
     when SEQ number i+1 stamps (cause → effect: the strip counts the
     packets as they enter); it CROSSES the router at
         crossingPhase(i) = (0.5 + i/5) mod 1
     and LEAVES at (1 + i/5) mod 1, invisible on both ends.

     t 0.000–1.000   the convoy rides: every packet fades in at the
                     wire's start (local 0–0.06), crosses the router
                     (its glow pulses), fades out at the end
                     (local 0.92–1) — the convoy is CONTINUOUS across
                     the wrap (positions and opacities match at t=0
                     and t=1 by construction)
     t i/5           SEQ number i+1 stamps (i = 0…4 at 0, 4.8, 9.6,
                     14.4, 19.2 s), holds, and the strip fades out
                     with the register across the wrap

   SEAM LAW (first frame == last frame — L4): the packets are
   palindromic across the wrap (f_i(1) = f_i(0), opacity windows
   ride the same clock); the router pulses live STRICTLY inside
   (0,1) — window [start, start+0.01+0.04+0.05] with the largest
   start at 0.9 closing exactly at 1.0, opacity 0 on BOTH ends (the
   ORIGINAL 0.9-unit fall crossed the wrap and its clamped keyTimes
   jumped at the seam — the D14 law test pins every pulse window
   inside the cycle); the SEQ strip rests empty on both ends. No
   animateTransform anywhere: motion rides animateMotion on bare
   child <g> elements (the D4 law's composition-safe form).

   FILL LAW (§6 L2): the wire spans 420 px = 87.5 % of the 480 px
   stage (P0.x → P3.x); the SEQ strip spans 236 px centred.

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside packets-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the convoy — the loop's ONE idea ---- */
export const COUNT = 5;
export const AMBER_INDEX = 2; /* packet 2's payload is the amber one */

/* ---- the wire: cubic from (30,150) to (450,140) ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const P0: [number, number] = [30, 150];
export const P1: [number, number] = [150, 110];
export const P2: [number, number] = [330, 190];
export const P3: [number, number] = [450, 140];
export const PATH_D = `M ${P0[0]} ${P0[1]} C ${P1[0]} ${P1[1]} ${P2[0]} ${P2[1]} ${P3[0]} ${P3[1]}`;

/* exact cubic midpoint (the router sits ON the path) */
export const MID: [number, number] = [
  0.125 * (P0[0] + 3 * P1[0] + 3 * P2[0] + P3[0]),
  0.125 * (P0[1] + 3 * P1[1] + 3 * P2[1] + P3[1]),
];
export const WIRE_SPAN_PX = P3[0] - P0[0]; /* 420 = 87.5 % */

/* ---- the packet clocks ---- */
/* packet i enters at global phase i/COUNT; the SEQ strip stamps
   number i+1 at the same phase (cause → effect) */
export function entryPhase(i: number): number {
  return i / COUNT;
}
/* packet i crosses the router at (0.5 + i/COUNT) mod 1 */
export function crossingPhase(i: number): number {
  return (0.5 + i / COUNT) % 1;
}
/* per-packet begin offset (negative SMIL begin) */
export function beginS(i: number): number {
  return -(i * (DUR / COUNT));
}
/* the packet's own opacity window (fractions of ITS clock) */
export const PACKET_OP = {
  values: "0;1;1;0",
  keyTimes: "0;.06;.92;1",
};

/* ---- the router crossing pulses — STRICTLY inside the cycle ---- */
export const PULSE_RISE = 0.01;
export const PULSE_HOLD = 0.04;
export const PULSE_FALL = 0.05;
export const PULSE_SPAN = PULSE_RISE + PULSE_HOLD + PULSE_FALL; /* 0.10 */

/* ---- the SEQ strip: number i+1 stamps at entryPhase(i) = i/5 ---- */
export const SEQ_BASE_X = 128;
export const SEQ_STEP = 52;
export const SEQ_Y = 222;
export const SEQ_BOX_W = 28;
export const SEQ_BOX_H = 24;
export function seqX(i: number): number {
  return SEQ_BASE_X + i * SEQ_STEP;
}
export const SEQ_STARTS = [0, 1, 2, 3, 4].map(entryPhase); /* 0, .2, .4, .6, .8 */

/* ---- L3: full-contrast plateaus (the last SEQ number holds the
     longest wait: from its stamp to the register fade) ---- */
export const TIMED_FADE = 0.03;
export const MIN_CAPTION_S = 2.5;
export function plateauS(start: number): number {
  return (1 - start - 2 * TIMED_FADE) * DUR;
}

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.1, cap: "the convoy rides — packet 1 enters, SEQ 1 stamps" },
  { until: 0.3, cap: "packet 2 crosses the router — the glow pulses" },
  { until: 0.5, cap: "packets 3–4 on the wire; the strip counts them in" },
  { until: 0.7, cap: "the amber payload reaches the router" },
  { until: 0.9, cap: "packet 5 enters; SEQ 5 stamps — the convoy is whole" },
  { until: 1.001, cap: "the first packets leave the wire — the cycle breathes" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
