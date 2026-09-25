"use client";

/* ============================================================
   Q4.2 — Row / Column / Grid: gap + logical alignment stacks.

   Items carry their OWN size (fixed geometry, or measured at the
   call site with useMeasuredTextWidth / useMeasuredWidths —
   hooks cannot run per-item inside a map, so measurement stays
   at the scene level and the stack stays pure positioning).
   Placement is done by the pure kernel (geometry.ts):
   - Row: main axis along the READING direction (rtl flows
     right→left — array order IS reading order).
   - Column: stacked downward; cross "start" = reading start.
   - Grid: row-major cells in READING order.
   ============================================================ */

import type { ReactNode } from "react";
import {
  colPlace,
  gridPlace,
  rowPlace,
  stackBounds,
  translate,
  type AlignCross,
  type AlignMain,
  type Dir,
  type Rect,
  type Size,
} from "./geometry";
import { useDebugId, useDebugRect } from "./debug";

export interface StackItem {
  key: string;
  size: Size;
  node: (r: Rect) => ReactNode;
}

/** Q4.5 — the container outline a Stack registers with the dev
 * overlay (union of the translated child rects). */
function useStackDebug(kind: string, rects: Rect[], x: number, y: number): void {
  const abs = rects.map((r) => translate(r, x, y));
  const bounds = stackBounds(abs);
  const id = useDebugId("stack");
  useDebugRect(
    { id, kind: "stack", rect: bounds, label: kind },
    [bounds.x, bounds.y, bounds.w, bounds.h]
  );
}

export function Row({
  x,
  y,
  items,
  gap = 8,
  dir = "ltr",
  alignMain = "start",
  alignCross = "center",
  cross,
  main,
}: {
  x: number;
  y: number;
  items: StackItem[];
  gap?: number;
  dir?: Dir;
  alignMain?: AlignMain;
  alignCross?: AlignCross;
  /** container height (default: tallest item) */
  cross?: number;
  /** container width (default: packed extent) */
  main?: number;
}) {
  const rects = rowPlace(
    items.map((it) => it.size),
    { gap, cross, main, alignMain, alignCross, dir }
  );
  useStackDebug("Row", rects, x, y);
  return (
    <g>
      {items.map((it, i) => (
        <g key={it.key}>{it.node(translate(rects[i], x, y))}</g>
      ))}
    </g>
  );
}

export function Column({
  x,
  y,
  items,
  gap = 8,
  dir = "ltr",
  alignMain = "start",
  alignCross = "start",
  cross,
  main,
}: {
  x: number;
  y: number;
  items: StackItem[];
  gap?: number;
  dir?: Dir;
  alignMain?: AlignMain;
  alignCross?: AlignCross;
  /** container width (default: widest item) */
  cross?: number;
  /** container height (default: packed extent) */
  main?: number;
}) {
  const rects = colPlace(
    items.map((it) => it.size),
    { gap, cross, main, alignMain, alignCross, dir }
  );
  useStackDebug("Column", rects, x, y);
  return (
    <g>
      {items.map((it, i) => (
        <g key={it.key}>{it.node(translate(rects[i], x, y))}</g>
      ))}
    </g>
  );
}

export function Grid({
  x,
  y,
  items,
  cols,
  gapH = 8,
  gapV = 8,
  dir = "ltr",
  cellW,
  cellH,
}: {
  x: number;
  y: number;
  items: StackItem[];
  cols: number;
  gapH?: number;
  gapV?: number;
  dir?: Dir;
  cellW?: number;
  cellH?: number;
}) {
  const rects = gridPlace(
    items.map((it) => it.size),
    { cols, gapH, gapV, cellW, cellH, dir }
  );
  useStackDebug("Grid", rects, x, y);
  return (
    <g>
      {items.map((it, i) => (
        <g key={it.key}>{it.node(translate(rects[i], x, y))}</g>
      ))}
    </g>
  );
}
