"use client";

/* ============================================================
   Text prims: Lbl (per-string direction label) + Chip (token pill).
   Q8.2: split from shared.tsx, code verbatim; shared.tsx is the barrel.
   ============================================================ */

import React from "react";
import { textDir } from "./typography";
import { useMeasuredTextWidth } from "./scene-text";
import { glowClassOf, modTextSafe } from "./palette";
import { type LayerName } from "./layout/geometry";

/* ---------- Labels ---------- */

export function Lbl({
  x,
  y,
  children,
  size = 14,
  fill = "var(--stage-ink)",
  weight = 400,
  anchor = "middle",
  opacity = 1,
  className,
  baseline = "middle",
  layer = "fg",
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  size?: number;
  fill?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  /** additive (S089): merge a stable contract class into the svg-lbl class */
  className?: string;
  /** Q3.2: Note keeps its alphabetic baseline (wrap math depends on it);
   * everything else centers on y as before. */
  baseline?: "middle" | "alphabetic";
  /** Q4.4 layer taxonomy (ADR-0014) — labels are fg content that
   * must never be covered; the occlusion detector reads this. */
  layer?: LayerName;
}) {
  /* Q3.2 — font & direction by role (R7.1/R7.2): any strong Arabic
     character makes the string rtl (Arabic-first law); Latin/neutral
     strings stay ltr. The .svg-lbl class keeps its latin-first family
     stack; Arabic glyphs fall through to the Arabic family per-glyph. */
  /* string children — flat string, or an array of strings/expressions
     (e.g. {labelA} · {labelB}): concatenate the string parts so mixed
     children still get their per-string direction (Q3.7 vpn fix) */
  const s =
    typeof children === "string"
      ? children
      : Array.isArray(children)
        ? children.filter((c): c is string => typeof c === "string").join("")
        : null;
  const dir = s ? textDir(s) : null;
  /* Preserve pre-Q3.2 physical geometry: SVG resolves text-anchor against
     the element direction, so an rtl string anchored "start" would grow
     leftward from x. Flipping start/end for rtl keeps the box exactly
     where the forced-LTR era put it. Logical anchors per R7.3 arrive with
     the SceneText primitive (Q3.4), reviewed scene by scene. */
  const phys: "start" | "middle" | "end" =
    dir === "rtl" ? (anchor === "start" ? "end" : anchor === "end" ? "start" : "middle") : anchor;
  return (
    <text
      x={x}
      y={y}
      className={className ? `svg-lbl ${className}` : "svg-lbl"}
      fontSize={size}
      fontWeight={weight}
      textAnchor={phys}
      dominantBaseline={baseline}
      fill={fill}
      opacity={opacity}
      data-dw-layer={layer}
      style={
        dir
          ? { whiteSpace: "pre", direction: dir, unicodeBidi: "isolate" }
          : { whiteSpace: "pre" }
      }
    >
      {children}
    </text>
  );
}

/* ---------- Chip: token pill (SYN, GET, 192.168.1.10 …) ---------- */

export function Chip({
  x,
  y,
  label,
  color = "var(--net-cyan)",
  w,
  h = 30,
  fontSize = 14,
  filled = true,
  lift = false,
  glow = false,
  layer = "mid",
}: {
  x: number;
  y: number; // center
  label: string;
  color?: string;
  w?: number;
  h?: number;
  fontSize?: number;
  filled?: boolean;
  /** Step 8 — soft card shadow (active/in-flight chips only) */
  lift?: boolean;
  /** Step 8 — color-matched phosphor glow on the pill body only
 *      (text stays clean: filters on text smear typography) */
  glow?: boolean;
  /** Q4.4 layer taxonomy (ADR-0014) — token pills are structure */
  layer?: LayerName;
}) {
  /* Q3.6 — width by MEASUREMENT (getComputedTextLength), not a char-count
     guess: Arabic/Latin proportions made the 0.68 factor lie. SSR paints
     the min pill; the layout effect corrects BEFORE the client paints
     (chips fade in via scene INTRO animations, so no visible pop). */
  const [measured, measureEl] = useMeasuredTextWidth(label, fontSize, 500, w == null);
  const width = w ?? (measured != null ? Math.max(46, measured + 22) : 46);
  const rectClass = glow ? glowClassOf(color) : lift ? "dw-elev" : undefined;
  return (
    <g data-dw-layer={layer}>
      <rect
        x={x - width / 2}
        y={y - h / 2}
        width={width}
        height={h}
        rx={h / 2}
        fill={filled ? "var(--card)" : "none"}
        stroke={color}
        strokeWidth={1.6}
        className={rectClass}
      />
      <Lbl x={x} y={y + 0.5} size={fontSize} fill={modTextSafe(color)} weight={500}>
        {label}
      </Lbl>
      {measureEl}
    </g>
  );
}
