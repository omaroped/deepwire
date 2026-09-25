"use client";

/* ============================================================
   Q4.2 — Anchor: attach a label to a shape edge with
   AUTOMATIC side choice.

   The label measures through the shared measurement layer
   (fonts-ready re-run, M15); the side is picked by the pure
   `pickAnchorSide` kernel: preferred order first, obstacles
   disqualify, bounds clamp. Bidi law (R7.2) rides on MixedLbl,
   so the label may be Arabic prose with code-token islands.

   Physical anchoring per side:
   - top/bottom → centered ("middle")
   - start (reading-start side of the shape) → the label hugs
     the shape with its reading-END edge ("end")
   - end → the label hugs the shape with its reading-START edge
     ("start")
   ============================================================ */

import { pickAnchorSide, translate, type Dir, type Rect, type Side } from "./geometry";
import { SCENE_TYPOGRAPHY, type SceneTextRole } from "../typography";
import { MixedLbl, useMeasuredTextWidth } from "../scene-text";
import { useDebugId, useDebugRect } from "./debug";

export function Anchor({
  shape,
  label,
  dir = "ltr",
  role = "caption",
  gap = 8,
  prefer,
  avoid,
  bounds,
  fill = "var(--ink-2)",
  weight,
  leader = false,
  opacity = 1,
}: {
  /** the shape to label (stage coordinates) */
  shape: Rect;
  label: string;
  /** reading direction of the LABEL (R7.2 — the string decides in MixedLbl;
   * this dir only biases the SIDE candidates) */
  dir?: Dir;
  role?: SceneTextRole;
  gap?: number;
  /** side order, most preferred first (default: bottom, end, top, start) */
  prefer?: Side[];
  /** rects the label must clear (other shapes/labels) */
  avoid?: Rect[];
  /** keep the label inside this rect (e.g. the stage slot) */
  bounds?: Rect;
  fill?: string;
  weight?: number;
  /** draw a hairline leader from the shape edge to the label */
  leader?: boolean;
  opacity?: number;
}) {
  const spec = SCENE_TYPOGRAPHY[role];
  const [width, measureEl] = useMeasuredTextWidth(label, spec.size, weight ?? spec.weight);
  const labelSize = { w: width ?? 0, h: spec.size * spec.lineHeight };
  /* the shape itself is always an obstacle: a bounds-clamped side
   * candidate must never sit on the shape it labels */
  const obstacles = [shape, ...(avoid ?? [])];
  const pick = pickAnchorSide(shape, labelSize, { gap, prefer, avoid: obstacles, bounds, dir });
  const r = pick.rect;

  /* Q4.5 — dev overlay (?debug=layout): RED warning when the side
   * choice is suboptimal — the preferred side was not usable
   * (flipped) or every candidate collides (clearance < 0). */
  const firstPrefer = prefer && prefer.length > 0 ? prefer[0] : "bottom";
  const dbgWarn = pick.flipped || pick.clearance < 0;
  const dbgLabel =
    pick.clearance < 0
      ? `anchor BLOCKED · ${pick.side}`
      : pick.flipped
        ? `anchor flipped · ${firstPrefer}→${pick.side}`
        : undefined;
  const dbgId = useDebugId("anchor-warn");
  useDebugRect(
    dbgWarn && dbgLabel
      ? { id: dbgId, kind: "anchor-warn", rect: pick.rect, label: dbgLabel }
      : null,
    [dbgWarn, dbgLabel, pick.rect.x, pick.rect.y, pick.rect.w, pick.rect.h]
  );

  const cx = shape.x + shape.w / 2;
  const cy = shape.y + shape.h / 2;

  /* physical text-anchor + x per side (see module header) */
  let x: number;
  let phys: "start" | "middle" | "end";
  const ly = r.y + r.h / 2;
  if (pick.side === "top" || pick.side === "bottom") {
    x = r.x + r.w / 2;
    phys = "middle";
  } else if (pick.side === "start") {
    x = dir === "rtl" ? r.x : r.x + r.w;
    phys = "end";
  } else {
    x = dir === "rtl" ? r.x + r.w : r.x;
    phys = "start";
  }

  /* leader: from shape center toward the label's nearest edge point */
  let leaderEl: React.ReactNode = null;
  if (leader) {
    const tx = Math.max(r.x, Math.min(cx, r.x + r.w));
    const ty = Math.max(r.y, Math.min(cy, r.y + r.h));
    leaderEl = (
      <line
        x1={cx}
        y1={cy}
        x2={tx}
        y2={ty}
        stroke={fill}
        strokeWidth={1}
        strokeDasharray="2 3"
        opacity={0.6}
      />
    );
  }

  return (
    <g opacity={opacity}>
      {leaderEl}
      <MixedLbl
        x={x}
        y={ly}
        text={label}
        size={spec.size}
        weight={weight ?? spec.weight}
        fill={fill}
        phys={phys}
        baseline="middle"
      />
      {measureEl}
    </g>
  );
}
