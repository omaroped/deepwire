"use client";

/* ============================================================
   M08.1 — Scene primitives toolkit (guided scenes, 960×540)
   Laws enforced here:
   - Colors via CSS variables through style/className ONLY
     (presentation-attribute var() silently fails — M02.1 pitfall)
   - Labels horizontal, ≥14px, .svg-lbl per-glyph chain
   - Scene root is direction:ltr — geometry never mirrors,
     only label strings localize
   - Blueprint house style: corner brackets, crosshair ticks,
     DWG title block, revolute bearings, dimension lines
   ============================================================ */

import React, { useLayoutEffect, useRef, useState } from "react";
import { textDir, SCENE_TYPOGRAPHY } from "./typography";
import { MixedLbl, SceneParagraph, codeAwareChildren, useMeasuredTextWidth, useSvgWrap } from "./scene-text";
import { GENERATED_COURSES } from "@/generated/manifest";
import { useDeclareSize } from "./layout/Box";
import { useFontsTick } from "./layout/measure";
import { cardHeight, noteHeight, type LayerName } from "./layout/geometry";
import { LayoutDebugOverlay } from "./layout/debug";
/* Q3.4/Q3.5: SceneText + the Code family are the successor primitives —
   re-exported so scenes keep a single import surface (../shared) while
   the module stays under the Q8.2 size budget. */
export { SceneText, Code, CodeTspan, MixedLbl, SceneParagraph } from "./scene-text";
export { useMeasuredTextWidth } from "./scene-text";

export const SCENE_W = 960;
export const SCENE_H = 540;

const css = {
  ink: "var(--stage-ink, var(--ink))",
  ink2: "var(--ink-2)",
  ink3: "var(--ink-3)",
  hairline: "var(--hairline)",
  card: "var(--card)",
  panel: "var(--panel)",
  accent: "var(--accent)",
  accentDeep: "var(--accent-deep)",
  accentTint: "var(--accent-tint)",
  stageBg: "var(--stage-bg)",
  stageGrid: "var(--stage-grid)",
  net: "var(--net-cyan)",
  green: "var(--net-green)",
  amber: "var(--net-amber)",
  violet: "var(--net-violet)",
  pink: "var(--net-pink)",
  danger: "var(--danger)",
  modNetworking: "var(--mod-networking)",
  modRobotics: "var(--mod-robotics)",
  modPython: "var(--mod-python)",
  modDrones: "var(--mod-drones)",
};
export const C = css;

/* ---------- Step 8 — module-accent text safety ---------- */

/** Module accents fail the 4.5:1 TEXT floor on terminal (3.2–4.6:1);
 *  strokes are fine (3:1 non-text rule). Text fills that receive a
 *  base --mod-* accent swap to its brightened -text twin. */
export function modTextSafe(color: string): string {
  return color.replace(/var\(--mod-(networking|robotics|python|drones)\)/, "var(--mod-$1-text)");
}

/* ---------- Step 8 — color-matched glow class picker ---------- */

/** Maps any CSS-var color string to its dw-glow-* utility class.
 *  Used by movers (packets, messages) so the glow follows the
 *  element's own accent without hand-matching at every site. */
export function glowClassOf(color: string): string {
  if (color.includes("green")) return "dw-glow-green";
  if (color.includes("amber")) return "dw-glow-amber";
  if (color.includes("violet")) return "dw-glow-violet";
  if (color.includes("accent") || color.includes("danger")) return "dw-glow-accent";
  /* Q7.3 — course glow classes derive from the GENERATED course ids
     (accent var names embed the course id: --mod-<id>); no course-id
     literals here. Classes live in globals.css as dw-glow-<courseId>. */
  for (const c of GENERATED_COURSES) if (color.includes(c.id)) return `dw-glow-${c.id}`;
  return `dw-glow-${GENERATED_COURSES[0].id}`;
}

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
      role="img"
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

