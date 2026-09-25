/* ============================================================
   Q4.2 — Layout kernel: pure geometry for the SVG scene
   primitives (Box / Row / Column / Grid / Slot / Anchor).

   Laws this module enforces (pure, unit-tested — no React, no
   DOM, deterministic for SSR paint and the audit runner):
   - Logical over physical (R7.3): "start" is the READING start
     of the composition direction; rtl mirrors the main axis and
     the cross axis, never the coordinates themselves.
   - Scene root stays direction:ltr — geometry never mirrors;
     these helpers do the logical→physical mapping explicitly.
   - Determinism: same inputs → same rects; no randomness, no
     environment reads. Anchor side choice is a pure function.

   Units: stage units (960×540 landscape / 540×960 portrait).
   ============================================================ */

export type Dir = "rtl" | "ltr";

export interface Size {
  w: number;
  h: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Logical padding: start/end ride the READING direction, top/bottom
 * are physical. (Note's padX applied this by hand; this is the law.) */
export interface Insets {
  start: number;
  end: number;
  top: number;
  bottom: number;
}

export type PadSpec =
  | number
  | {
      /** horizontal padding, both sides (overridden by start/end) */
      inline?: number;
      /** vertical padding, both sides (overridden by top/bottom) */
      block?: number;
      start?: number;
      end?: number;
      top?: number;
      bottom?: number;
    };

export function padOf(pad: PadSpec | undefined): Insets {
  if (pad == null) return { start: 0, end: 0, top: 0, bottom: 0 };
  if (typeof pad === "number") return { start: pad, end: pad, top: pad, bottom: pad };
  const inline = pad.inline ?? 0;
  const block = pad.block ?? 0;
  return {
    start: pad.start ?? inline,
    end: pad.end ?? inline,
    top: pad.top ?? block,
    bottom: pad.bottom ?? block,
  };
}

/** Frame rect → content rect (logical padding applied per reading dir). */
export function contentRect(frame: Rect, pad: Insets, dir: Dir): Rect {
  const w = Math.max(0, frame.w - pad.start - pad.end);
  return {
    x: dir === "rtl" ? frame.x + pad.end : frame.x + pad.start,
    y: frame.y + pad.top,
    w,
    h: Math.max(0, frame.h - pad.top - pad.bottom),
  };
}

/** Content rect → frame rect (the inverse of contentRect). */
export function frameRect(content: Rect, pad: Insets, dir: Dir): Rect {
  return {
    x: dir === "rtl" ? content.x - pad.end : content.x - pad.start,
    y: content.y - pad.top,
    w: content.w + pad.start + pad.end,
    h: content.h + pad.top + pad.bottom,
  };
}

/* ------------------------------------------------------------
   Extents
   ------------------------------------------------------------ */

/** Row footprint: main axis horizontal. w = sum + gaps, h = tallest child. */
export function rowExtent(sizes: Size[], gap: number): Size {
  const w = sizes.reduce((s, z) => s + z.w, 0) + Math.max(0, sizes.length - 1) * gap;
  const h = sizes.reduce((m, z) => Math.max(m, z.h), 0);
  return { w, h };
}

/** Column footprint: main axis vertical. h = sum + gaps, w = widest child. */
export function colExtent(sizes: Size[], gap: number): Size {
  const h = sizes.reduce((s, z) => s + z.h, 0) + Math.max(0, sizes.length - 1) * gap;
  const w = sizes.reduce((m, z) => Math.max(m, z.w), 0);
  return { w, h };
}

/* ------------------------------------------------------------
   Placement — all return rects RELATIVE to a (0,0) container of
   the given main/cross size; callers translate to absolute x/y.
   ------------------------------------------------------------ */

export type AlignMain = "start" | "center" | "end";
export type AlignCross = "start" | "center" | "end" | "stretch";

export interface PlaceOpts {
  gap: number;
  /** container cross size (default: tallest / widest child) */
  cross?: number;
  /** container main size (default: packed extent) */
  main?: number;
  alignMain?: AlignMain;
  alignCross?: AlignCross;
  dir?: Dir;
}

/** Row: children laid along the READING direction (rtl → first child
 * at the right). Cross axis = vertical. */
export function rowPlace(sizes: Size[], opts: PlaceOpts): Rect[] {
  const dir = opts.dir ?? "ltr";
  const gap = opts.gap;
  const ext = rowExtent(sizes, gap);
  const cross = opts.cross ?? ext.h;
  const main = opts.main ?? ext.w;
  const alignMain = opts.alignMain ?? "start";
  const startOffset =
    alignMain === "center" ? (main - ext.w) / 2 : alignMain === "end" ? main - ext.w : 0;
  let cursor = 0;
  return sizes.map((z) => {
    const mainPos = cursor;
    cursor += z.w + gap;
    const x =
      dir === "rtl" ? main - startOffset - mainPos - z.w : startOffset + mainPos;
    const alignCross = opts.alignCross ?? "center";
    return {
      x,
      y: crossY(z.h, cross, alignCross),
      w: z.w,
      h: alignCross === "stretch" ? cross : z.h,
    };
  });
}

/** Column: children stacked downward. Cross axis = horizontal, and
 * cross "start" is the READING start (right edge for rtl). */
export function colPlace(sizes: Size[], opts: PlaceOpts): Rect[] {
  const dir = opts.dir ?? "ltr";
  const gap = opts.gap;
  const ext = colExtent(sizes, gap);
  const crossW = opts.cross ?? ext.w;
  const main = opts.main ?? ext.h;
  const alignMain = opts.alignMain ?? "start";
  const startOffset =
    alignMain === "center" ? (main - ext.h) / 2 : alignMain === "end" ? main - ext.h : 0;
  let cursor = 0;
  return sizes.map((z) => {
    const mainPos = cursor;
    cursor += z.h + gap;
    const alignCross = opts.alignCross ?? "start";
    return {
      x: crossX(z.w, crossW, alignCross, dir),
      y: startOffset + mainPos,
      w: alignCross === "stretch" ? crossW : z.w,
      h: z.h,
    };
  });
}

/** Grid: row-major cells in READING order (rtl rows flow right→left). */
export function gridPlace(
  sizes: Size[],
  opts: { cols: number; gapH: number; gapV: number; cellW?: number; cellH?: number; dir?: Dir }
): Rect[] {
  const dir = opts.dir ?? "ltr";
  const cols = Math.max(1, opts.cols);
  const cellW = opts.cellW ?? sizes.reduce((m, z) => Math.max(m, z.w), 0);
  const cellH = opts.cellH ?? sizes.reduce((m, z) => Math.max(m, z.h), 0);
  return sizes.map((z, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const cx = col * (cellW + opts.gapH);
    const x = dir === "rtl" ? cols * cellW + (cols - 1) * opts.gapH - cx - cellW : cx;
    return {
      x,
      y: row * (cellH + opts.gapV) + (cellH - z.h) / 2,
      w: z.w,
      h: z.h,
    };
  });
}

function crossY(h: number, cross: number, align: AlignCross): number {
  if (align === "stretch") return 0;
  if (align === "start") return 0;
  if (align === "end") return cross - h;
  return (cross - h) / 2;
}

function crossX(w: number, cross: number, align: AlignCross, dir: Dir): number {
  if (align === "stretch") return 0;
  if (align === "center") return (cross - w) / 2;
  if (align === "start") return dir === "rtl" ? cross - w : 0;
  return dir === "rtl" ? 0 : cross - w;
}

/* ------------------------------------------------------------
   Anchor — attach a label to a shape edge, side chosen by
   clearance (pure; the Anchor primitive consumes this).
   ------------------------------------------------------------ */

export type Side = "top" | "bottom" | "start" | "end";

/** Candidate label rect for one side of `shape`. */
export function anchorRect(shape: Rect, label: Size, side: Side, gap: number, dir: Dir): Rect {
  const cx = shape.x + shape.w / 2;
  const cy = shape.y + shape.h / 2;
  switch (side) {
    case "top":
      return { x: cx - label.w / 2, y: shape.y - gap - label.h, w: label.w, h: label.h };
    case "bottom":
      return { x: cx - label.w / 2, y: shape.y + shape.h + gap, w: label.w, h: label.h };
    case "start":
      // reading-start side: LEFT of the shape for ltr, RIGHT for rtl
      return dir === "rtl"
        ? { x: shape.x + shape.w + gap, y: cy - label.h / 2, w: label.w, h: label.h }
        : { x: shape.x - gap - label.w, y: cy - label.h / 2, w: label.w, h: label.h };
    case "end":
      return dir === "rtl"
        ? { x: shape.x - gap - label.w, y: cy - label.h / 2, w: label.w, h: label.h }
        : { x: shape.x + shape.w + gap, y: cy - label.h / 2, w: label.w, h: label.h };
  }
}

/** Euclidean gap between two rects (0 when they intersect). */
export function rectDist(a: Rect, b: Rect): number {
  const dx = Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w), 0);
  const dy = Math.max(b.y - (a.y + a.h), a.y - (b.y + b.h), 0);
  return Math.hypot(dx, dy);
}

