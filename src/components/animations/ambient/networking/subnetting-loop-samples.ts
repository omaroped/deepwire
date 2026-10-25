/* ============================================================
   SUBNETTING loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE MASK (documented canonical form — ONE source): ONE /24 block
   (256 addresses) whose prefix length steps /24 → /25 → /26. Every
   drawn number is REAL IPv4 math derived from the three prefixes:
       block size  2^(32−p)   → 256, 128, 64
       block count 2^(p−24)   → 1, 2, 4
       usable hosts at /26: 64 − 2 (network + broadcast) = 62
   The bar's colouring follows the ACTIVE window's prefix (the
   ORIGINAL coloured 26 bits cyan in every window — the /24 state
   taught a /26 split; the D14 law test pins colour == prefix).

   THE 24 s CYCLE — ONE mask walk on ONE clock (24 s = the ONE dur;
   the §6 20–40 s rhythm):

     t 0.000–0.320   /24 — one block of 256, the divider at bit 24
     t 0.320–0.340   the divider moves (a tick marks the jump)
     t 0.340–0.600   /25 — two blocks of 128
     t 0.600–0.640   the divider moves again
     t 0.640–0.970   /26 — four blocks of 64, 62 usable
     t 0.970–1.000   every window fades to rest 0 — the mask walks
                     again

   SEAM LAW (first frame == last frame — L4): every Timed window
   carries its 3 % edge fades strictly inside (0,1) and rests at
   opacity 0 on BOTH cycle ends (the /26 register empties across the
   wrap and the walk restarts from /24); the two transition ticks
   are pulse windows of span 0.10 living strictly inside (0,1) —
   the ORIGINAL 1.0-unit falls crossed the wrap and their clamped
   keyTimes jumped at the seam (the packets defect class). The
   divider MOVES by three STATIC lines swapping in per-window
   opacity — the ORIGINAL animateTransform is retired (the D4 law's
   composition-safe form: opacity on static geometry only, no
   transform animation anywhere).

   FILL LAW (§6 L2): the bar spans BAR_SPAN_PX = 385.7 px = 80.4 %
   of the 480 px stage (the ORIGINAL 382.5 px = 79.7 % sat just
   under the ≥ 80 % phone bar — the cell pitch widened 0.1 u).

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside subnetting-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the mask walk — the loop's ONE idea ---- */
export const BASE_PREFIX = 24;
export const PREFIXES = [24, 25, 26] as const;

/* real IPv4 math, derived */
export function blockSize(p: number): number {
  return 2 ** (32 - p);
}
export function blockCount(p: number): number {
  return 2 ** (p - BASE_PREFIX);
}
export const USABLE_26 = blockSize(26) - 2; /* 62 — network + broadcast reserved */

/* ---- geometry (32 cells in one bar) ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const STAGE_H = 270; /* AMB_H */
export const CELL = 10.6;
export const GAP = 1.5;
export const PITCH = CELL + GAP; /* 12.1 */
export const CELLS = 32;
export const BAR_SPAN_PX = CELLS * PITCH - GAP; /* 385.7 = 80.4 % */
export const X0 = (STAGE_W - BAR_SPAN_PX) / 2; /* 47.15 */
export const BAR_Y = 84;

/* divider position for prefix p (between cells p−1 and p) */
export function divX(p: number): number {
  return X0 + p * PITCH - GAP / 2;
}
export const DIVS = PREFIXES.map((p) => ({ p, x: divX(p) }));

/* the bar's bits for prefix p: bits 0..p−1 network (cyan), rest host (amber) */
export function bitIsNetwork(i: number, p: number): boolean {
  return i < p;
}

/* ---- the three states' windows + their re-blocks ---- */
export const PREFIX_WINDOWS: ReadonlyArray<{ p: number; start: number; end: number }> = [
  { p: 24, start: 0, end: 0.32 },
  { p: 25, start: 0.34, end: 0.6 },
  { p: 26, start: 0.64, end: 1 },
];

export const BLOCKS = { x: X0, w: BAR_SPAN_PX, y: 150, h: 34 };
export function blockRects(p: number): ReadonlyArray<{ x: number; w: number; size: number }> {
  const n = blockCount(p);
  const size = blockSize(p);
  return Array.from({ length: n }, (_, k) => ({
    x: BLOCKS.x + (k * BLOCKS.w) / n + (k === 0 ? 0 : 2),
    w: BLOCKS.w / n - (n === 1 ? 0 : 3),
    size,
  }));
}
export function blockLabelX(p: number, k: number): number {
  const n = blockCount(p);
  return BLOCKS.x + ((k + 0.5) * BLOCKS.w) / n;
}

/* ---- the transition ticks (span 0.10, strictly inside (0,1)) ---- */
export const PULSE_RISE = 0.01;
export const PULSE_HOLD = 0.04;
export const PULSE_FALL = 0.05;
export const PULSE_SPAN = PULSE_RISE + PULSE_HOLD + PULSE_FALL; /* 0.10 */
export const TICKS = [
  { at: 0.32, x: divX(25), color: "amber" },
  { at: 0.62, x: divX(26), color: "green" },
] as const;

/* ---- the ×2 / ×4 readout row ---- */
export const RATIO_LABELS = [
  { x: X0 + BAR_SPAN_PX * 0.35, y: 226, text: "×2 ÷2" },
  { x: X0 + BAR_SPAN_PX * 0.7, y: 226, text: "×4 ÷4" },
];
export const USABLE_LABEL = { x: X0 + BAR_SPAN_PX * 0.15, y: 254, text: `${USABLE_26} usable / ${blockSize(26)}` };

/* ---- L3: full-contrast plateaus (the /26 window holds longest) ---- */
export const TIMED_FADE = 0.03;
export const MIN_CAPTION_S = 2.5;
export function plateauS(start: number, end: number): number {
  return (end - start - 2 * TIMED_FADE) * DUR;
}

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.32, cap: "/24 — one block of 256 addresses" },
  { until: 0.34, cap: "the divider jumps — a tick marks the move" },
  { until: 0.6, cap: "/25 — two blocks of 128" },
  { until: 0.64, cap: "the divider jumps again" },
  { until: 0.97, cap: "/26 — four blocks of 64, 62 usable each" },
  { until: 1.001, cap: "the register empties — the mask walks again" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