/* ---------- Blueprint house style (M02/4.4) ---------- */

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
  const tbW = 288;
  const tbH = 21;
  const tbY = h - 38;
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
      {/* crosshair ticks at midpoints */}
      <g stroke="var(--stage-grid)" strokeWidth={1.5}>
        <line x1={w / 2} y1={6} x2={w / 2} y2={18} />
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
            y={h - 22}
            className="dwg-title"
            fontSize={13.5}
            fill="var(--ink)"
          >
            {dwg}
          </text>
        </g>
      ) : null}
    </g>
  );
}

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

/* ---------- Note: callout box ---------- */

/**
 * Wrap one text line to maxWidth using EXACT SVG metrics:
 * the measuring element is temporarily mutated and read via
 * getComputedTextLength() — no character-count guessing.
 * (Word-boundary wrapping; long single words stay on one row.)
 */
function wrapSvgText(el: SVGTextElement, maxWidth: number): string[] {
  const original = el.textContent ?? "";
  const text = original.trim();
  if (!text) return [original];
  el.textContent = text;
  const fits = el.getComputedTextLength() <= maxWidth;
  el.textContent = original;
  if (fits) return [text];
  const words = text.split(/\s+/);
  const rows: string[] = [];
  let cur = "";
  for (const word of words) {
    const cand = cur ? `${cur} ${word}` : word;
    el.textContent = cand;
    const w = el.getComputedTextLength();
    if (w <= maxWidth || !cur) {
      cur = cand;
    } else {
      rows.push(cur);
      cur = word;
    }
  }
  el.textContent = original;
  if (cur) rows.push(cur);
  return rows;
}

