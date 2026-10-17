"use client";

/* ============================================================
   Rb-frames glyph kit — axis triads, eye/rover/floor/ball glyphs,
   frame chips, tree pills + chain, mini task glyphs. Pure geometry
   only (no prose here — labels live in rb-frames-scene-labels.ts);
   imported by rb-frames-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../text-prims";
import { SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";

const rad = (a: number) => (a * Math.PI) / 180;

/* small filled triangle pointing along `angleDeg` (0 = +x, y down) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 8) {
  const a = rad(angleDeg);
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} stroke="none" />;
}

/* axis triad — x / y arrows with letters + a short unlabeled z
   diagonal (schematic: the readouts are 2D). hollow leaves a gap
   where an eye glyph sits; zDir points the z diagonal down-left
   (floor rigs) or up-left (body rigs). */
export function TriadGlyph({
  x,
  y,
  color,
  len = 42,
  hollow = false,
  mirrorX = false,
  zDir = "dl",
}: {
  x: number;
  y: number;
  color: string;
  len?: number;
  hollow?: boolean;
  mirrorX?: boolean;
  zDir?: "dl" | "ul";
}) {
  const sx = mirrorX ? -1 : 1;
  const gap = hollow ? 24 : 4;
  const zd = zDir === "dl" ? 1 : -1;
  const zx = x - 18.4;
  const zy = y + zd * 18.4;
  return (
    <g>
      <g stroke={color} strokeWidth={2.2} fill="none" strokeLinecap="round">
        {!hollow ? <circle cx={x} cy={y} r={3.4} fill={color} stroke="none" /> : null}
        <line x1={x + sx * gap} y1={y} x2={x + sx * len} y2={y} />
        <line x1={x} y1={y - gap} x2={x} y2={y - len} />
        <line x1={x} y1={y} x2={zx} y2={zy} opacity={0.55} />
        {arrowHead(x + sx * (len + 7), y, sx > 0 ? 0 : 180, color)}
        {arrowHead(x, y - len - 7, -90, color)}
        {arrowHead(zx - 5, zy + zd * 5, zd > 0 ? 135 : -135, color, 7)}
      </g>
      <Lbl x={x + sx * (len + 17)} y={y + 4.5} size={12} weight={600} fill={color}>
        x
      </Lbl>
      <Lbl x={x} y={y - len - 16} size={12} weight={600} fill={color}>
        y
      </Lbl>
    </g>
  );
}

/* camera eye — almond outline + pupil (the triad pivots around it) */
export function EyeGlyph({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path
        d={`M ${x - 21} ${y} A 21 12.5 0 0 1 ${x + 21} ${y} A 21 12.5 0 0 1 ${x - 21} ${y} Z`}
        fill="var(--card)"
        stroke={color}
        strokeWidth={2.2}
      />
      <circle cx={x} cy={y} r={5} fill={color} />
    </g>
  );
}

/* rover body + wheels + eye dot (base frame rides on it) */
export function RoverGlyph({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y - 11} width={48} height={22} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <circle cx={x - 13} cy={y + 13} r={6.5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
      <circle cx={x + 13} cy={y + 13} r={6.5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
      <circle cx={x + 14} cy={y - 2} r={2.6} fill={CYAN} />
    </g>
  );
}

/* perspective floor patch under the world triad (the room corner) */
export function FloorPatch({ x, y, color = GREEN }: { x: number; y: number; color?: string }) {
  return <path d={`M ${x - 40} ${y} L ${x + 40} ${y} L ${x + 68} ${y + 22} L ${x - 68} ${y + 22} Z`} fill={color} opacity={0.08} />;
}

/* the one measured point */
export function BallGlyph({ x, y, r = 15, color = CYAN }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--panel)" stroke={color} strokeWidth={2.4} />
      <circle cx={x - r * 0.32} cy={y - r * 0.32} r={r * 0.22} fill={color} opacity={0.55} />
    </g>
  );
}

/* frame chip — name above, numbers below (two-line field law) */
export function FrameChip({
  x,
  y,
  name,
  num,
  color,
  w = 170,
  h = 40,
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
      <Lbl x={x} y={y - 7.5} size={12.5} weight={700} fill={color}>
        {name}
      </Lbl>
      <Lbl x={x} y={y + 10} size={14} weight={700} fill="var(--ink)">
        {num}
      </Lbl>
    </g>
  );
}

/* tree pill — node frame with an origin dot (labels from the labels module) */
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

/* the TF pill chain with drawing branches (shared by steps 3 & 5) */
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

/* mini task glyphs for the "everywhere" panel (arm / rover / eye) */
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
  return (
    <g transform={`translate(${x} ${y}) scale(0.78)`}>
      {kind === "rover" ? <RoverGlyph x={0} y={0} /> : <EyeGlyph x={0} y={0} color={color} />}
    </g>
  );
}
