/* ============================================================
   NAT translation table — the D16 pure data module (DIRECTOR §8
   networking truth: real header fields, PAT semantics — NAT
   without ports is incomplete).

   Everything on the nat stage derives from HERE:
     · the three private hosts (RFC 1918 192.168.1.x) with their
       REAL source ports, each mapped to the ONE public address
       (203.0.113.7, RFC 5737 documentation range) on a distinct
       public port — the translation is INVERTIBLE because the
       PORTS disambiguate (the PAT law);
     · headerLines() — the packet header fields before/after the
       gateway, field by field, outbound and on the way back;
     · the stepT clock (flowAt/flowPhase) — one deterministic
       choreography shared by the translate and return steps;
     · the stage lane geometry (CI-pinnable, the rb-ik S5 law):
       header cards, packet lane, table box, title lane, rows.

   Pure and deterministic: no React, no trig, no rounding. The
   inverse map is exported so CI can round-trip every row
   (pub port → priv ip:port → rowFor → same pub port). IPs/ports
   are Latin strings by law — the display layer owns Arabic-Indic
   digits for AR numerals OUTSIDE the IP:port tokens (one digit
   system per token, R6).
   ============================================================ */

export type FlowKey = "laptop" | "phone" | "console";

export interface NatFlow {
  key: FlowKey;
  privIp: string;
  privPort: string;
  pubPort: string;
}

/** the ONE public address the whole house shares (RFC 5737) */
export const PUB_IP = "203.0.113.7";
/** the outside server every flow talks to (documentation-safe) */
export const DST_IP = "93.184.216.34";
export const DST_PORT = "443";
/** the unsolicited packet's port in step 5 — deliberately NOT in the table */
export const STRAY_PORT = "51400";

/** the three private flows, in table order — the scene's DEVICES
 *  array must stay aligned with this order. */
export const NAT_FLOWS: readonly NatFlow[] = [
  { key: "laptop", privIp: "192.168.1.10", privPort: "51034", pubPort: "40001" },
  { key: "phone", privIp: "192.168.1.20", privPort: "52880", pubPort: "40002" },
  { key: "console", privIp: "192.168.1.30", privPort: "49152", pubPort: "40003" },
];

export const FLOW_KEYS: readonly FlowKey[] = NAT_FLOWS.map((f) => f.key);

export interface NatRow {
  key: FlowKey;
  privIp: string;
  privPort: string;
  /** "192.168.1.10:51034" — the src field BEFORE the gateway */
  priv: string;
  pubIp: string;
  pubPort: string;
  /** "203.0.113.7:40001" — the src field AFTER the gateway */
  pub: string;
  /** "93.184.216.34:443" — the destination, untouched by NAT */
  dst: string;
}

const flowOf = (key: FlowKey): NatFlow => {
  const f = NAT_FLOWS.find((x) => x.key === key);
  if (!f) throw new Error(`nat-table: unknown flow "${key}"`);
  return f;
};

/** the exact table row for one private host */
export const rowFor = (key: FlowKey): NatRow => {
  const f = flowOf(key);
  return {
    key: f.key,
    privIp: f.privIp,
    privPort: f.privPort,
    priv: `${f.privIp}:${f.privPort}`,
    pubIp: PUB_IP,
    pubPort: f.pubPort,
    pub: `${PUB_IP}:${f.pubPort}`,
    dst: `${DST_IP}:${DST_PORT}`,
  };
};

/** the INVERSE map (PAT): public port → private ip:port. This is
 *  what the gateway consults on the way BACK; CI round-trips it:
 *  for every flow, inverseFor(rowFor(k).pub).priv === rowFor(k).priv */
export const INVERSE: Readonly<Record<string, string>> = Object.fromEntries(
  NAT_FLOWS.map((f) => [f.pubPort, `${f.privIp}:${f.privPort}`]),
);

/** full row behind one public port; undefined = no entry (the wall) */
export const inverseFor = (pubPort: string): NatRow | undefined => {
  const f = NAT_FLOWS.find((x) => x.pubPort === pubPort);
  return f ? rowFor(f.key) : undefined;
};

export interface NatHeaderSide {
  src: string;
  dst: string;
}

export interface NatHeaderPair {
  before: NatHeaderSide;
  after: NatHeaderSide;
  /** the ONE field the gateway rewrites: src outbound, dst inbound */
  field: "src" | "dst";
}

/** the real header fields before/after the gateway, field by field */
export const headerLines = (key: FlowKey, direction: "out" | "in"): NatHeaderPair => {
  const r = rowFor(key);
  if (direction === "out") {
    return {
      before: { src: r.priv, dst: r.dst },
      after: { src: r.pub, dst: r.dst },
      field: "src",
    };
  }
  return {
    before: { src: r.dst, dst: r.pub },
    after: { src: r.dst, dst: r.priv },
    field: "dst",
  };
};

/* ---------- the stepT clock (one choreography, two steps) ---------- */

export const FLOW_COUNT = NAT_FLOWS.length; /* 3 */

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/** which flow owns the stage at stepT (0..1) */
export const flowAt = (t: number): number =>
  Math.min(FLOW_COUNT - 1, Math.max(0, Math.floor(clamp01(t) * FLOW_COUNT)));

