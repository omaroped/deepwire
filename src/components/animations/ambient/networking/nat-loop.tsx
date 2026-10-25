"use client";

/* ============================================================
   NAT ambient loop (480×270, SMIL, 24 s — §6 L6) — REBUILT per
   the D14 sweep (the D5–D12 architecture: GENERATED samples,
   ONE clock, seamless wrap). The NAT idea told ONCE per cycle,
   causally (L1): the private packet arrives → the table writes
   the public rewrite EXACTLY on arrival → the public packet
   departs → the reply returns to that very port and maps back →
   a second host adds its own row (the port is the discriminator)
   → the entries expire and the wrap lands on the empty first
   frame (L4 by construction — the generator asserts the seam).
   Captions: one centred slot, each ≥ 2.5 s at full contrast
   (L3). The subject spans ≈ 68 % of the stage width (L2).
   Truthful: the addresses are the SCENE's contract values
   (tests/ci/d14-nat-loop.test.mjs pins loop == scene).
   Movers: samples-driven translate + discrete opacity; the row
   writes ride discrete opacity at the causal instants.
   ============================================================ */

import React from "react";
export { NAT_LOOP_LABELS } from "./nat-loop-texts";
import { Amb, ALbl, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { NAT_LOOP_TEXTS, NAT_LOOP_LABELS } from "./nat-loop-texts";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  DUR, KT, ADDR, G, BEATS, M_OUT_PRIV, M_OUT_PUB, M_IN_PUB, M_IN_PRIV,
  M_OUT_PRIV2, M_OUT_PUB2, ROW1_OP, ROW2_OP, CAPS,
} from "./nat-loop-samples";

const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-networking)";

/* the packet chip: a small rounded card with a label, translated by
   the samples (one animateTransform + one discrete opacity each) */
function Packet({ label, color, m, fs }: { label: string; color: string; m: { tx: string; op: string }; fs: (u: number) => number }) {
  const w = label.length * 4.6 + 12;
  return (
    <g opacity={0}>
      <animate attributeName="opacity" values={m.op} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
      <g>
        <animateTransform attributeName="transform" type="translate" values={m.tx} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="linear" />
        <rect x={-w / 2} y={-8} width={w} height={16} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.5} />
        <text x={0} y={3.5} textAnchor="middle" fontSize={fs(8)} fontWeight={700} fill={color} style={{ fontFamily: "var(--font-mono-latin), monospace" }}>
          {label}
        </text>
      </g>
    </g>
  );
}

