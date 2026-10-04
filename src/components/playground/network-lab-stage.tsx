"use client";

/* ============================================================
   Network lab — STAGE (split from network-lab.tsx, Q8.2 P6.1)
   NetworkStage — pure SVG rendering of (journey, phase).
   Exported for the audit probe: [data-audit-root] > svg.
   The logic core (net.ts + ./network-lab-engine) does the real
   work; this file only draws what the derived state says.
   ============================================================ */

import { Scene, Lbl, Device, Wire, useMeasuredTextWidth } from "@/components/animations/shared";
import type { Lang } from "@/lib/i18n/dictionaries";
import { positionAtPhase, DEVICES, type DeviceId, type Journey, type Proto } from "@/lib/playground/network/net";
import { NET_LAB_LABELS } from "./network-labels";
import {
  WAYPOINTS,
  WIRE_PATHS,
  PROTO_COLOR,
  DEVICE_COLOR,
  DEVICE_GLYPH,
  ttlNow,
  activeDevices,
  lookupBubble,
  outcomeStamp,
  pillHidesLabel,
  outcomeLabel,
} from "./network-lab-engine";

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