/** Min distance from r to any obstacle (Infinity with none). */
export function minClearance(r: Rect, obstacles: Rect[]): number {
  let m = Infinity;
  for (const o of obstacles) m = Math.min(m, rectDist(r, o));
  return m;
}

export function intersects(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
}

/** Clamp r fully inside b (shrinking to b's size if larger). */
export function clampRect(r: Rect, b: Rect): Rect {
  const w = Math.min(r.w, b.w);
  const h = Math.min(r.h, b.h);
  return {
    x: Math.max(b.x, Math.min(r.x, b.x + b.w - w)),
    y: Math.max(b.y, Math.min(r.y, b.y + b.h - h)),
    w,
    h,
  };
}

export function translate(r: Rect, dx: number, dy: number): Rect {
  return { x: r.x + dx, y: r.y + dy, w: r.w, h: r.h };
}

export interface AnchorPick {
  side: Side;
  rect: Rect;
  /** min distance to the avoid set (Infinity when unobstructed) */
  clearance: number;
  /** true when the chosen side is not the first preference */
  flipped: boolean;
}

/** Choose the side with the best clearance. Preference order wins
 * ties; candidates that touch an obstacle are disqualified unless
 * every candidate collides (then the least-bad preferred side). */
export function pickAnchorSide(
  shape: Rect,
  label: Size,
  opts: {
    gap?: number;
    /** side order, most preferred first (default: bottom, end, top, start) */
    prefer?: Side[];
    avoid?: Rect[];
    bounds?: Rect;
    dir?: Dir;
  }
): AnchorPick {
  const gap = opts.gap ?? 8;
  const dir = opts.dir ?? "ltr";
  const order: Side[] =
    opts.prefer && opts.prefer.length > 0
      ? [...opts.prefer, ...(["bottom", "end", "top", "start"] as Side[]).filter((s) => !opts.prefer!.includes(s))]
      : ["bottom", "end", "top", "start"];
  const seen = new Set<Side>();
  const candidates = order.filter((s) => (seen.has(s) ? false : (seen.add(s), true)));

  let best: AnchorPick | null = null;
  for (const side of candidates) {
    let rect = anchorRect(shape, label, side, gap, dir);
    if (opts.bounds) rect = clampRect(rect, opts.bounds);
    const clearance = minClearance(rect, opts.avoid ?? []);
    const collides = (opts.avoid ?? []).some((o) => intersects(rect, o));
    const score = collides ? -1 : clearance;
    if (best === null || score > best.clearance) {
      best = {
        side,
        rect,
        clearance: score,
        flipped: side !== candidates[0],
      };
    }
    if (!collides && score === Infinity) break; // unobstructed first choice
  }
  return best!;
}

