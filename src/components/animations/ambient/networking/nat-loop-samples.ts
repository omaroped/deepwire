/* ============================================================
   NAT loop samples — the ONE clock (the accepted D12 pattern:
   rb-pid-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed
   here from the loop's OWN beat table, through ONE fixed view.
   A CI test can re-derive every drawn number from these exports.

   THE ROW (documented canonical form — ONE source, the pure
   table module, re-exported): the loop follows the table's
   first flow ("laptop" = the scene's 192.168.1.10 host):
       inside  192.168.1.10:51034   (the host's private identity)
       outside 203.0.113.7:40001    (the gateway's public identity)
   Outbound the row is WRITTEN (src 192.168.1.10:51034 →
   203.0.113.7:40001); inbound it is READ backwards — the reply
   arrives addressed to the outside half and the inverse lookup
   resolves the inside half. The row, the two flows and the
   inverse map are DERIVED AT IMPORT from the parallel D16
   agent's src/components/animations/networking/nat-table.ts
   (rowFor / headerLines / inverseFor) — a table edit there
   flows into every drawn string with no drift (ONE math, zero
   copied constants); the loop renders the ONE row of that
   translation (the table module owns all three rows).

   THE 24 s CYCLE — ONE full translation on ONE clock (24 s =
   the ONE dur; gate-period LCM = 24; the §6 20–40 s rhythm):

     t 0.000–0.050   CALM — the table holds its row (a NAT
                     entry lives as long as the conversation)
     t 0.050–0.200   BEAT 1 — the packet leaves the private
                     host: cyan, carrying src 192.168.1.10:51034
     t 0.200–0.235   BEAT 2 — the row lights (pulse 1) and the
                     src field rewrites: the before chip hands
                     over to the after chip, the amber packet
                     materializes at the gate
     t 0.200–0.350   BEAT 3a — the rewritten packet crosses out
                     to the server
     t 0.350–0.450   the server thinks; the row stays
     t 0.450–0.600   BEAT 3b — the reply rides back to the gate,
                     addressed to the row's OUTSIDE half
     t 0.600–0.750   BEAT 3c — pulse 2: the INVERSE lookup lights
                     the same row (outside → inside) and the
                     packet, cyan again, is delivered to the host
     t 0.750–1.000   CALM — the row holds, the cycle breathes

   SEAM LAW (first frame == last frame — L4): every animated
   window rests at its rest state on BOTH cycle ends — the legs'
   opacity ramps live strictly inside (0,1), the chips and
   captions open and close inside (0,1), the row pulses ripple
   from rest 0 back to rest 0 — so the wrap is invisible by
   construction. The one continuous element (the table row's
   base glow) is STATIC. No animateTransform anywhere: packets
   move by animateMotion on bare child <g> elements (the D4
   law's composition-safe form — motion never clobbers a
   transform), everything else is opacity on static geometry.

   screen mapping (two straight lanes through one gate):
     out lane  y = LANE_OUT_Y,  back lane y = LANE_BACK_Y
     the gate box spans GATE_X ± GATE_HALF_W; each leg starts /
     ends on a box edge so the rewrite reads as happening
     INSIDE the gate (the cyan leg ends where the box begins).

   FILL LAW (§6 L2): the journey spans JOURNEY_SPAN_PX = 376 px
   = 78.3 % of the 480 px stage (host centre → server centre);
   the composed scene spans SCENE_SPAN_PX = 404 px = 84.2 %;
   the lanes alone span LANE_SPAN_PX = 328 px = 68.3 % — all
   ≥ 55 %.

   STRING LAWS: the row's code tokens are the ONE fixed-size class —
   authored AT the shared ALbl shell floor (LOOP_FLOOR_U = 17 u,
   never fs()-scaled): the floor silently inflates any smaller size
   on the phone, and 17 u is the one size that both renders ≥ 12 px
   at the 390 stage (340/480) and fits its 200 u cell (18 chars ×
   0.6 advance = 183.6 u ≤ 200 − 16). The old 11.5 u / 272 px table
   contract broke against that floor — the two tokens overprinted at
   the divider at 390 (frame-by-frame catch, 31 Oct) — so the table
   is 400 px wide and the cells 200 u. The ×1.42 small-mode law
   applies to the loop's PROSE (captions, labels, chips), which the
   tsx routes through its fs() helper.
   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

import { headerLines, inverseFor, rowFor } from "../../networking/nat-table";

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside nat-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the row: the loop's ONE idea — derived from the table
   module (the guided scene shares the SAME math; see above) ---- */
