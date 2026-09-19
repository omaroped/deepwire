"use client";

/* ============================================================
   M36 — NAT ambient loop (480×270, pure SMIL, 12s)
   The translation handoff: outbound, a private packet (cyan,
   192.168.1.10) rides to the gate; EXACTLY on its arrival a
   public packet (amber, 203.0.113.7) departs toward the
   internet — the color swap at the gate IS the translation.
   Then the reply returns: public packet to the gate, private
   packet dispatched back inside. The NAT table row pulses at
   both handoff instants (causal).
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

/* the gate wall */
const GATE_X = 240;
const TOP_Y = 90;
const BOT_Y = 180;

/* outbound: private 0.04→0.22 (device→gate), public 0.22→0.40 (gate→net) */
/* inbound:  public 0.52→0.70 (net→gate),   private 0.70→0.88 (gate→device) */
const OUT_PRIV = { start: 0.04, travel: 0.18 };
const OUT_PUB = { start: 0.22, travel: 0.18 };
const IN_PUB = { start: 0.52, travel: 0.18 };
const IN_PRIV = { start: 0.70, travel: 0.18 };

const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";

export function NatLoop(_: AmbientSceneProps) {
  const tablePulse1 = pulseAnim(OUT_PUB.start, 0.02, 0.1, 0.85);
  const tablePulse2 = pulseAnim(IN_PRIV.start, 0.02, 0.1, 0.85);
  return (
    <Amb title="حزمة خاصة تصل البوابة فتنطلق عامة، والرد يعود بالعملية المعكوسة">
      {/* endpoints */}
      <AChip x={70} y={44} label="192.168.1.10" color={CYAN} fontSize={10.5} />
      <AChip x={410} y={44} label="203.0.113.7" color={AMBER} fontSize={10.5} />
      <ALbl x={70} y={TOP_Y} size={11} fill="var(--ink-2)">
        LAN
      </ALbl>
      <ALbl x={410} y={TOP_Y} size={11} fill="var(--ink-2)">
        NET
      </ALbl>
      <ALbl x={70} y={BOT_Y} size={11} fill="var(--ink-2)">
        LAN
      </ALbl>
      <ALbl x={410} y={BOT_Y} size={11} fill="var(--ink-2)">
        NET
      </ALbl>

      {/* lanes */}
      <line x1={100} y1={TOP_Y} x2={440} y2={TOP_Y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.3} />
      <line x1={100} y1={BOT_Y} x2={440} y2={BOT_Y} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.3} />

      {/* the gate wall */}
      <rect x={GATE_X - 10} y={62} width={20} height={146} rx={6} fill="var(--card)" stroke="var(--mod-networking)" strokeWidth={1.8} />
      <ALbl x={GATE_X} y={40} size={11.5} weight={700} fill="var(--mod-networking-text)">
        NAT
      </ALbl>

      {/* outbound: private → gate (cyan), public gate → net (amber) */}
      <PhaseDot path={`M 100 ${TOP_Y} L ${GATE_X - 12} ${TOP_Y}`} start={OUT_PRIV.start} travel={OUT_PRIV.travel} dur={DUR} color={CYAN} r={4.5} />
      <PhaseDot path={`M ${GATE_X + 12} ${TOP_Y} L 440 ${TOP_Y}`} start={OUT_PUB.start} travel={OUT_PUB.travel} dur={DUR} color={AMBER} r={4.5} />

      {/* inbound: public → gate (amber), private gate → device (cyan) */}
      <PhaseDot path={`M 440 ${BOT_Y} L ${GATE_X + 12} ${BOT_Y}`} start={IN_PUB.start} travel={IN_PUB.travel} dur={DUR} color={AMBER} r={4.5} />
      <PhaseDot path={`M ${GATE_X - 12} ${BOT_Y} L 100 ${BOT_Y}`} start={IN_PRIV.start} travel={IN_PRIV.travel} dur={DUR} color={CYAN} r={4.5} />

      {/* the table — pulses exactly at both handoff instants */}
      <rect x={168} y={226} width={144} height={30} rx={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
      <ALbl x={240} y={241} size={10.5} fill="var(--ink-2)">
        40001 · 192.168.1.10
      </ALbl>
      {[
        { p: tablePulse1 },
        { p: tablePulse2 },
      ].map((t, i) => (
        <rect key={i} x={168} y={226} width={144} height={30} rx={8} fill="none" stroke="var(--mod-networking)" strokeWidth={2.2}>
          <animate attributeName="opacity" values={t.p.values} keyTimes={t.p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        </rect>
      ))}
    </Amb>
  );
}

export const NAT_LOOP_LABELS = {
  ar: "حزمة خاصة زرقاء تصل بوابة NAT فتنطلق برياقة عامة، والرد يعود بالعملية المعكوسة وينبض جدول الترجمة",
  en: "A blue private packet reaches the NAT gate and departs public; the reply reverses it while the translation table pulses",
};
