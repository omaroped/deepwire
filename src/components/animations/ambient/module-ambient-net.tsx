"use client";

/* ============================================================
   Networking module ambient — one request/response round trip.
   A laptop (192.168.1.7) asks a server (10.0.0.5) for a page.
   The request packet rides the upper lane to the router, which
   reads the destination address (chip: → 10.0.0.5) and forwards
   it; the server's LEDs blink while it works; the response rides
   the lower lane back, the router routes it home (→ 192.168.1.7)
   and the laptop screen lights up when it lands.
   Packets are drawn as packets: a body with a coloured header.
   12 s cycle, pure SMIL, zero JS per frame. Content y ≤ 222.
   ============================================================ */

import React from "react";
import { Amb, ALbl } from "./shared";

const DUR = "12s";
const NET = "var(--mod-networking)";
const REQ = "var(--net-cyan)";
const RES = "var(--net-green)";
const DIM = "var(--ink-3)";

function Win({ on, off, children }: { on: number; off: number; children: React.ReactNode }) {
  return (
    <g opacity={0}>
      <animate attributeName="opacity" values="0;1;0" keyTimes={`0;${on};${off}`} calcMode="discrete" dur={DUR} repeatCount="indefinite" />
      {children}
    </g>
  );
}

/** packet that rides `path`, pausing at its midpoint (the router) */
function Packet({ path, color, t0, tr0, tr1, t1 }: { path: string; color: string; t0: number; tr0: number; tr1: number; t1: number }) {
  return (
    <Win on={t0} off={t1}>
      <g>
        <animateMotion
          path={path}
          keyPoints="0;0;0.5;0.5;1;1"
          keyTimes={`0;${t0};${tr0};${tr1};${t1};1`}
          calcMode="linear"
          dur={DUR}
          repeatCount="indefinite"
        />
        <rect x={-11} y={-7} width={22} height={14} rx={3} fill="var(--card)" stroke={color} strokeWidth={1.6} />
        <rect x={-11} y={-7} width={7} height={14} rx={2} fill={color} />
        <line x1={-1} y1={-2} x2={7} y2={-2} stroke={color} strokeWidth={1.2} opacity={0.7} />
        <line x1={-1} y1={2} x2={5} y2={2} stroke={color} strokeWidth={1.2} opacity={0.7} />
      </g>
    </Win>
  );
}

function Laptop() {
  return (
    <g>
      <rect x={42} y={100} width={56} height={38} rx={4} fill="var(--card)" stroke={NET} strokeWidth={1.8} />
      <rect x={47} y={105} width={46} height={28} rx={2} fill={NET} opacity={0.08} />
      {/* screen lights up when the response lands */}
      <Win on={0.8} off={0.97}>
        <rect x={47} y={105} width={46} height={28} rx={2} fill={RES} opacity={0.35} />
        <line x1={52} y1={112} x2={84} y2={112} stroke={RES} strokeWidth={2} />
        <line x1={52} y1={119} x2={78} y2={119} stroke={RES} strokeWidth={2} opacity={0.7} />
        <line x1={52} y1={126} x2={81} y2={126} stroke={RES} strokeWidth={2} opacity={0.5} />
      </Win>
      <path d="M 34 142 H 106 L 100 150 H 40 Z" fill="var(--card)" stroke={NET} strokeWidth={1.8} strokeLinejoin="round" />
    </g>
  );
}

function Router() {
  return (
    <g>
      <line x1={226} y1={116} x2={220} y2={96} stroke={NET} strokeWidth={2} strokeLinecap="round" />
      <line x1={254} y1={116} x2={260} y2={96} stroke={NET} strokeWidth={2} strokeLinecap="round" />
      <rect x={212} y={116} width={56} height={32} rx={8} fill="var(--card)" stroke={NET} strokeWidth={1.8} />
      {/* pulse while it decides where the packet goes */}
      {[0.15, 0.55].map((t) => (
        <circle key={t} cx={240} cy={132} r={16} fill="none" stroke={NET} strokeWidth={1.4} opacity={0}>
          <animate attributeName="r" values="16;16;38;38" keyTimes={`0;${t};${t + 0.1};1`} dur={DUR} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0;0.6;0;0" keyTimes={`0;${t};${t + 0.001};${t + 0.1};1`} dur={DUR} repeatCount="indefinite" />
        </circle>
      ))}
    </g>
  );
}

function Server() {
  return (
    <g>
      <rect x={384} y={92} width={52} height={78} rx={6} fill="var(--card)" stroke={NET} strokeWidth={1.8} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <line x1={390} y1={114 + k * 22} x2={430} y2={114 + k * 22} stroke={NET} strokeWidth={1} opacity={k < 2 ? 0.5 : 0} />
          <line x1={392} y1={103 + k * 22} x2={412} y2={103 + k * 22} stroke={DIM} strokeWidth={2} strokeLinecap="round" />
          <circle cx={424} cy={103 + k * 22} r={2.6} fill={DIM} opacity={0.6} />
          <circle cx={424} cy={103 + k * 22} r={2.6} fill={RES} opacity={0}>
            <animate
              attributeName="opacity"
              values="0;1;0;1;0"
              keyTimes={`0;${0.4 + k * 0.02};${0.44 + k * 0.02};${0.47 + k * 0.01};${0.52}`}
              calcMode="discrete"
              dur={DUR}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}
    </g>
  );
}

function RouteChip({ text, color, on, off }: { text: string; color: string; on: number; off: number }) {
  return (
    <Win on={on} off={off}>
      <rect x={196} y={58} width={88} height={22} rx={11} fill="var(--card)" stroke={color} strokeWidth={1.4} />
      <ALbl x={240} y={69} size={12} fill={color} weight={600} code>
        {text}
      </ALbl>
    </Win>
  );
}

function NetworkingAmbientScene({ title, device, router, server }: { title: string; device: string; router: string; server: string }) {
  const up = "M 102 124 H 382";
  const down = "M 382 140 H 102";
  return (
    <Amb title={title}>
      {/* two lanes: request (upper) and response (lower) */}
      <line x1={102} y1={124} x2={382} y2={124} stroke={REQ} strokeWidth={1.4} strokeDasharray="4 6" opacity={0.45} />
      <line x1={102} y1={140} x2={382} y2={140} stroke={RES} strokeWidth={1.4} strokeDasharray="4 6" opacity={0.45} />
      <Laptop />
      <Router />
      <Server />
      <Packet path={up} color={REQ} t0={0.04} tr0={0.15} tr1={0.25} t1={0.38} />
      <Packet path={down} color={RES} t0={0.5} tr0={0.6} tr1={0.68} t1={0.8} />
      <RouteChip text="→ 10.0.0.5" color={REQ} on={0.15} off={0.25} />
      <RouteChip text="→ 192.168.1.7" color={RES} on={0.6} off={0.68} />

      <ALbl x={70} y={172} size={13} fill="var(--stage-ink)" weight={600}>
        {device}
      </ALbl>
      <ALbl x={70} y={190} size={11} fill={DIM} code>
        192.168.1.7
      </ALbl>
      <ALbl x={240} y={172} size={13} fill="var(--stage-ink)" weight={600}>
        {router}
      </ALbl>
      <ALbl x={410} y={190} size={13} fill="var(--stage-ink)" weight={600}>
        {server}
      </ALbl>
      <ALbl x={410} y={208} size={11} fill={DIM} code>
        10.0.0.5
      </ALbl>
    </Amb>
  );
}

export { NetworkingAmbientScene };
