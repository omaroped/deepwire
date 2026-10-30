"use client";

/* py-variables kit — the shared glyphs and route helpers of the desktop
   scene, extracted from py-variables-scene.tsx (D15: keeps the scene
   under the 400-line law once the code panels landed). */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, modTextSafe } from "../shared";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const q2 = (v: number) => Math.round(v * 100) / 100;

/* point at fraction u along a waypoint route (deterministic) */
export function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(t));
  const f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}

export const pathD = (pts: Array<[number, number]>) =>
  `M ${pts[0][0]} ${pts[0][1]} ` + pts.slice(1).map((p) => `L ${p[0]} ${p[1]}`).join(" ");

/* arrow head at a path tip — trig-derived points pass through q2 */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const pts = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={pts} fill={color} />;
}

/* ---------- shared glyphs ---------- */

/* the traveling value — a glowing disc carrying its literal */
export function ValueDot({ label, color, glow }: { label: string; color: string; glow: string }) {
  return (
    <g>
      <circle r={14} fill="var(--card)" stroke={color} strokeWidth={2} className={glow} />
      <Lbl x={0} y={1} size={13} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

/* a named box: tag above, value slot below (stamps when valueAt is set) */
export function NamedBox({
  x, y, name, value, color = ACC, w = 150, valueAt,
}: {
  x: number; y: number; name: string; value: string; color?: string; w?: number; valueAt?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 52} width={w} height={32} rx={8} fill="var(--panel)" stroke={color} strokeWidth={1.4} />
      <Lbl x={x} y={y - 36} size={16} weight={700} fill={modTextSafe(color)}>{name}</Lbl>
      <rect x={x - w / 2} y={y - 16} width={w} height={56} rx={10} fill="var(--card)" stroke={color} strokeWidth={2} />
      {valueAt === undefined ? (
        <Lbl x={x} y={y + 14} size={22} weight={700} fill="var(--stage-ink)">{value}</Lbl>
      ) : (
        <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: valueAt, duration: 0.3 }} style={{ transformOrigin: `${x}px ${y + 14}px` }}>
          <Lbl x={x} y={y + 14} size={22} weight={700} fill="var(--stage-ink)">{value}</Lbl>
        </motion.g>
      )}
      <line x1={x} y1={y - 20} x2={x} y2={y - 16} stroke={color} strokeWidth={1.4} />
    </g>
  );
}

/* green border flash when a value lands in the box */
export function BorderFlash({ x, y, w = 150, delay }: { x: number; y: number; w?: number; delay: number }) {
  return (
    <motion.rect x={x - w / 2} y={y - 16} width={w} height={56} rx={10} fill="none" stroke={GREEN} strokeWidth={2.6}
      initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
  );
}