export function NatLoop({ lang }: AmbientSceneProps) {
  const L = NAT_LOOP_TEXTS[lang ?? "ar"];
  /* D4l law: below a 520 px viewport the 480-wide stage renders ≈ 340 px,
     so 8 u labels land near 5.7 px — under the law. Caption/chip sizes
     scale ×1.42 so they RENDER ≥ 12 px at 390. */
  const small = useNarrowViewport(520);
  const fs = (u: number) => (small ? u * 1.42 : u);
  return (
    <Amb title={L.ariaTitle}>
      {/* the lanes: device1/device2 → gate → net */}
      <line x1={G.dev1.x + 30} y1={G.dev1.y} x2={G.gate.x - 34} y2={G.gate.y} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.4} />
      <line x1={G.dev2.x + 30} y1={G.dev2.y} x2={G.gate.x - 34} y2={G.gate.y} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.4} />
      <line x1={G.gate.x + 34} y1={G.gate.y} x2={G.net.x - 30} y2={G.net.y} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.4} />

      {/* the endpoints */}
      <ALbl x={G.dev1.x} y={G.dev1.y - 26} size={fs(9)} fill="var(--ink-2)">{L.lanLbl}</ALbl>
      <rect x={G.dev1.x - 26} y={G.dev1.y - 12} width={52} height={24} rx={5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <text x={G.dev1.x} y={G.dev1.y + 4} textAnchor="middle" fontSize={fs(8)} fontWeight={700} fill={CYAN} style={{ fontFamily: "var(--font-mono-latin), monospace" }}>192.168.1.10</text>
      <rect x={G.dev2.x - 26} y={G.dev2.y - 12} width={52} height={24} rx={5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <text x={G.dev2.x} y={G.dev2.y + 4} textAnchor="middle" fontSize={fs(8)} fontWeight={700} fill={CYAN} style={{ fontFamily: "var(--font-mono-latin), monospace" }}>192.168.1.11</text>
      <ALbl x={G.net.x} y={G.net.y - 26} size={fs(9)} fill="var(--ink-2)">{L.netLbl}</ALbl>
      <rect x={G.net.x - 30} y={G.net.y - 12} width={60} height={24} rx={5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <text x={G.net.x} y={G.net.y + 4} textAnchor="middle" fontSize={fs(7.5)} fontWeight={700} fill={AMBER} style={{ fontFamily: "var(--font-mono-latin), monospace" }}>{ADDR.dst}</text>

      {/* the gate: a solid wall with the NAT mark */}
      <rect x={G.gate.x - 16} y={G.gate.y - 22} width={32} height={44} rx={6} fill="var(--panel)" stroke={ACC} strokeWidth={2} />
      <ALbl x={G.gate.x} y={G.gate.y - 30} size={fs(9)} anchor="middle" fill={ACC} weight={700}>{L.gateLbl}</ALbl>

      {/* the translation table (under the gate): two rows, written at the
          causal instants, expiring at the end (discrete opacity) */}
      <g>
        <rect x={G.table.x - 108} y={G.table.y - 16} width={216} height={44} rx={6} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
        <ALbl x={G.table.x - 100} y={G.table.y - 7} size={fs(7.5)} fill="var(--ink-2)">{L.tableTitle}</ALbl>
        <g opacity={0} data-motion-map="row1:table-write">
          <animate attributeName="opacity" values={ROW1_OP} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
          <text x={G.table.x} y={G.table.y + 6} textAnchor="middle" fontSize={fs(7.5)} fontWeight={700} fill={CYAN} style={{ fontFamily: "var(--font-mono-latin), monospace" }}>{L.row1}</text>
        </g>
        <g opacity={0} data-motion-map="row2:table-write">
          <animate attributeName="opacity" values={ROW2_OP} keyTimes={KT} dur={`${DUR}s`} repeatCount="indefinite" calcMode="discrete" />
          <text x={G.table.x} y={G.table.y + 20} textAnchor="middle" fontSize={fs(7.5)} fontWeight={700} fill={VIOLET} style={{ fontFamily: "var(--font-mono-latin), monospace" }}>{L.row2}</text>
        </g>
      </g>

      {/* the six movers — the samples drive every translate (one clock) */}
      <Packet label={ADDR.priv1} color={CYAN} m={M_OUT_PRIV} fs={fs} />
      <Packet label={ADDR.pub1} color={AMBER} m={M_OUT_PUB} fs={fs} />
      <Packet label={ADDR.dst} color={AMBER} m={M_IN_PUB} fs={fs} />
      <Packet label={ADDR.priv1} color={CYAN} m={M_IN_PRIV} fs={fs} />
      <Packet label={ADDR.priv2} color={CYAN} m={M_OUT_PRIV2} fs={fs} />
      <Packet label={ADDR.pub2} color={AMBER} m={M_OUT_PUB2} fs={fs} />

      {/* the reply's label rides the inbound public packet's lane */}
      <Timed start={BEATS.inPub.t0 / DUR - 0.01} end={BEATS.inPub.t1 / DUR + 0.02} dur={DUR}>
        <ALbl x={G.net.x - 6} y={G.gate.y + 26} size={fs(7.5)} anchor="middle" fill={AMBER}>{L.replyLbl}</ALbl>
      </Timed>

      {/* the captions: ONE centred slot, each ≥ 2.5 s (L3), above y = 258
          (the D4l safe area — clear of the floating action buttons) */}
      <Timed start={CAPS.arrive[0]} end={CAPS.arrive[1]} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill={CYAN}>{L.capArrive}</ALbl>
      </Timed>
      <Timed start={CAPS.write[0]} end={CAPS.write[1]} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill={ACC}>{L.capWrite}</ALbl>
      </Timed>
      <Timed start={CAPS.reply[0]} end={CAPS.reply[1]} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill={AMBER}>{L.capReply}</ALbl>
      </Timed>
      <Timed start={CAPS.second[0]} end={CAPS.second[1]} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill={VIOLET}>{L.capSecond}</ALbl>
      </Timed>
      <Timed start={CAPS.expire[0]} end={CAPS.expire[1]} dur={DUR}>
        <ALbl x={240} y={250} size={fs(12)} fill="var(--ink-2)">{L.capExpire}</ALbl>
      </Timed>
    </Amb>
  );
}