/* ============================================================
   Q4.3 — Grow-aware card height laws (pure, DOM-free).

   Note and Card measure their TEXT in the DOM (hidden layer,
   fonts-ready re-tick) but their HEIGHT is composed here so
   the shipped law and the unit-tested law are one and the
   same. Siblings position from these heights — never from a
   fixed y guess.
   ============================================================ */

/** Height of the scene `Note` card (shared.tsx): title band
 * (26 px when present) + one line box per wrapped row + 2·padY
 * − 6 optical trim. `rows` = TOTAL wrapped rows across lines. */
export function noteHeight(opts: { titled: boolean; rows: number; lineH: number; padY?: number }): number {
  const padY = opts.padY ?? 14;
  return (opts.titled ? 26 : 0) + opts.rows * opts.lineH + padY * 2 - 6;
}

/** Height of the scene `Card` (shared.tsx): top padding + title
 * band (when titled) + gap under the title + one line box per
 * wrapped body row + bottom padding, floored at `minH`. An
 * untitled card drops BOTH the title band and the gap. */
export function cardHeight(opts: {
  titled: boolean;
  rows: number;
  lineH: number;
  padTop?: number;
  padBottom?: number;
  titleH?: number;
  gap?: number;
  minH?: number;
}): number {
  const padTop = opts.padTop ?? 14;
  const padBottom = opts.padBottom ?? 14;
  const titleH = opts.titled ? (opts.titleH ?? 20) : 0;
  const gap = opts.titled ? (opts.gap ?? 8) : 0;
  const content = padTop + titleH + gap + opts.rows * opts.lineH + padBottom;
  return Math.max(opts.minH ?? 0, content);
}

