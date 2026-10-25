/* ============================================================
   MAC-ADDRESS loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE ADDRESS (documented canonical form — ONE source): 3C:5A:B4:9F:1E:02,
   the SAME address the guided scene, the content record and the quiz
   teach (the concept's ONE example, like nat's ONE row). The loop
   teaches the STRUCTURE the standard pins: 48 bits = six hex pairs;
   the first three pairs are the OUI (granted by the IEEE to the
   maker), the last three are the card's serial. The loop renders no
   vendor name — an OUI→vendor attribution belongs to the scene's
   labels, and a fabricated mapping would be a Law 1 defect there.

   THE 24 s CYCLE — ONE stamping on ONE clock (24 s = the ONE dur;
   the §6 20–40 s rhythm):

     t 0.060–0.540   the six pairs stamp in one after another
                     (staggered windows; each pair, once in, stays)
     t 0.580–0.640   the full-address pulse (the register reads back)
     t 0.620–0.970   the split: the divider drops and the maker /
                     card brackets glow — the OUI half vs the
                     serial half
     t 0.970–1.000   every window fades to rest 0 — the register
                     empties and the next cycle stamps again

   SEAM LAW (first frame == last frame — L4): every Timed window
   carries its 3 % edge fades strictly inside (0,1) and rests at
   opacity 0 on BOTH cycle ends (the register empties across the
   wrap by design: a stamping cycle starts from an empty register);
   the two chips and the full-address token are STATIC. No
   animateTransform anywhere: opacity on static geometry only.

   FILL LAW (§6 L2): the register spans TOTAL_W = 398 px = 82.9 %
   of the 480 px stage (≥ 55 % at 1440, ≥ 80 % at 390).

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside mac-address-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the address — the loop's ONE idea: six pairs, two halves ---- */
export const PAIRS = ["3C", "5A", "B4", "9F", "1E", "02"] as const;
export const ADDR = PAIRS.join(":"); /* "3C:5A:B4:9F:1E:02" */
export const OUI_PAIRS = 3;
export const SERIAL_PAIRS = PAIRS.length - OUI_PAIRS;
export const BITS = PAIRS.length * 8; /* 48 */

/* ---- geometry (six boxes in a row, split after pair 3) ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const STAGE_H = 270; /* AMB_H */
export const BOX_W = 58;
export const BOX_H = 44;
export const GAP = 10;
export const TOTAL_W = PAIRS.length * BOX_W + (PAIRS.length - 1) * GAP; /* 398 */
export const START_X = (STAGE_W - TOTAL_W) / 2; /* 41 */
export const BOX_Y = 100;
/* the divider sits mid-gap after the OUI half */
export const DIV_X = START_X + OUI_PAIRS * BOX_W + (OUI_PAIRS - 1) * GAP + GAP / 2; /* 240 */

export function boxX(k: number): number {
  return START_X + k * (BOX_W + GAP);
}

/* ---- the stamp schedule: pair k stamps in at 0.04 + k·0.075 ---- */
export const STAMP_START0 = 0.04;
export const STAMP_STEP = 0.075;
export const TIMED_FADE = 0.03;
export const MIN_CAPTION_S = 2.5;
export function stampStart(k: number): number {
  return STAMP_START0 + k * STAMP_STEP;
}
export const STAMPS = PAIRS.map((_, k) => ({
  k,
  start: stampStart(k),
  end: 1,
  x: boxX(k),
  isOui: k < OUI_PAIRS,
}));

/* ---- the split window + its labels' positions ---- */
export const SPLIT_WINDOW = { start: 0.62, end: 1 };
export const MAKER_BRACKET = {
  path: `M ${START_X} 166 L ${START_X} 158 L ${DIV_X - 14} 158 L ${DIV_X - 14} 166`,
  labelX: (START_X + DIV_X - 14) / 2,
  labelY: 184,
};
export const CARD_BRACKET = {
  path: `M ${DIV_X + 14} 166 L ${DIV_X + 14} 158 L ${START_X + TOTAL_W} 158 L ${START_X + TOTAL_W} 166`,
  labelX: (DIV_X + 14 + START_X + TOTAL_W) / 2,
  labelY: 184,
};

/* ---- the full-address pulse (pulseAnim windows, from the kit's law:
     a rest-0 ripple inside (0,1)) ---- */
export const PULSE_START = Math.min(0.58, stampStart(PAIRS.length - 1) + STAMP_STEP); /* 0.58 */
export const PULSE_RISE = 0.03;
export const PULSE_HOLD = 0.1;
export const PULSE_FALL = 0.35;
export const PULSE_RECT = {
  x: START_X - 8,
  y: BOX_Y - 8,
  w: TOTAL_W + 16,
  h: BOX_H + 16,
};

/* ---- the static full-address token under the register ---- */
export const ADDR_LABEL_POS = { x: 240, y: 236 };

/* ---- L3: full-contrast plateaus (pair 0 visible longest; the split
     labels live inside the split window) ---- */
export function plateauS(start: number, end: number): number {
  return (end - start - 2 * TIMED_FADE) * DUR;
}

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.06, cap: "the empty register waits" },
  { until: 0.46, cap: "the six pairs stamp in one after another (OUI half green)" },
  { until: 0.62, cap: "the full address reads back — the pulse" },
  { until: 0.97, cap: "the split: maker half (OUI) vs card half (serial)" },
  { until: 1.001, cap: "the register empties — the next cycle stamps again" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
