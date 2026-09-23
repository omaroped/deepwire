"use client";

/* ============================================================
   M78 — Network Playground (مختبر الشبكات)
   The stage is a pure RENDERING of planJourney(): topology,
   wires, packet position, router lookup bubbles, and outcome
   stamps are all derived from (scenario, phase). The logic
   core (net.ts) does the real work — exact 32-bit IPv4 math,
   longest-prefix match, TTL accounting, ARP semantics.

   Live mode: sandbox-store params + a rAF journey clock
   (JOURNEY_MS). Audit mode: the exported NetworkStage alone,
   frozen at (scenario index, phase) — geometry pure of time.
   ============================================================ */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play, RotateCcw, Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { Scene, Lbl, Device, Wire, useMeasuredTextWidth } from "@/components/animations/shared";
import type { Lang } from "@/lib/i18n/dictionaries";
import type { LabComponentProps } from "@/lib/playground/types";
import type { SandboxSpec } from "@/lib/sandbox/types";
import { useSandboxStore } from "@/stores/sandbox";
import {
  planJourney,
  positionAtPhase,
  SCENARIOS,
  R1_ROUTES,
  DEVICES,
  type DeviceId,
  type Journey,
  type JourneyEvent,
  type Proto,
  parseIPv4,
} from "@/lib/playground/network/net";
import { NET_LAB_LABELS, interp } from "./network-labels";
import { dict } from "@/lib/i18n/dictionaries";

/* ---------- topology geometry (960×540, mirrors net.ts WIRES) ---------- */

const WAYPOINTS: Record<DeviceId, { x: number; y: number }> = {
  hostA: { x: 95, y: 110 },
  hostB: { x: 95, y: 270 },
  hostC: { x: 95, y: 430 },
  sw1: { x: 265, y: 270 },
  r1: { x: 445, y: 270 },
  r2: { x: 630, y: 130 },
  cloud: { x: 650, y: 430 },
  server: { x: 845, y: 130 },
};

