"use client";

/* ============================================================
   Py-oop scene kit — shared glyphs & helpers for the OOP guided
   scene. Imported by py-oop-scene.tsx ONLY (the ≤390-line split).
   Static geometry + dumb motion wrappers live here; all step
   choreography and timings live in the scene.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { CodeTspan } from "../scene-text";
import { SCENE_EASE as EASE } from "../motion";
import { PyCodePanel, PyVarsTable, type PyCodeTok } from "./py-code-panel";

/* ---------- palette tokens (CSS vars only) ---------- */
export const ACC = "var(--mod-python)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";

/* ---------- deterministic math (stepT scrub-safety) ---------- */
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** normalized window: 0 before a, 1 after a+len, linear between */
export const win = (u: number, a: number, len: number) => clamp01((u - a) / len);
/** point at fraction u along a waypoint route (no trig → no q2 needed) */
export function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(t));
  const f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}
/** arrowhead polygon — every trig-derived coordinate passes q2 (ULP law) */
const q2 = (v: number) => Math.round(v * 100) / 100;
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* ---------- motion wrappers (scene owns all timings) ---------- */

/** scale/opacity stamp-pop — checks, verdict marks, result chips */
export function Pop({ x, y, delay = 0, children }: { x: number; y: number; delay?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, ...EASE }} style={{ transformOrigin: `${x}px ${y}px` }}>
      {children}
    </motion.g>
  );
}

/** fade/lift entrance */
export function Fade({ delay = 0, y = 10, children }: { delay?: number; y?: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      {children}
    </motion.g>
  );
}

/* ---------- drafting-paper blueprint frame (self-drawing) ---------- */

export function BlueprintFrame({
  x, y, w, h, tab, tabW, tabCX, tabColor = ACC, delay = 0.3, grid = false,
}: {
  x: number; y: number; w: number; h: number;
  tab: string; tabW: number; tabCX?: number; tabColor?: string; delay?: number; grid?: boolean;
}) {
  const cx = tabCX ?? x + w / 2;
  const cols = Math.floor(w / 46);
  const rows = Math.floor(h / 46);
  return (
    <g>
      <motion.rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.4}
        initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay, duration: 0.8, ease: "linear", opacity: { delay, duration: 0.3 } }} />
      {grid ? (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ delay: delay + 0.5, duration: 0.5 }} stroke="var(--hairline)" strokeWidth={1}>
          {Array.from({ length: cols - 1 }, (_, i) => (
            <line key={`v${i}`} x1={x + 46 * (i + 1)} y1={y + 6} x2={x + 46 * (i + 1)} y2={y + h - 6} />
          ))}
          {Array.from({ length: rows - 1 }, (_, j) => (
            <line key={`h${j}`} x1={x + 6} y1={y + 46 * (j + 1)} x2={x + w - 6} y2={y + 46 * (j + 1)} />
          ))}
        </motion.g>
      ) : null}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 0.7, duration: 0.4 }} fill="none" stroke={ACC} strokeWidth={1.4}>
        {[[x + 12, y + 12], [x + w - 12, y + 12], [x + 12, y + h - 12], [x + w - 12, y + h - 12]].map(([rx, ry]) => (
          <circle key={`${rx}-${ry}`} cx={rx} cy={ry} r={3.2} />
        ))}
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.5, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: delay + 0.35, ...EASE }} style={{ transformOrigin: `${cx}px ${y}px` }}>
        <rect x={cx - tabW / 2} y={y - 14} width={tabW} height={28} rx={9} fill={tabColor} />
        <Lbl x={cx} y={y + 0.5} size={13} weight={800} anchor="middle" fill="var(--card)">
          {tab}
        </Lbl>
      </motion.g>
    </g>
  );
}

/* ---------- the robot glyph (antenna tip = the blink lamp) ---------- */

export function RobotGlyph({ x, y, lamp = true }: { x: number; y: number; lamp?: boolean }) {
  return (
    <g>
      <rect x={x - 32} y={y - 21} width={64} height={42} rx={10} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      <circle cx={x - 13} cy={y - 5} r={3.2} fill={CYAN} />
      <circle cx={x + 13} cy={y - 5} r={3.2} fill={CYAN} />
      <line x1={x - 8} y1={y + 9} x2={x + 8} y2={y + 9} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
      <line x1={x} y1={y - 21} x2={x} y2={y - 28} stroke={ACC} strokeWidth={1.8} />
      {lamp ? <circle cx={x} cy={y - 32} r={3.6} fill={AMBER} /> : null}
    </g>
  );
}