const ROW = rowFor("laptop");
const HDRS_OUT = headerLines("laptop", "out");
const HDRS_BACK = headerLines("laptop", "in");

export const ROW_INSIDE = ROW.priv; /* "192.168.1.10:51034" */
export const ROW_OUTSIDE = ROW.pub; /* "203.0.113.7:40001" */
export const NAT_ROW = { inside: ROW_INSIDE, outside: ROW_OUTSIDE } as const;

/* the header chips — the src field before/after the rewrite
   (DIRECTOR §8: `src 192.168.1.10:51034 → 203.0.113.7:40001`) */
export const HDR_BEFORE = `src ${HDRS_OUT.before.src}`;
export const HDR_AFTER = `src ${HDRS_OUT.after.src}`;

/* the two flows through the row + the inverse map the reply uses
   (round-tripped by the table module: inverseFor(pub).priv === priv) */
export const OUT_FLOW = {
  field: HDRS_OUT.field,
  from: HDRS_OUT.before.src,
  to: HDRS_OUT.after.src,
} as const;
export const BACK_FLOW = {
  field: HDRS_BACK.field,
  from: HDRS_BACK.before.dst,
  to: HDRS_BACK.after.dst,
} as const;
export const INVERSE_MAP: Record<string, string> = {
  [ROW_OUTSIDE]: inverseFor(ROW.pubPort)!.priv,
};
/* the loop renders the ONE translation row of the story (the full
   three-row table lives in the table module for the guided scene) */
export const TABLE_ROWS: Array<{ inside: string; outside: string }> = [NAT_ROW];

/* ---- stage geometry: two lanes through one gate ---- */
export const STAGE_W = 480;
export const STAGE_H = 270;
export const LANE_OUT_Y = 118;
export const LANE_BACK_Y = 172;
export const LANE_X0 = 76;
export const LANE_X1 = 404;
export const GATE_X = 240;
export const GATE_HALF_W = 26; /* the box spans 214..266 */
export const GATE_TOP = 94;
export const GATE_BOT = 192;
export const HOST_X = 52;
export const SRV_X = 428;
export const ENDPOINT_INSET = 14; /* glyph half-width, for the scene span */

/* the translation table (one row, two cells) + the caption lane */
export const TABLE = { x: 40, y: 202, w: 400, h: 38 } as const;
export const TABLE_MID_X = GATE_X; /* the column divider */
export const CAPTION_Y = 252;

/* the header chips — stacked above the gate (before over after),
   so the ×1.42 small-mode widths can never collide */
export const CHIP_BEFORE_POS = { x: GATE_X, y: 46 };
export const CHIP_AFTER_POS = { x: GATE_X, y: 74 };

/* ---- the beats (fractions of DUR) ---- */
export const B1_START = 0.05; /* the packet leaves the host */
export const REWRITE_AT = 0.2; /* arrival: pulse 1 + the src swap */
export const OUT_END = 0.35; /* the rewritten packet reaches the server */
export const BACK_START = 0.45; /* the reply departs the server */
export const INVERSE_AT = 0.6; /* pulse 2: the inverse lookup */
export const RET_END = 0.75; /* the reply is delivered */
/* calm: RET_END → 1 — the row holds, the cycle breathes */

/* Timed's 3%-of-cycle fade (shared.tsx contract) — the leg opacity
   ramps and every window edge below are derived from it */
export const FADE = 0.03;

/* the chips' Timed windows: before hands over to after AT the
   rewrite (a 0.03 crossfade straddles REWRITE_AT) */
