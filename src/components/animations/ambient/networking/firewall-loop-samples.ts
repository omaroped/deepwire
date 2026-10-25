/* ============================================================
   FIREWALL loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE POLICY (documented canonical form — ONE source): an explicit
   whitelisting wall — ALLOW :443, deny by default. Four packets
   stream in from the internet; the wall judges each AT ARRIVAL
   (causal verdicts):
     :443 → passes (dot continues to the LAN, green check pulse)
     :23  → drops  (dot falls into the deny bin, red cross pulse)
     :443 → passes
     :80  → drops (the SAME policy — under ALLOW-:443/deny-default,
            :80 is not whitelisted; the chips on screen state the
            policy, so the verdicts are internally true)
   The verdict pulses are 0.10-span windows strictly inside (0,1) —
   the ORIGINAL 1.04-unit spans crossed the wrap and their clamped
   keyTimes jumped at the seam.

   THE 24 s CYCLE — ONE stream on ONE clock (24 s = the ONE dur; the
   §6 20–40 s rhythm):

     packet 1 (:443): inbound 0.00–1.92 s, verdict 1.92 s, on to the LAN
     packet 2 (:23):  inbound 6.00–7.92 s, verdict 7.92 s, into the bin
     packet 3 (:443): inbound 12.00–13.92 s, verdict 13.92 s, passes
     packet 4 (:80):  inbound 18.00–19.92 s, verdict 19.92 s, drops
     the last ~4 s: the wall rests — the next stream arrives

   SEAM LAW (L4): the wall, the LAN node, the bin and the chips are
   STATIC; the packets ride PhaseDot (the kit's own window law, all
   starts ≥ 0); every pulse closes ≤ 0.94 at rest 0. No
   animateTransform anywhere.

   FILL LAW (§6 L2): the wire spans WIRE_SPAN_PX = 354 px = 73.8 %
   of the 480 px stage (internet edge → LAN edge) — ≥ 55 %.

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside firewall-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the policy — the loop's ONE idea ---- */
export const ALLOW_PORT = ":443";
export const DENY_PORT_POLICY = "deny default";

export interface FirewallPkt {
  port: string;
  color: "green" | "danger";
  pass: boolean;
  arrive: number;
}
export const PKTS: ReadonlyArray<FirewallPkt> = [
  { port: ":443", color: "green", pass: true, arrive: 0.08 },
  { port: ":23", color: "danger", pass: false, arrive: 0.33 },
  { port: ":443", color: "green", pass: true, arrive: 0.58 },
  { port: ":80", color: "danger", pass: false, arrive: 0.83 },
];
/* the policy law: a packet passes iff its port is the whitelisted one */
export function verdictFor(port: string): boolean {
  return port === ALLOW_PORT;
}

/* ---- geometry ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const STAGE_H = 270; /* AMB_H */
export const WALL_X = 230;
export const LANE_Y = 130;
export const BIN_Y = 236;
export const NET_X = 424; /* the internet edge */
export const LAN_X = 70; /* the LAN edge (node at 56) */
export const INBOUND = 0.08; /* every inbound leg's duration */
export const OUTBOUND = 0.08; /* every outbound/fall leg's duration */
export const WIRE_SPAN_PX = NET_X - LAN_X; /* 354 = 73.8 % */

/* the legs (computed, never hand-placed) */
export function inboundPath(): string {
  return `M ${NET_X} ${LANE_Y} L ${WALL_X + 14} ${LANE_Y}`;
}
export function outboundPath(): string {
  return `M ${WALL_X - 14} ${LANE_Y} L ${LAN_X} ${LANE_Y}`;
}
export function fallPath(): string {
  return `M ${WALL_X + 14} ${LANE_Y} C ${WALL_X + 26} ${LANE_Y + 40} ${WALL_X + 10} ${BIN_Y - 30} ${WALL_X} ${BIN_Y - 6}`;
}
export const WALL_RECT = { x: WALL_X - 10, y: 70, w: 20, h: 130 };
export const WALL_SLATS = [0, 1, 2, 3, 4].map((r) => 70 + r * 26);
export const WALL_LABEL_POS = { x: WALL_X, y: 218 };
export const LAN_POS = { x: 56, y: LANE_Y, r: 9, labelY: 158 };
export const BIN_PATH = `M ${WALL_X - 26} ${BIN_Y - 12} L ${WALL_X - 18} ${BIN_Y + 22} L ${WALL_X + 18} ${BIN_Y + 22} L ${WALL_X + 26} ${BIN_Y - 12} Z`;
export const CHECK_MARK = { x1: WALL_X + 30, y1: LANE_Y - 8, x2: WALL_X + 44, y2: LANE_Y + 6 };

/* ---- the causal verdict pulse (0.10 span, strictly inside (0,1)) ---- */
export const PULSE_RISE = 0.02;
export const PULSE_HOLD = 0.04;
export const PULSE_FALL = 0.04;
export const PULSE_SPAN = PULSE_RISE + PULSE_HOLD + PULSE_FALL; /* 0.10 */

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.08, cap: "packet 1 (:443) rides in from the internet" },
  { until: 0.16, cap: "ALLOW :443 — the wall passes it to the LAN" },
  { until: 0.33, cap: "packet 2 (:23) rides in" },
  { until: 0.41, cap: "deny default — :23 falls into the deny bin" },
  { until: 0.58, cap: "packet 3 (:443) rides in" },
  { until: 0.66, cap: ":443 passes again" },
  { until: 0.83, cap: "packet 4 (:80) rides in" },
  { until: 0.91, cap: ":80 is not whitelisted — it drops" },
  { until: 1.001, cap: "the wall rests until the next stream" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
