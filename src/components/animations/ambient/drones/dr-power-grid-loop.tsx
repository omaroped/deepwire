"use client";

/* ============================================================
   DR-POWER-GRID ambient loop (480×270, pure SMIL, 12s)
   PowerTree — the grid's heartbeat: current leaves the battery,
   gathers at the PDB, then feeds the four ESC branches in
   sequence, one branch per quarter of the cycle. Named elements:
   - MainLine: the battery → PDB convoy of flowing dots
   - PdbNode: the distribution board breathing with the arrivals
   - EscBranches: four sequenced branch dots with arrival pulses
   ============================================================ */

import React from "react";
import { Amb, ALbl, FlowDot, PhaseDot, Wire2, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrPowerGridLoopBase({ labels }: { labels: Record<string, string> }) {
  const escY = [58, 112, 166, 220];
  return (
    <Amb title={labels.title}>
      {/* the battery pack */}
      <g>
        <rect x={44} y={122} width={54} height={26} rx={5} fill="var(--card)" stroke="var(--danger)" strokeWidth={1.8} />
        <rect x={47} y={125} width={38} height={20} rx={3} fill="var(--danger)" opacity={0.3} />
        <rect x={98} y={130} width={6} height={10} rx={2} fill="var(--danger)" />
        <ALbl x={71} y={168} size={11} fill="var(--ink-3)">
          LiPo 6S
        </ALbl>
      </g>

      {/* MainLine — battery → PDB convoy */}
      <Wire2 d="M 106 135 C 140 135 160 135 186 135" color="var(--danger)" width={2} dur={3} />
      {[0, 1, 2].map((i) => (
        <FlowDot key={i} path="M 106 135 C 140 135 160 135 186 135" dur={3} index={i} count={3} color="var(--danger)" r={3} trail />
      ))}

      {/* PdbNode — gathers then distributes */}
      <rect x={188} y={115} width={88} height={40} rx={9} fill="var(--card)" stroke="var(--danger)" strokeWidth={1.6} />
      <rect x={188} y={115} width={88} height={40} rx={9} fill="var(--danger)">
        <animate attributeName="opacity" values="0.12;0.42;0.12" dur="3s" repeatCount="indefinite" />
      </rect>
      <ALbl x={232} y={136} size={12} fill="var(--stage-ink)">
        PDB
      </ALbl>

      {/* EscBranches — one ESC fed per quarter, in sequence */}
      {escY.map((y, i) => {
        const d = `M 276 135 C 306 135 322 ${y} 362 ${y}`;
        const pulse = pulseAnim(i * 0.25, 0.04, 0.14, 0.4, 0.05);
        return (
          <g key={y}>
            <Wire2 d={d} color="var(--net-amber)" width={1.6} dur={4 + i} />
            <PhaseDot path={d} start={i * 0.25} travel={0.16} dur={DUR} color="var(--net-amber)" r={3.4} trail />
            <rect x={364} y={y - 12} width={72} height={24} rx={12} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.4} />
            <rect x={364} y={y - 12} width={72} height={24} rx={12} fill="var(--net-amber)">
              <animate attributeName="opacity" values={pulse.values} keyTimes={pulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <ALbl x={400} y={y} size={11} fill="var(--stage-ink)">
              {`ESC${i + 1}`}
            </ALbl>
          </g>
        );
      })}
    </Amb>
  );
}

interface LoopLabels {
  title: string;
}

export const DR_POWER_GRID_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "خط الطاقة ينبض من البطارية عبر PDB إلى فروع ESC الأربعة تباعًا" },
  en: { title: "The power line pulses from battery through PDB to the four ESC branches in turn" },
};

export function DrPowerGridLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_POWER_GRID_LOOP_LABELS.en : DR_POWER_GRID_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrPowerGridLoopBase labels={l} />;
}
