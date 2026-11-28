"use client";

/* ============================================================
   Robotics module ambient — a 3-joint arm on a pedestal runs a
   real pick-and-place cycle: a part rides the conveyor in, the
   arm reaches down, the gripper closes on it, the arm swings
   over the top and drops the part into the bin.

   Geometry is solved, not eyeballed (No False Geometry):
   shoulder S = (240,150), L1 = 62, L2 = 54. The joint keyframes
   below are inverse-kinematics solutions for the wrist targets
     pick (150,174) · place (340,182) · park (240,40)
   and the wrist angle θ3 = 90 − θ1 − θ2 keeps the tool vertical.
   All three joints share keyTimes AND keySplines, so θ1+θ2+θ3
   stays 90° at every instant — the gripper never tilts.
   The tool-path trace is the same IK chain sampled per segment.
   Pure SMIL, zero JS per frame. Content stays above y = 222
   (the hero's caption bar covers the bottom strip).
   ============================================================ */

import React from "react";
import { Amb } from "./shared";

const DUR = "12s";
/* park → above pick → pick → (grip) → lift → park → above place → place → (release) → lift → park */
const KT = "0;0.14;0.22;0.3;0.38;0.48;0.58;0.66;0.74;0.82;1";
const EASE = "0.45 0 0.25 1";
const SPLINES = Array(10).fill(EASE).join(";");
const TH1 = "-107.2;-141.5;-161.2;-161.2;-134.3;-107.2;-28.2;-5.6;-5.6;-30.4;-107.2";
const TH2 = "37.1;-78.3;-73.4;-73.4;-79.9;37.1;61.1;50.4;50.4;60.9;37.1";
const TH3 = "160.1;309.8;324.6;324.6;304.2;160.1;57.1;45.2;45.2;59.5;160.1";
const TOOL_PATH =
  "M 240 58 L 211 57 L 183 67 L 161 86 L 147 111 L 143 139 L 150 164 L 150 192 L 150 166 L 152 154 L 147 130 " +
  "L 152 104 L 166 82 L 187 65 L 213 57 L 240 58 L 268 63 L 294 75 L 315 93 L 330 116 L 339 142 L 340 168 " +
  "L 340 200 L 342 176 L 340 164 L 338 138 L 329 114 L 313 92 L 292 74 L 267 63 L 240 58";

const ROB = "var(--mod-robotics)";

function Joint({ values }: { values: string }) {
  return (
    <animateTransform
      attributeName="transform"
      type="rotate"
      additive="sum"
      values={values}
      keyTimes={KT}
      calcMode="spline"
      keySplines={SPLINES}
      dur={DUR}
      repeatCount="indefinite"
    />
  );
}

/** discrete visibility window [on, off) — hard cut, the part is either there or not */
function Show({ on, off, children }: { on: number; off: number; children: React.ReactNode }) {
  const values = off >= 1 ? "0;1" : "0;1;0";
  const keyTimes = off >= 1 ? `0;${on}` : `0;${on};${off}`;
  return (
    <g opacity={0}>
      <animate attributeName="opacity" values={values} keyTimes={keyTimes} calcMode="discrete" dur={DUR} repeatCount="indefinite" />
      {children}
    </g>
  );
}

function Part({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={16} height={16} rx={2.5} fill={ROB} opacity={0.85} />
      <line x1={x + 3} y1={y + 5} x2={x + 13} y2={y + 5} stroke="var(--card)" strokeWidth={1.4} opacity={0.7} />
    </g>
  );
}

/* conveyor: the belt moves exactly the distance the part travels (112 u in 0–20 %),
   rollers turn 112 / r rad = 720° (r = 8.91) so the loop seam is invisible */
