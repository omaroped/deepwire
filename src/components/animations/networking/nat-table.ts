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
