"use client";

/* ============================================================
   Q3.4 — SceneText: the scene text primitive that replaces Lbl
   (gradually — Q3.7 migrates scenes module by module).

   Laws enforced here:
   - Per-string direction (R7.2): textDir() decides, never the
     page or scene root; unicode-bidi: isolate per node.
   - Logical align (R7.3): "start" is the reading start of the
     STRING; resolveAnchor() maps it to the physical text-anchor
     (Arabic start = right edge, Latin start = left edge).
   - Font by role (R7.1): size/weight/family come from
     SCENE_TYPOGRAPHY roles — scenes never pick raw sizes.
   - fit="shrink" never crosses MIN_EFFECTIVE_TEXT_PX (R7.5):
     legibility beats fit; at the floor overflow is honest.

   Geometry note: SceneText does NOT mirror geometry. x/y are
   physical stage coordinates, exactly like Lbl.
   ============================================================ */

import { useLayoutEffect, useRef, useState } from "react";
import {
  SCENE_TYPOGRAPHY,
  type SceneTextRole,
  textDir,
  resolveAnchor,
  shrinkSize,
  MIN_EFFECTIVE_TEXT_PX,
} from "./typography";

const MONO_STACK =
  "var(--font-mono-latin), var(--font-arabic), ui-monospace, monospace";

export function SceneText({
  x,
  y,
  text,
  role = "body",
  align = "center",
  fill = "var(--stage-ink)",
  maxWidth,
  fit,
  opacity = 1,
  className,
}: {
  x: number;
  y: number;
  /** string-only by design: direction/anchor/wrap need the final text */
  text: string;
  role?: SceneTextRole;
  /** logical align — resolved against the string's own direction */
  align?: "start" | "center" | "end";
  fill?: string;
  /** wrap/shrink budget in stage px (single-line budget) */
  maxWidth?: number;
  /** "wrap": break into rows within maxWidth; "shrink": scale down to fit (floored) */
  fit?: "wrap" | "shrink";
  opacity?: number;
  /** additive contract class merged after svg-lbl */
  className?: string;
}) {
  const spec = SCENE_TYPOGRAPHY[role];
  const dir = textDir(text);
  const anchor = resolveAnchor(align, text);
  const wantsMeasure = Boolean(maxWidth && (fit === "wrap" || fit === "shrink"));

  /* measurement layer pattern (same as Note M15): hidden text measured
     after DOM commit and again once webfonts finish loading, so wrapped
     geometry is deterministic for SSR paint and the audit runner. */
  const measureRef = useRef<SVGTextElement | null>(null);
  const [rows, setRows] = useState<string[] | null>(null);
  const [fontSize, setFontSize] = useState<number>(spec.size);
  const [fontsTick, setFontsTick] = useState(0);

  useLayoutEffect(() => {
    if (typeof document !== "undefined" && document.fonts) {
      let alive = true;
      document.fonts.ready.then(() => {
        if (alive) setFontsTick((n) => n + 1);
      });
      return () => {
        alive = false;
      };
    }
  }, []);

  useLayoutEffect(() => {
    if (!wantsMeasure) {
      setRows(null);
      setFontSize(spec.size);
      return;
    }
    const el = measureRef.current;
    const budget = maxWidth ?? 0;
    if (!el || budget <= 0) return;
    const width = el.getComputedTextLength?.() ?? 0;
    if (fit === "shrink") {
      setRows(null);
      setFontSize(shrinkSize(spec.size, width, budget, MIN_EFFECTIVE_TEXT_PX));
      return;
    }
    // wrap — greedy word packing at the base size
    const words = text.split(" ");
    const out: string[] = [];
    let line = "";
    for (const w of words) {
      const probe = line ? `${line} ${w}` : w;
      el.textContent = probe;
      const pw = el.getComputedTextLength?.() ?? 0;
      if (line && pw > budget) {
        out.push(line);
        line = w;
      } else {
        line = probe;
      }
    }
    el.textContent = text;
    if (line) out.push(line);
    setRows(out.length > 0 ? out : [text]);
    setFontSize(spec.size);
  }, [text, maxWidth, fit, spec.size, fontsTick, wantsMeasure]);

  const painted = rows ?? [text];
  const lineH = spec.size * spec.lineHeight;
  // logical start = the reading start; multi-row blocks extend DOWNWARD from y
  const y0 = painted.length > 1 ? y - ((painted.length - 1) * lineH) / 2 : y;

  return (
    <g opacity={opacity}>
      {painted.map((row, i) => (
        <text
          key={`${i}-${row}`}
          x={x}
          y={y0 + i * lineH}
          className={className ? `svg-lbl ${className}` : "svg-lbl"}
          fontSize={fontSize}
          fontWeight={spec.weight}
          textAnchor={anchor}
          dominantBaseline="middle"
          fill={fill}
          style={
            spec.family === "mono"
              ? {
                  direction: dir,
                  unicodeBidi: "isolate",
                  whiteSpace: "pre",
                  fontFamily: MONO_STACK,
                }
              : { direction: dir, unicodeBidi: "isolate", whiteSpace: "pre" }
          }
        >
          {row}
        </text>
      ))}
      {wantsMeasure ? (
        <text
          ref={measureRef}
          x={-2000}
          y={-2000}
          className="svg-lbl"
          fontSize={spec.size}
          opacity={0}
          aria-hidden="true"
          style={{ pointerEvents: "none", whiteSpace: "pre" }}
        >
          {text}
        </text>
      ) : null}
    </g>
  );
}
