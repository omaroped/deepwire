"use client";

/* ============================================================
   Stage: the Scene root + BlueprintFrame (the 960×540 stage,
   SCENE_W/SCENE_H composition constants).
   Q8.2: split from shared.tsx, code verbatim; shared.tsx is the barrel.
   ============================================================ */

import React from "react";
import { LayoutDebugOverlay } from "./layout/debug";

export const SCENE_W = 960;
export const SCENE_H = 540;

/* ---------- Scene root ---------- */

export function Scene({
  children,
  dwg,
  accentVar = "var(--mod-networking)",
  className,
  title,
  w = SCENE_W,
  h = SCENE_H,
}: {
  children: React.ReactNode;
  dwg?: string;
  accentVar?: string;
  className?: string;
  title?: string;
  /** Q4.2 — composition size (defaults keep the 960×540 law;
   * the portrait phone prototype renders 540×960 through this) */
  w?: number;
  h?: number;
}) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
            className={`dw-stage-svg ${className ?? ""}`}
      /* w7 (A11Y lane, FINISH-LINE §7): the stage is a labelled GROUP, not
         role="img" — guided scenes contain keyboard-operable controls
         (BitCell bits, port chips, IK branch toggles) and role="img" maps
         descendants to presentational, pruning them from the accessibility
         tree. The accessible name still flows through aria-label. */
      role="group"
      aria-label={title}
      style={{ display: "block", width: "100%", height: "auto", direction: "ltr" }}
    >
      <rect x={0} y={0} width={w} height={h} fill="var(--stage-bg)" pointerEvents="none" />
      <defs>
        <pattern id="dw-dots" width={24} height={24} patternUnits="userSpaceOnUse">
          <circle cx={1.5} cy={1.5} r={1.2} fill="var(--stage-grid)" />
        </pattern>
        {/* Step 8 — scene vignette: photographic depth, paper-soft /
            terminal-deep via --stage-vignette token. Sits above the
            grid, BELOW all scene content (labels stay at full ink). */}
        <radialGradient id="dw-vin" cx="50%" cy="46%" r="72%">
          <stop offset="52%" stopColor="var(--stage-vignette)" stopOpacity={0} />
          <stop offset="100%" stopColor="var(--stage-vignette)" stopOpacity={0.85} />
        </radialGradient>
      </defs>
      {/* Q4.4: the backdrop strata (bg + dot grid + vignette) are pure
          furniture — never hit targets. Without this, the vignette rect
          (element opacity 1, invisible gradient) was the topmost HIT at
          key-glyph bbox corners and the occlusion detector read it as
          a same-layer cover (false positives on every tagged scene). */}
      <rect x={0} y={0} width={w} height={h} fill="url(#dw-dots)" pointerEvents="none" />
      <rect x={0} y={0} width={w} height={h} fill="url(#dw-vin)" pointerEvents="none" />
      <BlueprintFrame dwg={dwg} accentVar={accentVar} w={w} h={h} />
      {/* Q4.5 — dev layout overlay (?debug=layout): renders children
          unchanged when off (prod/audit/without param); when on it
          registers primitive rects and paints them LAST, on top. */}
      <LayoutDebugOverlay>{children}</LayoutDebugOverlay>
    </svg>
  );
}

/* ---------- Blueprint house style ---------- */

export function BlueprintFrame({
  dwg,
  accentVar,
  w = SCENE_W,
  h = SCENE_H,
}: {
  dwg?: string;
  accentVar: string;
  w?: number;
  h?: number;
}) {
  const L = 26;
  const t = 2;
  const corners: Array<[number, number, number, number]> = [
    // [x, y, sx, sy] — corner bracket anchor points
    [14, 14, 1, 1],
    [w - 14, 14, -1, 1],
    [14, h - 14, 1, -1],
    [w - 14, h - 14, -1, -1],
  ];
  /* Step 8 — secondary inner brackets: machined double-line corners */
  const inner: Array<[number, number, number, number]> = [
    [20, 20, 1, 1],
    [w - 20, 20, -1, 1],
    [20, h - 20, 1, -1],
    [w - 20, h - 20, -1, -1],
  ];
  const li = 12;
  /* Step 8 — engineering title block: uniform-width boxed cell
     (fits the longest DWG code, 33 chars). Masks the dot grid
     behind the code for crisper legibility. Text position,
     size, and opacity are UNCHANGED — zero text-overlap delta. */
  /* D18 (13:25 order, lead): the plate must RENDER >= 12 px on the
     phone card — 13.5 u measured 11.8 px at 390 and 10.7 px at 360
     (the vt textsize findings). 16 u renders 13.9 / 12.7 px; the box
     grows to hold the longest 33-char code at 16 u. */
  const tbW = 336;
  const tbH = 26;
  const tbY = h - 44;
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      {corners.map(([x, y, sx, sy], i) => (
        <path
          key={i}
          d={`M ${x + sx * L} ${y} L ${x} ${y} L ${x} ${y + sy * L}`}
          fill="none"
          stroke={accentVar}
          strokeWidth={t}
          strokeLinecap="square"
          opacity={0.55}
        />
      ))}
      {inner.map(([x, y, sx, sy], i) => (
        <path
          key={`inner-${i}`}
          d={`M ${x + sx * li} ${y} L ${x} ${y} L ${x} ${y + sy * li}`}
          fill="none"
          stroke={accentVar}
          strokeWidth={1}
          strokeLinecap="square"
          opacity={0.28}
        />
      ))}
      {/* crosshair ticks at midpoints — the TOP tick RETIRES (disclosed):
          at y 6..18 it sat inside every centred top text band (the compact
          hints' line 1, bbox top 5..6.1) and the labelx probe read it as a
          line through the caption; the registration dot stays at the true
          centre, the bottom/left/right ticks keep their furniture zones */}
      <g stroke="var(--stage-grid)" strokeWidth={1.5}>
        <line x1={w / 2} y1={h - 18} x2={w / 2} y2={h - 6} />
        <line x1={6} y1={h / 2} x2={18} y2={h / 2} />
        <line x1={w - 18} y1={h / 2} x2={w - 6} y2={h / 2} />
      </g>
      {/* Step 8 — registration dots at the four crosshair centers */}
      <g fill="var(--ink-3)" opacity={0.45}>
        <circle cx={w / 2} cy={12} r={1.8} />
        <circle cx={w / 2} cy={h - 12} r={1.8} />
        <circle cx={12} cy={h / 2} r={1.8} />
        <circle cx={w - 12} cy={h / 2} r={1.8} />
      </g>
      {dwg ? (
        <g>
          <rect x={14} y={tbY} width={tbW} height={tbH} fill="var(--stage-bg)" stroke="var(--ink-3)" strokeWidth={1} opacity={0.9} />
          <rect x={14} y={tbY} width={3} height={tbH} fill={accentVar} opacity={0.75} />
          <text
            x={22}
            y={h - 25}
            className="dwg-title"
            fontSize={16}
            fill="var(--ink)"
          >
            {dwg}
          </text>
        </g>
      ) : null}
    </g>
  );
}
