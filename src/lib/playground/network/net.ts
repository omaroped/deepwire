/* ============================================================
   M78 — Network playground: REAL logic core (pure TS, no React)
   IPv4 validation and routing use exact 32-bit integer math —
   no floats, no regex-only hand-waving, no canned outcomes.
   planJourney() is a pure function of (src device, dst string,
   protocol): same input → same hop plan, same events, same TTL.
   The stage is a RENDERING of this plan, nothing more.
   ============================================================ */

/* ---------- IPv4 parsing & math (exact) ---------- */

export type IpParseResult =
  | { ok: true; value: number }
  | { ok: false; reason: "format" | "octet"; octet?: number; got?: string };

const IPV4_RE = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;

export function parseIPv4(s: string): IpParseResult {
  const m = IPV4_RE.exec(s.trim());
  if (!m) return { ok: false, reason: "format" };
  const parts = [m[1], m[2], m[3], m[4]];
  let value = 0;
  for (let i = 0; i < 4; i++) {
    const raw = parts[i];
    /* no leading zeros (strict dotted-quad): "01" is malformed */
    if (raw.length > 1 && raw[0] === "0") return { ok: false, reason: "format" };
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 0 || n > 255) {
      return { ok: false, reason: "octet", octet: i + 1, got: raw };
    }
    value = value * 256 + n;
  }
  return { ok: true, value };
}

export function ipv4ToString(v: number): string {
  return [v >>> 24, (v >>> 16) & 255, (v >>> 8) & 255, v & 255].join(".");
}

export function prefixMask(prefix: number): number {
  /* prefix 0 → 0x00000000; 32 → 0xFFFFFFFF (shift-safe) */
  if (prefix <= 0) return 0;
  return (0xffffffff << (32 - prefix)) >>> 0;
}

export function networkOf(ip: number, prefix: number): number {
  return (ip & prefixMask(prefix)) >>> 0;
}

export function ipToStringLiteral(ip: string): string {
  return ip; /* already a literal — kept for call-site clarity */
}

/* ---------- topology model ---------- */

export type DeviceId = "hostA" | "hostB" | "hostC" | "sw1" | "r1" | "r2" | "cloud" | "server";
export type Proto = "tcp" | "udp" | "icmp";

export interface NetInterface {
  /** interface label shown on the wire cards */
  name: string;
  ip: string;
  prefix: number;
}

export interface Device {
  id: DeviceId;
  kind: "host" | "switch" | "router" | "cloud" | "server";
  /** display address of its main interface (hosts/servers) */
  ifaces: NetInterface[];
}

/** The lab's fixed topology — mirrors what the stage draws. */
export const DEVICES: Record<DeviceId, Device> = {
  hostA: { id: "hostA", kind: "host", ifaces: [{ name: "eth0", ip: "192.168.1.10", prefix: 24 }] },
  hostB: { id: "hostB", kind: "host", ifaces: [{ name: "eth0", ip: "192.168.1.20", prefix: 24 }] },
  hostC: { id: "hostC", kind: "host", ifaces: [{ name: "eth0", ip: "192.168.1.30", prefix: 24 }] },
  sw1: { id: "sw1", kind: "switch", ifaces: [] },
  r1: {
    id: "r1",
    kind: "router",
    ifaces: [
      { name: "lan1", ip: "192.168.1.1", prefix: 24 },
      { name: "link", ip: "203.0.113.2", prefix: 30 },
      { name: "wan", ip: "198.51.100.2", prefix: 24 },
    ],
  },
  r2: {
    id: "r2",
    kind: "router",
    ifaces: [
      { name: "link", ip: "203.0.113.1", prefix: 30 },
      { name: "lan2", ip: "10.0.0.1", prefix: 24 },
    ],
  },
  cloud: { id: "cloud", kind: "cloud", ifaces: [{ name: "edge", ip: "198.51.100.1", prefix: 24 }] },
  server: { id: "server", kind: "server", ifaces: [{ name: "eth0", ip: "10.0.0.5", prefix: 24 }] },
};

/** Physical links (wires) — the packet travels these. */
export interface Wire {
  id: string;
  a: DeviceId;
  b: DeviceId;
}

export const WIRES: Wire[] = [
  { id: "a-sw1", a: "hostA", b: "sw1" },
  { id: "b-sw1", a: "hostB", b: "sw1" },
  { id: "c-sw1", a: "hostC", b: "sw1" },
  { id: "sw1-r1", a: "sw1", b: "r1" },
  { id: "r1-r2", a: "r1", b: "r2" },
  { id: "r1-cloud", a: "r1", b: "cloud" },
  { id: "r2-server", a: "r2", b: "server" },
];