export const CHIP_BEFORE_WINDOW: [number, number] = [0.03, 0.235];
export const CHIP_AFTER_WINDOW: [number, number] = [0.19, 0.63];

/* the row pulses — the two instants the SAME row is used:
   written (outbound) and read backwards (inbound) */
export const PULSES: [number, number] = [REWRITE_AT, INVERSE_AT];
export const PULSE_RISE = 0.02;
export const PULSE_FALL = 0.08;
export const PULSE_PEAK = 0.9;

/* the rewrite / inverse-lookup flashes at the gate */
export const RIPPLES: Array<{ x: number; y: number; start: number; at: "out" | "back" }> = [
  { x: GATE_X, y: LANE_OUT_Y, start: REWRITE_AT, at: "out" },
  { x: GATE_X, y: LANE_BACK_Y, start: INVERSE_AT, at: "back" },
];
export const RIPPLE_R = 28; /* clears the chips above (out lane, 118−28 = 90 ≥ chip bottom 86) AND the table below (back lane, 172+28 = 200 ≤ table top 202) — 32 poked the table by 2 u */

/* ---- caption windows — one per beat, the single centred lane;
   each holds ≥ 2.5 s at full contrast after Timed's 3 % fades
   (full spans 2.64 / 2.88 / 4.20 s), none overlaps, the last
   ends 0.675 so the calm wraps with no caption (the L4 seam) ---- */
export const CAPS: Array<[number, number]> = [
  [0.04, 0.21], /* the private packet rides to the gateway */
  [0.215, 0.395], /* the source is rewritten and the row recorded */
  [0.44, 0.675], /* the reply returns through the same row */
];
export const CAPS_FULL_S: number[] = CAPS.map(([s, e]) => +(((e - s) - 2 * FADE) * DUR).toFixed(2));

/* ---- the packet legs — paths as string arrays + the SMIL ----
   Each leg is a straight lane segment that STARTS/ENDS on a gate
   box edge (the rewrite happens inside the box). Motion: parked
   hold → spline travel → parked hold; opacity: 0 → quick ramp
   over the first FADE of the travel → hold → FADE fade-out at
   the far edge. values[0] == values[last] == 0 (the seam). */
export type LegColor = "cyan" | "amber";
export interface Leg {
  id: "out-in" | "out-out" | "back-in" | "back-out";
  path: string;
  start: number;
  end: number;
  color: LegColor;
  keyTimes: string;
  keyPoints: string;
  keySplines: string;
  opValues: string;
  opKeyTimes: string;
}

const t4 = (t: number): number => +(t.toFixed(4));
const spline = "0.32 0 0.25 1"; /* the PhaseDot ease */

function legSmil(start: number, end: number): Pick<Leg, "keyTimes" | "keyPoints" | "keySplines" | "opValues" | "opKeyTimes"> {
  const rise = Math.min(FADE, (end - start) / 2);
  const kts = [0, start, start + rise, end, Math.min(end + FADE, 1), 1].map(t4);
  const span = end - start;
  const kps = kts.map((t) => (t <= start ? 0 : t >= end ? 1 : (t - start) / span));
  return {
    keyTimes: kts.map((t) => t.toFixed(4)).join(";"),
    keyPoints: kps.map((p) => p.toFixed(3)).join(";"),
    keySplines: Array.from({ length: kts.length - 1 }, () => spline).join(" "),
    opValues: "0;0;1;1;0;0",
    opKeyTimes: kts.map((t) => t.toFixed(4)).join(";"),
  };
}

