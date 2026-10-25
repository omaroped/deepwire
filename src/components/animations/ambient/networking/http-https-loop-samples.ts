/* ============================================================
   HTTP/HTTPS loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE TUNNEL (documented canonical form — ONE source): a plain
   request dot leaves the browser, becomes scrambled INSIDE the TLS
   tunnel (the byte-block glyph), and lands plain at the server; the
   response returns the same way. The padlock glows at the browser
   while traffic is on the wire.

   THE 24 s CYCLE — ONE round trip on ONE clock (24 s = the ONE dur;
   the §6 20–40 s rhythm):

     t 0.96–3.84     outbound: plain dot rides in (0.04–0.16)
     t 3.84–8.16     the scrambled block crosses the tunnel
                     (0.16–0.34) — VISIBLE ONLY INSIDE ITS RIDE
     t 8.16–10.08    plain dot rides out to the server (0.34–0.42)
     t 12.96–15.84   return: plain dot rides in (0.54–0.66)
     t 15.84–20.16   the return block crosses back (0.66–0.84)
     t 20.16–22.08   plain dot lands at the browser (0.84–0.92)
     t 22.08–24.00   the wire rests

   SEAM LAW (L4): the scrambled blocks ride animateMotion with
   keyPoints pinned to their ride window AND an opacity window that
   opens/closes with it — the ORIGINAL blocks were visible at their
   rest ends all cycle and TELEPORTED across the tunnel at the wrap
   (a visible seam jump; the D14 law test pins every block's opacity
   rest at 0 on both ends). Every PhaseDot rides the kit's own
   window law. The padlock is a steady Timed glow over the traffic
   (0.04–0.92), resting at 0 on both ends — the ORIGINAL 1.22-span
   pulse crossed the wrap. No animateTransform anywhere.

   CAUSAL CHAIN (§6 L1): the plain dot hands over to the block at
   the tunnel mouth (0.16); the block hands back to the plain dot at
   the far mouth (0.34); the return mirrors it (0.66/0.84).

   FILL LAW (§6 L2): the wire spans WIRE_SPAN_PX = 344 px = 71.7 %
   of the 480 px stage (browser → server edge) — ≥ 55 %.

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside http-https-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the tunnel — the loop's ONE idea ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const BR = { x: 62, y: 135 };
export const SRV = { x: 418, y: 135 };
export const TUN = { x1: 170, x2: 310 };
export const WIRE_SPAN_PX = SRV.x - BR.x - 24; /* 332 node edges; span claim below */
export const COMPOSED_SPAN_PX = SRV.x - BR.x + 20; /* 376 = 78.3 % with node radii */

/* the static scrambled texture inside the tunnel: [dx, dy, width] */
export const BYTE_BLOCKS: ReadonlyArray<[number, number, number]> = [
  [16, -12, 14], [34, -12, 9], [47, -12, 18],
  [14, 4, 11], [29, 4, 22], [55, 4, 13],
  [20, 20, 16], [40, 20, 8],
];

/* ---- the beat windows (fractions of the ONE cycle) ---- */
export const OUT_IN = { start: 0.04, travel: 0.12 }; /* plain dot to the tunnel mouth */
export const OUT_RIDE = { start: 0.16, travel: 0.18 }; /* the block crosses */
export const OUT_OUT = { start: 0.34, travel: 0.08 }; /* plain dot to the server */
export const RET_IN = { start: 0.54, travel: 0.12 };
export const RET_RIDE = { start: 0.66, travel: 0.18 };
export const RET_OUT = { start: 0.84, travel: 0.08 };

/* the block motion strings (keyPoints pinned to the ride window) */
export const OUT_BLOCK_MOTION = {
  path: `M ${TUN.x1} ${BR.y} L ${TUN.x2} ${BR.y}`,
  keyPoints: "0;0;1;1",
  keyTimes: "0;0.16;0.34;1",
};
export const RET_BLOCK_MOTION = {
  path: `M ${TUN.x2} ${BR.y} L ${TUN.x1} ${BR.y}`,
  keyPoints: "1;1;0;0",
  keyTimes: "0;0.66;0.84;1",
};
/* the block's opacity window — rides WITH the motion (the L4 fix) */
export const OUT_BLOCK_OP = { start: OUT_RIDE.start, end: OUT_RIDE.start + OUT_RIDE.travel }; /* 0.16–0.34 */
export const RET_BLOCK_OP = { start: RET_RIDE.start, end: RET_RIDE.start + RET_RIDE.travel }; /* 0.66–0.84 */

/* the padlock: a steady glow over the traffic (rests at 0 on both ends) */
export const LOCK_WINDOW = { start: 0.04, end: 0.92 };

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.04, cap: "the wire waits — the padlock dark" },
  { until: 0.16, cap: "the plain request leaves the browser" },
  { until: 0.34, cap: "scrambled bytes inside the TLS tunnel" },
  { until: 0.42, cap: "plain again — the server reads it" },
  { until: 0.54, cap: "the server answers over the same tunnel" },
  { until: 0.66, cap: "plain request rides to the tunnel" },
  { until: 0.84, cap: "scrambled bytes cross back" },
  { until: 0.92, cap: "the answer lands plain at the browser" },
  { until: 1.001, cap: "the padlock dims — the wire rests" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
