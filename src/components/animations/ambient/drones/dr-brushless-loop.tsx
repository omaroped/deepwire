"use client";

/* ============================================================
   DR-BRUSHLESS ambient loop (480×270, pure SMIL, 12s)
   The brushless heart: stator coils firing in A-B-C sequence
   while the rotor ring of magnets spins — no contact, ever.
   Named elements:
   - StatorCoils: six coils firing in three phase groups
   - RotorMagnets: the magnet ring spinning around them
   - PhaseWires: the three wires pulsing in order
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrBrushlessLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* the motor, open: center of the loop */}
      <g transform="translate(240 132)">
        {/* RotorMagnets — the outer bell spinning with its magnets */}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0;720" keyTimes="0;1" dur={`${DUR}s`} repeatCount="indefinite" />
          <circle r={52} fill="none" stroke="var(--mod-drones)" strokeWidth={2} opacity={0.8} />
          {[0, 90, 180, 270].map((a) => (
            <path key={a} d="M 42 0 A 42 42 0 0 1 30 30" fill="none" stroke="var(--net-amber)" strokeWidth={5} opacity={0.7} transform={`rotate(${a})`} />
          ))}
        </g>

        {/* StatorCoils — six windings firing in A/B/C groups */}
        {[0, 60, 120, 180, 240, 300].map((a, i) => {
          /* coils at 0/180 = phase A, 60/240 = B, 120/300 = C */
          const phase = i % 3;
          const t0 = 0.04 + phase * 0.32;
          const t1 = t0 + 0.16;
          return (
            <g key={a} transform={`rotate(${a})`}>
              <line x1={14} y1={0} x2={36} y2={0} stroke="var(--danger)" strokeWidth={5} strokeLinecap="round" opacity={0.35}>
                <animate attributeName="opacity" values="0.35;1;0.35;0.35" keyTimes={`0;${t0};${t1};1`} dur={`${DUR}s`} repeatCount="indefinite" />
              </line>
            </g>
          );
        })}
        <circle r={14} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.4} />
        <circle r={4} fill="var(--mod-drones)" />
      </g>

      {/* PhaseWires — the three wires pulsing in sequence */}
      {[
        { d: "M 240 186 C 200 206 170 214 140 220", name: "A", color: "var(--net-amber)" },
        { d: "M 240 186 C 240 212 240 216 240 222", name: "B", color: "var(--net-green)" },
        { d: "M 240 186 C 280 206 310 214 340 220", name: "C", color: "var(--net-violet)" },
      ].map((w, i) => {
        const t0 = 0.05 + i * 0.31;
        const t1 = t0 + 0.15;
        return (
          <g key={w.name}>
            {/* S088: stable class lets the contract pin the commutation sequence A→B→C */}
            <path d={w.d} fill="none" stroke={w.color} strokeWidth={2} className={`phase-wire-${w.name}`}>
              <animate attributeName="opacity" values="0.3;1;0.3;0.3" keyTimes={`0;${t0};${t1};1`} dur={`${DUR}s`} repeatCount="indefinite" />
            </path>
            <ALbl x={i === 0 ? 132 : i === 1 ? 240 : 348} y={238} size={12} weight={700} fill={w.color}>
              {w.name}
            </ALbl>
          </g>
        );
      })}

      {/* the no-contact verdict */}
      <AChip x={240} y={44} label={labels.noContact} color="var(--net-green)" fontSize={11.5} />
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  noContact: string;
}

export const DR_BRUSHLESS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "ملفات الستاتور تشتعل A ثم B ثم C والمغناطيسات تدور بلا تلامس", noContact: "بلا تلامس" },
  en: { title: "Stator coils fire A then B then C as the magnets spin without contact", noContact: "no contact" },
};

export function DrBrushlessLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_BRUSHLESS_LOOP_LABELS.en : DR_BRUSHLESS_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrBrushlessLoopBase labels={l} />;
}
