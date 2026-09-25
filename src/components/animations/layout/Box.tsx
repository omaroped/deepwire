"use client";

/* ============================================================
   Q4.2 — Box: measured content + padding.

   A blueprint card that SIZES ITSELF from its content:
   - `pad` is LOGICAL (start = reading start; geometry never
     mirrors — the Insets law in geometry.ts).
   - Width: explicit `w`, or hugged to the declared content width
     (a BoxText child reports its measured single-line width).
   - Height: explicit `h`, or grown to the declared content
     height (the Note grow law, generalized — the Q4.3
     grow-aware-cards foundation).
   - Children receive the CONTENT rect through the render prop
     and place themselves inside it; a child component reports
     its measured size with useDeclareSize().

   Contract: ONE declarer per Box (the largest declaration wins
   when several children declare). Stacking is Row/Column's job.

   Frame (optional): blueprint card — fill + stroke + accent bar
   riding the reading-start edge (Note's visual DNA).
   ============================================================ */

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  contentRect,
  padOf,
  type Dir,
  type PadSpec,
  type Rect,
  type Size,
} from "./geometry";
import { useDebugId, useDebugRect } from "./debug";

/* ---------- declaration machinery ---------- */

type Declared = { w: number | null; h: number | null };
type DeclareFn = (size: Partial<Size> | null) => void;

const DeclareCtx = createContext<DeclareFn | null>(null);
const ContentCtx = createContext<Rect | null>(null);

/** Child components call this to report measured size to the
 * enclosing Box. Null clears the declaration. Pass every value
 * the size depends on via the deps array. */
export function useDeclareSize(size: Partial<Size> | null, deps: unknown[]): void {
  const declare = useContext(DeclareCtx);
  const key = size ? `${size.w ?? "*"}x${size.h ?? "*"}` : "none";
  useLayoutEffect(() => {
    declare?.(size);
    return () => declare?.(null);
    /* deps note: `key` summarizes `size`; the rest are caller-owned */
  }, [key, declare, ...deps]);
}

/** The content rect of the enclosing Box (null outside one). */
export function useBoxContent(): Rect | null {
  return useContext(ContentCtx);
}

/* ---------- Box ---------- */

export interface BoxFrame {
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  radius?: number;
  /** accent bar on the reading-start edge (Note DNA) */
  accent?: string;
  /** soft elevation class (dw-elev) */
  lift?: boolean;
}

export function Box({
  x,
  y,
  w,
  h,
  pad = 0,
  dir = "ltr",
  frame,
  minW = 0,
  minH = 0,
  children,
}: {
  x: number;
  y: number;
  /** explicit width; omitted → hug declared content width */
  w?: number;
  /** explicit height; omitted → grow to declared content height */
  h?: number;
  pad?: PadSpec;
  /** reading direction of the PADDING (content flows from start) */
  dir?: Dir;
  frame?: BoxFrame | null;
  minW?: number;
  minH?: number;
  children?: (content: Rect) => ReactNode;
}) {
  const insets = padOf(pad);
  const [declared, setDeclared] = useState<Declared>({ w: null, h: null });
  /* MERGE semantics: children may declare w and h independently
   * (auto-width Box: the child declares both; fixed-width Box:
   * the child declares only h). Replace semantics would fight the
   * wrap feedback loop and collapse the frame. */
  const declare = useCallback<DeclareFn>((next) => {
    setDeclared((prev) => {
      const nw = next?.w ?? prev.w;
      const nh = next?.h ?? prev.h;
      return prev.w === nw && prev.h === nh ? prev : { w: nw, h: nh };
    });
  }, []);

  const innerW = w != null ? Math.max(0, w - insets.start - insets.end) : declared.w ?? 0;
  const innerH = h != null ? Math.max(0, h - insets.top - insets.bottom) : declared.h ?? 0;
  const frameW = Math.max(minW, w ?? innerW + insets.start + insets.end);
  const frameH = Math.max(minH, h ?? innerH + insets.top + insets.bottom);
  const frameRect: Rect = { x, y, w: frameW, h: frameH };
  const content = contentRect(frameRect, insets, dir);

  /* Q4.5 — dev overlay (?debug=layout): the frame box + the dashed
   * content rect (the band between = the padding margin). No-op
   * unless the dev overlay provider is mounted. */
  const dbgFrame = useDebugId("box");
  const dbgContent = useDebugId("content");
  useDebugRect(
    { id: dbgFrame, kind: "box", rect: frameRect },
    [frameRect.x, frameRect.y, frameRect.w, frameRect.h]
  );
  useDebugRect(
    { id: dbgContent, kind: "content", rect: content },
    [content.x, content.y, content.w, content.h]
  );

  const ctx = useMemo(() => ({ declare }), [declare]);

  return (
    <g>
      {frame ? (
        <g>
          <rect
            x={frameRect.x}
            y={frameRect.y}
            width={frameRect.w}
            height={frameRect.h}
            rx={frame.radius ?? 10}
            fill={frame.fill ?? "var(--card)"}
            stroke={frame.stroke}
            strokeWidth={frame.strokeWidth ?? 1.4}
            className={frame.lift ? "dw-elev" : undefined}
          />
          {frame.accent ? (
            <rect
              x={dir === "rtl" ? frameRect.x + frameRect.w - 3.5 : frameRect.x}
              y={frameRect.y}
              width={3.5}
              height={frameRect.h}
              rx={2}
              fill={frame.accent}
            />
          ) : null}
        </g>
      ) : null}
      <DeclareCtx.Provider value={ctx.declare}>
        <ContentCtx.Provider value={content}>
          {children ? children(content) : null}
        </ContentCtx.Provider>
      </DeclareCtx.Provider>
    </g>
  );
}