function Conveyor() {
  const roller = (cx: number) => (
    <g>
      <circle cx={cx} cy={208.9} r={8.91} fill="var(--card)" stroke={ROB} strokeWidth={1.6} />
      <g stroke={ROB} strokeWidth={1.2} opacity={0.7}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values={`0 ${cx} 208.9;720 ${cx} 208.9;720 ${cx} 208.9`}
          keyTimes="0;0.2;1"
          dur={DUR}
          repeatCount="indefinite"
        />
        <line x1={cx - 6} y1={208.9} x2={cx + 6} y2={208.9} />
        <line x1={cx} y1={202.9} x2={cx} y2={214.9} />
      </g>
    </g>
  );
  return (
    <g>
      <path d="M 34 200 H 190 A 8.91 8.91 0 0 1 190 217.8 H 34 A 8.91 8.91 0 0 1 34 200 Z" fill="var(--card)" stroke={ROB} strokeWidth={1.6} />
      <line x1={34} y1={200} x2={190} y2={200} stroke={ROB} strokeWidth={1.2} strokeDasharray="6 8" opacity={0.55}>
        <animate attributeName="stroke-dashoffset" values="0;-112;-112" keyTimes="0;0.2;1" dur={DUR} repeatCount="indefinite" />
      </line>
      {roller(34)}
      {roller(190)}
    </g>
  );
}

function Bin() {
  return (
    <path d="M 306 172 V 208 Q 306 212 310 212 H 370 Q 374 212 374 208 V 172" fill="none" stroke={ROB} strokeWidth={2} strokeLinecap="round" />
  );
}

function RoboticsAmbientScene({ title }: { title: string }) {
  return (
    <Amb title={title}>
      {/* floor + reach envelope (circle of radius L1+L2 about the shoulder) */}
      <line x1={20} y1={222} x2={460} y2={222} stroke="var(--ink-3)" strokeWidth={1} opacity={0.35} />
      <path d="M 149 222 A 116 116 0 1 1 331 222" fill="none" stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="2 6" opacity={0.45} />
      {/* fingertip trajectory — the same IK chain, sampled */}
      <path d={TOOL_PATH} fill="none" stroke={ROB} strokeWidth={1.2} strokeDasharray="3 5" opacity={0.3} />

      <Conveyor />
      <Bin />

      {/* incoming part: rides the belt 0 → 20 %, lifted away at 26 % */}
      <Show on={0.001} off={0.26}>
        <g>
          <animateTransform attributeName="transform" type="translate" values="-112 0;0 0;0 0;-112 0" keyTimes="0;0.2;0.99;1" dur={DUR} repeatCount="indefinite" />
          <Part x={142} y={184} />
        </g>
      </Show>
      {/* placed part: lands in the bin at 70 %, cleared before the next cycle */}
      <Show on={0.7} off={0.97}>
        <Part x={332} y={192} />
      </Show>

      {/* pedestal */}
      <rect x={230} y={150} width={20} height={64} rx={4} fill="var(--card)" stroke={ROB} strokeWidth={1.8} />
      <rect x={212} y={214} width={56} height={8} rx={3} fill="var(--card)" stroke={ROB} strokeWidth={1.8} />

      {/* the arm — nested rotations = forward kinematics */}
      <g transform="translate(240 150)">
        <Joint values={TH1} />
        <rect x={-7} y={-7} width={76} height={14} rx={7} fill="var(--card)" stroke={ROB} strokeWidth={1.8} />
        <g transform="translate(62 0)">
          <Joint values={TH2} />
          <rect x={-5.5} y={-5.5} width={65} height={11} rx={5.5} fill="var(--card)" stroke={ROB} strokeWidth={1.8} />
          <g transform="translate(54 0)">
            <Joint values={TH3} />
            {/* tool frame: local +x points straight down */}
            <rect x={2} y={-11} width={7} height={22} rx={2} fill="var(--card)" stroke={ROB} strokeWidth={1.6} />
            {[-1, 1].map((side) => (
              <g key={side}>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values={`0 ${side * 4};0 ${side * 4};0 0;0 0;0 ${side * 4};0 ${side * 4}`}
                  keyTimes="0;0.22;0.26;0.66;0.7;1"
                  dur={DUR}
                  repeatCount="indefinite"
                />
                <rect x={9} y={side > 0 ? 8 : -11} width={12} height={3} rx={1.2} fill={ROB} />
              </g>
            ))}
            <Show on={0.26} off={0.7}>
              <g transform="rotate(-90 18 0)">
                <Part x={10} y={-8} />
              </g>
            </Show>
            <circle cx={0} cy={0} r={4.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.4} />
          </g>
          <circle cx={0} cy={0} r={5.5} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.4} />
        </g>
      </g>
      <circle cx={240} cy={150} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
    </Amb>
  );
}

export { RoboticsAmbientScene };
