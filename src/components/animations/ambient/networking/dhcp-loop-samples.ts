/* ============================================================
   DHCP loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE DORA CYCLE (documented canonical form — ONE source): the four
   DHCP messages with their REAL directions — Discover (client →
   server), Offer (server → client), Request (client → server),
   Acknowledge (server → client) — chained STRICTLY causally: each
   message departs exactly when the previous one arrives. The lease
   bar fills after the ACK and its width reset at the wrap is masked
   by its own opacity window (fade out before restart — the 200→0
   jump is never visible). The 24 h lease is the label's claim; the
   bar itself is the lease LIFETIME filling, not a clock.

   THE 24 s CYCLE — ONE lease on ONE clock (24 s = the ONE dur; the
   §6 20–40 s rhythm):

     t 0.48–3.36     D — the client asks (violet, 0.02–0.14)
     t 3.36–6.24     O — the server offers (green, 0.14–0.26)
     t 6.24–9.12     R — the client requests (cyan, 0.26–0.38)
     t 9.12–12.00    A — the server acknowledges (amber, 0.38–0.50)
     t 12.00         the official stamp pulses at the client (0.5)
     t 12.96–22.08   the lease bar fills (0.54–0.92)
     t 22.08–24.00   the bar fades to rest — a new guest asks again

   SEAM LAW (L4): every PhaseDot rides the kit's own window law
   (inside (0,1)); the stamp is a 0.10-span pulse strictly inside
   (0,1) — the ORIGINAL 1.03-unit span crossed the wrap and its
   clamped keyTimes jumped at the seam; the lease bar's opacity
   rests at 0 on BOTH cycle ends, so its width reset is invisible.
   No animateTransform anywhere (width + opacity on ONE static rect
   pair).

   FILL LAW (§6 L2): the conversation spans CLIENT→SERVER = 340 px
   = 70.8 % of the 480 px stage (≥ 55 %).

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside dhcp-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the DORA chain — the loop's ONE idea (real directions) ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const CLIENT_X = 70;
export const SERVER_X = 410;

export interface DhcpMsg {
  name: "D" | "O" | "R" | "A";
  y: number;
  from: number;
  to: number;
  start: number;
  travel: number;
  color: "violet" | "green" | "cyan" | "amber";
}
export const MSGS: ReadonlyArray<DhcpMsg> = [
  { name: "D", y: 110, from: CLIENT_X, to: SERVER_X, start: 0.02, travel: 0.12, color: "violet" },
  { name: "O", y: 145, from: SERVER_X, to: CLIENT_X, start: 0.14, travel: 0.12, color: "green" },
  { name: "R", y: 180, from: CLIENT_X, to: SERVER_X, start: 0.26, travel: 0.12, color: "cyan" },
  { name: "A", y: 215, from: SERVER_X, to: CLIENT_X, start: 0.38, travel: 0.12, color: "amber" },
];
/* real DHCP semantics: D and R go UP (client → server), O and A come DOWN */
export function isClientToServer(m: DhcpMsg): boolean {
  return m.from < m.to;
}

/* ---- the causal chain: each message departs on the previous arrival ---- */
export function arrivalOf(m: DhcpMsg): number {
  return m.start + m.travel;
}

/* ---- the lease bar (fills after the ACK; width reset masked) ---- */
export const LEASE_BAR = { x: 140, y: 246, w: 200, h: 12 };
export const LEASE_WINDOW = { start: 0.54, end: 0.92 }; /* the fill ramp */
export const LEASE_OP = {
  values: "0;1;1;0",
  keyTimes: "0;0.03;0.93;1",
};
export const LEASE_WIDTH = {
  values: "0;0;200;200",
  keyTimes: "0;0.54;0.92;1",
};
export const LEASE_LABEL_POS = { x: 360, y: 252 };
export const LEASE_TEXT = "24h"; /* the bar's claim, per lang in the texts module */

/* ---- the official stamp (0.10 span, strictly inside (0,1)) ---- */
export const STAMP_AT = 0.5; /* the ACK's arrival phase — causal */
export const PULSE_RISE = 0.02;
export const PULSE_HOLD = 0.04;
export const PULSE_FALL = 0.04;
export const PULSE_SPAN = PULSE_RISE + PULSE_HOLD + PULSE_FALL; /* 0.10 */
export const STAMP_POS = { x: CLIENT_X, y: 232, r: 7 };

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.02, cap: "the lifelines wait — a new guest asks" },
  { until: 0.14, cap: "D — discover: the client asks the network" },
  { until: 0.26, cap: "O — offer: the server answers" },
  { until: 0.38, cap: "R — request: the client asks for THAT offer" },
  { until: 0.5, cap: "A — acknowledge: the server confirms" },
  { until: 0.6, cap: "the official stamp pulses at the client" },
  { until: 0.92, cap: "the lease bar fills — the address is theirs" },
  { until: 1.001, cap: "the lease holds until the cycle renews" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