/* ---------- attribute field row (code contract: data-dw-code) ---------- */

export function FieldRow({ x, y, w, code, dim = false, lock = false }: { x: number; y: number; w: number; code: string; dim?: boolean; lock?: boolean }) {
  return (
    <g>
      <rect x={x} y={y - 14} width={w} height={28} rx={7} fill="var(--panel)" opacity={dim ? 0.55 : 1} />
      <text x={x + 12} y={y + 1} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill={dim ? "var(--ink-3)" : "var(--ink-2)"} data-dw-code="true">
        <CodeTspan text={code} fill={dim ? "var(--ink-3)" : VIOLET} />
      </text>
      {lock ? (
        <g stroke="var(--danger)" strokeWidth={1.5} fill="none">
          <rect x={x + w - 26} y={y - 3} width={11} height={9} rx={2} />
          <path d={`M ${x + w - 23.5} ${y - 3} v -3.2 a 3.5 3.5 0 0 1 7 0 v 3.2`} />
        </g>
      ) : null}
    </g>
  );
}

/* ---------- method box + centered code label ---------- */

export function MethodBox({ x, y, w, h, color = GREEN, draw = false, delay = 0 }: { x: number; y: number; w: number; h: number; color?: string; draw?: boolean; delay?: number }) {
  return draw ? (
    <motion.rect x={x} y={y} width={w} height={h} rx={9} fill="var(--panel)" stroke={color} strokeWidth={1.8}
      initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
      transition={{ delay, duration: 0.5, ease: "linear", opacity: { delay, duration: 0.2 } }} />
  ) : (
    <rect x={x} y={y} width={w} height={h} rx={9} fill="var(--panel)" stroke={color} strokeWidth={1.8} />
  );
}

export function MethodLbl({ x, y, label, color, size = 12.5, weight = 600, anchor = "middle" }: {
  x: number; y: number; label: string; color: string; size?: number; weight?: number; anchor?: "start" | "middle";
}) {
  return (
    <text x={x} y={y + 1} className="svg-lbl" fontSize={size} fontWeight={weight} textAnchor={anchor} dominantBaseline="middle" fill={color} data-dw-code="true">
      {label}
    </text>
  );
}

/* ---------- dashed ghost slot (unborn instance / landing dock) ---------- */

export function GhostSlot({ x, y, w, h, color = "var(--ink-3)" }: { x: number; y: number; w: number; h: number; color?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={9} fill="none" stroke={color} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.5} />;
}

/* ---------- S4 class box (parent/child __init__ run blocks) ---------- */

export function ClassBox({ x, y, w, h, color, title, sub, tint = 0, rowGlow = 0 }: {
  x: number; y: number; w: number; h: number; color: string; title: string; sub: string; tint?: number; rowGlow?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      {tint > 0 ? <rect x={x} y={y} width={w} height={h} rx={12} fill={color} opacity={tint * 0.16} /> : null}
      <text x={x + w / 2} y={y + 26} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color} data-dw-code="true">
        {title}
      </text>
      {rowGlow > 0 ? <rect x={x + 22} y={y + 40} width={w - 44} height={27} rx={6} fill={GREEN} opacity={rowGlow * 0.14} /> : null}
      <text x={x + w / 2} y={y + 54} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)" opacity={0.45 + 0.55 * rowGlow} data-dw-code="true">
        {sub}
      </text>
    </g>
  );
}

/* ---------- D15 §8: the class statement that runs + the name it binds ---------- */
/* s1 (class Robot:) and s4 (class Drone(Robot):) — python3 binds the class
   name to <class '__main__.X'>; the table shows that real repr. */
export function ClassCode({ x, y, w, line, name, title }: { x: number; y: number; w: number; line: PyCodeTok[]; name: string; title: string }) {
  return (
    <g>
      <PyCodePanel x={x} y={y} w={w} active={0} lines={[line]} />
      <PyVarsTable x={x} y={y + 44} w={w} size={12.5} titleSize={13.5} title={title}
        rows={[{ name, value: `<class '__main__.${name}'>`, fresh: true }]} />
    </g>
  );
}
