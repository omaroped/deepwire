"use client";

/* ============================================================
   DR-GCS ambient loop (480×270, pure SMIL, 12s)
   The station's little map alive: the drone rides its planned
   line, the no-fly circle breathes, and at the end of the
   route the RTL return line draws itself home.
   Named elements:
   - MissionPath: the waypoint route drawing itself
   - DroneIcon: the icon riding the route
   - NoFlyZone: the red circle breathing
   - RtlLine: the return home, drawn at the end
   ============================================================ */

import React from "react";
import { Amb, ALbl, AChip, Timed } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

const ROUTE = "M 96 216 C 140 170 170 200 216 172 C 262 144 300 178 344 148 C 380 124 396 140 400 130";

function DrGcsLoopBase({ labels }: { labels: Record<string, string> }) {
  return (
    <Amb title={labels.title}>
      {/* the map card */}
      <rect x={56} y={40} width={368} height={200} rx={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      {/* terrain hints */}
      <path d="M 80 226 C 130 208 180 232 240 216" fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />
      <path d="M 260 60 C 310 44 360 76 410 56" fill="none" stroke="var(--ink-3)" strokeWidth={1} opacity={0.4} />

      {/* MissionPath — the route drawing itself over the first 60% */}
      <path d={ROUTE} fill="none" stroke="var(--mod-drones)" strokeWidth={2.4}>
        {/* D-010: draw → hold → erase — the mission resets itself instead of snapping empty at restart */}
        <animate attributeName="stroke-dasharray" values="0 520;520 0;520 0;0 520" keyTimes="0;0.6;0.9;1" dur={`${DUR}s`} repeatCount="indefinite" />
      </path>
      {/* the waypoints, lighting as the line reaches them */}
      {[
        { x: 96, y: 216, t: 0.02 },
        { x: 216, y: 172, t: 0.2 },
        { x: 344, y: 148, t: 0.42 },
        { x: 400, y: 130, t: 0.58 },
      ].map((wp, i) => (
        <g key={i}>
          <circle cx={wp.x} cy={wp.y} r={7} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.8}>
            <animate attributeName="fill" values="var(--card);var(--card)" keyTimes="0;1" dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
          <circle cx={wp.x} cy={wp.y} r={2.6} fill="var(--mod-drones)">
            {/* D-010: dots fade out with the route erase — born and buried inside the cycle */}
            <animate attributeName="opacity" values={`0;0;1;1;0`} keyTimes={`0;${Math.max(0.01, wp.t - 0.03)};${wp.t + 0.04};0.9;1`} dur={`${DUR}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* NoFlyZone — the sensitive circle, breathing */}
      <g>
        <circle cx={252} cy={212} r={26} fill="var(--danger)" opacity={0.1} />
        <circle cx={252} cy={212} r={26} fill="none" stroke="var(--danger)" strokeWidth={1.8} strokeDasharray="6 4" className="gcs-nofly-circle">
          {/* S294: 3s tiles the 12s loop (4 breaths); values first==last==1
              == the element's base opacity — no seam discontinuity */}
          <animate attributeName="opacity" values="1;0.4;1" dur="3s" repeatCount="indefinite" />
        </circle>
      </g>
      <ALbl x={252} y={250} size={10.5} fill="var(--danger)">
        {labels.noFly}
      </ALbl>

      {/* DroneIcon — rides the route tip while it draws (0→0.6), holds at the
          goal through the mission hold, fades out with the erase (0.9→1) so
          the wrap reset to the route start happens hidden. S294/S295: motion
          period == loop period (the old 7.2s lap = DUR*0.6 never closed at
          12s — the drone teleported from 2/3 route back to start, visible). */}
      <g opacity={0}>
        {/* S098: classed for the loopClearance law (never enters the no-fly circle) */}
        <path d="M -9 -2 L 9 -2 L 7 5 L -7 5 Z" fill="var(--mod-drones)" className="gcs-drone-marker" />
        <circle r={2.2} fill="var(--card)" />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.03;0.9;1" dur={`${DUR}s`} repeatCount="indefinite" />
        <animateMotion dur={`${DUR}s`} keyPoints="0;1;1" keyTimes="0;0.6;1" calcMode="linear" repeatCount="indefinite" path={ROUTE} />
      </g>

      {/* RtlLine — the return home, drawn in the final third */}
      <path d="M 400 130 C 380 216 240 240 100 220" fill="none" stroke="var(--net-green)" strokeWidth={2} strokeDasharray="7 6" opacity={0} className="gcs-rtl-line">
        {/* D-010: RTL line fades with the map reset (0.9→1) — first==last==0 */}
        <animate attributeName="opacity" values="0;0;0.9;0.9;0" keyTimes="0;0.62;0.72;0.9;1" dur={`${DUR}s`} repeatCount="indefinite" />
      </path>
      {/* home point */}
      <path d="M 92 220 L 96 212 L 100 220 Z" fill="var(--net-green)" />
      <ALbl x={96} y={234} size={10.5} fill="var(--net-green)">
        {labels.home}
      </ALbl>

      {/* the mission + RTL chips */}
      <AChip x={140} y={64} label={labels.mission} color="var(--mod-drones)" fontSize={11} />
      <Timed start={0.6} end={1} dur={DUR}>
        <AChip x={352} y={216} label="RTL" color="var(--net-green)" fontSize={11} />
      </Timed>
    </Amb>
  );
}

interface LoopLabels {
  title: string;
  noFly: string;
  home: string;
  mission: string;
}

export const DR_GCS_LOOP_LABELS: Record<"ar" | "en", LoopLabels> = {
  ar: { title: "الطائرة تجري مسارها المخطط حول المنطقة الممنوعة ثم يعيدها RTL إلى نقطة الإقلاع", noFly: "منطقة ممنوعة", home: "الإقلاع", mission: "المسار" },
  en: { title: "The drone rides its planned route around the no-fly zone, then RTL draws it home", noFly: "no-fly", home: "launch", mission: "route" },
};

export function DrGcsLoop({ labels, lang }: AmbientSceneProps) {
  const base = lang === "en" ? DR_GCS_LOOP_LABELS.en : DR_GCS_LOOP_LABELS.ar;
  const l = (labels ?? base) as Record<string, string>;
  return <DrGcsLoopBase labels={l} />;
}
