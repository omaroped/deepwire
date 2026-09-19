"use client";

/* ============================================================
   DR-PROPULSION-CHOICE ambient loop (480×270, pure SMIL, 12s)
   The engineering balance: weight on one side, thrust on the
   other — the beam settles at the 2:1 law and breathes there.
   Named elements:
   - WeightBlock: the aircraft's weight pan
   - ThrustGauge: the needle resting at double
   - BalanceBeam: the beam that settles level
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrPropulsionChoiceLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* BalanceBeam — tips then settles level */}
      <g transform="translate(240 108)">
        <g>
          {/* D-010: after the settled hold, the beam rebounds to its rest tip (0.7→1) — the next weighing begins; no restart snap */}
          <animateTransform attributeName="transform" type="rotate" values="7 0 0;-6 0 0;0 0 0;0 0 0;7 0 0" keyTimes="0;0.2;0.4;0.7;1" dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={-180} y1={0} x2={180} y2={0} stroke="var(--ink-2)" strokeWidth={4} strokeLinecap="round" />
          {/* hanger lines + pans */}
          <line x1={-160} y1={0} x2={-186} y2={52} stroke="var(--ink-3)" strokeWidth={1.4} />
          <line x1={-160} y1={0} x2={-134} y2={52} stroke="var(--ink-3)" strokeWidth={1.4} />
          <path d="M -196 56 A 32 32 0 0 0 -124 56 Z" fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
          <line x1={160} y1={0} x2={186} y2={52} stroke="var(--ink-3)" strokeWidth={1.4} />
          <line x1={160} y1={0} x2={134} y2={52} stroke="var(--ink-3)" strokeWidth={1.4} />
          <path d="M 124 56 A 32 32 0 0 0 196 56 Z" fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
          {/* WeightBlock — the frame+battery, on the left pan */}
          <rect x={-172} y={30} width={52} height={20} rx={4} fill="var(--ink-2)" opacity={0.6} />
          <rect x={-166} y={12} width={40} height={18} rx={4} fill="var(--danger)" opacity={0.5} stroke="var(--danger)" strokeWidth={1.2} />
        </g>
        <circle r={6} fill="var(--ink-2)" />
      </g>
      {/* the post */}
      <line x1={240} y1={108} x2={240} y2={166} stroke="var(--ink-2)" strokeWidth={3.4} />
      <path d="M 216 170 L 264 170 L 252 184 L 228 184 Z" fill="var(--ink-3)" opacity={0.8} />

      {/* ThrustGauge — the needle settles at double (right pan) */}
      <g transform="translate(338 210)">
        <line x1={-14} y1={0} x2={14} y2={0} stroke="var(--ink-3)" strokeWidth={1.4} />
        <line x1={0} y1={0} x2={0} y2={-26} stroke="var(--ink-3)" strokeWidth={1.4} />
        <g>
          {/* D-010: needle rewinds with the beam (0.7→1), seamless at restart */}
          <animateTransform attributeName="transform" type="rotate" values="-42 0 0;36 0 0;0 0 0;0 0 0;-42 0 0" keyTimes="0;0.2;0.4;0.7;1" dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={0} y1={0} x2={0} y2={-24} stroke="var(--net-green)" strokeWidth={2.6} strokeLinecap="round" />
        </g>
        <circle r={3.4} fill="var(--net-green)" />
      </g>
      <ALbl x={338} y={242} size={11} fill="var(--ink-3)">
        {labels.thrust}
      </ALbl>
      <ALbl x={142} y={216} size={11} fill="var(--ink-3)">
        {labels.weight}
      </ALbl>

      {/* the 2:1 verdict chip, glowing once the beam settles */}
      <AChip x={240} y={44} label="2:1" color="var(--net-amber)" fontSize={13} />
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  weight: string;
  thrust: string;
}

export const DR_PROPULSION_CHOICE_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الميزان يستقر على قاعدة الضعف: رفع يوازي ضعف الوزن", weight: "الوزن ≈ 2 كغ", thrust: "الرفع ≈ 4 كغ" },
  en: { title: "The balance settles on the doubling rule: thrust at twice the weight", weight: "weight ≈ 2 kg", thrust: "thrust ≈ 4 kg" },
};

export function DrPropulsionChoiceLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_PROPULSION_CHOICE_LOOP_LABELS.en : DR_PROPULSION_CHOICE_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrPropulsionChoiceLoopBase labels={l} />;
}
