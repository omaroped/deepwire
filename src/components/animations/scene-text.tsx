"use client";

/* ============================================================
   SceneText: the scene text primitive that replaces Lbl
   (gradually — migrates scenes module by module).

   Laws enforced here:
   - Per-string direction: textDir decides, never the
     page or scene root; unicode-bidi: isolate per node.
   - Logical align: "start" is the reading start of the
     STRING; resolveAnchor() maps it to the physical text-anchor
     (Arabic start = right edge, Latin start = left edge).
   - Font by role: size/weight/family come from
     SCENE_TYPOGRAPHY roles — scenes never pick raw sizes.
   - fit="shrink" never crosses MIN_EFFECTIVE_TEXT_PX:
     legibility beats fit; at the floor overflow is honest.

   Geometry note: SceneText does NOT mirror geometry. x/y are
   physical stage coordinates, exactly like Lbl.
   ============================================================ */

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  SCENE_TYPOGRAPHY,
  type SceneTextRole,
  textDir,
  resolveAnchor,
  anchorFor,
  shrinkSize,
  splitCodeTokens,
  MIN_EFFECTIVE_TEXT_PX,
} from "./typography";
import { useFontsTick } from "./layout/measure";

const MONO_STACK =
  "var(--font-mono-latin), var(--font-arabic), ui-monospace, monospace";

/* ------------------------------------------------------------
   Shared measurement machinery (one implementation, every text primitive): hidden offscreen <text> measured after DOM
   commit and re-measured once webfonts finish, so geometry is
   deterministic for SSR paint and the audit runner (law).
   ------------------------------------------------------------ */

/** single-line width of `text` rendered at fontSize/weight (null until measured) */
export function useMeasuredTextWidth(
  text: string,
  fontSize: number,
  weight: number,
  enabled = true
): readonly [number | null, ReactNode] {
  const ref = useRef<SVGTextElement | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const fontsTick = useFontsTick();
  useLayoutEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    /* jsdom/node: no SVG geometry API — the SSR minimum stands, no loop */
    const geom = el.getComputedTextLength?.bind(el);
    if (!geom) return;
    let raf = 0;
    let tries = 0;
    let alive = true;
    const measure = (): void => {
      if (!alive) return;
      const w = geom();
      if (w != null && w > 0) {
        setWidth((prev) => (prev != null && Math.abs(prev - w) < 0.5 ? prev : w));
        return;
      }
      /* width 0 = the subtree is not renderable yet (a display:none
         ancestor — e.g. the phoneHidden CSS swap): the old code pinned
         the pill at the 46 u SSR minimum FOREVER (the nat s1/s2
         «203.0.113.7» overflow, ORDERS 16:44 L10). Retry each frame
         until the element renders or the bound is hit (~10 s at 60fps). */
      if (++tries <= 600) raf = requestAnimationFrame(measure);
    };
    measure();
    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
    };
  }, [text, fontSize, weight, fontsTick, enabled]);
  const measureEl = enabled ? (
    <text
      ref={ref}
      x={-2000}
      y={-2000}
      className="svg-lbl"
      fontSize={fontSize}
      fontWeight={weight}
      opacity={0}
      aria-hidden="true"
      style={{ pointerEvents: "none", whiteSpace: "pre" }}
    >
      {text}
    </text>
  ) : null;
  return [width, measureEl] as const;
}

/** greedy word-wrap (+ optional floored shrink) against a hidden layer.
 * Exported for the layout primitives (BoxText) — one wrap
 * implementation for the whole text system. */
export function useSvgWrap(
  text: string,
  maxWidth: number | undefined,
  size: number,
  weight: number,
  mode: "wrap" | "shrink" | undefined
): { rows: string[] | null; fontSize: number; measureEl: ReactNode } {
  const ref = useRef<SVGTextElement | null>(null);
  const [rows, setRows] = useState<string[] | null>(null);
  const [fontSize, setFontSize] = useState<number>(size);
  const fontsTick = useFontsTick();
  const wantsMeasure = Boolean(maxWidth && mode);
  useLayoutEffect(() => {
    if (!wantsMeasure) {
      setRows(null);
      setFontSize(size);
      return;
    }
    const el = ref.current;
    const budget = maxWidth ?? 0;
    if (!el || budget <= 0) return;
    const width = el.getComputedTextLength?.() ?? 0;
    if (mode === "shrink") {
      setRows(null);
      setFontSize(shrinkSize(size, width, budget, MIN_EFFECTIVE_TEXT_PX));
      return;
    }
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
    setFontSize(size);
  }, [text, maxWidth, mode, size, weight, fontsTick, wantsMeasure]);
  const measureEl = wantsMeasure ? (
    <text
      ref={ref}
      x={-2000}
      y={-2000}
      className="svg-lbl"
      fontSize={size}
      fontWeight={weight}
      opacity={0}
      aria-hidden="true"
      style={{ pointerEvents: "none", whiteSpace: "pre" }}
    >
      {text}
    </text>
  ) : null;
  return { rows, fontSize, measureEl };
}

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
  const { rows, fontSize, measureEl } = useSvgWrap(text, maxWidth, spec.size, spec.weight, fit);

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
      {measureEl}
    </g>
  );
}