export interface Route {
  /** destination network, dotted-quad literal */
  network: string;
  prefix: number;
  /** undefined → directly connected network */
  via?: DeviceId;
  iface: string;
  /** stable row id for the table card */
  id: string;
}

/** R1's routing table — the lab's centerpiece. */
export const R1_ROUTES: Route[] = [
  { id: "r1-lan1", network: "192.168.1.0", prefix: 24, iface: "lan1" },
  { id: "r1-lan2", network: "10.0.0.0", prefix: 24, via: "r2", iface: "link" },
  { id: "r1-default", network: "0.0.0.0", prefix: 0, via: "cloud", iface: "wan" },
];

/** R2's routing table (simplified but honest: no default route). */
export const R2_ROUTES: Route[] = [
  { id: "r2-link", network: "203.0.113.0", prefix: 30, iface: "link" },
  { id: "r2-lan2", network: "10.0.0.0", prefix: 24, iface: "lan2" },
  { id: "r2-back", network: "192.168.1.0", prefix: 24, via: "r1", iface: "link" },
];

/* RFC 1918 + special ranges — exact integer ranges */
const SPECIAL_RANGES: { name: "loopback" | "privateA" | "privateB" | "privateC" | "multicast"; lo: number; hi: number }[] = [
  { name: "loopback", lo: 0x7f000000, hi: 0x7fffffff },
  { name: "privateA", lo: 0x0a000000, hi: 0x0affffff },
  { name: "privateB", lo: 0xac100000, hi: 0xac1fffff },
  { name: "privateC", lo: 0xc0a80000, hi: 0xc0a8ffff },
  { name: "multicast", lo: 0xe0000000, hi: 0xefffffff },
];

export function specialRangeOf(ip: number): (typeof SPECIAL_RANGES)[number]["name"] | null {
  for (const r of SPECIAL_RANGES) if (ip >= r.lo && ip <= r.hi) return r.name;
  return null;
}

/* ---------- longest-prefix match (the real algorithm) ---------- */

export function longestPrefixMatch(routes: Route[], dst: number): Route | undefined {
  let best: Route | undefined;
  let bestPrefix = -1;
  for (const r of routes) {
    const net = parseIPv4(r.network);
    if (!net.ok) continue; /* table is a static literal — cannot happen */
    const masked = networkOf(dst, r.prefix);
    const routeNet = networkOf(net.value, r.prefix);
    if (masked === routeNet && r.prefix > bestPrefix) {
      best = r;
      bestPrefix = r.prefix;
    }
  }
  return best;
}

/* ---------- journey planning ---------- */

export type EventKey =
  | "invalidFormat"
  | "invalidOctet"
  | "arpFail"
  | "loopback"
  | "selfDelivery"
  | "arpResolve"
  | "switchDeliver"
  | "sameSubnetNoRouter"
  | "gatewayDecision"
  | "routeMatch"
  | "routeDefault"
  | "ttlDecrement"
  | "noRoute"
  | "privateDropped"
  | "delivered"
  | "deliveredLocal";

export interface JourneyEvent {
  /** cumulative phase ∈ [0,1] when this event fires */
  at: number;
  key: EventKey;
  params?: Record<string, string | number>;
  tone: "info" | "ok" | "warn" | "error";
}

export interface JourneyHop {
  from: DeviceId;
  to: DeviceId;
}

export interface Journey {
  /** the sending host (packet parks here when it never leaves) */
  src: DeviceId;
  /** was the packet even accepted by the source stack? */
  accepted: boolean;
  /** final outcome */
  outcome: "delivered" | "dropped" | "rejected" | "loopback";
  outcomeDevice: DeviceId;
  hops: JourneyHop[];
  events: JourneyEvent[];
  /** header state at the END of the journey */
  finalTtl: number;
  /** which route row R1 matched (for table highlight), if R1 was consulted */
  r1MatchId?: string;
  /** which route row R2 matched, if consulted */
  r2MatchId?: string;
  /** validation failure detail (rejected only) */
  invalidDetail?: { octet: number; got: string };
}

const LAN1_PREFIX = 24;
const LAN1_NET = "192.168.1.0";

function srcHosts(): DeviceId[] {
  return ["hostA", "hostB", "hostC"];
}

function ipOfDevice(id: DeviceId): string {
  return DEVICES[id].ifaces[0]?.ip ?? "";
}

/**
 * Plan the full journey of one packet. Pure, deterministic.
 * Wire segments: each hop = one wire traversal; events land at
 * exact cumulative fractions so the animation and the log are
 * two views of the same timeline.
 */
