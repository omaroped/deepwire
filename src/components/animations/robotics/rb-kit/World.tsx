"use client";

/* ============================================================
   RB-KIT World — the shared world primitives (§4.4):
   Room (thick walls with a hatched outside), Landmark (a
   numbered beacon), OccupancyGrid (unknown light grey, free
   white, occupied dark). All three draw with the palette
   tokens only. Wall convention: hatch ticks sit on the RIGHT
   of the a→b direction — list a closed room's walls CLOCKWISE
   (in the y-up world) and the hatches land outside.
   ============================================================ */

import React, { useEffect } from "react";
import { q2, arDigits, type View, type WorldPt } from "./units";
import { footprintInOccupied, type OccupancyGridModel } from "./geometry";
import type { MobileRobotPose } from "./MobileRobotGlyph";

export interface RoomProps {
  walls: ReadonlyArray<{ a: WorldPt; b: WorldPt }>;
  view: View;
}

export function Room({ walls, view }: RoomProps) {
  return (
    <g>
      {walls.map((w, i) => {
        const a = view.toScreen(w.a);
        const b = view.toScreen(w.b);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        /* right-side normal in SCREEN space (y already flipped) */
        const nx = dy / len;
        const ny = -dx / len;
        const ticks = Array.from({ length: Math.max(2, Math.floor(len / 12)) }, (_, k) => {
          const t = (k + 0.5) / Math.max(2, Math.floor(len / 12));
          const px = q2(a.x + dx * t);
          const py = q2(a.y + dy * t);
          return <line key={k} x1={px} y1={py} x2={q2(px + nx * 7)} y2={q2(py + ny * 7)} stroke="var(--hairline)" strokeWidth={1.5} />;
        });
        return (
          <g key={`wall${i}`}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="var(--ink)" strokeWidth={5} strokeLinecap="square" />
            {ticks}
          </g>
        );
      })}
    </g>
  );
}

export interface LandmarkProps {
  id: number;
  pos: WorldPt;
  view: View;
  /** L6: digits ride the page locale — EN renders Latin, AR renders Arabic-Indic.
   *  REQUIRED (Director 14:05): no default — tsc catches every caller so no
   *  EN page can silently render Arabic-Indic landmark digits again. */
  lang: "ar" | "en";
}

export function Landmark({ id, pos, view, lang }: LandmarkProps) {
  const s = view.toScreen(pos);
  const label = arDigits(String(id), lang);
  return (
    <g>
      <circle cx={s.x} cy={s.y} r={12} fill="var(--net-amber)" opacity={0.2} />
      <circle cx={s.x} cy={s.y} r={7.5} fill="var(--net-amber)" stroke="var(--ink)" strokeWidth={1.4} />
      <text
        x={s.x}
        y={s.y}
        textAnchor="middle"
        dominantBaseline="central"
        /* D18: 12 u measured 10.4 px at 390 (textsize finding); 16 u renders
           13.9 px at 390 / 12.7 px at 360 on the phone card. */
        fontSize={16}
        fontWeight={700}
        fill="var(--ink)"
        fontFamily="var(--font-mono-latin), var(--font-arabic), monospace"
        /* Q2.6 bidi law (D18 vt rerun): Arabic-Indic landmark digits on AR
           declare rtl + isolate — the MixedLbl Q3.7 pattern; a lone digit
           has no order to flip (zero visual delta). */
        style={{ direction: "rtl", unicodeBidi: "isolate" }}
      >
        {label}
      </text>
    </g>
  );
}

export interface OccupancyGridProps {
  /** row-major cells: 0 = unknown, 1 = free, 2 = occupied */
  cells: ReadonlyArray<0 | 1 | 2>;
  cols: number;
  rows: number;
  /** metres per cell */
  res: number;
  /** world position of the grid's LOWER-LEFT corner */
  origin: WorldPt;
  view: View;
}

export function OccupancyGrid({ cells, cols, rows, res, origin, view }: OccupancyGridProps) {
  const size = q2(res * view.pxPerM);
  const o = view.toScreen(origin); /* lower-left corner in screen */
  const fills = ["var(--panel)", "var(--card)", "var(--ink)"];
  return (
    <g>
      {cells.map((c, i) => {
        const col = i % cols;
        const rowFromBottom = Math.floor(i / cols);
        const x = q2(o.x + col * size);
        const y = q2(o.y - (rowFromBottom + 1) * size);
        return <rect key={i} x={x} y={y} width={size} height={size} fill={fills[c]} stroke="var(--hairline)" strokeWidth={0.5} opacity={c === 2 ? 0.82 : 1} />;
      })}
    </g>
  );
}

/** A square room's four walls (helper — the common case). */
export function squareRoomWalls(cx: number, cy: number, w: number, h: number): Array<{ a: WorldPt; b: WorldPt }> {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  /* clockwise (y-up): bottom L→R, right B→T, top R→L, left T→B */
  return [
    { a: { x: x0, y: y0 }, b: { x: x1, y: y0 } },
    { a: { x: x1, y: y0 }, b: { x: x1, y: y1 } },
    { a: { x: x1, y: y1 }, b: { x: x0, y: y1 } },
    { a: { x: x0, y: y1 }, b: { x: x0, y: y0 } },
  ];
}

/* ---------- D2c: dev-only occupancy guard ---------- */

/** Warn in dev when a MobileRobotGlyph footprint disc overlaps an
 *  occupied OccupancyGrid cell (Law 1: no robot inside a wall).
 *  Silent in production; the D7 SLAM scenes adopt the same rule. */
export function useOccupancyGuard(
  pose: MobileRobotPose,
  radius: number,
  grid: OccupancyGridModel,
  label?: string
): void {
  const px = pose.x;
  const py = pose.y;
  const cellsKey = grid.cells.join("");
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    const hit = footprintInOccupied({ x: px, y: py }, radius, { ...grid, cells: grid.cells });
    if (hit) {
      console.warn(
        `[rb-kit] Law 1: ${label ?? "MobileRobotGlyph"} footprint overlaps OCCUPIED cell (col ${hit.col}, row ${hit.row}) — move the pose to a free cell`
      );
    }
    /* cellsKey stands in for the cells array identity: the guard is a
       dev diagnostic, and the scene grid is a stable constant. */
  }, [px, py, radius, cellsKey, grid.cols, grid.rows, grid.res, grid.origin.x, grid.origin.y, label]);
}
