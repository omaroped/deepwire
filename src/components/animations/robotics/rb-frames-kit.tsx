"use client";

/* ============================================================
   Rb-frames scene kit — the scene-side HALF of the rebuild.
   The frame colours + triads are the SHARED rb-kit code
   (FRAME_COLORS / AxisTriad); the authored truth lives in
   rb-frames-poses.ts; this file is what the scene renders with:

   - VIEW: the ONE metre view, derived ONCE with fitView from
     the poses module's WORLD_BOUNDS (room + drive + P), fitted
     into the area below the header band — no hand-placed
     origins (D2b). Every world glyph shares it.
   - the display boundary: fmtNum / fmtPt — metres with 2
     decimals for coordinates (the rb-ik readout rule: fmtLen's
     cm switch is for LENGTHS, and the rb-kit fmtLen/fmtAngle
     are re-exported verbatim for the measured mast run and the
     live pan), U+2212 for any minus, Arabic-Indic digits in AR.
   - RotTriad: the shared AxisTriad inside the frame's OWN
     orientation — world axis-aligned, base/camera rotated
     by their true heading (screen rotate = −th, one y-flip).
   - FrameChip (live readouts), CamGlyph + mount marks, the
     tree pills/chain, the mini task glyphs, arcPathW, STAMP.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../text-prims";
import { SCENE_EASE as EASE } from "../motion";
import { AxisTriad, arDigits, fitView, makeView, q2, type FrameId, type View, type WorldPt } from "./rb-kit";
import { WORLD_BOUNDS } from "./rb-frames-poses";

/* the rb-kit math re-exported through HERE: the scene imports the
   frame + formatting law from the kit (one surface — nothing reaches
   past this file into rb-kit internals) */
export { arDigits, fmtAngle, fmtLen, q2 } from "./rb-kit";
export type { FrameId, WorldPt } from "./rb-kit";

export const ACC = "var(--mod-robotics)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const CYAN = "var(--net-cyan)";

/* ---------- the derived view (D2b: no hand-placed origins) ---------- */

/* reserve the header band (title + hint, y ≤ 122) and the chips/
   footer lane below; the bounds fit the area between, then the
   derived origin is translated down — the accepted rb-kinematics
   discipline (fitView arithmetic, not hand placement) */
const AREA_Y = 122;
const AREA_H = 540 - AREA_Y - 62; /* 356 */
const _fit = fitView(WORLD_BOUNDS, 960, AREA_H, 28);
export const VIEW: View = makeView({ x: _fit.origin.x, y: _fit.origin.y + AREA_Y }, _fit.pxPerM);

/* ---------- the display boundary (U+2212 + arDigits, one place) ---------- */

const MINUS = "\u2212"; /* U+2212 — never an ASCII hyphen before a digit */
const minus = (s: string): string => s.replace(/-/g, MINUS);
/* the Arabic comma, built so no Arabic script lands in a .tsx */
const AR_COMMA = String.fromCharCode(0x060c);

/** a metres coordinate, 2 decimals — coordinates stay in metres
 *  (the rb-ik readout rule); the unit word comes from the labels */
export const fmtNum = (v: number, lang: "ar" | "en"): string => {
  const s = minus(v.toFixed(2));
  return lang === "ar" ? arDigits(s) : s;
};

/** the point readout "(x, y) unit" — computed from the chain, never pixels */
export const fmtPt = (p: WorldPt, lang: "ar" | "en", unit: string): string =>
  `(${fmtNum(p.x, lang)}${lang === "ar" ? `${AR_COMMA} ` : ", "}${fmtNum(p.y, lang)}) ${unit}`;

/** screen degrees for an SVG rotate() — the y-flip lives HERE only */
export const rotDeg = (th: number): number => q2(-th * (180 / Math.PI));

/* ---------- the world-angle arc (the y-flip + q2 in one helper) ---------- */

/** SVG arc path for a world-angle sweep a0→a1 (rad, CCW positive) on
 *  a circle of rM metres around the world point c — the screen sweep
 *  inverts with the y flip, exactly like the kit's arcs */
export function arcPathW(c: WorldPt, rM: number, a0: number, a1: number): string {
  const p = (a: number) => VIEW.toScreen({ x: c.x + rM * Math.cos(a), y: c.y + rM * Math.sin(a) });
  const p0 = p(a0);
  const p1 = p(a1);
  const r = q2(rM * VIEW.pxPerM);
  const sweepFlag = a1 > a0 ? 0 : 1;
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweepFlag} ${p1.x} ${p1.y}`;
}

/* ---------- the shared triad in the frame's own orientation ---------- */

/** the rb-kit AxisTriad wrapped in the frame's TRUE heading: the
 *  world frame draws axis-aligned; base/camera rotate with
 *  their real orientation (screen rotate = −th, the y-flip). The
 *  colours are FRAME_COLORS via AxisTriad — the one code (R5). */
export function RotTriad({
  p,
  th,
  identity,
  len = 20,
  labels = false,
  /* pass-through to the rb-kit AxisTriad x/y letters: the 9 u kit
     default is a desktop triad letter; the phone composition passes
     14.5 u so the letters clear the 12 px vt bar at 390 */
  labelSize = 9,
}: {
  p: { x: number; y: number };
  th: number;
  identity: FrameId;
  len?: number;
  labels?: boolean;
  labelSize?: number;
}) {
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${rotDeg(th)})`}>
      <AxisTriad x={0} y={0} len={len} identity={identity} labels={labels} labelSize={labelSize} />
    </g>
  );
}

/* ---------- the camera body + mount marks (px icons on metre anchors) ---------- */

