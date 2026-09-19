"use client";

/* ============================================================
   DR-FLIGHT-CONTROLLER ambient loop (480×270, pure SMIL, 12s)
   SensorHalo — the brain's sensing web: the FC core pulses at
   the center while six sensor chips ride a slowly turning
   orbit, each flashing as its reading streams in. Named
   elements:
   - FcCore: the pulsing flight-controller heart
   - OrbitRing: the dashed sensor orbit with its riding dot
   - SensorChips: GYRO / ACCEL / BARO / MAG / GPS / ASPD pulsing
     in sequence, one per sixth of the cycle
   ============================================================ */

import React from "react";
import { Amb, ALbl, GlowNode, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const SENSORS = ["GYRO", "ACCEL", "BARO", "MAG", "GPS", "ASPD"];

function DrFlightControllerLoopBase({ labels }: { labels: Record<string, string> }) {
  const r = 78;
  const cx = 240;
  const cy = 135;
  const chips = SENSORS.map((name, i) => {
    const a = (i * 60 - 90) * (Math.PI / 180);
    return { name, x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
  return (
    <Amb title={labels.title}>
      {/* OrbitRing — the dashed orbit, dashes travelling */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--mod-drones)" strokeWidth={1.2} strokeDasharray="5 9" opacity={0.55}>
        <animate attributeName="stroke-dashoffset" values="0;-42" dur="6s" repeatCount="indefinite" />
      </circle>
      {/* the riding dot circles the orbit once per cycle */}
      <circle r={3.4} fill="var(--net-amber)">
        <animateMotion dur={`${DUR}s`} repeatCount="indefinite" path="M 318 135 A 78 78 0 1 1 162 135 A 78 78 0 1 1 318 135" />
      </circle>

      {/* reading threads stream toward the core (under the chips) */}
      {chips.map((c) => (
        <line key={`t-${c.name}`} x1={c.x} y1={c.y} x2={cx} y2={cy} stroke="var(--net-cyan)" strokeWidth={1} opacity={0.28} />
      ))}

      {/* FcCore — the pulsing heart */}
      <GlowNode x={cx} y={cy} r={9} color="var(--mod-drones)" dur={3.2} />
      <rect x={cx - 30} y={cy - 17} width={60} height={34} rx={8} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.6} />
      <ALbl x={cx} y={cy} size={13} fill="var(--mod-drones-text)" weight={700}>
        FC
      </ALbl>

      {/* SensorChips — one sensor flashes per sixth */}
      {chips.map((c, i) => {
        const pulse = pulseAnim(i / 6, 0.03, 0.09, 0.5, 0.06);
        return (
          <g key={c.name}>
            <rect x={c.x - 27} y={c.y - 11} width={54} height={22} rx={11} fill="var(--net-cyan)">
              <animate attributeName="opacity" values={pulse.values} keyTimes={pulse.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <rect x={c.x - 27} y={c.y - 11} width={54} height={22} rx={11} fill="var(--card)" stroke="var(--net-cyan)" strokeWidth={1.2} />
            <ALbl x={c.x} y={c.y} size={11} fill="var(--net-cyan)">
              {c.name}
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

export const DR_FLIGHT_CONTROLLER_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "حساسات تدور في مدارها حول عقل الطائرة وتنبض بقراءاتها نحوه" },
  en: { title: "Sensors ride their orbit around the flight controller, pulsing readings inward" },
};

export function DrFlightControllerLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_FLIGHT_CONTROLLER_LOOP_LABELS.en : DR_FLIGHT_CONTROLLER_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrFlightControllerLoopBase labels={l} />;
}
