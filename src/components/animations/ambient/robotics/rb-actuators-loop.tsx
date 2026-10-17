"use client";

/* ============================================================
   Rb-actuators ambient loop (480×270, pure SMIL, 12s)
   Three motor personalities breathing in thirds: the brushed
   drum spins flat-out through every third of the clock; the
   brushless rotor idles, spools up through its third (its
   speed arcs breathe with the spool via pulseAnim) and settles
   into a fast cruise — 720° ≡ 0° mod 360, so the seam wraps
   clean; the servo snaps to its commanded 90°, holds, then
   snaps back and rests before the seam. Every period tiles
   the 12s clock.
   ============================================================ */

import React from "react";
export { RB_ACTUATORS_LOOP_LABELS } from "./rb-actuators-loop-texts";
import { Amb, ALbl, Timed, pulseAnim } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { RB_ACTUATORS_LOOP_TEXTS, RB_ACTUATORS_LOOP_LABELS } from "./rb-actuators-loop-texts";

const DUR = 12;
const AMBER = "var(--net-amber)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

/* one motor per column, one spotlight wash per third (4s each) */
const COLS = [
  { x: 88, color: AMBER },
  { x: 240, color: CYAN },
  { x: 392, color: VIOLET },
];

/* brushless rotor: idle 0→40°, spool 40→400°, settled cruise 400→720°
   (720 ≡ 0 mod 360 — the seam wraps clean) */
const BL_VALUES = "0 240 148;40 240 148;400 240 148;720 240 148";
const BL_TIMES = "0;0.33;0.55;1";
const BL_ARC_STARTS = [0.36, 0.4, 0.44];

/* servo horn: snap 0.68→0.73, hold to 0.9, snap back by 0.95, rest */
const SERVO_VALUES = "0 392 148;0 392 148;90 392 148;90 392 148;0 392 148;0 392 148";
const SERVO_TIMES = "0;0.68;0.73;0.9;0.95;1";

/* brushless speed arcs: 22° segments on a r=30 fan off the right side */
function arcPath(aDeg: number): string {
  const a = (aDeg * Math.PI) / 180;
  const half = (11 * Math.PI) / 180;
  const pt = (t: number) => `${(240 + 30 * Math.cos(t)).toFixed(1)} ${(148 + 30 * Math.sin(t)).toFixed(1)}`;
  return `M ${pt(a - half)} A 30 30 0 0 1 ${pt(a + half)}`;
}