export function Note({
  x,
  y,
  w,
  title,
  lines,
  color = "var(--accent)",
  lineH = 22,
  lift = true,
  onMeasuredHeight,
  layer = "mid",
  size = 13,
}: {
  x: number;
  y: number;
  w: number;
  title?: string;
  lines: string[];
  color?: string;
  lineH?: number;
  /** Step 8 — soft card elevation (rect only — never the text) */
  lift?: boolean;
  /** Q4.3 grow-aware escape hatch: fires with the measured height
   * whenever wrapping changes it — position siblings from THIS,
   * never a fixed y guess. */
  onMeasuredHeight?: (h: number) => void;
  /** Q4.4 layer taxonomy (ADR-0014) — note cards are structure */
  layer?: LayerName;
  /** Q4.7a — line text size (default 13 unchanged). Camera-framed
   * scenes pass 13.5 so every row keeps ≥12 px effective under the
   * k=2.6 phone cap. Wrapping and the height law re-measure. */
  size?: number;
}) {
  /* M15: sentence lines wrap to the note width with exact SVG
     metrics; the note grows downward. Measured in a layout
     effect (after DOM commit, before paint) and re-measured
     once webfonts finish loading — so wrapped geometry is
     deterministic for both SSR paint and the audit runner. */
  const [wrapped, setWrapped] = useState<string[][] | null>(null);
  const measureRefs = useRef<Array<SVGTextElement | null>>([]);
  const [fontsTick, setFontsTick] = useState(0);

  React.useEffect(() => {
    let alive = true;
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(() => {
        if (alive) setFontsTick((n) => n + 1);
      });
    }
    return () => {
      alive = false;
    };
  }, []);

  useLayoutEffect(() => {
    const usable = Math.max(60, w - 32);
    const out = lines.map((l, i) => {
      const el = measureRefs.current[i];
      return el ? wrapSvgText(el, usable) : [l];
    });
    setWrapped((prev) => {
      const same =
        prev !== null &&
        prev.length === out.length &&
        prev.every((rows, i) => rows.length === out[i].length && rows.every((r, j) => r === out[i][j]));
      return same ? prev : out;
    });
  }, [w, lines, fontsTick]);

  const rows = wrapped ?? lines.map((l) => [l]);
  const totalRows = rows.reduce((n, r) => n + r.length, 0);
  const padY = 14;
  /* Q4.3 — height composed by the pure geometry law (unit-tested);
     declared to an enclosing Box and reported to the scene. */
  const h = noteHeight({ titled: Boolean(title), rows: totalRows, lineH, padY });
  useDeclareSize({ h }, [h, fontsTick, wrapped !== null]);
  useLayoutEffect(() => {
    onMeasuredHeight?.(h);
  }, [h, onMeasuredHeight]);
  /* Q3.6 — RTL-aware note: the note's dominant direction (title, else
     first line) decides the READING edge. Padding is logical: 16 px from
     the reading start, and the accent bar rides that same edge. Rows
     share the block anchor so mixed-language rows stay coherent. */
  const noteDir = textDir(title ?? lines[0] ?? "");
  const padX = 16;
  /* textX is the READING-START edge: right edge for rtl notes (rows
     anchored "start" grow leftward into the card), left edge for ltr */
  const textX = noteDir === "rtl" ? x + w - padX : x + padX;
  const barX = noteDir === "rtl" ? x + w - 3.5 : x;
  return (
    <g data-dw-layer={layer}>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke={color} strokeWidth={1.4} className={lift ? "dw-elev" : undefined} />
      <rect x={barX} y={y} width={3.5} height={h} rx={2} fill={color} />
      {title ? (
        <MixedLbl x={textX} y={y + 24} size={14} weight={700} baseline="alphabetic" anchor="start" text={title} />
      ) : null}
      {rows.map((lineRows, i) =>
        lineRows.map((row, j) => {
          /* Q3.7d fix: rows whose direction differs from the note block
             (a Latin row inside an rtl note) must still hang from the
             SAME physical block edge — reading-start anchoring for the
             row's own direction pushes the glyph run OUT of the card
             (py-dicts step 2 overflowed the 960px stage by 34px).
             Same-direction rows keep "start"; opposite rows pin their
             block edge with "end". */
          const rowDir = textDir(row);
          const phys = rowDir === noteDir ? "start" : "end";
          return (
          <MixedLbl
            key={`${i}-${j}`}
            x={textX}
            y={y + (title ? 46 : 26) + (i === 0 ? j : j + rowOffset(rows, i)) * lineH}
            size={size}
            fill="var(--ink-2)"
            anchor="start"
            phys={phys}
            text={row}
          />
          );
        })
      )}
      {/* hidden measurement layer: opacity 0, never painted, never audited */}
      <g opacity={0} aria-hidden="true" style={{ pointerEvents: "none" }}>
        {lines.map((l, i) => (
          <text
            key={i}
            ref={(el) => {
              measureRefs.current[i] = el;
            }}
            x={-2000}
            y={-2000}
            className="svg-lbl"
            fontSize={size}
          >
            {codeAwareChildren(l)}
          </text>
        ))}
      </g>
    </g>
  );
}

/** cumulative row count of the lines before index i (for y positions) */
function rowOffset(rows: string[][], i: number): number {
  let n = 0;
  for (let k = 0; k < i; k++) n += rows[k].length;
  return n;
}

/* ============================================================
   Q4.3 — Card: the GROW-AWARE scene card.

   A framed card that sizes its HEIGHT from measured content
   (title band + wrapped body rows) instead of a caller-guessed
   h — the rb-origins pillar pattern, generalized:
   - height composed by the pure `cardHeight` law (geometry.ts,
     unit-tested) from the SAME wrap metrics SceneParagraph
     uses — deterministic for SSR paint and webfont settle;
   - declared to an enclosing Box via useDeclareSize (auto-h
     Box grows around it) and reported via onMeasuredHeight so
     scenes position SIBLINGS from the real height — never a
     fixed y guess;
   - reading direction from the dominant string (title, else
     body — the Note law): accent bar rides the reading-start
     edge, body budget is symmetric so no mirroring is needed.
   ============================================================ */