/** the camera: a small body + lens on the mast top, rotated with the
 *  frame (the violet triad at the same origin is the frame itself) */
export function CamGlyph({ p, th, color = VIOLET }: { p: { x: number; y: number }; th: number; color?: string }) {
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${rotDeg(th)})`}>
      <rect x={-9} y={-6} width={18} height={12} rx={3} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <circle cx={4.5} cy={0} r={2.8} fill={color} />
      <line x1={9} y1={0} x2={14} y2={0} stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

/** the mount bolt under a frame origin (a bolted mount's pivot) */
export function MountDot({ p, color }: { p: { x: number; y: number }; color: string }) {
  return <circle cx={p.x} cy={p.y} r={3.2} fill="var(--card)" stroke={color} strokeWidth={1.6} />;
}

/* ---------- the one measured point ---------- */

export function BallGlyph({ x, y, r = 11, color = CYAN }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--panel)" stroke={color} strokeWidth={2.4} />
      <circle cx={x - r * 0.32} cy={y - r * 0.32} r={r * 0.22} fill={color} opacity={0.55} />
    </g>
  );
}

/* ---------- the live readout chip: name above, the frame's numbers below ---------- */

/** both lines come from the poses module through the caller — the
 *  numbers are expressIn of the composed chain, never literals */
export function FrameChip({
  x,
  y,
  name,
  num,
  color,
  w = 190,
  h = 44,
}: {
  x: number;
  y: number;
  name: string;
  num: string;
  color: string;
  w?: number;
  h?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill="var(--card)" stroke={color} strokeWidth={1.6} />
      <Lbl x={x} y={y - 9} size={12} weight={700} fill={color}>
        {name}
      </Lbl>
      <Lbl x={x} y={y + 10} size={13.5} weight={700} fill="var(--ink)">
        {num}
      </Lbl>
    </g>
  );
}

/* ---------- small filled triangle pointing along angleDeg (0 = +x, y down) ---------- */

export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 8) {
  const a = (angleDeg * Math.PI) / 180;
  const b1 = a - 2.652;
  const b2 = a + 2.652;
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} stroke="none" />;
}

/* ---------- the TF tree pills (diagram steps — schematic layout) ---------- */

export function TreePill({
  x,
  y,
  w,
  h,
  color,
  label,
  size = 14,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label: string;
  size?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="var(--card)" stroke={color} strokeWidth={2} />
      <circle cx={x - w / 2 + 22} cy={y} r={4} fill={color} />
      <Lbl x={x + 12} y={y + 0.5} size={size} weight={600} fill="var(--ink)">
        {label}
      </Lbl>
    </g>
  );
}

/** the TF pill chain with drawing branches (shared by steps 3 & 5) */
export function TreeChain({
  x,
  ys,
  w,
  h,
  names,
  colors,
  size = 14,
  popBase = 0.15,
  popStep = 0.2,
}: {
  x: number;
  ys: number[];
  w: number;
  h: number;
  names: string[];
  colors: string[];
  size?: number;
  popBase?: number;
  popStep?: number;
}) {
  return (
    <g>
      {ys.slice(0, -1).map((y, i) => (
        <motion.path
          key={`e${i}`}
          d={`M ${x} ${y + h / 2} L ${x} ${ys[i + 1] - h / 2}`}
          fill="none"
          stroke="var(--ink-3)"
          strokeWidth={2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: popBase + 0.7 + i * 0.12, duration: 0.45, ease: "linear" }}
        />
      ))}
      {ys.map((y, i) => (
        <motion.g key={names[i]} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: popBase + i * popStep, ...EASE }}>
          <TreePill x={x} y={y} w={w} h={h} color={colors[i]} label={names[i]} size={size} />
        </motion.g>
      ))}
    </g>
  );
}

/* ---------- mini task glyphs for the "everywhere" panel (arm / rover / eye) ---------- */

export function MiniTaskGlyph({ kind, x, y, color }: { kind: "arm" | "rover" | "eye"; x: number; y: number; color: string }) {
  if (kind === "arm") {
    return (
      <g stroke={color} strokeWidth={2.2} fill="none" strokeLinecap="round">
        <line x1={x - 16} y1={y + 12} x2={x - 2} y2={y - 6} />
        <line x1={x - 2} y1={y - 6} x2={x + 14} y2={y + 2} />
        <circle cx={x - 16} cy={y + 12} r={4} fill="var(--card)" />
        <circle cx={x - 2} cy={y - 6} r={3.4} fill="var(--card)" />
        <circle cx={x + 14} cy={y + 2} r={2.4} fill={color} stroke="none" />
      </g>
    );
  }
  if (kind === "rover") {
    return (
      <g transform={`translate(${x} ${y})`}>
        <rect x={-19} y={-9} width={38} height={18} rx={6} fill="var(--card)" stroke={color} strokeWidth={2} />
        <circle cx={-10} cy={10} r={5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
        <circle cx={10} cy={10} r={5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
      </g>
    );
  }
  return (
    <g>
      <path
        d={`M ${x - 17} ${y} A 17 10 0 0 1 ${x + 17} ${y} A 17 10 0 0 1 ${x - 17} ${y} Z`}
        fill="var(--card)"
        stroke={color}
        strokeWidth={2}
      />
      <circle cx={x} cy={y} r={4} fill={color} />
    </g>
  );
}

/* ---------- the shared stamp keyframes ---------- */

export const STAMP: { scale: number[]; opacity: number[]; times: number[] } = {
  scale: [1.45, 0.95, 1],
  opacity: [0, 1, 1],
  times: [0, 0.55, 1],
};
