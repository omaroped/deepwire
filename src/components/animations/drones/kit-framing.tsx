"use client";

/* Drones kit — sheet framing: the Scene wrapper with its orthographic
   view stamp, telemetry strip, altitude ruler and ground hatching.
   Split from kit.tsx (Q8.2); the kit's design laws live in kit.tsx. */

import React from "react";
import { Scene, Lbl, SCENE_W, modTextSafe } from "../shared";

/* ------------------------------------------------------------
   Sheet — Scene + view badge + horizon + telemetry strip
   ------------------------------------------------------------ */

export type DrView = "TOP" | "SIDE" | "FRONT" | "SYSTEM";

export interface TelemetryItem {
  label: string;
  value: string;
  color?: string;
}

export function Sheet({
  title,
  dwg,
  view = "TOP",
  horizon = false,
  ruler = true,
  ground = false,
  telemetry,
  children,
}: {
  title?: string;
  /** short sheet name, e.g. "QUAD DYNAMICS" */
  dwg: string;
  view?: DrView;
  /** SIDE views: horizon line (+ altitude ruler unless ruler=false) */
  horizon?: boolean;
  /** Q4.7a — false = horizon line alone; sheets whose left column
      carries a prose note pass false so EN wrap rows never meet the
      tick labels (dr-four-forces) */
  ruler?: boolean;
  /** ground hatching at the sheet bottom (SIDE takeoff/landing beats) */
  ground?: boolean;
  telemetry?: TelemetryItem[];
  children?: React.ReactNode;
}) {
  const dwgCode = `DWG ${dwg} · VIEW: ${view}`;
  const stripW = telemetry?.length ? telemetry.length * 120 + 56 : 0;
  return (
    <Scene title={title} dwg={dwgCode} accentVar="var(--mod-drones)">
      {title ? (
        <Lbl x={SCENE_W / 2} y={54} size={20} weight={700}>
          {title}
        </Lbl>
      ) : null}

      {/* view badge — the orthographic projection stamp.
          Q4.7a: text floor 13.5 — with the camera at k=2.6 (390) the
          effective size stays ≥ 12.3 px; at 1440 it is ≥ 13.4 px. */}
      <g opacity={0.92}>
        <rect x={SCENE_W - 164} y={42} width={136} height={26} rx={6} fill="var(--card)" stroke="var(--mod-drones)" strokeWidth={1.2} />
        <Lbl x={SCENE_W - 96} y={55} size={13.5} weight={700} fill="var(--mod-drones-text)">
          {`VIEW · ${view}`}
        </Lbl>
      </g>

      {/* telemetry strip — the sheet's live readouts (y=76 row,
          120px per item, values kept compact by the call sites).
          Q4.7a: label/value floor 13.5 (12px-law headroom under the
          phone camera cap; ≥13.4 px effective at 1440). */}
      {telemetry?.length ? (
        <g>
          <rect x={28} y={74} width={stripW} height={30} rx={6} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1} />
          {telemetry.map((t, i) => (
            <g key={i}>
              <Lbl x={44 + i * 120} y={89} size={13.5} fill="var(--ink-3)" anchor="start">
                {t.label}
              </Lbl>
              <Lbl x={44 + i * 120 + 58} y={89} size={13.5} weight={700} fill={modTextSafe(t.color ?? "var(--mod-drones)")} anchor="start">
                {t.value}
              </Lbl>
            </g>
          ))}
        </g>
      ) : null}

      {/* altitude ruler (horizon sheets) — Q4.7a: `ruler={false}`
          keeps the horizon line alone for sheets whose left column
          carries a prose note that would meet the tick labels */}
      {horizon ? <AltitudeRuler ruler={ruler} /> : null}
      {ground ? <GroundHatch /> : null}

      {children}
    </Scene>
  );
}

/* ------------------------------------------------------------
   AltitudeRuler — horizon line + meter ticks on the left edge
   ------------------------------------------------------------ */

export function AltitudeRuler({
  y = 330,
  ticks = 5,
  step = 20,
  ruler = true,
}: {
  y?: number;
  ticks?: number;
  step?: number;
  /** Q4.7a — false renders the horizon line alone (no tick labels) */
  ruler?: boolean;
}) {
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <line x1={40} y1={y} x2={SCENE_W - 40} y2={y} stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.55} strokeDasharray="2 6" />
      {/* ticks — Q4.7a: value labels sit LEFT of the tick marks so the
          13.5 px floor can never reach into a left-column note card */}
      {ruler
        ? Array.from({ length: ticks + 1 }, (_, i) => (
            <g key={i}>
              <line x1={40} y1={y - i * step} x2={52} y2={y - i * step} stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.7} />
              <Lbl x={34} y={y - i * step} size={13.5} fill="var(--ink-3)" anchor="end">
                {i * 20}
              </Lbl>
            </g>
          ))
        : null}
      {ruler ? (
        <Lbl x={70} y={y + 18} size={13.5} fill="var(--ink-3)" anchor="start">
          ALT · m
        </Lbl>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------
   GroundHatch — takeoff/landing strip at the sheet bottom
   ------------------------------------------------------------ */

export function GroundHatch({ y = 452, x1 = 60, x2 = SCENE_W - 60 }: { y?: number; x1?: number; x2?: number }) {
  const seg = 14;
  const n = Math.floor((x2 - x1) / seg);
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke="var(--ink-2)" strokeWidth={1.6} opacity={0.8} />
      {Array.from({ length: n }, (_, i) => (
        <line
          key={i}
          x1={x1 + i * seg}
          y1={y}
          x2={x1 + i * seg - 8}
          y2={y + 8}
          stroke="var(--ink-3)"
          strokeWidth={1}
          opacity={0.5}
        />
      ))}
    </g>
  );
}