export function Card({
  x,
  y,
  w,
  title,
  text,
  color = "var(--accent)",
  titleAlign = "start",
  bodyAlign = "start",
  minH = 0,
  padX = 14,
  padTop = 14,
  padBottom = 14,
  radius = 12,
  strokeWidth = 1.4,
  lift = false,
  onMeasuredHeight,
  layer = "mid",
}: {
  x: number;
  y: number;
  /** frame width — the card hugs this; height is MEASURED */
  w: number;
  title?: string;
  /** body paragraph — wraps to w − 2·padX, grows the card */
  text?: string;
  /** stroke + accent bar + title fill (pillar DNA) */
  color?: string;
  titleAlign?: "start" | "center";
  bodyAlign?: "start" | "center" | "end";
  /** height floor (e.g. to keep a row of cards uniform) */
  minH?: number;
  padX?: number;
  padTop?: number;
  padBottom?: number;
  radius?: number;
  strokeWidth?: number;
  /** soft card elevation (rect only — never the text) */
  lift?: boolean;
  /** Q4.3 grow-aware escape hatch: fires with the measured
   * height whenever wrapping changes it. */
  onMeasuredHeight?: (h: number) => void;
  /** Q4.4 layer taxonomy (ADR-0014) — cards are structure */
  layer?: LayerName;
}) {
  const bodySpec = SCENE_TYPOGRAPHY.body;
  const titleSpec = SCENE_TYPOGRAPHY.heading;
  const fontsTick = useFontsTick();
  /* the SAME wrap law SceneParagraph applies — measured in a
     hidden layer, re-ticked when webfonts settle */
  const budget = Math.max(60, w - padX * 2);
  const { rows: wrapped, measureEl } = useSvgWrap(text ?? "", budget, bodySpec.size, bodySpec.weight, text ? "wrap" : undefined);
  const rows = wrapped ?? (text ? [text] : []);
  const lineH = bodySpec.size * bodySpec.lineHeight;
  const h = cardHeight({
    titled: Boolean(title),
    rows: rows.length,
    lineH,
    padTop,
    padBottom,
    titleH: titleSpec.size * titleSpec.lineHeight,
    gap: 8,
    minH,
  });
  useDeclareSize({ h }, [h, fontsTick, wrapped !== null]);
  useLayoutEffect(() => {
    onMeasuredHeight?.(h);
  }, [h, onMeasuredHeight]);

  /* reading edge from the dominant string (the Note law) */
  const dir = textDir(title ?? text ?? "");
  const barX = dir === "rtl" ? x + w - 3.5 : x;
  const bodyTop = y + padTop + (title ? titleSpec.size * titleSpec.lineHeight + 8 : 0);
  const bodyX = x + padX;
  const bodyW = w - padX * 2;
  const titleY = y + padTop + 10; /* alphabetic baseline inside the title band */
  return (
    <g data-dw-layer={layer}>
      <rect x={x} y={y} width={w} height={h} rx={radius} fill="var(--card)" stroke={color} strokeWidth={strokeWidth} className={lift ? "dw-elev" : undefined} />
      <rect x={barX} y={y} width={3.5} height={h} rx={2} fill={color} />
      {title ? (
        <MixedLbl
          x={titleAlign === "center" ? x + w / 2 : dir === "rtl" ? x + w - padX : x + padX}
          y={titleY}
          size={titleSpec.size}
          weight={titleSpec.weight}
          fill={color}
          baseline="alphabetic"
          anchor={titleAlign === "center" ? "middle" : "start"}
          text={title}
        />
      ) : null}
      {text ? <SceneParagraph x={bodyX} y={bodyTop} w={bodyW} align={bodyAlign} fill="var(--ink-2)" text={text} /> : null}
      {measureEl}
    </g>
  );
}

/* ---------- Status marks ---------- */

