"use client";

/* ============================================================
   DR-ANATOMY ambient loop (480×270, pure SMIL, 12s)
   The five systems of the aircraft lighting around the airframe
   one after another — the anatomy card as a living schematic.
   Named elements:
   - AirframeGlyph: the quad silhouette at the center
   - SystemRing: the five system chips glowing in turn
   - SpokeLines: the callout lines from airframe to each system
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrAnatomyLoopBase({ labels }: { labels: Record<string, string> }) {
  /* SystemRing — five systems, each lit for a fifth of the cycle */
  const systems: Array<{ x: number; y: number; name: string }> = [
    { x: 96, y: 64, name: labels.frame },
    { x: 344, y: 64, name: labels.prop },
    { x: 384, y: 216, name: labels.power },
    { x: 240, y: 240, name: labels.control },
    { x: 96, y: 216, name: labels.comms },
  ];
  return (
    <Amb title={labels.title}>
      {/* SpokeLines — callouts from the airframe to every system */}
      {systems.map((s) => (
        <line key={s.name} x1={240} y1={140} x2={s.x} y2={s.y} stroke="var(--ink-3)" strokeWidth={1} opacity={0.45} strokeDasharray="2 5" />
      ))}

      {/* AirframeGlyph — the quad silhouette, center of the sheet */}
      <g transform="translate(240 140)">
        {[-1, 1].map((sx) =>
          [-1, 1].map((sy) => (
            <line key={`a${sx}${sy}`} x1={0} y1={0} x2={sx * 26} y2={sy * 26} stroke="var(--mod-drones)" strokeWidth={2.6} strokeLinecap="round" opacity={0.55} />
          ))
        )}
        <rect x={-10} y={-10} width={20} height={20} rx={5} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.6} />
        {[-1, 1].map((sx) =>
          [-1, 1].map((sy) => (
            <g key={`r${sx}${sy}`} transform={`translate(${sx * 26} ${sy * 26})`}>
              <circle r={13} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.2} />
              <g>
                <animateTransform attributeName="transform" type="rotate" values={`0;${sx * sy * 360}`} keyTimes="0;1" dur="2s" repeatCount="indefinite" />
                <line x1={-9} y1={0} x2={9} y2={0} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" opacity={0.85} />
              </g>
            </g>
          ))
        )}
      </g>

      {/* SystemRing — the five chips glow in sequence */}
      {systems.map((s, i) => {
        const t0 = Math.max(0.012, i * 0.19);
        const t1 = Math.min(0.98, t0 + 0.11);
        const t2 = Math.min(1, t1 + 0.08);
        return (
          <g key={s.name}>
            <rect x={s.x - 46} y={s.y - 14} width={92} height={28} rx={14} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.3} className={`anatomy-chip-${i}`} />
            <rect x={s.x - 46} y={s.y - 14} width={92} height={28} rx={14} fill="var(--mod-drones)" className={`anatomy-glow-${i}`}>
              <animate attributeName="opacity" values="0;0;0.35;0;0" keyTimes={`0;${t0};${t1};${t2};1`} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <ALbl x={s.x} y={s.y + 0.5} size={11.5} fill="var(--mod-drones-text)">
              {s.name}
            </ALbl>
          </g>
        );
      })}

      {/* the whole-aircraft verdict breathes in the final fifth */}
      <Timed start={0.84} end={1} dur={DUR}>
        <AChip x={240} y={52} label={labels.whole} color="var(--net-green)" fontSize={12} />
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  frame: string;
  prop: string;
  power: string;
  control: string;
  comms: string;
  whole: string;
}

export const DR_ANATOMY_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "أنظمة الطائرة الخمسة تضيء حول هيكلها واحدًا واحدًا", frame: "الهيكل", prop: "الدفع", power: "الطاقة", control: "التحكم", comms: "الاتصال", whole: "الطائرة كاملة" },
  en: { title: "The five aircraft systems lighting around the airframe, one by one", frame: "Frame", prop: "Propulsion", power: "Power", control: "Control", comms: "Comms", whole: "The whole aircraft" },
};

export function DrAnatomyLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_ANATOMY_LOOP_LABELS.en : DR_ANATOMY_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrAnatomyLoopBase labels={l} />;
}
