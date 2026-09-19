"use client";

/* ============================================================
   DR-SKY-CONDITIONS ambient loop (480×270, pure SMIL, 12s)
   The sky as a material: the sun heats, the air's density
   columns breathe, and the wing's lift follows — thin air,
   weak lift. Named elements:
   - SunGlyph: the pulsing heat source
   - DensityColumns: air columns contracting and expanding
   - LiftArrows: the wing's lift shrinking with the density
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrSkyConditionsLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* SunGlyph — the heat source, breathing */}
      <g transform="translate(64 64)">
        <circle r={16} fill="var(--net-amber)" opacity={0.85}>
          <animate attributeName="r" values="14;18;14" keyTimes="0;0.5;1" dur="4s" repeatCount="indefinite" />
        </circle>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1={0} y1={0} x2={0} y2={0} stroke="var(--net-amber)" strokeWidth={1.6} strokeLinecap="round" transform={`rotate(${a}) translate(0 -24)`}>
            <animate attributeName="y2" values="4;10;4" keyTimes="0;0.5;1" dur="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0.3;0.7" keyTimes="0;0.5;1" dur="4s" repeatCount="indefinite" />
          </line>
        ))}
      </g>
      <ALbl x={64} y={100} size={11} fill="var(--ink-3)">
        {labels.heat}
      </ALbl>

      {/* DensityColumns — the air itself, denser ↔ thinner */}
      <g>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const x = 150 + i * 24;
          const delay = (i % 3) * 0.12;
          return (
            <g key={i}>
              <rect x={x - 7} y={140} width={14} height={70} rx={7} fill="var(--net-cyan)" opacity={0.22}>
                <animate attributeName="height" values="70;36;70" keyTimes="0;0.5;1" dur={`${DUR}s`} begin={`${delay}s`} repeatCount="indefinite" />
                <animate attributeName="y" values="140;174;140" keyTimes="0;0.5;1" dur={`${DUR}s`} begin={`${delay}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.22;0.08;0.22" keyTimes="0;0.5;1" dur={`${DUR}s`} begin={`${delay}s`} repeatCount="indefinite" />
              </rect>
            </g>
          );
        })}
        <ALbl x={246} y={232} size={11} fill="var(--ink-3)">
          {labels.density}
        </ALbl>
      </g>

      {/* the wing riding the air */}
      <g transform="translate(300 120)">
        <path d="M -56 10 C -42 -6 10 -12 44 -8 C 52 -6 56 -2 58 4 C 48 8 36 10 8 12 L -30 14 C -44 12 -52 12 -56 10 Z" fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.8} />
        {/* LiftArrows — the lift breathing with the density */}
        <g>
          <line x1={-16} y1={-10} x2={-16} y2={-40} stroke="var(--net-green)" strokeWidth={2.6} strokeLinecap="round">
            <animate attributeName="y2" values="-40;-18;-40" keyTimes="0;0.5;1" dur={`${DUR}s`} repeatCount="indefinite" />
          </line>
          <path d="M -16 -44 L -21 -33 L -11 -33 Z" fill="var(--net-green)">
            <animate attributeName="opacity" values="1;0.25;1" keyTimes="0;0.5;1" dur={`${DUR}s`} repeatCount="indefinite" />
            <animate attributeName="transform" type="translate" values="0 0; 0 22; 0 0" keyTimes="0;0.5;1" dur={`${DUR}s`} repeatCount="indefinite" />
          </path>
        </g>
        <g>
          <line x1={22} y1={-8} x2={22} y2={-34} stroke="var(--net-green)" strokeWidth={2.6} strokeLinecap="round">
            <animate attributeName="y2" values="-34;-14;-34" keyTimes="0;0.5;1" dur={`${DUR}s`} repeatCount="indefinite" />
          </line>
          <path d="M 22 -38 L 17 -27 L 27 -27 Z" fill="var(--net-green)">
            <animate attributeName="opacity" values="1;0.25;1" keyTimes="0;0.5;1" dur={`${DUR}s`} repeatCount="indefinite" />
            <animate attributeName="transform" type="translate" values="0 0; 0 20; 0 0" keyTimes="0;0.5;1" dur={`${DUR}s`} repeatCount="indefinite" />
          </path>
        </g>
      </g>

      {/* the verdict chip — thin air, weak lift */}
      <Timed start={0.5} end={0.62} dur={DUR}>
        <AChip x={300} y={216} label={labels.thin} color="var(--danger)" fontSize={11.5} />
      </Timed>
      <Timed start={0.02} end={0.14} dur={DUR}>
        <AChip x={300} y={216} label={labels.dense} color="var(--net-green)" fontSize={11.5} />
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  heat: string;
  density: string;
  thin: string;
  dense: string;
}

export const DR_SKY_CONDITIONS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الشمس تسخّن فتتنفّس كثافة الهواء ويتبعها رفع الجناح", heat: "حرارة", density: "الكثافة", thin: "هواء خفيف — رفع أضعف", dense: "هواء كثيف — رفع أقوى" },
  en: { title: "The sun heats, the air's density breathes, and the wing's lift follows", heat: "heat", density: "density", thin: "thin air — weaker lift", dense: "dense air — stronger lift" },
};

export function DrSkyConditionsLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_SKY_CONDITIONS_LOOP_LABELS.en : DR_SKY_CONDITIONS_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrSkyConditionsLoopBase labels={l} />;
}