export function RbActuatorsLoop({ lang }: AmbientSceneProps) {
  const L = RB_ACTUATORS_LOOP_TEXTS[lang ?? "ar"];
  const names = [L.nameBrushed, L.nameBrushless, L.nameServo];
  const caps = [L.capBrushed, L.capBrushless, L.capServo];
  const snap = pulseAnim(0.72, 0.02, 0.16, 0.8);
  return (
    <Amb title={L.ariaTitle}>
      {/* the spotlight wash — one column per third */}
      {COLS.map((c, i) => (
        <Timed key={i} start={i / 3} end={(i + 1) / 3} dur={DUR}>
          <rect x={c.x - 54} y={96} width={108} height={126} rx={14} fill={c.color} opacity={0.06} />
        </Timed>
      ))}

      {/* the three motor names */}
      {COLS.map((c, i) => (
        <ALbl key={i} x={c.x} y={84} size={13} fill={c.color} weight={600}>
          {names[i]}
        </ALbl>
      ))}

      {/* 1 · brushed — commutator drum + cross spinning continuously (3s = 4 laps) */}
      <circle cx={88} cy={148} r={22} fill="var(--card)" stroke={INK3} strokeWidth={1.4} />
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 88 148" to="360 88 148" dur="3s" repeatCount="indefinite" />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const r = (a * Math.PI) / 180;
          return (
            <line
              key={a}
              x1={+(88 + 8 * Math.cos(r)).toFixed(2)}
              y1={+(148 + 8 * Math.sin(r)).toFixed(2)}
              x2={+(88 + 14 * Math.cos(r)).toFixed(2)}
              y2={+(148 + 14 * Math.sin(r)).toFixed(2)}
              stroke={INK3}
              strokeWidth={2}
              opacity={0.7}
            />
          );
        })}
        <line x1={74} y1={148} x2={102} y2={148} stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={88} y1={134} x2={88} y2={162} stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
      </g>
      <circle cx={88} cy={148} r={3} fill="var(--ink-2)" />
      {/* carbon brushes pressing the drum */}
      <rect x={60} y={142} width={6} height={12} rx={2} fill={AMBER} opacity={0.75} />
      <rect x={110} y={142} width={6} height={12} rx={2} fill={AMBER} opacity={0.75} />

      {/* 2 · brushless — stator ring + 2-lobe rotor: idle, spool, settle */}
      <circle cx={240} cy={148} r={22} fill="var(--card)" stroke={INK3} strokeWidth={1.4} />
      {[30, 90, 150, 210, 270, 330].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={+(240 + 15 * Math.cos(r)).toFixed(2)}
            y1={+(148 + 15 * Math.sin(r)).toFixed(2)}
            x2={+(240 + 21 * Math.cos(r)).toFixed(2)}
            y2={+(148 + 21 * Math.sin(r)).toFixed(2)}
            stroke={INK3}
            strokeWidth={2.5}
            opacity={0.6}
          />
        );
      })}
      <g>
        <animateTransform attributeName="transform" type="rotate" values={BL_VALUES} keyTimes={BL_TIMES} dur={`${DUR}s`} repeatCount="indefinite" />
        <line x1={230} y1={148} x2={250} y2={148} stroke={CYAN} strokeWidth={1.6} opacity={0.5} />
        <circle cx={250} cy={148} r={4} fill={CYAN} />
        <circle cx={230} cy={148} r={4} fill={CYAN} />
      </g>
      {/* speed arcs breathe: up with the spool, dim as it settles */}
      {BL_ARC_STARTS.map((s, i) => {
        const p = pulseAnim(s, 0.05, 0.5, 0.9);
        return (
          <path key={i} d={arcPath(-50 + i * 50)} fill="none" stroke={CYAN} strokeWidth={2} strokeLinecap="round" opacity={0}>
            <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
          </path>
        );
      })}

      {/* 3 · servo — box + horn: snap to the 90° tick, hold, snap back */}
      <rect x={368} y={128} width={48} height={42} rx={7} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
      {/* the horn-tip sweep guide (0°→90°) */}
      <path d="M 418 148 A 26 26 0 0 1 392 174" fill="none" stroke={INK3} strokeWidth={1.2} strokeDasharray="2 4" opacity={0.7} />
      <g>
        <animateTransform attributeName="transform" type="rotate" values={SERVO_VALUES} keyTimes={SERVO_TIMES} dur={`${DUR}s`} repeatCount="indefinite" />
        <line x1={392} y1={148} x2={418} y2={148} stroke={VIOLET} strokeWidth={2.6} strokeLinecap="round" />
        <circle cx={418} cy={148} r={2.6} fill={VIOLET} />
      </g>
      <circle cx={392} cy={148} r={4} fill={VIOLET} />
      {/* commanded-angle tick at 90° */}
      <line x1={388} y1={178} x2={396} y2={178} stroke={VIOLET} strokeWidth={1.6} />
      {/* snap flash on arrival */}
      <circle cx={392} cy={148} r={26} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0}>
        <animate attributeName="opacity" values={snap.values} keyTimes={snap.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
      </circle>

      {/* one caption per third, under its own motor */}
      {COLS.map((c, i) => (
        <Timed key={i} start={i / 3} end={(i + 1) / 3} dur={DUR}>
          <ALbl x={c.x} y={242} size={12} fill={c.color}>
            {caps[i]}
          </ALbl>
        </Timed>
      ))}
    </Amb>
  );
}