/* ---------- BoxText: the canonical declarer ---------- */

import { SCENE_TYPOGRAPHY, type SceneTextRole, textDir } from "../typography";
import { useSvgWrap, useMeasuredTextWidth, codeAwareChildren } from "../scene-text";
import { useFontsTick } from "./measure";

/** Text that declares its measured size to the enclosing Box:
 * - inside a fixed-width Box it wraps to the content width and
 *   declares the wrapped HEIGHT (grow-aware);
 * - inside an auto-width Box it stays single-line and declares
 *   BOTH width and height (shrink-to-fit pill/card).
 * Rows flow downward from the content top; per-row direction and
 * logical alignment follow the R7.2/R7.3 laws. */
export function BoxText({
  text,
  role = "body",
  align = "start",
  vAlign = "top",
  fill = "var(--stage-ink)",
  opacity = 1,
  className,
}: {
  text: string;
  role?: SceneTextRole;
  align?: "start" | "center" | "end";
  /** vertical placement of the row block inside the content rect */
  vAlign?: "top" | "center" | "bottom";
  fill?: string;
  opacity?: number;
  className?: string;
}) {
  const spec = SCENE_TYPOGRAPHY[role];
  const content = useBoxContent();
  const fontsTick = useFontsTick();
  const budget = content && content.w > 0 ? content.w : undefined;
  const { rows, measureEl } = useSvgWrap(text, budget, spec.size, spec.weight, budget ? "wrap" : undefined);
  /* auto-width Box: also measure the single-line width to declare */
  const [singleW, singleMeasureEl] = useMeasuredTextWidth(text, spec.size, spec.weight, !budget);

  const painted = rows ?? [text];
  const lineH = spec.size * spec.lineHeight;
  const h = painted.length * lineH;
  useDeclareSize(
    budget ? { h } : { w: singleW ?? undefined, h },
    [h, singleW, fontsTick, painted.length, budget != null]
  );

  const y0 = content ? content.y + (vAlign === "center" ? (content.h - h) / 2 : vAlign === "bottom" ? content.h - h : 0) : 0;
  const x0 = content ? content.x : 0;
  const w0 = content ? content.w : 0;

  return (
    <g opacity={opacity}>
      {painted.map((row, i) => {
        const rowDir = textDir(row);
        const anchor =
          align === "center" ? ("middle" as const) : (align as "start" | "end");
        const rx =
          align === "center"
            ? x0 + w0 / 2
            : align === "start"
              ? rowDir === "rtl"
                ? x0 + w0
                : x0
              : rowDir === "rtl"
                ? x0
                : x0 + w0;
        return (
          <text
            key={`${i}-${row}`}
            x={rx}
            y={y0 + (i + 0.5) * lineH}
            className={className ? `svg-lbl ${className}` : "svg-lbl"}
            fontSize={spec.size}
            fontWeight={spec.weight}
            textAnchor={anchor}
            dominantBaseline="middle"
            fill={fill}
            style={{ direction: rowDir, unicodeBidi: "isolate", whiteSpace: "pre" }}
          >
            {codeAwareChildren(row)}
          </text>
        );
      })}
      {measureEl}
      {singleMeasureEl}
    </g>
  );
}
