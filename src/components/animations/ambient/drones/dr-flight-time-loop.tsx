"use client";

/* ============================================================
   DR-FLIGHT-TIME ambient loop (480×270, pure SMIL, 12s)
   Named elements (semantic-motion law):
   - FlightClock: the sweep of minutes across the cycle
   - FuelBar: the battery capacity draining in real time
   - SafeHalf: the guaranteed half of the bar, always lit
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrFlightTimeLoopBase({ labels }: { labels: Record<string, string> }) {
  /* FuelBar drains across the full cycle */
  const barW = 320;
  return (
    <Amb title={labels.title}>
      <AChip x={240} y={36} label="10000 mAh · 21 A" color="var(--mod-drones)" fontSize={13} />

      {/* FlightClock — the minute sweep */}
      <g transform="translate(240 110)">
        <circle r={34} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={0} y1={0} x2={0} y2={-26} stroke="var(--mod-drones)" strokeWidth={2.6} strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" values="0;360" keyTimes="0;1" dur={`${DUR}s`} repeatCount="indefinite" />
        </line>
        <circle r={3} fill="var(--mod-drones)" />
        <ALbl x={0} y={52} size={12} fill="var(--ink-3)">
          {labels.clock}
        </ALbl>
      </g>

      {/* FuelBar — drains 100% → 0% across the cycle */}
      <g>
        <rect x={80} y={196} width={barW} height={22} rx={11} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
        <rect x={80} y={196} width={barW} height={22} rx={11} fill="var(--mod-drones)" opacity={0.8}>
          <animate attributeName="width" values={`${barW};0`} keyTimes="0;1" dur={`${DUR}s`} repeatCount="indefinite" />
        </rect>
        {/* SafeHalf — the guaranteed first half */}
        <rect x={80} y={196} width={barW / 2} height={22} rx={11} fill="none" stroke="var(--net-amber)" strokeWidth={1.8} />
        <ALbl x={80 + barW / 4} y={232} size={12} fill="var(--net-amber)">
          {labels.safe}
        </ALbl>
        <ALbl x={80 + (barW * 3) / 4} y={232} size={12} fill="var(--ink-3)">
          {labels.margin}
        </ALbl>
      </g>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  clock: string;
  safe: string;
  margin: string;
}

export const DR_FLIGHT_TIME_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "بطارية تفرغ وعقرب دقائق يدور", clock: "دقائق", safe: "النصف المضمون", margin: "هامش" },
  en: { title: "A battery draining under a turning minute hand", clock: "minutes", safe: "guaranteed half", margin: "margin" },
};

export function DrFlightTimeLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_FLIGHT_TIME_LOOP_LABELS.en : DR_FLIGHT_TIME_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrFlightTimeLoopBase labels={l} />;
}