/** Where the NEXT sibling goes after a grow-aware card: the
 * card's measured height plus the stacking gap (the law the
 * `onMeasuredHeight` escape hatch feeds). */
export function afterHeight(measuredH: number, gap = 8): number {
  return measuredH + gap;
}

/* ============================================================
   Q4.5 — Layout debug overlay laws (pure; debug.tsx consumes).

   Activation law: `?debug=layout` turns the overlay on ONLY in
   non-production builds. Production / audit-mode bundles are
   compiled with NODE_ENV=production → the overlay can never
   mount there, param or not (the law the unit test pins).
   ============================================================ */

/** `true` when the dev layout overlay may render for this URL
 * search + build environment. Pure string logic — no DOM. */
export function debugLayoutActive(search: string, nodeEnv: string): boolean {
  if (nodeEnv === "production") return false;
  try {
    return new URLSearchParams(search).get("debug") === "layout";
  } catch {
    return false;
  }
}

/** Bounding rect of a set of rects (the Stack outline Row /
 * Column / Grid register). Empty input → the zero rect. */
export function stackBounds(rects: Rect[]): Rect {
  if (rects.length === 0) return { x: 0, y: 0, w: 0, h: 0 };
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const r of rects) {
    minX = Math.min(minX, r.x);
    minY = Math.min(minY, r.y);
    maxX = Math.max(maxX, r.x + r.w);
    maxY = Math.max(maxY, r.y + r.h);
  }
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

/* ============================================================
   Q4.4 — Layer taxonomy (pure law; ADR-0014).

   Four paint strata, bg first. SVG paint order is DOM order,
   so a node whose layer ranks HIGHER legitimately paints over
   a lower one — that occlusion is INTENTIONAL. Same-layer or
   lower-layer cover remains a defect (misdeclared or real).
   ============================================================ */

export type LayerName = "bg" | "mid" | "fg" | "chrome";

export const LAYER_ORDER: LayerName[] = ["bg", "mid", "fg", "chrome"];

export function layerRank(l: LayerName): number {
  return LAYER_ORDER.indexOf(l);
}

/** `true` when the coverer legitimately paints over the covered
 * glyph (strictly higher layer). Same-layer or lower cover is
 * a defect the detector must still report. */
export function occlusionIntentional(covered: LayerName, coverer: LayerName): boolean {
  return layerRank(coverer) > layerRank(covered);
}
