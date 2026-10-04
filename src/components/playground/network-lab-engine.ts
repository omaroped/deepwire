"use client";

/* ============================================================
   Network lab — ENGINE (split from network-lab.tsx, Q8.2 P6.1)
   Topology geometry (960×540, mirrors net.ts WIRES) + the pure
   derived-journey-state helpers. No React here: every export is
   a pure function of (journey, phase) — deterministic at every
   frozen audit state.
   ============================================================ */

import type { DeviceId, Journey, JourneyEvent, Proto } from "@/lib/playground/network/net";
import { positionAtPhase } from "@/lib/playground/network/net";
import type { Lang } from "@/lib/i18n/dictionaries";
import { NET_LAB_LABELS } from "./network-labels";

/* ---------- topology geometry (960×540, mirrors net.ts WIRES) ---------- */

export const WAYPOINTS: Record<DeviceId, { x: number; y: number }> = {
  hostA: { x: 95, y: 110 },
  hostB: { x: 95, y: 270 },
  hostC: { x: 95, y: 430 },
  sw1: { x: 265, y: 270 },
  r1: { x: 445, y: 270 },
  r2: { x: 630, y: 130 },
  cloud: { x: 650, y: 430 },
  server: { x: 845, y: 130 },
};

export const WIRE_PATHS: { id: string; d: string; label: string; lx: number; ly: number }[] = [
  { id: "a-sw1", d: "M 95 110 L 265 270", label: "", lx: 0, ly: 0 },
  { id: "b-sw1", d: "M 95 270 L 265 270", label: "", lx: 0, ly: 0 },
  { id: "c-sw1", d: "M 95 430 L 265 270", label: "", lx: 0, ly: 0 },
  /* CIDR labels sit clear of their wires: below horizontal wires, and
     down-right of diagonals (the wire must not cross the glyph band) */
  { id: "sw1-r1", d: "M 265 270 L 445 270", label: "192.168.1.0/24", lx: 355, ly: 292 },
  { id: "r1-r2", d: "M 445 270 L 630 130", label: "203.0.113.0/30", lx: 555, ly: 240 },
  { id: "r1-cloud", d: "M 445 270 L 650 430", label: "198.51.100.0/24", lx: 508, ly: 356 },
  { id: "r2-server", d: "M 630 130 L 845 130", label: "10.0.0.0/24", lx: 737, ly: 150 },
];

export const PROTO_COLOR: Record<Proto, string> = {
  tcp: "var(--net-cyan)",
  udp: "var(--net-violet)",
  icmp: "var(--net-amber)",
};

export const DEVICE_COLOR: Record<DeviceId, string> = {
  hostA: "var(--stage-ink)",
  hostB: "var(--stage-ink)",
  hostC: "var(--stage-ink)",
  sw1: "var(--net-violet)",
  r1: "var(--net-cyan)",
  r2: "var(--net-cyan)",
  cloud: "var(--ink-2)",
  server: "var(--net-green)",
};

export const DEVICE_GLYPH: Record<DeviceId, "pc" | "switch" | "router" | "cloud" | "server"> = {
  hostA: "pc",
  hostB: "pc",
  hostC: "pc",
  sw1: "switch",
  r1: "router",
  r2: "router",
  cloud: "cloud",
  server: "server",
};

/* journey replay duration (live mode) */
export const JOURNEY_MS = 7000;

/* ---------- derived journey state helpers (pure) ---------- */

export function eventsSoFar(journey: Journey, phase: number): JourneyEvent[] {
  return journey.events.filter((e) => e.at <= phase + 1e-9);
}

export function ttlNow(journey: Journey, phase: number): number {
  let ttl = 64;
  for (const e of journey.events) {
    /* SWC-safe: optional-chain + nullish inside loops loses the var hoist */
    if (e.key === "ttlDecrement" && e.at <= phase + 1e-9) {
      ttl = Number(e.params && e.params.ttl != null ? e.params.ttl : ttl);
    }
  }
  return ttl;
}

export function activeDevices(journey: Journey, phase: number): Set<DeviceId> {
  const out = new Set<DeviceId>();
  const pos = positionAtPhase(journey.hops, WAYPOINTS, phase);
  if (pos) {
    out.add(journey.hops[pos.segIndex].from);
    out.add(journey.hops[pos.segIndex].to);
  } else if (journey.accepted) {
    out.add(journey.hops[0]?.from ?? "hostA");
  }
  return out;
}

/** matched R1 row, only once the lookup event has fired */
export function r1MatchShown(journey: Journey, phase: number): string | undefined {
  const lookup = journey.events.find((e) => e.key === "routeMatch" || e.key === "routeDefault");
  if (lookup && lookup.at <= phase + 1e-9) return journey.r1MatchId;
  return undefined;
}

/** router "thought bubble" text: the matched route in Latin (protocol tokens) */
export function lookupBubble(journey: Journey, phase: number, router: "r1" | "r2"): string | null {
  const evs = eventsSoFar(journey, phase);
  const lookup = evs.find((e) => e.key === "routeMatch" || e.key === "routeDefault");
  if (!lookup) return null;
  const isR1 = lookup.params?.router === "R1";
  if (router === "r1" && !isR1) return null;
  if (router === "r2" && isR1) return null;
  return `${lookup.params?.route ?? ""} → ${lookup.params?.via ?? ""}`;
}

/** outcome stamp once the final event has fired */
export function outcomeStamp(journey: Journey, phase: number): { deviceId: DeviceId; key: string } | null {
  const evs = eventsSoFar(journey, phase);
  if (!evs.length) return null;
  const last = evs[evs.length - 1];
  const finals: JourneyEvent["key"][] = ["delivered", "deliveredLocal", "privateDropped", "noRoute", "arpFail", "invalidFormat", "invalidOctet"];
  if (!finals.includes(last.key)) return null;
  return { deviceId: journey.outcomeDevice, key: journey.outcome };
}

/** label-yield law: while the packet pill occupies a device's label zone
    (name + IP rows), that label's opacity drops to 0 — moving elements
    own their corridor; labels yield and return. Pure function of
    (journey, phase) — deterministic at every frozen audit state. */
export function pillHidesLabel(pos: { x: number; y: number } | null, wp: { x: number; y: number }): boolean {
  if (!pos) return false;
  const zone = { x: wp.x - 58, y: wp.y + 28, w: 116, h: 48 };
  const pill = { x: pos.x - 34, y: pos.y - 15, w: 68, h: 30 };
  const ix = Math.min(zone.x + zone.w, pill.x + pill.w) - Math.max(zone.x, pill.x);
  const iy = Math.min(zone.y + zone.h, pill.y + pill.h) - Math.max(zone.y, pill.y);
  return ix > 0 && iy > 0;
}

export function outcomeLabel(key: string, lang: Lang): string {
  const L = NET_LAB_LABELS[lang];
  if (key === "delivered") return L.decisionLabels.deliver;
  if (key === "loopback") return L.decisionLabels.loopback;
  if (key === "rejected") return L.decisionLabels.reject;
  return L.decisionLabels.drop;
}
