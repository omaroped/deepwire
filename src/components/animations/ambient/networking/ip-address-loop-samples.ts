/* ============================================================
   IP-ADDRESS loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE ADDRESS (documented canonical form — ONE source): the loop
   decomposes 192.168.1.10, the SAME private host the guided scene
   and the quiz use. The bits are DERIVED from the octets (padStart
   binary per octet, joined) — never hand-typed, so the drawing can
   never drift from the address string. RFC 1918: 192.168.0.0/16.

   THE 24 s CYCLE — ONE sweep on ONE clock (24 s = the ONE dur; the
   §6 20–40 s rhythm):

     t 0.000–0.460   the cursor rides OUT across all 32 bits while
                     the NETWORK half (bits 0–23, the /24 prefix)
                     lights — one reading of the same bits
     t 0.460–0.500   the cursor turns at bit 31; the halves swap
     t 0.500–0.960   the cursor rides BACK while the HOST half
                     (bits 24–31) lights — the other reading
     t 0.960–1.000   the cursor comes home to bit 0 and rests

   SEAM LAW (first frame == last frame — L4): the cursor's x values
   are palindromic — it rests at bit 0 with opacity 1 on BOTH cycle
   ends; both Timed windows rest at opacity 0 across the wrap
   (Timed's own 3 % edge fades live inside (0,1)). No
   animateTransform anywhere: the cursor is opacity + x on ONE rect
   — the values end where they begin.

   FILL LAW (§6 L2): the register spans TOTAL_W = 385 px = 80.2 %
   of the 480 px stage (≥ 55 % at 1440, ≥ 80 % at 390).

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 13 u label RENDERs
   ≈ 13 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside ip-address-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the address — the loop's ONE idea: one address, two readings ---- */
export const OCTETS = [192, 168, 1, 10] as const;
export const ADDR = OCTETS.join("."); /* "192.168.1.10" */
export const BITS = OCTETS.map((o) => o.toString(2).padStart(8, "0")).join("");

/* the /24 split the loop teaches: bits 0–23 are network, 24–31 host */
export const PREFIX = 24;
export const NET_BITS = PREFIX;
export const HOST_BITS = 32 - PREFIX;

/* ---- geometry (the register: 32 cells in 4 groups) ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const STAGE_H = 270; /* AMB_H */
export const BIT_SIZE = 9;
export const BIT_GAP = 2.5;
export const GROUP_GAP = 9;
export const TOTAL_W = 32 * BIT_SIZE + 28 * BIT_GAP + 3 * GROUP_GAP; /* 385 */
export const START_X = (STAGE_W - TOTAL_W) / 2; /* 47.5 */
export const BIT_Y = 150;

export function xOf(i: number): number {
  const g = Math.floor(i / 8);
  const k = i % 8;
  return START_X + g * (8 * BIT_SIZE + 7 * BIT_GAP + GROUP_GAP) + k * (BIT_SIZE + BIT_GAP);
}

/* ---- the two half highlights (Timed windows + their rects) ---- */
export const NET_WINDOW = { start: 0, end: 0.5 };
export const HOST_WINDOW = { start: 0.5, end: 1 };

export const NET_RECT = {
  x: START_X - 5,
  y: BIT_Y - 12,
  /* right edge stops at the group gap's midpoint: xOf(23)+BIT_SIZE+4
     — the ORIGINAL +10 pad overlapped HOST_RECT by 1 u (the /24 law
     test catches it); the halves must never overlap */
  w: xOf(23) + BIT_SIZE - START_X + 9,
  h: BIT_SIZE + 24,
};
export const HOST_RECT = {
  x: xOf(24) - 5,
  y: BIT_Y - 12,
  w: xOf(31) + BIT_SIZE - xOf(24) + 10,
  h: BIT_SIZE + 24,
};

/* the half labels sit under their rect, centred on it */
export const NET_LABEL_POS = { x: START_X + NET_RECT.w / 2, y: BIT_Y + 34 };
export const HOST_LABEL_POS = { x: (xOf(24) + xOf(31) + BIT_SIZE) / 2, y: BIT_Y + 34 };

/* ---- the octet labels above their groups ---- */
export const OCTET_LABELS = OCTETS.map(String); /* ["192","168","1","10"] */
export const OCTET_LABEL_POS = [0, 1, 2, 3].map((g) => ({
  x: xOf(g * 8) + (8 * BIT_SIZE + 7 * BIT_GAP) / 2,
  y: BIT_Y - 20,
}));

/* ---- the sweep cursor (the ONE continuous motion; palindrome) ---- */
export const CURSOR = {
  x0: xOf(0) - 2,
  x1: xOf(31) - 2,
  y: BIT_Y - 7,
  w: BIT_SIZE + 4,
  h: BIT_SIZE + 14,
  xValues: `${xOf(0) - 2};${xOf(31) - 2};${xOf(31) - 2};${xOf(0) - 2};${xOf(0) - 2}`,
  xKeyTimes: "0;0.46;0.5;0.96;1",
  opValues: "1;1;0;0;1",
  opKeyTimes: "0;0.46;0.48;0.98;1",
};

/* ---- L3: full-contrast plateaus (Timed fades 3 % at each edge) ---- */
export const TIMED_FADE = 0.03;
export const MIN_CAPTION_S = 2.5;
export function plateauS(window: { start: number; end: number }): number {
  return (window.end - window.start - 2 * TIMED_FADE) * DUR;
}

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.46, cap: "sweep out — the cursor reads all 32 bits; the NETWORK half (bits 0–23) lights" },
  { until: 0.5, cap: "the cursor turns at bit 31" },
  { until: 0.96, cap: "sweep back — the HOST half (bits 24–31) lights" },
  { until: 1.001, cap: "the cursor rests at bit 0 until the next cycle" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