const WIRE_PATHS: { id: string; d: string; label: string; lx: number; ly: number }[] = [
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

const PROTO_COLOR: Record<Proto, string> = {
  tcp: "var(--net-cyan)",
  udp: "var(--net-violet)",
  icmp: "var(--net-amber)",
};

const DEVICE_COLOR: Record<DeviceId, string> = {
  hostA: "var(--stage-ink)",
  hostB: "var(--stage-ink)",
  hostC: "var(--stage-ink)",
  sw1: "var(--net-violet)",
  r1: "var(--net-cyan)",
  r2: "var(--net-cyan)",
  cloud: "var(--ink-2)",
  server: "var(--net-green)",
};

const DEVICE_GLYPH: Record<DeviceId, "pc" | "switch" | "router" | "cloud" | "server"> = {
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
const JOURNEY_MS = 7000;

/* ---------- derived journey state helpers (pure) ---------- */

function eventsSoFar(journey: Journey, phase: number): JourneyEvent[] {
  return journey.events.filter((e) => e.at <= phase + 1e-9);
}

function ttlNow(journey: Journey, phase: number): number {
  let ttl = 64;
  for (const e of journey.events) {
    /* SWC-safe: optional-chain + nullish inside loops loses the var hoist */
    if (e.key === "ttlDecrement" && e.at <= phase + 1e-9) {
      ttl = Number(e.params && e.params.ttl != null ? e.params.ttl : ttl);
    }
  }
  return ttl;
}

function activeDevices(journey: Journey, phase: number): Set<DeviceId> {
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
function r1MatchShown(journey: Journey, phase: number): string | undefined {
  const lookup = journey.events.find((e) => e.key === "routeMatch" || e.key === "routeDefault");
  if (lookup && lookup.at <= phase + 1e-9) return journey.r1MatchId;
  return undefined;
}

/** router "thought bubble" text: the matched route in Latin (protocol tokens) */
function lookupBubble(journey: Journey, phase: number, router: "r1" | "r2"): string | null {
  const evs = eventsSoFar(journey, phase);
  const lookup = evs.find((e) => e.key === "routeMatch" || e.key === "routeDefault");
  if (!lookup) return null;
  const isR1 = lookup.params?.router === "R1";
  if (router === "r1" && !isR1) return null;
  if (router === "r2" && isR1) return null;
  return `${lookup.params?.route ?? ""} → ${lookup.params?.via ?? ""}`;
}

/** outcome stamp once the final event has fired */
function outcomeStamp(journey: Journey, phase: number): { deviceId: DeviceId; key: string } | null {
  const evs = eventsSoFar(journey, phase);
  if (!evs.length) return null;
  const last = evs[evs.length - 1];
  const finals: JourneyEvent["key"][] = ["delivered", "deliveredLocal", "privateDropped", "noRoute", "arpFail", "invalidFormat", "invalidOctet"];
  if (!finals.includes(last.key)) return null;
  return { deviceId: journey.outcomeDevice, key: journey.outcome };
}

/* ============================================================
   NetworkStage — pure SVG rendering of (journey, phase).
   Exported for the audit probe: [data-audit-root] > svg.
   ============================================================ */

export function NetworkStage({
  lang,
  journey,
  phase,
  proto,
}: {
  lang: Lang;
  journey: Journey | null;
  phase: number;
  proto: Proto;
}) {
  const L = NET_LAB_LABELS[lang];
  const pos = journey ? positionAtPhase(journey.hops, WAYPOINTS, phase) : null;
  const active = journey ? activeDevices(journey, phase) : new Set<DeviceId>();
  const stamp = journey ? outcomeStamp(journey, phase) : null;
  const bubbleR1 = journey ? lookupBubble(journey, phase, "r1") : null;
  const bubbleR2 = journey ? lookupBubble(journey, phase, "r2") : null;

  /* the packet exists only if the source stack accepted it; with no hops
     (loopback / ARP timeout) it parks at the source host */
  const showPacket = journey !== null && journey.accepted;
  const parkAt = journey ? WAYPOINTS[journey.src] : WAYPOINTS.hostA;

  return (
    <Scene dwg="NET-LAB-01" accentVar="var(--mod-networking)" title={L.stageTitle}>
      {/* wires + CIDR labels */}
      {WIRE_PATHS.map((w) => (
        <g key={w.id}>
          <Wire d={w.d} color="var(--ink-3)" width={2} />
          {w.label ? (
            <Lbl x={w.lx} y={w.ly} size={10.5} fill="var(--ink-3)" weight={500}>
              {w.label}
            </Lbl>
          ) : null}
        </g>
      ))}

      {/* destination reticle (drawn under devices) */}
      {journey && journey.outcome !== "rejected" && journey.hops.length ? (
        <TargetReticle x={WAYPOINTS[journey.hops[journey.hops.length - 1].to].x} y={WAYPOINTS[journey.hops[journey.hops.length - 1].to].y} />
      ) : null}

      {/* devices — name + IP labels yield while the packet pill crosses
          their zone (label-yield law) */}
      {(Object.keys(WAYPOINTS) as DeviceId[]).map((id) => {
        const wp = WAYPOINTS[id];
        const isActive = active.has(id);
        const dev = DEVICES[id];
        const ip = dev.ifaces[0]?.ip;
        const hidden = pillHidesLabel(pos, wp);
        return (
          <g key={id}>
            {isActive ? (
              <circle cx={wp.x} cy={wp.y} r={34} fill="none" stroke="var(--mod-networking)" strokeWidth={2} strokeDasharray="4 5" opacity={0.85} />
            ) : null}
            <Device x={wp.x} y={wp.y} kind={DEVICE_GLYPH[id]} color={DEVICE_COLOR[id]} scale={id === "sw1" ? 0.85 : 1} />
            <Lbl x={wp.x} y={wp.y + 42} size={13} fill="var(--stage-ink)" weight={600} opacity={hidden ? 0 : 1}>
              {L.devices[id]}
            </Lbl>
            {ip ? (
              <Lbl x={wp.x} y={wp.y + 60} size={10.5} fill="var(--ink-3)" weight={400} opacity={hidden ? 0 : 1}>
                {ip}
              </Lbl>
            ) : null}
          </g>
        );
      })}

      {/* router lookup bubbles (Latin protocol tokens — LTR by convention) */}
      {bubbleR1 ? <LookupBubble x={WAYPOINTS.r1.x} y={WAYPOINTS.r1.y - 88} text={bubbleR1} /> : null}
      {bubbleR2 ? <LookupBubble x={WAYPOINTS.r2.x} y={WAYPOINTS.r2.y - 58} text={bubbleR2} /> : null}

      {/* the packet — proto + live TTL in ONE pill (no floating badge:
          anything above the packet rides the wire corridor on diagonals) */}
      {journey && showPacket ? (
        <g transform={`translate(${pos ? pos.x : parkAt.x} ${pos ? pos.y : parkAt.y})`}>
          <rect x={-32} y={-13} width={64} height={26} rx={13} fill="var(--card)" stroke={PROTO_COLOR[proto]} strokeWidth={2} />
          <Lbl x={-13} y={0.5} size={11} fill={PROTO_COLOR[proto]} weight={700}>
            {proto.toUpperCase()}
          </Lbl>
          <line x1={7} y1={-7} x2={7} y2={7} stroke="var(--hairline)" strokeWidth={1.2} />
          <Lbl x={22} y={0.5} size={10.5} fill="var(--ink-2)" weight={600}>
            {String(ttlNow(journey, phase))}
          </Lbl>
        </g>
      ) : null}

      {/* outcome stamp — below the device for the top row (the title +
          netmask hint own the strip above y≈60; audit law: stamps never
          enter the caption corridor) */}
      {stamp ? (
        <OutcomeStamp
          x={WAYPOINTS[stamp.deviceId].x}
          y={WAYPOINTS[stamp.deviceId].y < 160 ? WAYPOINTS[stamp.deviceId].y + 84 : WAYPOINTS[stamp.deviceId].y - 62}
          label={outcomeLabel(stamp.key, lang)}
          tone={stamp.key === "delivered" || stamp.key === "loopback" ? "ok" : "error"}
        />
      ) : null}

      {/* stage title */}
      <Lbl x={24} y={28} size={13} fill="var(--stage-ink)" weight={700} anchor="start">
        {L.stageTitle}
      </Lbl>
      <Lbl x={24} y={46} size={10.5} fill="var(--ink-3)" weight={400} anchor="start">
        {L.netmaskHint}
      </Lbl>
    </Scene>
  );
}

/** label-yield law: while the packet pill occupies a device's label zone
    (name + IP rows), that label's opacity drops to 0 — moving elements
    own their corridor; labels yield and return. Pure function of
    (journey, phase) — deterministic at every frozen audit state. */
function pillHidesLabel(pos: { x: number; y: number } | null, wp: { x: number; y: number }): boolean {
  if (!pos) return false;
  const zone = { x: wp.x - 58, y: wp.y + 28, w: 116, h: 48 };
  const pill = { x: pos.x - 34, y: pos.y - 15, w: 68, h: 30 };
  const ix = Math.min(zone.x + zone.w, pill.x + pill.w) - Math.max(zone.x, pill.x);
  const iy = Math.min(zone.y + zone.h, pill.y + pill.h) - Math.max(zone.y, pill.y);
  return ix > 0 && iy > 0;
}

function outcomeLabel(key: string, lang: Lang): string {
  const L = NET_LAB_LABELS[lang];
  if (key === "delivered") return L.decisionLabels.deliver;
  if (key === "loopback") return L.decisionLabels.loopback;
  if (key === "rejected") return L.decisionLabels.reject;
  return L.decisionLabels.drop;
}

function TargetReticle({ x, y }: { x: number; y: number }) {
  return (
    <g opacity={0.9}>
      <circle cx={x} cy={y} r={26} fill="none" stroke="var(--mod-networking)" strokeWidth={1.4} strokeDasharray="3 6" />
      <circle cx={x} cy={y} r={2} fill="var(--mod-networking)" />
    </g>
  );
}

function LookupBubble({ x, y, text }: { x: number; y: number; text: string }) {
  /* Q3.6 — measured width (no char-count heuristic) */
  const [measured, measureEl] = useMeasuredTextWidth(text, 11.5, 600, true);
  const w = measured != null ? Math.max(120, measured + 24) : 120;
  return (
    <g>
      <rect x={x - w / 2} y={y - 17} width={w} height={34} rx={8} fill="var(--card)" stroke="var(--net-cyan)" strokeWidth={1.6} />
      <Lbl x={x} y={y} size={11.5} fill="var(--net-cyan)" weight={600}>
        {text}
      </Lbl>
      {measureEl}
    </g>
  );
}

function OutcomeStamp({ x, y, label, tone }: { x: number; y: number; label: string; tone: "ok" | "error" }) {
  const color = tone === "ok" ? "var(--net-green)" : "var(--danger)";
  /* Q3.6 — measured width; measure the exact painted string (prefix included) */
  const painted = (tone === "ok" ? "✓ " : "✗ ") + label;
  const [measured, measureEl] = useMeasuredTextWidth(painted, 12.5, 700, true);
  const w = measured != null ? Math.max(78, measured + 30) : 78;
  return (
    <g>
      <rect x={x - w / 2} y={y - 15} width={w} height={30} rx={15} fill="var(--card)" stroke={color} strokeWidth={2} />
      <Lbl x={x} y={y + 0.5} size={12.5} fill={color} weight={700}>
        {painted}
      </Lbl>
      {measureEl}
    </g>
  );
}

/* ============================================================
   HTML cards — controls, live header, R1 routing table, event log
   ============================================================ */

const NETWORK_SPEC: SandboxSpec = {
  owner: "network-lab",
  params: [
    {
      id: "src",
      kind: "select",
      label: { ar: "المصدر", en: "Source" },
      default: "hostA",
      options: [
        { value: "hostA", label: { ar: "المضيف A", en: "Host A" } },
        { value: "hostB", label: { ar: "المضيف B", en: "Host B" } },
        { value: "hostC", label: { ar: "المضيف C", en: "Host C" } },
      ],
    },
    {
      id: "dst",
      kind: "text",
      label: { ar: "عنوان الوجهة", en: "Destination IP" },
      default: "10.0.0.5",
      maxLength: 15,
      hint: {
        ar: "أي عنوان IPv4 — صالح أو مكسور، القرار لكم",
        en: "Any IPv4 address — valid or broken, your call",
      },
    },
    {
      id: "proto",
      kind: "select",
      label: { ar: "البروتوكول", en: "Protocol" },
      default: "tcp",
      options: [
        { value: "tcp", label: { ar: "TCP", en: "TCP" } },
        { value: "udp", label: { ar: "UDP", en: "UDP" } },
        { value: "icmp", label: { ar: "ICMP", en: "ICMP" } },
      ],
    },
  ],
  actions: [{ id: "inject", label: { ar: "أطلقوا الحزمة", en: "Inject the packet" }, icon: "send", variant: "primary" }],
};

function ControlsCard({
  lang,
  values,
  onSetValue,
  onInject,
  onReplay,
  canReplay,
}: {
  lang: Lang;
  values: Record<string, string>;
  onSetValue: (id: string, v: string) => void;
  onInject: () => void;
  onReplay: () => void;
  canReplay: boolean;
}) {
  const L = NET_LAB_LABELS[lang];
  const p = L.params;
  const dstCheck = parseIPv4(values.dst);

  const srcOptions = [
    { value: "hostA", label: p.hostA },
    { value: "hostB", label: p.hostB },
    { value: "hostC", label: p.hostC },
  ];
  const presets: { v: string; label: string }[] = [
    { v: "192.168.1.20", label: p.dstSameSubnet },
    { v: "10.0.0.5", label: p.dstServer },
    { v: "8.8.8.8", label: p.dstInternet },
    { v: "172.16.5.9", label: p.dstPrivate },
    { v: "999.1.1.1", label: p.dstInvalid },
    { v: "127.0.0.1", label: p.dstLoopback },
    { v: "192.168.1.99", label: p.dstGhost },
  ];

  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm" aria-label={p.dst}>
      <div className="grid gap-4 lg:grid-cols-[auto_1fr_auto] lg:items-end">
        {/* source */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{p.src}</span>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={p.src}>
            {srcOptions.map((o) => (
              <button
                key={o.value}
                role="radio"
                aria-checked={values.src === o.value}
                onClick={() => onSetValue("src", o.value)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  values.src === o.value
                    ? "border-[var(--mod-networking)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                    : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-2)] hover:border-[var(--mod-networking)]"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        {/* destination + presets */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{p.dst}</span>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              dir="ltr"
              inputMode="url"
              spellCheck={false}
              autoComplete="off"
              maxLength={15}
              value={values.dst}
              placeholder={p.dstPlaceholder}
              onChange={(e) => onSetValue("dst", e.target.value)}
              aria-label={p.dst}
              className="lat-token w-[168px] rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-2 font-mono text-sm font-bold text-[var(--ink)] outline-none transition-colors focus:border-[var(--mod-networking)]"
            />
            {dstCheck.ok ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--net-green)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {p.validIp}
              </span>
            ) : values.dst.length > 0 ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--danger)]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                {/* SWC-safe: member+nullish in JSX ternaries drops the temp hoist */}
                {dstCheck.reason === "octet"
                  ? interp(p.invalidOctetShort, {
                      octet: dstCheck.octet != null ? dstCheck.octet : 0,
                    })
                  : p.invalidFormatShort}
              </span>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset) => (
              <button
                key={preset.v}
                onClick={() => onSetValue("dst", preset.v)}
                className={`rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-colors ${
                  values.dst === preset.v
                    ? "border-[var(--mod-networking)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                    : "border-[var(--hairline)] bg-[var(--panel)] text-[var(--ink-3)] hover:text-[var(--ink-2)]"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* protocol + inject */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[var(--ink-3)]">{p.proto}</span>
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5" role="radiogroup" aria-label={p.proto}>
              {(["tcp", "udp", "icmp"] as Proto[]).map((proto) => (
                <button
                  key={proto}
                  role="radio"
                  aria-checked={values.proto === proto}
                  onClick={() => onSetValue("proto", proto)}
                  className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                    values.proto === proto
                      ? "border-[var(--mod-networking)] bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                      : "border-[var(--hairline)] bg-[var(--card)] text-[var(--ink-3)] hover:text-[var(--ink-2)]"
                  }`}
                >
                  {proto.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onInject}
              className="flex items-center gap-1.5 rounded-lg bg-[var(--mod-networking)] px-4 py-2 text-xs font-bold text-white shadow-sm transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {p.inject}
            </button>
            {canReplay ? (
              <button
                onClick={onReplay}
                className="flex items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-2 text-xs font-bold text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {p.replay}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function HeaderCard({ lang, journey, phase, src, dst, proto }: { lang: Lang; journey: Journey | null; phase: number; src: string; dst: string; proto: string }) {
  const L = NET_LAB_LABELS[lang];
  const h = L.headerCard;
  const ttl = journey ? ttlNow(journey, phase) : 64;
  const rows: { k: string; v: string }[] = [
    { k: h.src, v: src === "hostA" ? "192.168.1.10" : src === "hostB" ? "192.168.1.20" : "192.168.1.30" },
    { k: h.dst, v: dst },
    { k: h.ttl, v: String(ttl) },
    { k: h.proto, v: proto.toUpperCase() },
  ];
  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--mod-networking)]" aria-hidden="true" />
        {h.title}
      </h3>
      <dl className="grid gap-2">
        {rows.map((r) => (
          <div key={r.k} className="flex items-center justify-between gap-3 rounded-lg bg-[var(--panel)] px-3 py-1.5">
            <dt className="text-[11px] font-semibold text-[var(--ink-3)]">{r.k}</dt>
            <dd dir="ltr" className="lat-token font-mono text-xs font-bold text-[var(--ink)]">
              {r.v}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function RouteTableCard({ lang, journey, phase }: { lang: Lang; journey: Journey | null; phase: number }) {
  const L = NET_LAB_LABELS[lang];
  const matched = journey ? r1MatchShown(journey, phase) : undefined;
  return (
    <section className="rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--net-cyan)]" aria-hidden="true" />
        {L.routeTableTitle}
      </h3>
      <table className="w-full border-collapse text-start">
        <thead>
          <tr className="text-[10.5px] font-bold text-[var(--ink-3)]">
            <th className="border-b border-[var(--hairline)] px-2 py-1.5 text-start">{L.routeColumns.dest}</th>
            <th className="border-b border-[var(--hairline)] px-2 py-1.5 text-start">{L.routeColumns.via}</th>
            <th className="border-b border-[var(--hairline)] px-2 py-1.5 text-start">{L.routeColumns.iface}</th>
          </tr>
        </thead>
        <tbody>
          {R1_ROUTES.map((r) => {
            const isMatch = matched === r.id;
            return (
              <tr
                key={r.id}
                className={`transition-colors ${isMatch ? "bg-[var(--accent-tint)]" : ""}`}
              >
                <td className="border-b border-[var(--hairline)] px-2 py-2">
                  <span dir="ltr" className={`lat-token font-mono text-[11.5px] font-bold ${isMatch ? "text-[var(--accent-deep)]" : "text-[var(--ink)]"}`}>
                    {r.network}/{r.prefix}
                  </span>
                </td>
                <td className="border-b border-[var(--hairline)] px-2 py-2 text-[11px] font-semibold text-[var(--ink-2)]">
                  {r.via ? (r.via === "r2" ? "R2" : "Internet") : L.routeColumns.direct}
                </td>
                <td className="border-b border-[var(--hairline)] px-2 py-2">
                  <span dir="ltr" className="lat-token font-mono text-[11px] font-semibold text-[var(--ink-3)]">
                    {r.iface}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

function EventLogCard({ lang, journey, phase }: { lang: Lang; journey: Journey | null; phase: number }) {
  const L = NET_LAB_LABELS[lang];
  const d = dict(lang);
  const evs = journey ? eventsSoFar(journey, phase) : [];
  const toneColor: Record<JourneyEvent["tone"], string> = {
    info: "var(--net-cyan)",
    ok: "var(--net-green)",
    warn: "var(--net-amber)",
    error: "var(--danger)",
  };
  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [evs.length]);

  return (
    <section className="flex min-h-[220px] flex-col rounded-2xl border border-[var(--hairline)] bg-[var(--card)] p-4 shadow-sm">
      <h3 className="mb-3 flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
        <span className="h-2 w-2 rounded-full bg-[var(--net-violet)]" aria-hidden="true" />
        {d.labs.network.logTitle}
      </h3>
      {evs.length === 0 ? (
        <p className="flex flex-1 items-center justify-center px-4 text-center text-xs leading-relaxed text-[var(--ink-3)]">{d.labs.network.logEmpty}</p>
      ) : (
        <div ref={logRef} className="sandbox-scroll flex max-h-[300px] flex-col gap-1.5 overflow-y-auto" role="log" aria-live="polite">
          {evs.map((e, i) => {
            const isLatest = i === evs.length - 1;
            return (
              <div
                key={`${e.key}-${i}`}
                className={`flex items-start gap-2 rounded-lg px-2.5 py-2 transition-colors ${isLatest ? "bg-[var(--accent-tint)]" : "bg-[var(--panel)]"}`}
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: toneColor[e.tone] }} aria-hidden="true" />
                <span dir="ltr" className="lat-token shrink-0 pt-0.5 font-mono text-[10px] font-semibold text-[var(--ink-3)]">
                  {e.at.toFixed(2)}
                </span>
                <span className={`text-[11.5px] leading-relaxed ${isLatest ? "font-bold text-[var(--ink)]" : "text-[var(--ink-2)]"}`}>
                  {interp(L.events[e.key], e.params)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

/* ============================================================
   NetworkLab — the workbench (live) / audit stage (frozen)
   ============================================================ */

interface RunState {
  journey: Journey;
  phase: number;
  playing: boolean;
  runId: number;
}

export function NetworkLab({ lang, audit }: LabComponentProps) {
  const L = NET_LAB_LABELS[lang];

  /* ---------- audit mode: frozen scenario workbench ---------- */
  const scenario = audit ? SCENARIOS[audit.stateIndex % SCENARIOS.length] : null;
  const auditJourney = useMemo(
    () => (scenario ? planJourney(scenario.src, scenario.dst, scenario.proto) : null),
    [scenario]
  );

  const stored = useSandboxStore((s) => s.params[NETWORK_SPEC.owner]);
  const setValue = useSandboxStore((s) => s.setValue);
  const trigger = useSandboxStore((s) => s.trigger);
  const injectCount = useSandboxStore((s) => s.triggers[NETWORK_SPEC.owner]?.["inject"] ?? 0);

  const values = useMemo(() => {
    const out: Record<string, string> = {};
    for (const p of NETWORK_SPEC.params) {
      const raw = stored?.[p.id];
      if (p.id === "src") out.src = raw === "hostB" || raw === "hostC" ? raw : "hostA";
      else if (p.id === "proto") out.proto = raw === "udp" || raw === "icmp" ? raw : "tcp";
      else out.dst = typeof raw === "string" && raw.length > 0 ? raw.slice(0, 15) : "10.0.0.5";
    }
    return out;
  }, [stored]);

  const [run, setRun] = useState<RunState | null>(null);
  const replayRef = useRef(0);

  /* inject → plan + start the journey clock (reads latest values via ref
     so changing params doesn't re-trigger old journeys) */
  const valuesRef = useRef(values);
  useEffect(() => {
    valuesRef.current = values;
  }, [values]);
  useEffect(() => {
    if (injectCount === 0) return;
    const v = valuesRef.current;
    const journey = planJourney(v.src as DeviceId, v.dst, v.proto as Proto);
    setRun({ journey, phase: 0, playing: true, runId: injectCount });
  }, [injectCount]);

  /* replay the last journey without replanning */
  const onReplay = () => {
    setRun((r) => (r ? { ...r, phase: 0, playing: true, runId: r.runId + 1000 + ++replayRef.current } : r));
  };

  /* rAF journey clock — pure linear phase, events at exact fractions */
  const playing = run?.playing ?? false;
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / JOURNEY_MS;
      last = now;
      setRun((r) => {
        if (!r) return r;
        const phase = Math.min(1, r.phase + dt);
        return { ...r, phase, playing: phase < 1 };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  /* ---------- audit render: full workbench frozen at (scenario, phase) ---------- */
  if (audit) {
    const frozenValues: Record<string, string> = {
      src: scenario?.src ?? "hostA",
      dst: scenario?.dst ?? "10.0.0.5",
      proto: scenario?.proto ?? "tcp",
    };
    return (
      <div
        className="flex w-full max-w-4xl flex-col gap-4"
        data-lab="network"
        data-lab-state={audit.stateIndex}
        data-lab-phase={audit.phase}
      >
        <div className="pointer-events-none">
          <ControlsCard
            lang={lang}
            values={frozenValues}
            onSetValue={() => undefined}
            onInject={() => undefined}
            onReplay={() => undefined}
            canReplay={false}
          />
        </div>
        <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
          <div className="bg-[var(--panel)] p-2">
            <NetworkStage lang={lang} journey={auditJourney} phase={audit.phase} proto={(scenario ? scenario.proto : "tcp") as Proto} />
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <HeaderCard lang={lang} journey={auditJourney} phase={audit.phase} src={frozenValues.src} dst={frozenValues.dst} proto={frozenValues.proto} />
          <RouteTableCard lang={lang} journey={auditJourney} phase={audit.phase} />
          <EventLogCard lang={lang} journey={auditJourney} phase={audit.phase} />
        </div>
      </div>
    );
  }

  /* ---------- live workbench ---------- */
  const journey = run?.journey ?? null;
  const phase = run?.phase ?? 0;

  return (
    <div className="flex flex-col gap-4" data-lab="network">
      <ControlsCard
        lang={lang}
        values={values}
        onSetValue={(id, v) => setValue(NETWORK_SPEC.owner, id, v)}
        onInject={() => trigger(NETWORK_SPEC.owner, "inject")}
        onReplay={onReplay}
        canReplay={run !== null && !run.playing}
      />

      <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)] shadow-sm">
        <div className="flex items-center gap-3 border-b border-[var(--hairline)] px-4 py-2.5" dir="ltr">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[var(--net-cyan)] opacity-90" />
            <span className="h-3 w-3 rounded-full bg-[var(--net-amber)] opacity-90" />
            <span className="h-3 w-3 rounded-full bg-[var(--net-green)] opacity-90" />
          </div>
          <div className="min-w-0 flex-1 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5">
            <span className="block truncate font-mono text-xs text-[var(--ink-2)]" dir="ltr">
              deepwire://playground/network
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--card)] px-3 py-1.5" dir="rtl">
            <Play className="h-3.5 w-3.5 text-[var(--accent-deep)]" aria-hidden="true" />
            <span className="text-[11px] font-bold text-[var(--accent-deep)]">{L.stageTitle.split("—")[0].trim()}</span>
          </div>
        </div>
        <div className="bg-[var(--panel)] p-2 sm:p-3">
          <NetworkStage lang={lang} journey={journey} phase={phase} proto={values.proto as Proto} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <HeaderCard lang={lang} journey={journey} phase={phase} src={values.src} dst={values.dst} proto={values.proto} />
        <RouteTableCard lang={lang} journey={journey} phase={phase} />
        <EventLogCard lang={lang} journey={journey} phase={phase} />
      </div>
    </div>
  );
}
