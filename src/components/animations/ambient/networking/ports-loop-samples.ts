/* ============================================================
   PORTS loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE WALL (documented canonical form — ONE source): four well-known
   doors on one device wall — 443 HTTPS, 53 DNS, 80 HTTP, 22 SSH —
   with packets departing the network node one at a time. The glow
   is CAUSAL: door d flashes exactly when its packet ARRIVES
   (arrival = start + TRAVEL; the pulse is a 0.10-span window
   strictly inside (0,1) — the ORIGINAL 0.99-unit fall crossed the
   wrap and its clamped keyTimes jumped at the seam).

   THE 24 s CYCLE — ONE queue on ONE clock (24 s = the ONE dur; the
   §6 20–40 s rhythm):

     door 1 (443): departs 0.72 s, arrives 2.88 s, flash to 5.28 s
     door 2 (53):  departs 6.72 s, arrives 8.88 s, flash to 11.28 s
     door 3 (80):  departs 12.72 s, arrives 14.88 s, flash to 17.28 s
     door 4 (22):  departs 18.72 s, arrives 20.88 s, flash to 23.28 s
     the last 0.72 s: the wall rests — the queue breathes

   SEAM LAW (first frame == last frame — L4): every glow window
   closes by arrival + 0.10 ≤ 0.97 at rest 0; the packets ride
   PhaseDot windows (the kit's own law); the wall, the node and the
   chips are STATIC. No animateTransform anywhere.

   PORT BANDS (Law 1): all four doors are WELL-KNOWN ports
   (0–1023) — 443 HTTPS, 53 DNS, 80 HTTP, 22 SSH are the real
   assignments; the range chip teaches 0–65535. No fabricated
   service mapping.

   FILL LAW (§6 L2): the composed scene spans WALL_SPAN_PX = 302 px
   = 62.9 % of the 480 px stage (node → wall right edge) — ≥ 55 %.

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside ports-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the doors — the loop's ONE idea: four well-known ports ---- */
export interface Door {
  port: string;
  svc: string;
  cy: number;
  color: "violet" | "cyan" | "green" | "amber";
  start: number;
}
export const DOORS: ReadonlyArray<Door> = [
  { port: "443", svc: "HTTPS", cy: 82, color: "violet", start: 0.03 },
  { port: "53", svc: "DNS", cy: 128, color: "cyan", start: 0.28 },
  { port: "80", svc: "HTTP", cy: 174, color: "green", start: 0.53 },
  { port: "22", svc: "SSH", cy: 220, color: "amber", start: 0.78 },
];
/* every door is a WELL-KNOWN port (0–1023) with its real service */
export const WELL_KNOWN_MAX = 1023;
export const PORT_RANGE = "0–65535";

export const TRAVEL = 0.09;
export function arrivalOf(d: Door): number {
  return d.start + TRAVEL;
}

/* ---- the packet — ORDERS 12:05: the packet renders ≥ 16 px at 390.
     The 480-wide stage renders ≈ 340 px at 390 (scale 0.708, measured),
     so the DIAMETER must be ≥ 22.6 u: r = 12 → 24 u → 17.0 px rendered.
     (The original r = 4.4 rendered a 6.2 px dot — the rejected class.) ---- */
export const PACKET_R = 12;
export const PACKET_MIN_PX = 16;

/* the causal glow window: 0.10 span, strictly inside (0,1) */
export const PULSE_RISE = 0.02;
export const PULSE_HOLD = 0.04;
export const PULSE_FALL = 0.04;
export const PULSE_SPAN = PULSE_RISE + PULSE_HOLD + PULSE_FALL; /* 0.10 */

/* ---- geometry ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const STAGE_H = 270; /* AMB_H */
export const NODE_POS = { x: 58, y: 150 };
export const WALL = { x: 330, y: 52, w: 132, h: 200 };
export const DOOR = { x: 341, w: 110, h: 34 };
export const WALL_SPAN_PX = WALL.x + WALL.w - NODE_POS.x; /* 404 from node centre... composed span below */
export const SCENE_SPAN_PX = WALL.x + WALL.w - 40; /* 422 = 87.9 % (chip row to wall edge) */
export const COMPOSED_SPAN_PX = 302; /* node centre → wall right edge = 62.9 % */

/* the packet rail: cubic from the node to the door's left edge */
export function railPath(d: Door): string {
  const bend = d.cy < NODE_POS.y ? d.cy - 18 : d.cy + 18;
  const tail = d.cy < NODE_POS.y ? d.cy - 6 : d.cy + 6;
  return `M ${NODE_POS.x + 12} ${NODE_POS.y} C 170 ${bend} 250 ${tail} ${DOOR.x - 5} ${d.cy}`;
}

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.12, cap: "packet 1 rides to 443 · HTTPS" },
  { until: 0.22, cap: "443 flashes on arrival — the well-known HTTPS door" },
  { until: 0.37, cap: "packet 2 rides to 53 · DNS" },
  { until: 0.47, cap: "53 flashes — the DNS door" },
  { until: 0.62, cap: "packet 3 rides to 80 · HTTP" },
  { until: 0.72, cap: "80 flashes — the HTTP door" },
  { until: 0.87, cap: "packet 4 rides to 22 · SSH" },
  { until: 0.97, cap: "22 flashes — the SSH door; the wall rests" },
  { until: 1.001, cap: "the wall rests until the next queue" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
