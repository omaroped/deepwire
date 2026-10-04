"use client";

/* ============================================================
   Devices + Wire: line-art device glyphs and flowing connectors.
   Q8.2: split from shared.tsx, code verbatim; shared.tsx is the barrel.
   ============================================================ */

import React from "react";
import { MixedLbl } from "./scene-text";
import { type LayerName } from "./layout/geometry";

/* ---------- Device glyphs (line-art, token-colored) ---------- */

type DeviceKind =
  | "pc"
  | "laptop"
  | "phone"
  | "server"
  | "router"
  | "switch"
  | "cloud"
  | "globe"
  | "db"
  | "robot";

export function Device({
  x,
  y,
  kind,
  label,
  color = "var(--stage-ink)",
  scale = 1,
  labelBelow = true,
  flat = false,
  layer = "mid",
  keyGlyph = false,
}: {
  x: number;
  y: number;
  kind: DeviceKind;
  label?: string;
  color?: string;
  scale?: number;
  labelBelow?: boolean;
  /** Step 8 — pass flat to opt out of glyph elevation */
  flat?: boolean;
  /** Q4.4 layer taxonomy (ADR-0014) — devices are structure */
  layer?: LayerName;
  /** Q4.4 — tag this glyph as a KEY element for the Q2.3 occlusion
   * detector (data-dw-key): key glyphs are never covered, except
   * by a strictly higher layer (intentional, skipped). */
  keyGlyph?: boolean;
}) {
  const glyphs: Record<DeviceKind, React.ReactNode> = {
    pc: (
      <g>
        <rect x={-22} y={-20} width={44} height={30} rx={3} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <line x1={-8} y1={17} x2={-8} y2={24} stroke="currentColor" strokeWidth={2} />
        <line x1={8} y1={17} x2={8} y2={24} stroke="currentColor" strokeWidth={2} />
        <line x1={-16} y1={24} x2={16} y2={24} stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
      </g>
    ),
    laptop: (
      <g>
        <rect x={-24} y={-16} width={48} height={26} rx={3} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <path d="M -30 14 L 30 14 L 26 20 L -26 20 Z" fill="var(--card)" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
      </g>
    ),
    phone: (
      <g>
        <rect x={-11} y={-20} width={22} height={40} rx={4} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <circle cx={0} cy={13} r={2} fill="currentColor" />
      </g>
    ),
    server: (
      <g>
        <rect x={-20} y={-24} width={40} height={48} rx={4} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <line x1={-20} y1={-8} x2={20} y2={-8} stroke="currentColor" strokeWidth={1.5} />
        <line x1={-20} y1={8} x2={20} y2={8} stroke="currentColor" strokeWidth={1.5} />
        <circle cx={-12} cy={-16} r={2.2} fill="var(--net-green)" />
        <circle cx={-12} cy={0} r={2.2} fill="var(--net-green)" />
        <circle cx={-12} cy={16} r={2.2} fill="var(--net-green)" />
      </g>
    ),
    router: (
      <g>
        <rect x={-26} y={-12} width={52} height={26} rx={13} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <line x1={-14} y1={-12 - 14} x2={-14} y2={-12} stroke="currentColor" strokeWidth={2} />
        <line x1={0} y1={-12 - 18} x2={0} y2={-12} stroke="currentColor" strokeWidth={2} />
        <line x1={14} y1={-12 - 14} x2={14} y2={-12} stroke="currentColor" strokeWidth={2} />
        <circle cx={14} cy={-30} r={2.4} fill="var(--net-green)" stroke="none" />
        <line x1={-16} y1={6} x2={16} y2={6} stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
        <line x1={-16} y1={-2} x2={16} y2={-2} stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
      </g>
    ),
    switch: (
      <g>
        <rect x={-26} y={-12} width={52} height={24} rx={4} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        {[...Array(4)].map((_, i) => (
          <g key={i}>
            <rect x={-18 + i * 11} y={-4} width={7} height={8} rx={1} fill="none" stroke="currentColor" strokeWidth={1.4} />
          </g>
        ))}
      </g>
    ),
    cloud: (
      <g>
        <path
          d="M -26 10 a 14 14 0 0 1 4 -27 a 18 18 0 0 1 34 -6 a 13 13 0 0 1 14 21 a 10 10 0 0 1 -6 12 Z"
          fill="var(--card)"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </g>
    ),
    globe: (
      <g>
        <circle cx={0} cy={0} r={22} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <ellipse cx={0} cy={0} rx={10} ry={22} fill="none" stroke="currentColor" strokeWidth={1.5} />
        <line x1={-22} y1={0} x2={22} y2={0} stroke="currentColor" strokeWidth={1.5} />
        <path d="M -19 -11 Q 0 -17 19 -11 M -19 11 Q 0 17 19 11" fill="none" stroke="currentColor" strokeWidth={1.5} />
      </g>
    ),
    db: (
      <g>
        <ellipse cx={0} cy={-16} rx={18} ry={7} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <path d="M -18 -16 L -18 14 a 18 7 0 0 0 36 0 L 18 -14" fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <path d="M -18 -4 a 18 7 0 0 0 36 0" fill="none" stroke="currentColor" strokeWidth={1.5} />
        <path d="M -18 6 a 18 7 0 0 0 36 0" fill="none" stroke="currentColor" strokeWidth={1.5} />
      </g>
    ),
    robot: (
      <g>
        <rect x={-14} y={-18} width={28} height={22} rx={6} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <circle cx={-5} cy={-7} r={2.6} fill="var(--net-cyan)" stroke="none" />
        <circle cx={5} cy={-7} r={2.6} fill="var(--net-cyan)" stroke="none" />
        <line x1={0} y1={-18} x2={0} y2={-26} stroke="currentColor" strokeWidth={2} />
        <circle cx={0} cy={-28} r={2.6} fill="var(--accent)" stroke="none" />
        <line x1={-14} y1={4} x2={-22} y2={12} stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        <line x1={14} y1={4} x2={22} y2={12} stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
      </g>
    ),
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} style={{ color }} data-dw-layer={layer} data-dw-key={keyGlyph ? "true" : undefined}>
      {/* Step 8 — glyph elevation: shadow the shapes, never the
          label text (filters on text smear typography). */}
      <g className={flat ? undefined : "dw-elev"}>{glyphs[kind]}</g>
      {label ? (
        /* Q3.2: route through Lbl so the label gets its per-string
           direction (device names localize — روتر, خادم …) */
        <MixedLbl x={0} y={labelBelow ? 44 : -38} size={14} weight={500} anchor="middle" text={label} />
      ) : null}
    </g>
  );
}

/* ---------- Wire: static path + optional flowing dashes ---------- */

export function Wire({
  d,
  color = "var(--ink-3)",
  width = 2,
  flow = false,
  flowSpeed = 6,
  dash = "1 0",
  opacity = 1,
  glowClass,
}: {
  d: string;
  color?: string;
  width?: number;
  flow?: boolean;
  flowSpeed?: number; // seconds per dash cycle
  dash?: string;
  opacity?: number;
  /** Step 8 — CSS class (e.g. "dw-glow-networking") applied to the
      flowing dash layer: CSS filters are audit-blind (bounds and
      settle probes read layout geometry, not filter output). */
  glowClass?: string;
}) {
  if (!flow) {
    return (
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash === "1 0" ? undefined : dash} opacity={opacity} strokeLinecap="round" />
    );
  }
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={width} opacity={opacity * 0.35} strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width + 1}
        strokeLinecap="round"
        strokeDasharray="7 11"
        opacity={opacity}
        className={glowClass}
      >
        <animate attributeName="stroke-dashoffset" values="0;-36" dur={`${flowSpeed}s`} repeatCount="indefinite" />
      </path>
    </g>
  );
}
