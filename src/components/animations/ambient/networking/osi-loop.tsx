"use client";

/* ============================================================
   M38 — OSI ambient loop (480×270, pure SMIL, 12s)
   The elevator: a data block descends the sender tower floor
   by floor, crosses the wire as a fully wrapped frame, then
   climbs the receiver tower. Each floor pulses EXACTLY when
   the dot passes it — floor k's center sits at fraction
   (k·27+12)/186 of the descent path, so its pulse phase is
   computed from that exact geometry (causal, not decorative).
   Phase map: descend 0.02–0.40 · cross 0.40–0.56 ·
   climb 0.58–0.96.
   ============================================================ */

import React from "react";
import { Amb, ALbl, PhaseDot, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

/* two mini towers */
const FLOORS = 7;
const FH = 24;
const FG = 3;
const T_TOP = 40;
const T_H = FLOORS * FH + (FLOORS - 1) * FG; /* 186 */
const LX = 120; /* left tower center x */
const RX = 360; /* right tower center x */
const WIRE_Y = 238;

/* descent window */
const D_START = 0.02;
const D_END = 0.4;
/* crossing window */
const C_START = 0.42;
const C_END = 0.56;
/* climb window */
const U_START = 0.58;
const U_END = 0.96;

const COLORS = [
  "var(--net-violet)",
  "var(--net-pink)",
  "var(--net-cyan)",
  "var(--net-green)",
  "var(--net-amber)",
  "var(--mod-networking)",
  "var(--ink-2)",
];

export function OsiLoop(_: AmbientSceneProps) {
  /* floor i (0 = L7 top) center y */
  const floorCY = (i: number) => T_TOP + i * (FH + FG) + FH / 2;
  const descentFrac = (i: number) => (floorCY(i) - (T_TOP + 10)) / (T_H - 20);
  return (
    <Amb title="حزمة تنزل برج المرسل طابقًا طابقًا، تعبر السلك، وتصعد برج المستقبل">
      {/* the two towers */}
      {Array.from({ length: FLOORS }).map((_, i) => (
        <g key={i}>
          <rect x={LX - 26} y={T_TOP + i * (FH + FG)} width={52} height={FH} rx={5} fill="var(--card)" stroke={COLORS[i]} strokeWidth={1.2} />
          <ALbl x={LX} y={floorCY(i)} size={11} weight={700} fill={COLORS[i]}>
            {`${7 - i}`}
          </ALbl>
          <rect x={RX - 26} y={T_TOP + i * (FH + FG)} width={52} height={FH} rx={5} fill="var(--card)" stroke={COLORS[i]} strokeWidth={1.2} />
          <ALbl x={RX} y={floorCY(i)} size={11} weight={700} fill={COLORS[i]}>
            {`${7 - i}`}
          </ALbl>
        </g>
      ))}
      <ALbl x={LX} y={26} size={10.5} fill="var(--ink-2)">
        L7
      </ALbl>
      <ALbl x={RX} y={26} size={10.5} fill="var(--ink-2)">
        L7
      </ALbl>

      {/* the wire */}
      <line x1={LX + 30} y1={WIRE_Y} x2={RX - 30} y2={WIRE_Y} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.5} />
      <ALbl x={240} y={WIRE_Y + 16} size={10.5} fill="var(--ink-2)">
        L1 · wire
      </ALbl>

      {/* causal floor pulses — dot passes floor i at the exact fraction */}
      {Array.from({ length: FLOORS }).map((_, i) => {
        const phase = D_START + descentFrac(i) * (D_END - D_START);
        const glow = pulseAnim(Math.min(phase, D_END - 0.02), 0.015, 0.05, 0.9);
        return (
          <g key={`p-${i}`}>
            <rect x={LX - 26} y={T_TOP + i * (FH + FG)} width={52} height={FH} rx={5} fill="none" stroke={COLORS[i]} strokeWidth={2}>
              <animate attributeName="opacity" values={glow.values} keyTimes={glow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
            <rect x={RX - 26} y={T_TOP + i * (FH + FG)} width={52} height={FH} rx={5} fill="none" stroke={COLORS[i]} strokeWidth={2}>
              <animate attributeName="opacity" values={glow.values} keyTimes={glow.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </rect>
          </g>
        );
      })}

      {/* the descent (sender) */}
      <PhaseDot
        path={`M ${LX} ${T_TOP + 10} L ${LX} ${T_TOP + T_H - 10}`}
        start={D_START}
        travel={D_END - D_START}
        dur={DUR}
        color="var(--net-violet)"
        r={4.5}
      />
      {/* the crossing */}
      <PhaseDot path={`M ${LX + 30} ${WIRE_Y} L ${RX - 30} ${WIRE_Y}`} start={C_START} travel={C_END - C_START} dur={DUR} color="var(--net-amber)" r={5} />
      {/* the climb (receiver) */}
      <PhaseDot
        path={`M ${RX} ${T_TOP + T_H - 10} L ${RX} ${T_TOP + 10}`}
        start={U_START}
        travel={U_END - U_START}
        dur={DUR}
        color="var(--net-green)"
        r={4.5}
      />

      {/* connector elbows */}
      <path d={`M ${LX} ${T_TOP + T_H - 10} C ${LX} ${WIRE_Y} ${LX + 10} ${WIRE_Y} ${LX + 30} ${WIRE_Y}`} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
      <path d={`M ${RX - 30} ${WIRE_Y} C ${RX - 10} ${WIRE_Y} ${RX} ${WIRE_Y} ${RX} ${T_TOP + T_H - 10}`} fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
    </Amb>
  );
}

export const OSI_LOOP_LABELS = {
  ar: "حزمة البيانات تنزل أبراج OSI سبع طبقات وتصعدها، وكل طابق يضيء لحظة مرورها به",
  en: "A data block descends and climbs the seven OSI floors, each floor flashing as it passes",
};