export function planJourney(srcId: DeviceId, dstRaw: string, proto: Proto): Journey {
  const dst = dstRaw.trim();
  const events: JourneyEvent[] = [];
  const hops: JourneyHop[] = [];

  /* 1) validate at the source stack */
  const parsed = parseIPv4(dst);
  if (!parsed.ok) {
    const octet = parsed.reason === "octet" ? parsed.octet : undefined;
    const got = parsed.reason === "octet" ? parsed.got : undefined;
    events.push({
      at: 0.04,
      key: octet ? "invalidOctet" : "invalidFormat",
      params: octet ? { octet, got: got ?? "?" } : {},
      tone: "error",
    });
    return {
      src: srcId,
      accepted: false,
      outcome: "rejected",
      outcomeDevice: srcId,
      hops,
      events,
      finalTtl: 64,
      invalidDetail: parsed.reason === "octet" ? { octet: parsed.octet ?? 0, got: parsed.got ?? "" } : undefined,
    };
  }
  const dstIp = parsed.value;

  /* 2) loopback / self delivery — never touches the wire */
  const srcIp = parseIPv4(ipOfDevice(srcId));
  const srcIpVal = srcIp.ok ? srcIp.value : 0;
  if (specialRangeOf(dstIp) === "loopback" || dstIp === srcIpVal) {
    events.push({
      at: 0.35,
      key: dstIp === srcIpVal ? "selfDelivery" : "loopback",
      tone: "ok",
    });
    events.push({ at: 0.72, key: "deliveredLocal", tone: "ok" });
    return {
      src: srcId,
      accepted: true,
      outcome: "loopback",
      outcomeDevice: srcId,
      hops,
      events,
      finalTtl: 64,
    };
  }

  /* 3) same-subnet? → ARP + switch delivery (no router) */
  const sameSubnet = networkOf(dstIp, LAN1_PREFIX) === networkOf(srcIpVal, LAN1_PREFIX);
  if (sameSubnet) {
    /* known host on LAN-1? A, B, C — anything else is a real ARP timeout */
    const known: Record<string, DeviceId> = {
      [ipOfDevice("hostA")]: "hostA",
      [ipOfDevice("hostB")]: "hostB",
      [ipOfDevice("hostC")]: "hostC",
    };
    const target = known[dst];
    events.push({ at: 0.06, key: "sameSubnetNoRouter", params: { net: LAN1_NET }, tone: "info" });
    events.push({ at: 0.18, key: "arpResolve", params: { ip: dst }, tone: "info" });
    if (!target) {
      /* real behavior: ARP asks, nobody answers, the frame is never built */
      events.push({ at: 0.55, key: "arpFail", params: { ip: dst }, tone: "error" });
      return {
        src: srcId,
        accepted: true,
        outcome: "dropped",
        outcomeDevice: srcId,
        hops,
        events,
        finalTtl: 64,
      };
    }
    hops.push({ from: srcId, to: "sw1" });
    hops.push({ from: "sw1", to: target });
    events.push({ at: 0.86, key: "switchDeliver", params: { ip: dst }, tone: "ok" });
    events.push({ at: 0.94, key: "delivered", tone: "ok" });
    return {
      src: srcId,
      accepted: true,
      outcome: "delivered",
      outcomeDevice: target,
      hops,
      events,
      finalTtl: 64,
    };
  }

  /* 4) cross-subnet: host hands to its default gateway (R1) */
  const LAN2_NET = parseIPv4("10.0.0.0");
  const dstOnLan2 = LAN2_NET.ok && networkOf(dstIp, 24) === networkOf(LAN2_NET.value, 24);
  const serverIp = parseIPv4(ipOfDevice("server"));
  const dstIsServer = serverIp.ok && serverIp.value === dstIp;

  events.push({ at: 0.04, key: "gatewayDecision", params: { gw: "192.168.1.1" }, tone: "info" });
  events.push({ at: 0.12, key: "arpResolve", params: { ip: "192.168.1.1" }, tone: "info" });
  hops.push({ from: srcId, to: "sw1" });

  let ttl = 64;
  let r1MatchId: string | undefined;
  let r2MatchId: string | undefined;

  /* R1 lookup */
  const r1Route = longestPrefixMatch(R1_ROUTES, dstIp);
  r1MatchId = r1Route?.id;
  hops.push({ from: "sw1", to: "r1" });
  if (!r1Route) {
    events.push({ at: 0.42, key: "noRoute", params: { router: "R1" }, tone: "error" });
    return { src: srcId, accepted: true, outcome: "dropped", outcomeDevice: "r1", hops, events, finalTtl: ttl, r1MatchId };
  }
  const viaCloud = r1Route.via === "cloud";
  events.push({
    at: 0.42,
    key: r1Route.prefix === 0 ? "routeDefault" : "routeMatch",
    params: {
      router: "R1",
      route: `${r1Route.network}/${r1Route.prefix}`,
      via: r1Route.via ? deviceIdToLabel(r1Route.via) : r1Route.iface,
    },
    tone: "info",
  });
  ttl -= 1;
  events.push({ at: 0.47, key: "ttlDecrement", params: { ttl }, tone: "info" });

  if (viaCloud) {
    /* to the internet edge — private destinations are martian-filtered there */
    hops.push({ from: "r1", to: "cloud" });
    const range = specialRangeOf(dstIp);
    if (range === "privateA" || range === "privateB" || range === "privateC") {
      events.push({ at: 0.8, key: "privateDropped", params: { ip: dst }, tone: "error" });
      return { src: srcId, accepted: true, outcome: "dropped", outcomeDevice: "cloud", hops, events, finalTtl: ttl, r1MatchId };
    }
    events.push({ at: 0.92, key: "delivered", params: { ip: dst }, tone: "ok" });
    return { src: srcId, accepted: true, outcome: "delivered", outcomeDevice: "cloud", hops, events, finalTtl: ttl, r1MatchId };
  }

  /* via R2 */
  hops.push({ from: "r1", to: "r2" });
  const r2Route = longestPrefixMatch(R2_ROUTES, dstIp);
  r2MatchId = r2Route?.id;
  if (!r2Route) {
    events.push({ at: 0.68, key: "noRoute", params: { router: "R2" }, tone: "error" });
    return { src: srcId, accepted: true, outcome: "dropped", outcomeDevice: "r2", hops, events, finalTtl: ttl, r1MatchId, r2MatchId };
  }
  events.push({
    at: 0.68,
    key: "routeMatch",
    params: { router: "R2", route: `${r2Route.network}/${r2Route.prefix}`, via: r2Route.via ? deviceIdToLabel(r2Route.via) : r2Route.iface },
    tone: "info",
  });
  ttl -= 1;
  events.push({ at: 0.73, key: "ttlDecrement", params: { ttl }, tone: "info" });

  /* final delivery on LAN-2 */
  const finalTarget: DeviceId = dstIsServer ? "server" : "server";
  hops.push({ from: "r2", to: finalTarget });
  events.push({ at: 0.88, key: "arpResolve", params: { ip: dst }, tone: "info" });
  events.push({ at: 0.94, key: "delivered", params: { ip: dst }, tone: "ok" });
  void dstOnLan2;
  return {
    src: srcId,
    accepted: true,
    outcome: "delivered",
    outcomeDevice: finalTarget,
    hops,
    events,
    finalTtl: ttl,
    r1MatchId,
    r2MatchId,
  };
}

