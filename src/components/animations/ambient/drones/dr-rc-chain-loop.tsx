"use client";

/* ============================================================
   DR-RC-CHAIN ambient loop (480×270, pure SMIL, 12s)
   CommandLoop — one command pulse rides the whole chain,
   Tx → air waves → Rx → FC → ESC → motor, while a telemetry
   dot travels the return lane beneath. Named elements:
   - ChainRow: the five station chips, each flashing as the
     command pulse reaches it
   - CommandDot: the violet pulse crossing the chain
   - AirWaves: the radio arcs breathing between Tx and Rx
   - TelemetryReturn: the green data dot coming home
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, FlowDot, Wire2, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrRcChainLoopBase({ labels }: { labels: Record<string, string> }) {
  /* arrival windows as the command pulse crosses the chain */
  const stations = [
    { x: 60, name: "Tx", at: 0.0 },
    { x: 175, name: "Rx", at: 0.27 },
    { x: 255, name: "FC", at: 0.52 },
    { x: 335, name: "ESC", at: 0.77 },
  ];
  const cmdPath = "M 88 135 L 138 135 L 155 135 L 197 135 L 237 135 L 275 135 L 315 135 L 357 135 L 396 135";
  return (
    <Amb title={labels.title}>
      {/* the chain lane — W3-B: dash flow 5s→6s, the only resolvable dur that
          didn't tile 12 (5 left the true loop at 60s); 32px dash cycle stays wrap-exact */}
      <Wire2 d={cmdPath} color="var(--net-violet)" width={1.6} dur={6} />

      {/* AirWaves — the radio arcs between Tx and Rx.
          W3-B (seam path:9 Δ0.2857): the 3rd arc's 2.8s blink broke the 12s
          wrap (12 mod 2.8 = 0.8 → opacity 0.414 vs 0.7); durs now all tile:
          2s ×6, 2.4s ×5, 3s ×4. Values already open/close at base 0.7. */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M 108 127 a 8 8 0 0 1 0 16 M 118 122 a 13 13 0 0 1 0 26 M 128 116 a 19 19 0 0 1 0 38`}
          fill="none"
          stroke="var(--net-violet)"
          strokeWidth={1.6}
          opacity={0.7}
        >
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur={`${[2, 2.4, 3][i]}s`} repeatCount="indefinite" />
        </path>
      ))}

      {/* ChainRow — station chips flash on arrival */}
      {stations.map((s) => {
        const pulse = pulseAnim(s.at, 0.02, 0.07, 0.55, 0.06);
        return (
          <g key={s.name}>
            <rect x={s.x - 25} y={123} width={50} height={24} rx={12} fill="var(--mod-drones)" opacity={0.06}>
              <animate attributeName="opacity" values={pulse.values} keyTimes={pulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <rect x={s.x - 25} y={123} width={50} height={24} rx={12} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.4} />
            <ALbl x={s.x} y={136} size={12} fill="var(--mod-drones-text)">
              {s.name}
            </ALbl>
          </g>
        );
      })}

      {/* the motor — spins when the pulse lands */}
      <g transform="translate(418 135)">
        <circle r={17} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.6} />
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0;360" keyTimes="0;1" dur="1.2s" repeatCount="indefinite" />
          <line x1={-12} y1={0} x2={12} y2={0} stroke="var(--net-amber)" strokeWidth={2} strokeLinecap="round" opacity={0.85} />
          <line x1={0} y1={-12} x2={0} y2={12} stroke="var(--net-amber)" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
        </g>
        <circle r={3.4} fill="var(--net-amber)" />
      </g>

      {/* CommandDot — the pulse riding the chain */}
      <FlowDot path={cmdPath} dur={DUR} index={0} count={1} color="var(--net-violet)" r={4} trail />

      {/* TelemetryReturn — data travels home beneath the chain (dash flow 5s→6s, W3-B) */}
      <Wire2 d="M 396 185 L 88 185" color="var(--net-green)" width={1.4} dur={6} />
      <FlowDot path="M 396 185 L 88 185" dur={DUR} index={0} count={1} color="var(--net-green)" r={3.4} trail />

      <ALbl x={240} y={106} size={11} fill="var(--net-violet)">
        CMD
      </ALbl>
      <ALbl x={240} y={214} size={11} fill="var(--net-green)">
        GPS DATA
      </ALbl>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
}

export const DR_RC_CHAIN_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "نبضة الأمر تصعد السلسلة من المرسال إلى المحرك وبيانات GPS تعود في المسار المقابل" },
  en: { title: "A command pulse climbs the chain from transmitter to motor as GPS data returns on the lane below" },
};

export function DrRcChainLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_RC_CHAIN_LOOP_LABELS.en : DR_RC_CHAIN_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrRcChainLoopBase labels={l} />;
}
