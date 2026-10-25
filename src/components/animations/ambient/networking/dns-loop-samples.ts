/* ============================================================
   DNS loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE LADDER (documented canonical form — ONE source): the resolver
   walks root → TLD → authoritative; the query packet climbs the
   ladder, the answer chip appears at the top, and the green answer
   dot returns to the resolver. The ANSWER is the house example
   server address (93.184.216.34) — the SAME address the dns scene,
   the content record and the quiz use (ONE example per concept).

   THE 24 s CYCLE — ONE lookup on ONE clock (24 s = the ONE dur;
   the §6 20–40 s rhythm):

     t 1.20–13.20    the query climbs: root rail → across → TLD
                     rail → across → auth rail (PhaseDot 0.05–0.55)
     t 13.92–22.80   the answer chip shows at the top (0.58–0.95)
     t 14.88–21.60   the green answer dot returns to the resolver
                     (0.62–0.90)
     t 22.80–24.00   the ladder rests — the next lookup begins

   CAUSAL CHAIN (§6 L1, cause → effect): the query ENDS (0.55)
   before the chip OPENS (0.58); the chip OPENS before the answer
   LEAVES (0.62); every window rests at 0 on BOTH cycle ends.

   SEAM LAW (L4): the only continuous elements are the three Wire2
   rails (the kit's own draw law, rest on both ends); PhaseDot
   windows live inside (0,1) (the kit's own law); the chip window
   fades 3 % at each edge. No animateTransform anywhere.

   FILL LAW (§6 L2): the ladder spans LADDER_SPAN_PX = 240 px
   between the rail centres, 282 px outer = 58.8 % of the 480 px
   stage (≥ 55 %).

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 13 u label RENDERs
   ≈ 13 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside dns-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the lookup — the loop's ONE idea ---- */
export const ANSWER_IP = "93.184.216.34"; /* the house example server (dns scene + content + quiz) */
export const TLD_TOKEN = ".com";

/* ---- geometry (the ladder) ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const STAGE_H = 270; /* AMB_H */
export const X_ROOT = 120;
export const X_TLD = 240;
export const X_AUTH = 360;
export const Y_TOP = 80;
export const Y_BOT = 210;

/* the walk: up the root rail, across, down the TLD rail, across,
   up the auth rail — the resolver visiting each level in order */
export const UP_PATH = `M ${X_ROOT} ${Y_BOT} L ${X_ROOT} ${Y_TOP} L ${X_TLD} ${Y_TOP} L ${X_TLD} ${Y_BOT} L ${X_AUTH} ${Y_BOT} L ${X_AUTH} ${Y_TOP}`;

/* the answer's ride home: down the auth rail, along the bottom,
   back under the resolver */
export const ANSWER_PATH = `M ${X_AUTH} ${Y_TOP} L ${X_AUTH} ${Y_BOT + 40} L ${X_ROOT - 40} ${Y_BOT + 40}`;

/* the chip's pointer to the authoritative server */
export const CHIP_POINTER = {
  x1: 300,
  y1: 52,
  x2: X_AUTH - 10,
  y2: Y_TOP - 8,
};

export const LADDER_SPAN_PX = X_AUTH - X_ROOT; /* 240 between rail centres */
export const COMPOSED_SPAN_PX = X_AUTH - X_ROOT + 42; /* outer rails = 282 = 58.8 % */

/* ---- the beat windows (fractions of the ONE cycle) ---- */
export const QUERY_START = 0.05;
export const QUERY_TRAVEL = 0.5; /* ends 0.55 */
export const CHIP_WINDOW = { start: 0.58, end: 0.95 };
export const ANSWER_START = 0.62;
export const ANSWER_TRAVEL = 0.28; /* ends 0.90 */

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.05, cap: "the ladder waits — the resolver holds the question" },
  { until: 0.25, cap: "the query climbs the ROOT rail" },
  { until: 0.4, cap: "across to the TLD rail (.com) and down" },
  { until: 0.55, cap: "up to the AUTHORITATIVE server" },
  { until: 0.62, cap: `the answer appears: ${ANSWER_IP}` },
  { until: 0.9, cap: "the green answer rides home to the resolver" },
  { until: 1.001, cap: "the ladder rests until the next lookup" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