/* ============================================================
   Q3.5 — Code primitive family.

   Code tokens (append("سكر"), 192.168.1.10, SYN, .com) are
   ALWAYS ltr + isolated + mono — even when the token
   contains Arabic string literals. That is the difference from
   SceneText: prose lets the string pick its direction; code is
   ltr by contract.
   ============================================================ */

/** Standalone code/protocol token on the stage. */
export function Code({
  x,
  y,
  text,
  role = "code",
  align = "center",
  fill = "var(--stage-ink)",
  opacity = 1,
  className,
}: {
  x: number;
  y: number;
  text: string;
  role?: "code" | "numeric";
  /** logical align resolved against the token's forced-ltr base */
  align?: "start" | "center" | "end";
  fill?: string;
  opacity?: number;
  className?: string;
}) {
  const spec = SCENE_TYPOGRAPHY[role];
  return (
    <text
      x={x}
      y={y}
      className={className ? `svg-lbl ${className}` : "svg-lbl"}
      fontSize={spec.size}
      fontWeight={spec.weight}
      textAnchor={anchorFor(align, "ltr")}
      dominantBaseline="middle"
      fill={fill}
      opacity={opacity}
      style={{
        direction: "ltr",
        unicodeBidi: "isolate",
        whiteSpace: "pre",
        fontFamily: MONO_STACK,
      }}
    >
      {text}
    </text>
  );
}

/** Embed a code token inside a parent <text> (mixed sentence):
 * an LTR mono island the Unicode bidi algorithm cannot puncture —
 * the ".com" dot stays glued to its token. */
export function CodeTspan({
  text,
  fill,
  className,
}: {
  text: string;
  fill?: string;
  className?: string;
}) {
  return (
    <tspan
      fill={fill}
      className={className}
      style={{ direction: "ltr", unicodeBidi: "isolate", fontFamily: MONO_STACK }}
    >
      {text}
    </tspan>
  );
}

/** Children builder shared by MixedLbl and the Note measurement layer:
 * splits a sentence into prose runs and isolated code-token tspans. */
export function codeAwareChildren(text: string): ReactNode[] {
  return splitCodeTokens(text).map((p, i) =>
    p.code ? <CodeTspan key={`code-${i}`} text={p.text} /> : p.text
  );
}

/** Children builder for CODE lines (the inverse of codeAwareChildren):
 * the whole run is Python source that READS left-to-right; Arabic
 * fragments inside (string literals, dict keys) become rtl-isolated
 * tspans so the UBA cannot reorder the call around them. Used with
 * the parent's forced-ltr isolate + data-dw-code contract. */
export function codeLtrChildren(text: string): ReactNode[] {
  const parts = text.split(/([\u0600-\u06FF][\u0600-\u06FF\s\u0640]*)/g);
  return parts
    .filter((p) => p.length > 0)
    .map((p, i) =>
      /[\u0600-\u06FF]/.test(p) ? (
        <tspan
          key={`ar-${i}`}
          style={{ direction: "rtl", unicodeBidi: "isolate" }}
        >
          {p}
        </tspan>
      ) : (
        p
      )
    );
}

/** Lbl that isolates protocol tokens (.com, example.com, IPv4) inside
 * the sentence as LTR mono islands. Identical geometry to Lbl when the
 * string carries no token. `anchor` is LOGICAL — "start" is the
 * reading start of the string; pass `phys` to pin the physical anchor
 * explicitly (block-coherent note rows). */
export function MixedLbl({
  x,
  y,
  text,
  size = 14,
  fill = "var(--stage-ink)",
  weight = 400,
  anchor = "middle",
  phys,
  opacity = 1,
  className,
  baseline = "middle",
  code,
}: {
  x: number;
  y: number;
  text: string;
  size?: number;
  fill?: string;
  weight?: number;
  /** logical align — resolved against the string's own direction */
  anchor?: "start" | "middle" | "end";
  /** explicit physical anchor — wins over the logical resolution */
  phys?: "start" | "middle" | "end";
  opacity?: number;
  className?: string;
  /** Note rows keep the alphabetic baseline their wrap math assumes */
  baseline?: "middle" | "alphabetic";
  /** CODE line (the Q3.5 data-dw-code contract, Director 17:21): the
   * whole run reads left-to-right — forced ltr + isolate on the node
   * (exempt from the rtl law like the guided Code primitive), Arabic
   * fragments inside become rtl-isolated tspans so a string literal
   * can never reorder the call around itself. */
  code?: boolean;
}) {
  const dir = code ? "ltr" : textDir(text);
  const physical: "start" | "middle" | "end" =
    phys ?? (anchor === "middle" ? "middle" : resolveAnchor(anchor, text));
  const children = code ? codeLtrChildren(text) : codeAwareChildren(text);
  return (
    <text
      x={x}
      y={y}
      className={className ? `svg-lbl ${className}` : "svg-lbl"}
      fontSize={size}
      fontWeight={weight}
      textAnchor={physical}
      dominantBaseline={baseline}
      fill={fill}
      opacity={opacity}
      {...(code ? { "data-dw-code": "true" } : {})}
      style={{ direction: dir, unicodeBidi: "isolate", whiteSpace: "pre" }}
    >
      {children}
    </text>
  );
}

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