export const LEGS: Leg[] = [
  {
    id: "out-in",
    path: `M ${LANE_X0} ${LANE_OUT_Y} L ${GATE_X - GATE_HALF_W + 2} ${LANE_OUT_Y}`,
    start: B1_START,
    end: REWRITE_AT,
    color: "cyan",
    ...legSmil(B1_START, REWRITE_AT),
  },
  {
    id: "out-out",
    path: `M ${GATE_X + GATE_HALF_W - 2} ${LANE_OUT_Y} L ${LANE_X1} ${LANE_OUT_Y}`,
    start: REWRITE_AT,
    end: OUT_END,
    color: "amber",
    ...legSmil(REWRITE_AT, OUT_END),
  },
  {
    id: "back-in",
    path: `M ${LANE_X1} ${LANE_BACK_Y} L ${GATE_X + GATE_HALF_W - 2} ${LANE_BACK_Y}`,
    start: BACK_START,
    end: INVERSE_AT,
    color: "amber",
    ...legSmil(BACK_START, INVERSE_AT),
  },
  {
    id: "back-out",
    path: `M ${GATE_X - GATE_HALF_W + 2} ${LANE_BACK_Y} L ${LANE_X0} ${LANE_BACK_Y}`,
    start: INVERSE_AT,
    end: RET_END,
    color: "cyan",
    ...legSmil(INVERSE_AT, RET_END),
  },
];

/* the CI-facing path array (the packet positions, path-d strings) */
export const PATHS: string[] = LEGS.map((l) => l.path);

/* ---- the master clock's stops — every window edge of the cycle,
   sorted + unique (≥ 9): beats, chip windows, captions, leg fades ---- */
const EDGES: number[] = [
  0,
  1,
  B1_START,
  REWRITE_AT,
  OUT_END,
  BACK_START,
  INVERSE_AT,
  RET_END,
  ...CHIP_BEFORE_WINDOW,
  ...CHIP_AFTER_WINDOW,
  ...CAPS.flat(),
  ...LEGS.flatMap((l) => [l.start, t4(l.start + FADE), l.end, t4(l.end + FADE)]),
];
export const KT_LIST: number[] = Array.from(new Set(EDGES)).sort((a, b) => a - b);
export const N = KT_LIST.length;
export const KT = KT_LIST.map((t) => t.toFixed(4)).join(";");

/* ---- the fill law's numbers (§6 L2, ≥ 55 % of stage width) ---- */
export const JOURNEY_SPAN_PX = SRV_X - HOST_X; /* 376 */
export const JOURNEY_SPAN_PCT = +((JOURNEY_SPAN_PX / STAGE_W) * 100).toFixed(1); /* 78.3 */
export const SCENE_SPAN_PX = SRV_X + ENDPOINT_INSET - (HOST_X - ENDPOINT_INSET); /* 404 */
export const SCENE_SPAN_PCT = +((SCENE_SPAN_PX / STAGE_W) * 100).toFixed(1); /* 84.2 */
export const LANE_SPAN_PX = LANE_X1 - LANE_X0; /* 328 */
export const LANE_SPAN_PCT = +((LANE_SPAN_PX / STAGE_W) * 100).toFixed(1); /* 68.3 */

/* ---- the beat captions (the strip script's truth line, the law's
   phaseOf probes) — built from the SAME beat constants above, never
   re-typed: a beat edit flows into every caption ---- */
const BEATS: Array<{ until: number; cap: string }> = [
  { until: B1_START, cap: "calm: the table holds its row" },
  { until: REWRITE_AT, cap: "BEAT 1: the private packet rides to the gate" },
  { until: OUT_END, cap: "BEAT 2: the row lights, the src field rewrites, the amber packet crosses out" },
  { until: BACK_START, cap: "the server thinks; the row stays" },
  { until: INVERSE_AT, cap: "BEAT 3: the reply rides back, addressed to the outside half" },
  { until: RET_END, cap: "the inverse lookup lights the row; the cyan packet is delivered" },
  { until: 1.001, cap: "calm: the row holds until the next packet" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}

/* the row's code-token size — the ONE fixed-size class (see the
   string law above); the tsx authors both cells at this export */
export const ROW_CODE_U = 17;

/* ---- static stage anchors (px, derived — never hand-placed) ---- */
export const HOST_POS = { x: HOST_X, y: (LANE_OUT_Y + LANE_BACK_Y) / 2 }; /* 145 */
export const SRV_POS = { x: SRV_X, y: HOST_POS.y };
export const GATE_POS = { x: GATE_X, y: HOST_POS.y };