export function Check({ x, y, size = 18, color = "var(--net-green)" }: { x: number; y: number; size?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 18})`} className="dw-elev">
      <circle r={11} fill="var(--card)" stroke={color} strokeWidth={2} />
      <path d="M -5 0 L -1.5 4 L 6 -4" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export function Cross({ x, y, size = 18, color = "var(--danger)" }: { x: number; y: number; size?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 18})`} className="dw-elev">
      <circle r={11} fill="var(--card)" stroke={color} strokeWidth={2} />
      <path d="M -4.5 -4.5 L 4.5 4.5 M 4.5 -4.5 L -4.5 4.5" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/* ---------- Revolute bearing (robotics) — drawn ABOVE links ---------- */

export function Bearing({
  x,
  y,
  n,
  r = 10,
  active = false,
}: {
  x: number;
  y: number;
  n?: number;
  r?: number;
  /** active joints breathe a soft halo (SMIL opacity — audit-safe) */
  active?: boolean;
}) {
  /* Step 8 — concentric precision: outer race + inner hub ring +
     quadrant crosshair through the hub; numbered tag gains a
     collar ring. Overall footprint (r, tag offset) preserved. */
  const hub = r * 0.42;
  const q = r * 0.6;
  return (
    <g>
      {active ? (
        <circle cx={x} cy={y} r={r * 1.9} fill="none" stroke="var(--mod-robotics)" strokeWidth={2}>
          <animate attributeName="opacity" values="0;0.32;0" dur="3.6s" repeatCount="indefinite" />
        </circle>
      ) : null}
      <circle cx={x} cy={y} r={r} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <circle cx={x} cy={y} r={hub} fill="none" stroke="var(--ink-3)" strokeWidth={1.1} opacity={0.85} />
      <g stroke="var(--ink-3)" strokeWidth={1.2} opacity={0.8}>
        <line x1={x - q} y1={y} x2={x + q} y2={y} />
        <line x1={x} y1={y - q} x2={x} y2={y + q} />
      </g>
      {n !== undefined ? (
        <g>
          <circle cx={x + r + 2} cy={y - r - 2} r={9.5} fill="none" stroke="var(--mod-robotics)" strokeWidth={1} opacity={0.55} />
          <circle cx={x + r + 2} cy={y - r - 2} r={8} fill="var(--mod-robotics)" />
          <text x={x + r + 2} y={y - r - 2} className="svg-lbl" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
            {n}
          </text>
        </g>
      ) : null}
    </g>
  );
}

/* ---------- Dimension line with end ticks (blueprint) ---------- */