/** phase 0..1 inside flow i's segment (clamped outside it) */
export const flowPhase = (t: number, i: number): number => clamp01(clamp01(t) * FLOW_COUNT - i);

/* ---------- stage geometry — the D16 lane law (CI-pinnable) ----------
   Step 3: header cards and the packet lane never intersect; the
   packet flies THROUGH the gateway box (the one intentional
   overlap); the table sits below with its title lane; the caption
   clears the DWG title block (block top = 502). Step 4: the
   lookup card stays inside the frame (inner brackets at 520). */

/** LaneBox → valid <rect> props: SVG needs width/height, the lane
 *  boxes carry w/h (the law reads .w/.h). Spreading a LaneBox straight
 *  into <rect> rendered w=/h= attributes — 0×0, NOTHING painted (the
 *  desktop table cards were invisible since the D16 rebuild; the row
 *  text painted, the boxes never did). ALWAYS render via boxAttrs. */
export const boxAttrs = (b: LaneBox): { x: number; y: number; width: number; height: number } => ({
  x: b.x,
  y: b.y,
  width: b.w,
  height: b.h,
});

export interface LaneBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

/* step 3 — the translation moment */
export const S3_BEFORE_BOX: LaneBox = { x: 30, y: 140, w: 250, h: 108 };
export const S3_GATEWAY_BOX: LaneBox = { x: 402, y: 140, w: 156, h: 108 };
export const S3_AFTER_BOX: LaneBox = { x: 680, y: 140, w: 250, h: 108 };
/** the packet chip's swept BODY box between the two cards (the chip
 *  centre runs 364→596, so even a wide ip:port pill stays clear of
 *  both cards; it crosses ONLY the gateway box — on purpose) */
export const S3_PACKET_LANE: LaneBox = { x: 284, y: 172, w: 392, h: 44 };
/** the packet chip's centre x for flight phase f (0..1) — the
 *  midpoint (480) is exactly the gateway box centre: the token
 *  flips priv→pub as the chip crosses the machine */
export const packetX = (f: number): number => 364 + clamp01(f) * 232;

export const S3_TABLE_BOX: LaneBox = { x: 250, y: 300, w: 460, h: 172 };
/** the title lane ABOVE the table box — rows never enter it */
export const S3_TITLE_LANE: LaneBox = { x: S3_TABLE_BOX.x, y: 282, w: S3_TABLE_BOX.w, h: 16 };
export const S3_ROW_H = 44;
export const S3_ROW_RECTS: readonly LaneBox[] = [0, 1, 2].map((i) => ({
  x: S3_TABLE_BOX.x + 12,
  y: 344 + i * S3_ROW_H,
  w: S3_TABLE_BOX.w - 24,
  h: 36,
}));
export const S3_CAPTION_Y = 494;

/* step 4 — the inverse lookup card */
export const S4_LOOKUP_BOX: LaneBox = { x: 430, y: 424, w: 470, h: 88 };
export const S4_LOOKUP_ROWS: readonly LaneBox[] = [0, 1, 2].map((i) => ({
  x: S4_LOOKUP_BOX.x + 12,
  y: S4_LOOKUP_BOX.y + 26 + i * 20,
  w: S4_LOOKUP_BOX.w - 24,
  h: 18,
}));

/* ============================================================
   M — the 390 MOBILE composition (D16 Wave 3, ORDERS 08:48).
   The phone page is authored AT 390 (viewBox 390×680, rendered
   ≈ 358 px in the page card → scale 358/390 ≈ 0.918), stacked
   LAN → router → ISP on the top band, the translation table as
   its own FULL-WIDTH card below. The CI law (nat-table.test.mjs,
   group F) pins: every authored font ≥ 12 u (12 × 0.918 =
   11.02 px rendered ≥ 11 px — the Law 2 floor), and every table
   row rect sits inside its card, and (P1 bar, ORDERS 17:11) every
   authored font renders ≥ 12 px at 390 AND 360. Same ONE-source discipline as
   the desktop lanes: the scene consumes these constants, the
   law recomputes them.
   ============================================================ */

/** the phone card scale: the 390-wide svg renders ≈ 358 px wide */
export const M_SCALE = 358 / 390;
/** the 360-wide phone: the card inner width shrinks to ≈ 328 px
 *  (360 − 2 × 16 page padding) → scale 328/390 ≈ 0.841 */
export const M_SCALE_360 = 328 / 390;
/** authored font floor (u): 14.5 u renders 13.31 px at 390 and
 *  12.19 px at 360 — ≥ 12 px rendered on BOTH phone widths (the
 *  P1 learner-path bar; was 12 u → 11.02 px, the rejected class) */
export const M_FONT_FLOOR = 14.5;