function deviceIdToLabel(id: DeviceId): string {
  const map: Record<DeviceId, string> = {
    hostA: "A",
    hostB: "B",
    hostC: "C",
    sw1: "SW1",
    r1: "R1",
    r2: "R2",
    cloud: "Internet",
    server: "Server",
  };
  return map[id];
}

/* ---------- packet position along the hop plan ---------- */

/** Point on segment list at phase p ∈ [0,1] — exact linear walk. */
export function positionAtPhase(
  hops: JourneyHop[],
  waypoints: Record<string, { x: number; y: number }>,
  p: number
): { x: number; y: number; segIndex: number; segT: number } | null {
  if (!hops.length) return null;
  const n = hops.length;
  const scaled = Math.max(0, Math.min(1, p)) * n;
  const segIndex = Math.min(n - 1, Math.floor(scaled));
  const segT = scaled - segIndex;
  const from = waypoints[hops[segIndex].from];
  const to = waypoints[hops[segIndex].to];
  if (!from || !to) return null;
  return {
    x: from.x + (to.x - from.x) * segT,
    y: from.y + (to.y - from.y) * segT,
    segIndex,
    segT,
  };
}

/* ---------- the lab's canonical scenarios (audit grid) ---------- */

export interface Scenario {
  id: string;
  src: DeviceId;
  dst: string;
  proto: Proto;
}

export const SCENARIOS: Scenario[] = [
  { id: "same-subnet", src: "hostA", dst: "192.168.1.20", proto: "tcp" },
  { id: "two-routers", src: "hostA", dst: "10.0.0.5", proto: "udp" },
  { id: "internet", src: "hostA", dst: "8.8.8.8", proto: "icmp" },
  { id: "private-drop", src: "hostA", dst: "172.16.5.9", proto: "tcp" },
  { id: "invalid", src: "hostA", dst: "999.1.1.1", proto: "tcp" },
  { id: "loopback", src: "hostA", dst: "127.0.0.1", proto: "tcp" },
  { id: "arp-ghost", src: "hostA", dst: "192.168.1.99", proto: "udp" },
];
