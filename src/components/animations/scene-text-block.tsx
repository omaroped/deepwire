/* ============================================================
   Scene text — SceneParagraph + useMeasuredWidths (split from
   scene-text.tsx, W6-P6.1 file-size ratchet). Re-exported from
   ./scene-text (barrel) — import from there.
   ============================================================ */

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { SCENE_TYPOGRAPHY, type SceneTextRole, textDir } from "./typography";
import { useFontsTick } from "./layout/measure";
import { useSvgWrap } from "./scene-text";

/** Q3.6 — SceneParagraph: top-flowing prose block that replaces
 * foreignObject divs. Role font, per-string direction,
 * logical anchoring: "start" rows anchor at the reading start —
 * for rtl text the block right-aligns inside the budget. Rows wrap
 * within `w` and flow downward from `y` (row i centers at
 * y + (i + 0.5) * lineHeight). */
export function SceneParagraph({
  x,
  y,
  w,
  text,
  role = "body",
  fill = "var(--ink-2)",
  align = "start",
  opacity = 1,
  className,
}: {
  /** left edge of the paragraph box */
  x: number;
  /** top edge of the paragraph box (row 0 paints just below it) */
  y: number;
  /** wrap budget in stage px */
  w: number;
  text: string;
  role?: SceneTextRole;
  fill?: string;
  /** logical align of the block */
  align?: "start" | "center" | "end";
  opacity?: number;
  className?: string;
}) {
  const spec = SCENE_TYPOGRAPHY[role];
  const { rows, measureEl } = useSvgWrap(text, w, spec.size, spec.weight, "wrap");
  const painted = rows ?? [text];
  const lineH = spec.size * spec.lineHeight;
  return (
    <g opacity={opacity}>
      {painted.map((row, i) => {
        const rowDir = textDir(row);
        // SVG text-anchor is direction-aware: "start" = reading start
        // (right edge for rtl, left edge for ltr). rowX therefore lands
        // the correct physical edge inside the paragraph box.
        const rowAnchor =
          align === "center" ? "middle" : (align as "start" | "end");
        const rowX =
          align === "center"
            ? x + w / 2
            : align === "start"
              ? rowDir === "rtl"
                ? x + w
                : x
              : rowDir === "rtl"
                ? x
                : x + w;
        return (
          <text
            key={`${i}-${row}`}
            x={rowX}
            y={y + (i + 0.5) * lineH}
            className={className ? `svg-lbl ${className}` : "svg-lbl"}
            fontSize={spec.size}
            fontWeight={spec.weight}
            textAnchor={rowAnchor}
            dominantBaseline="middle"
            fill={fill}
            style={{ direction: rowDir, unicodeBidi: "isolate", whiteSpace: "pre" }}
          >
            {row}
          </text>
        );
      })}
      {measureEl}
    </g>
  );
}

/** Q3.6 — widths for a STATIC list of strings in one hidden layer (hooks
 * cannot be called per-item inside maps). Widths[i] corresponds to
 * texts[i]; all start at 0 until the layout effect measures. */
export function useMeasuredWidths(
  texts: string[],
  fontSize: number,
  weight: number,
  enabled = true
): readonly [number[], ReactNode] {
  const refs = useRef<Array<SVGTextElement | null>>([]);
  const [widths, setWidths] = useState<number[]>(() => texts.map(() => 0));
  const fontsTick = useFontsTick();
  useLayoutEffect(() => {
    if (!enabled) return;
    const next = texts.map((_, i) => refs.current[i]?.getComputedTextLength?.() ?? 0);
    setWidths((prev) =>
      prev.length === next.length && prev.every((p, i) => Math.abs(p - (next[i] ?? 0)) < 0.5)
        ? prev
        : next
    );
  }, [texts, fontSize, weight, fontsTick, enabled]);
  const measureEl = enabled ? (
    <g opacity={0} aria-hidden="true" style={{ pointerEvents: "none" }}>
      {texts.map((t, i) => (
        <text
          key={`${i}-${t}`}
          ref={(el) => {
            refs.current[i] = el;
          }}
          x={-2000}
          y={-2000 - i * 20}
          className="svg-lbl"
          fontSize={fontSize}
          fontWeight={weight}
          style={{ whiteSpace: "pre" }}
        >
          {t}
        </text>
      ))}
    </g>
  ) : null;
  return [widths, measureEl] as const;
}