/* the stacked stage band (y 100..430 of the 390×680 composition) */
export const M_LAN_XS = [84, 195, 306] as const; /* laptop · phone · console */
export const M_LAN_Y = 172;
export const M_HOUSE = { x: 30, y: 116, w: 330, h: 136 } as const;
export const M_GATE = { x: 195, y: 300 } as const; /* the router centre */
export const M_GATE_BOX: LaneBox = { x: 143, y: 270, w: 104, h: 60 };
export const M_ISP = { x: 195, y: 408 } as const; /* the cloud centre — ORDERS 12:07: moved DOWN 12 u so the glyph's apex (y 372) clears the pub-IP chip slot above it (was 396: the apex poked the pill's bottom edge) */

/* the cloud glyph's rendered envelope at scale 1.1 — from the
   devices.tsx cloud path measured in path units: apex −32.7 → −36,
   flat base +10 → +11, right bulge +27.6 → +31. ONE model for scene
   and law (the F10 laws recompute these exact numbers). */
export const M_CLOUD_TOP = M_ISP.y - 36; /* 372 */
export const M_CLOUD_BOTTOM = M_ISP.y + 11; /* 419 */
export const M_CLOUD_RIGHT = M_ISP.x + 31; /* 226 */

/** the ONE static public-address chip slot on the lane: the s1/s2
 *  tag, the s5 stray knock, AND the s3/s4 packet's rest (one place,
 *  the teaching point). Pill h 26 centred here: top 339 clears the
 *  gateway box bottom (330) by 9 u, bottom 365 clears the cloud apex
 *  (372) by 7 u — the rejected layout had the cloud poking it. */
export const M_PUB_CHIP_Y = 352;
/** the ISP label baseline — BELOW the cloud (ORDERS 12:07: the
 *  beside-the-cloud spot at x +62 put the label's left ink ON the
 *  glyph's right bulge). Ink top 425 clears the base (419) by 6 u,
 *  ink bottom 440 clears the card (446) by 6 u. */
export const M_ISP_LBL_Y = M_ISP.y + 28; /* 436 */

/** the chip pill width model (ORDERS 16:44 redo — the L10 fix, and
 *  the static overlap gate's contract "author w from the measured
 *  text"): ONE model for scene and law — 0.58 u/char Latin (the F-group
 *  width model) at the authored font size, + 22 u pill padding, floored
 *  at the 46 u SSR minimum. Every nat mobile Chip authors its w from
 *  this so SSR paints the pill ALREADY containing its text (the
 *  mounted-hidden measure-0 path can never shrink it). */
export const chipW = (s: string, size: number = M_FONT_FLOOR): number =>
  Math.max(46, s.length * 0.58 * size + 22);

/* the chip pill widths (ORDERS 16:44 redo): LITERAL numbers so the
   static overlap gate resolves them (collectConsts: computed values
   stay unresolved); the F11 laws pin each literal to the chipW model
   so they cannot drift, and each covers the gate's per-char ADV400
   need (PUB 103.35, packet 159.75, stray 69.71 — + 22 u pad). */
export const CHIP_W_PUB = 114.51; /* chipW(PUB_IP): 11 ch × 0.58 × 14.5 + 22 = 92.51 + 22 */
export const CHIP_W_PACKET = 173.38; /* max(chipW(priv), chipW(pub)): 18 ch */
export const CHIP_W_STRAY = 72.46; /* chipW(':51400'): 6 ch × 0.58 × 14.5 + 22 */

/** the packet's vertical lane: house bottom → the public-address
 *  slot at the cloud's edge, the chip flips priv→pub exactly at the
 *  gateway box centre (y 300) */
export const M_PACKET_X = 195;
export const M_PACKET_Y0 = M_HOUSE.y + M_HOUSE.h; /* 252 */
export const M_PACKET_Y1 = M_PUB_CHIP_Y; /* 352 — the packet rests ON the tag slot, 7 u above the cloud apex (was M_ISP.y − 26 = ON the old apex) */
/** piecewise so the phase midpoint (f = 0.5) sits EXACTLY on the
 *  gateway box centre (y 300) — the token flips priv→pub as the
 *  chip crosses the machine (the desktop packetX law, vertical) */
export const M_PACKET_Y = (f: number): number => {
  const c = f < 0.5 ? f * 2 : (f - 0.5) * 2;
  const to = f < 0.5 ? M_GATE.y : M_PACKET_Y1;
  const from = f < 0.5 ? M_PACKET_Y0 : M_GATE.y;
  return from + (to - from) * c;
};

/* the full-width table card below the band (the lesson's subject) */
export const M_TABLE_BOX: LaneBox = { x: 16, y: 446, w: 358, h: 190 };
export const M_TABLE_TITLE_Y = 470;
export const M_COLHEAD_Y = 492;
export const M_ROW_H = 34;
export const M_ROW_RECTS: readonly LaneBox[] = [0, 1, 2].map((i) => ({
  x: M_TABLE_BOX.x + 8,
  y: 500 + i * M_ROW_H,
  w: M_TABLE_BOX.w - 16,
  h: 28,
}));
export const M_CAPTION_Y = 608;
/** the full-width card's inner width for text: 358 card − 2 × 24 px
 *  side insets — every card heading/line must measure ≤ this (the
 *  group-F heading law; the 10:13 review measured gatewaySpeaks at
 *  x≈26..363 — PAST both edges — when rendered on one line) */
export const M_CARD_INNER = 310;
