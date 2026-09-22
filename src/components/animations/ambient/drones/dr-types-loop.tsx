"use client";

/* ============================================================
   DR-TYPES ambient loop (480×270, pure SMIL, 12s)
   The drone family album cycling: multirotor hovers, the
   fixed-wing glides on its lift, and the VTOL transforms from
   one into the other. Named elements:
   - MultiRotor: the hovering quad with breathing lift arrows
   - FixedWing: the gliding wing with its lift arrows
   - VtolShift: the craft morphing rotor-flight into wing-flight
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DrTypesLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* MultiRotor — first third: hovering quad, lift arrows breathing */}
      <Timed start={0} end={0.33} dur={DUR}>
        <g transform="translate(240 128)">
          {[-1, 1].map((sx) =>
            [-1, 1].map((sy) => (
              <line key={`a${sx}${sy}`} x1={0} y1={0} x2={sx * 24} y2={sy * 24} stroke="var(--mod-drones)" strokeWidth={2.4} strokeLinecap="round" opacity={0.55} />
            ))
          )}
          <rect x={-9} y={-9} width={18} height={18} rx={4} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.4} />
          {[-1, 1].map((sx) =>
            [-1, 1].map((sy) => (
              <g key={`r${sx}${sy}`} transform={`translate(${sx * 24} ${sy * 24})`}>
                <circle r={12} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.2} />
                <g>
                  {/* W3-B: rotor spin 1.8s→2s — tiles the 12s loop (×6; 1.8 left LCM=252) */}
                  <animateTransform attributeName="transform" type="rotate" values={`0;${sx * sy * 360}`} keyTimes="0;1" dur="2s" repeatCount="indefinite" />
                  <line x1={-8} y1={0} x2={8} y2={0} stroke="var(--mod-drones)" strokeWidth={1.7} strokeLinecap="round" opacity={0.85} />
                </g>
              </g>
            ))
          )}
        </g>
        {/* hovering: the quad gently bobs */}
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 -6; 0 0" keyTimes="0;0.5;1" dur="2.4s" repeatCount="indefinite" />
          <line x1={210} y1={180} x2={210} y2={164} stroke="var(--net-green)" strokeWidth={2.4} strokeLinecap="round" />
          <path d="M 210 158 L 206 166 L 214 166 Z" fill="var(--net-green)" />
          <line x1={270} y1={180} x2={270} y2={164} stroke="var(--net-green)" strokeWidth={2.4} strokeLinecap="round" />
          <path d="M 270 158 L 266 166 L 274 166 Z" fill="var(--net-green)" />
        </g>
        <AChip x={240} y={216} label={labels.multi} color="var(--mod-drones)" fontSize={12} />
      </Timed>

      {/* FixedWing — middle third: the gliding wing */}
      <Timed start={0.36} end={0.66} dur={DUR}>
        <g>
          {/* D-010: glide fills the visible window; the return to start interpolates while the Timed gate holds opacity 0 */}
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;90 -10;180 0;0 0" keyTimes="0;0.36;0.51;0.66;1" dur={`${DUR}s`} repeatCount="indefinite" />
          <g transform="translate(150 120)">
            <path d="M -44 0 C -38 -6 -20 -8 6 -8 L 34 -6 C 40 -5 44 -3 46 0 C 40 3 34 5 6 6 L -20 7 C -34 6 -40 4 -44 0 Z" fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.8} />
            <path d="M -34 -2 L -46 -20 L -38 -21 L -26 -4 Z" fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.4} />
            <path d="M -34 2 L -46 20 L -38 21 L -26 4 Z" fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.4} />
          </g>
        </g>
        {/* the wing's lift arrow, riding along (same windowed glide — D-010) */}
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0;0 0;90 -10;180 0;0 0" keyTimes="0;0.36;0.51;0.66;1" dur={`${DUR}s`} repeatCount="indefinite" />
          <line x1={150} y1={98} x2={150} y2={78} stroke="var(--net-green)" strokeWidth={2.4} strokeLinecap="round" />
          <path d="M 150 72 L 146 80 L 154 80 Z" fill="var(--net-green)" />
        </g>
        <AChip x={240} y={216} label={labels.fixed} color="var(--net-cyan)" fontSize={12} />
      </Timed>

      {/* VtolShift — final third: rotors fade, the wing takes over */}
      <Timed start={0.69} end={1} dur={DUR}>
        <g transform="translate(240 120)">
          {/* the wing emerges */}
          <path d="M -60 6 C -50 -2 -18 -6 18 -6 L 46 -4 C 54 -3 58 -1 60 4 C 52 7 44 9 18 10 L -18 11 C -40 10 -52 9 -60 6 Z" fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.8}>
            {/* D-010: emergence windowed to the full 12s cycle (was a 3.72s one-shot that wrapped mid-window) */}
            <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.687;0.75;0.97;1" dur={`${DUR}s`} repeatCount="indefinite" />
          </path>
          {/* the rotor pair slows and fades out */}
          {[-40, 40].map((rx) => (
            <g key={rx} transform={`translate(${rx} -14)`}>
              <g>
                {/* W3-B: rotor spin 1.4s→1.5s — tiles the 12s loop (×8) */}
                <animateTransform attributeName="transform" type="rotate" values="0;1080" keyTimes="0;1" dur="1.5s" repeatCount="indefinite" />
                <line x1={-10} y1={0} x2={10} y2={0} stroke="var(--mod-drones)" strokeWidth={1.8} strokeLinecap="round" />
              </g>
              <circle r={12} fill="none" stroke="var(--mod-drones)" strokeWidth={1.2}>
                {/* D-010: disc born at window open, fades as the rotor slows — full-cycle, seamless */}
                <animate attributeName="opacity" values="0;0;1;0.25;0" keyTimes="0;0.69;0.725;0.85;1" dur={`${DUR}s`} repeatCount="indefinite" />
              </circle>
            </g>
          ))}
          {/* the transition arrow: rotor flight → wing flight */}
          <path d="M -14 34 L 14 34" stroke="var(--net-amber)" strokeWidth={2} />
          <path d="M 16 34 L 8 30 L 8 38 Z" fill="var(--net-amber)" />
        </g>
        <AChip x={240} y={216} label={labels.vtol} color="var(--net-amber)" fontSize={12} />
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  multi: string;
  fixed: string;
  vtol: string;
}

export const DR_TYPES_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "عائلات الدرون تتبادل: متعدد المراوح يحوّم، الجناح الثابت ينساب، والعمودي يتحوّل", multi: "متعدد المراوح", fixed: "جناح ثابت", vtol: "VTOL — يتحوّل" },
  en: { title: "Drone families alternate: multirotor hovers, fixed-wing glides, VTOL transforms", multi: "multirotor", fixed: "fixed-wing", vtol: "VTOL — shifts" },
};

export function DrTypesLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_TYPES_LOOP_LABELS.en : DR_TYPES_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrTypesLoopBase labels={l} />;
}
