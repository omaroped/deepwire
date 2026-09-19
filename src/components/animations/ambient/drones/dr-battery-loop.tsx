"use client";

/* ============================================================
   DR-BATTERY ambient loop (480×270, pure SMIL, 12s)
   The battery breathing: cells fill in sequence, the three
   rating chips (mAh · C · S) glow in turn, and the capacity-
   weight seesaw reminds that every mAh drags grams.
   Named elements:
   - PackCells: the LiPo cells filling one by one
   - RatingChips: mAh, C and S pulsing in order
   - SeesawLine: capacity up, weight up
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrBatteryLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* PackCells — six cells filling in sequence */}
      <g transform="translate(240 92)">
        <rect x={-128} y={-26} width={256} height={52} rx={9} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={2} />
        <rect x={128} y={-7} width={9} height={14} rx={2} fill="var(--mod-drones)" />
        {Array.from({ length: 6 }, (_, i) => {
          const cx = -112 + i * 40;
          const t0 = 0.04 + i * 0.075;
          const t1 = t0 + 0.06;
          const t2 = Math.min(0.97, t1 + 0.05);
          return (
            <g key={i}>
              <rect x={cx} y={-18} width={30} height={36} rx={5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} />
              <rect x={cx} y={-18} width={30} height={36} rx={5} fill="var(--net-green)">
                <animate attributeName="opacity" values={`0;0;${0.5};0;0`} keyTimes={`0;${t0};${t1};${t2};1`} dur={`${DUR}s`} repeatCount="indefinite" />
              </rect>
              <ALbl x={cx + 15} y={0.5} size={10} fill="var(--ink-3)">
                {"3.7"}
              </ALbl>
              {i < 5 ? <line x1={cx + 30} y1={0} x2={cx + 40} y2={0} stroke="var(--ink-2)" strokeWidth={1.8} /> : null}
            </g>
          );
        })}
      </g>
      <ALbl x={240} y={140} size={11} fill="var(--ink-3)">
        {labels.series}
      </ALbl>

      {/* RatingChips — mAh, C, S pulsing in order */}
      {[
        { x: 120, name: "mAh", label: labels.mah, t0: 0.06 },
        { x: 240, name: "C", label: labels.c, t0: 0.38 },
        { x: 360, name: "S", label: labels.s, t0: 0.7 },
      ].map((r) => {
        const t1 = r.t0 + 0.16;
        return (
          <g key={r.name}>
            <rect x={r.x - 48} y={168} width={96} height={28} rx={14} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.4} />
            <rect x={r.x - 48} y={168} width={96} height={28} rx={14} fill="var(--mod-drones)">
              <animate attributeName="opacity" values={`0;0;0.3;0;0`} keyTimes={`0;${r.t0};${t1};${Math.min(0.98, t1 + 0.08)};1`} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <ALbl x={r.x} y={182.5} size={11.5} fill="var(--mod-drones-text)">
              {r.label}
            </ALbl>
          </g>
        );
      })}

      {/* SeesawLine — capacity rises, weight follows */}
      <g transform="translate(240 228)">
        <line x1={-90} y1={0} x2={90} y2={0} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.5} strokeDasharray="3 5" />
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0 0 0;-9 0 0;0 0 0" keyTimes="0;0.5;1" dur={`${DUR / 2}s`} repeatCount="indefinite" />
          <line x1={-64} y1={-6} x2={64} y2={-6} stroke="var(--ink-2)" strokeWidth={2.6} strokeLinecap="round" />
          <rect x={-84} y={-22} width={40} height={16} rx={4} fill="var(--net-green)" opacity={0.4} stroke="var(--net-green)" strokeWidth={1.2} />
          <rect x={44} y={-22} width={40} height={16} rx={4} fill="var(--danger)" opacity={0.4} stroke="var(--danger)" strokeWidth={1.2} />
        </g>
        <circle r={4.5} fill="var(--ink-2)" />
      </g>
      <ALbl x={128} y={254} size={10.5} fill="var(--net-green)">
        {labels.capacity}
      </ALbl>
      <ALbl x={352} y={254} size={10.5} fill="var(--danger)">
        {labels.weight}
      </ALbl>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  series: string;
  mah: string;
  c: string;
  s: string;
  capacity: string;
  weight: string;
}

export const DR_BATTERY_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "خلايا البطارية تمتلئ وتتنفس بطاقاتها والسعة تجاذب الوزن", series: "توالي · كل خلية 3.7 فولت", mah: "السعة mAh", c: "التفريغ C", s: "الخلايا S", capacity: "سعة أعلى", weight: "وزن أعلى" },
  en: { title: "Battery cells fill in sequence as capacity and weight pull against each other", series: "series · 3.7 V each", mah: "capacity mAh", c: "discharge C", s: "cells S", capacity: "more capacity", weight: "more weight" },
};

export function DrBatteryLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_BATTERY_LOOP_LABELS.en : DR_BATTERY_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrBatteryLoopBase labels={l} />;
}
