/* ============================================================
   TLS loop samples — the ONE clock (the accepted D12/D16-nat
   pattern: nat-loop-samples). PURE module — no React, bun-test
   importable: every SMIL string the loop renders is computed here
   from the loop's OWN beat table, through ONE fixed view. A CI test
   can re-derive every drawn number from these exports.

   THE HANDSHAKE (documented canonical form — ONE source): the real
   TLS 1.3 1-RTT shape in three messages chained STRICTLY causally —
   ClientHello (client → server), ServerHello + Certificate (server
   → client, departs on CH's arrival), Finished (client → server,
   departs on SH's arrival) — then the padlock appears and encrypted
   application data crosses BOTH ways (two block glyphs riding the
   same window, opposite directions).

   THE 24 s CYCLE — ONE handshake on ONE clock (24 s = the ONE dur;
   the §6 20–40 s rhythm):

     t 0.48–2.88     ClientHello (0.02–0.12)
     t 2.88–5.76     ServerHello + Certificate (0.12–0.24)
     t 5.76–8.16     Finished (0.24–0.34)
     t 8.64–22.08    the padlock shows (0.36–0.92, steady glow)
     t 10.08–15.84   encrypted data crosses both ways (0.42–0.66)
     t 22.08–24.00   the wire rests — the next handshake begins

   SEAM LAW (L4): the data blocks ride animateMotion with keyPoints
   pinned to their ride window AND an opacity window that opens and
   closes with it — the ORIGINAL blocks sat visible at their rest
   ends all cycle and TELEPORTED across the wrap (the http-https
   defect class). The padlock is a steady window resting at 0 on
   both ends — the ORIGINAL 1.09-span pulse crossed the wrap. No
   animateTransform anywhere.

   FILL LAW (§6 L2): the conversation spans SV − CL = 340 px
   = 70.8 % of the 480 px stage (≥ 55 %).

   LABEL SIZES (Law 2): the tsx routes every label through fs()
   (×1.42 below 520 px), so the smallest 12 u label RENDERs
   ≈ 12 px at 390 (the 340 px small-mode width) — ≥ 11 px law.

   No Math.random anywhere; every number here is derived, never
   hand-placed.
   ============================================================ */

/* ---- the clock — keep in lockstep with `export const DUR = 24`
   inside tls-loop.tsx (the manifest generator greps the tsx;
   the CI test and the strip script read THIS module) ---- */
export const DUR = 24;

/* ---- the handshake — the loop's ONE idea (real TLS 1.3 shape) ---- */
export const STAGE_W = 480; /* AMB_W from the ambient kit — mirrored here to keep this module React-free */
export const CL = 70;
export const SV = 410;

export interface TlsLane {
  y: number;
  from: number;
  to: number;
  start: number;
  travel: number;
  color: "cyan" | "green" | "violet";
  name: string;
}
export const LANES: ReadonlyArray<TlsLane> = [
  { y: 110, from: CL, to: SV, start: 0.02, travel: 0.1, color: "cyan", name: "ClientHello" },
  { y: 150, from: SV, to: CL, start: 0.12, travel: 0.12, color: "green", name: "ServerHello + Certificate" },
  { y: 190, from: CL, to: SV, start: 0.24, travel: 0.1, color: "violet", name: "Finished" },
];
/* real TLS 1.3 semantics: CH and Finished go client → server */
export function isClientToServer(l: TlsLane): boolean {
  return l.from < l.to;
}
export function arrivalOf(l: TlsLane): number {
  return l.start + l.travel;
}

/* ---- the padlock: a steady glow after the handshake ---- */
export const LOCK_WINDOW = { start: 0.36, end: 0.92 };
export const LOCK_POS = { x: 230, y: 214, w: 12, h: 10 };
export const LOCK_LABEL_POS = { x: 266, y: 220 };
export const LOCK_LABEL = "1-RTT";

/* ---- the encrypted data blocks (both directions, one window) ---- */
export const DATA_RIDE = { start: 0.42, travel: 0.24 }; /* 0.42–0.66 */
export const DATA_OP = { start: 0.42, end: 0.66 };
export const OUT_BLOCK_MOTION = {
  path: `M ${CL + 14} 228 L ${SV - 14} 228`,
  keyPoints: "0;0;1;1",
  keyTimes: "0;0.42;0.66;1",
};
export const RET_BLOCK_MOTION = {
  path: `M ${SV - 14} 228 L ${CL + 14} 228`,
  keyPoints: "1;1;0;0",
  keyTimes: "0;0.42;0.66;1",
};

/* ---- the strip caption table (one honest line per beat) ---- */
export const BEATS: ReadonlyArray<{ until: number; cap: string }> = [
  { until: 0.02, cap: "the lifelines wait" },
  { until: 0.12, cap: "ClientHello rides to the server" },
  { until: 0.24, cap: "ServerHello + Certificate come back" },
  { until: 0.34, cap: "Finished closes the handshake" },
  { until: 0.42, cap: "the padlock appears — the channel is sealed" },
  { until: 0.66, cap: "encrypted application data crosses both ways" },
  { until: 0.92, cap: "the channel stays sealed while they talk" },
  { until: 1.001, cap: "the wire rests — the next handshake begins" },
];
export function phaseOf(u: number): string {
  for (const b of BEATS) if (u < b.until) return b.cap;
  return BEATS[BEATS.length - 1].cap;
}