export function DimLine({
  x1,
  y1,
  x2,
  y2,
  label,
  color = "var(--ink-3)",
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  color?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  /* Step 8 — precision fix: ticks are ALWAYS perpendicular to the
     measured run and the label offsets to the side on vertical
     runs. Previously vertical dimension lines drew PARALLEL ticks
     (near-invisible) and centered the label ON the line. */
  const horizontal = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
  const tick = (x: number, y: number) =>
    horizontal ? (
      <line x1={x} y1={y - 5} x2={x} y2={y + 5} />
    ) : (
      <line x1={x - 5} y1={y} x2={x + 5} y2={y} />
    );
  return (
    <g stroke={color} strokeWidth={1.2}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {tick(x1, y1)}
      {tick(x2, y2)}
      {label ? (
        horizontal ? (
          <MixedLbl x={mx} y={my - 8} size={12} fill={color} anchor="middle" text={label} />
        ) : (
          <MixedLbl x={mx + 8} y={my + 4} size={12} anchor="middle" fill={color} text={label} />
        )
      ) : null}
    </g>
  );
}

/* ---------- Step 8 — Aura: radial glow beneath active elements ---------- */

/**
 * Soft luminous halo (packet in flight, sensor eye, live port).
 * Radial-gradient circle — no CSS filter (usable even inside
 * ambient loops), bounded geometry, optional SMIL breath
 * (opacity-only: settle probe never sees it). Place BEFORE the
 * element it glows behind. `suffix` disambiguates two auras at
 * identical coordinates in one scene.
 */
export function Aura({
  x,
  y,
  r = 26,
  color = "var(--net-cyan)",
  pulse = true,
  dur = 3.6,
  peak = 0.9,
  suffix = "",
}: {
  x: number;
  y: number;
  r?: number;
  color?: string;
  pulse?: boolean;
  dur?: number;
  peak?: number;
  suffix?: string;
}) {
  const id = `dw-aura-${Math.round(x)}-${Math.round(y)}-${Math.round(r)}${suffix ? `-${suffix}` : ""}`;
  const rest = Math.max(0, peak * 0.72);
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={color} stopOpacity={0.5 * peak} />
        <stop offset="45%" stopColor={color} stopOpacity={0.2 * peak} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`}>
        {pulse ? (
          <animate attributeName="opacity" values={`${peak};${rest.toFixed(2)};${peak}`} dur={`${dur}s`} repeatCount="indefinite" />
        ) : null}
      </circle>
    </g>
  );
}

/* ---------- Step 8 — MotionTrail: comet fade behind a mover ---------- */

/**
 * Three round-capped segments fading in width and opacity,
 * lagged behind the element center. Direction is the element's
 * travel direction; the tail extends opposite. Static geometry
 * (deterministic); pair with the mover inside one motion group.
 */
export function MotionTrail({
  x,
  y,
  dir = "right",
  len = 26,
  color = "var(--net-cyan)",
  width = 5,
}: {
  x: number;
  y: number;
  dir?: "right" | "left" | "up" | "down";
  len?: number;
  color?: string;
  width?: number;
}) {
  const dirs: Record<string, [number, number]> = {
    right: [-1, 0],
    left: [1, 0],
    up: [0, 1],
    down: [0, -1],
  };
  const v = dirs[dir];
  const ux = v[0];
  const uy = v[1];
  const start = 9; /* gap behind the element center */
  const seg = (a: number, b: number, w: number, o: number) => (
    <line
      x1={x + ux * a}
      y1={y + uy * a}
      x2={x + ux * b}
      y2={y + uy * b}
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      opacity={o}
    />
  );
  return (
    <g aria-hidden="true" style={{ pointerEvents: "none" }}>
      {seg(start, start + len * 0.5, width, 0.4)}
      {seg(start + len * 0.55, start + len * 0.82, width * 0.7, 0.22)}
      {seg(start + len * 0.86, start + len, width * 0.45, 0.1)}
    </g>
  );
}

/* ---------- Grid of bit cells (ip-address & friends) ---------- */

export function BitCell({
  x,
  y,
  size = 34,
  on,
  color,
  label,
  onToggle,
  index,
}: {
  x: number;
  y: number;
  size?: number;
  on: boolean;
  color: string;
  label?: string;
  onToggle?: () => void;
  index: number;
}) {
  const interactive = Boolean(onToggle);
  return (
    <g
      style={interactive ? { cursor: "pointer" } : undefined}
      onClick={onToggle}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggle?.();
              }
            }
          : undefined
      }
      aria-label={interactive ? `bit ${index} ${on ? "on" : "off"}` : undefined}
    >
      <rect
        x={x}
        y={y}
        width={size}
        height={size}
        rx={6}
        fill={on ? color : "var(--card)"}
        stroke={on ? color : "var(--ink-3)"}
        strokeWidth={1.6}
        opacity={on ? 0.92 : 0.85}
      />
      <text
        x={x + size / 2}
        y={y + size / 2 + 1}
        className="svg-lbl"
        fontSize={16}
        fontWeight={600}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={on ? "var(--card)" : "var(--ink-2)"}
      >
        {label ?? (on ? "1" : "0")}
      </text>
    </g>
  );
}
