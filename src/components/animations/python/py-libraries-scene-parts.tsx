"use client";

/* ============================================================
   Py-libraries scene parts — the step-4 mini glyph plays (globe,
   grid, table), split out of py-libraries-scene.tsx to keep it
   under the 400-line cap (D15).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const INK3 = "var(--ink-3)";

export function GlobePlay() {
  return (
    <g>
      <circle cx={230} cy={298} r={26} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
      <ellipse cx={230} cy={298} rx={26} ry={10} fill="none" stroke={CYAN} strokeWidth={1.1} opacity={0.7} />
      <ellipse cx={230} cy={298} rx={10} ry={26} fill="none" stroke={CYAN} strokeWidth={1.1} opacity={0.7} />
      {/* the page request flies in, then the globe pings twice */}
      <motion.g
        initial={{ opacity: 0, x: 296, y: 250 }}
        animate={{ opacity: [0, 1, 1, 0], x: [296, 270, 244, 244], y: [250, 264, 284, 284] }}
        transition={{ delay: 1.3, duration: 0.6, times: [0, 0.3, 0.9, 1], ease: "linear", opacity: { delay: 1.3, duration: 0.6, times: [0, 0.1, 0.8, 1] } }}
      >
        <circle r={4.5} fill={AMBER} />
      </motion.g>
      {[1.95, 2.4].map((d) => (
        <motion.circle key={d} cx={230} cy={298} fill="none" stroke={CYAN} strokeWidth={1.8}
          initial={{ r: 26, opacity: 0.75 }} animate={{ r: [26, 48], opacity: [0.75, 0] }}
          transition={{ delay: d, duration: 0.65, times: [0, 1], ease: "linear" }} />
      ))}
    </g>
  );
}

const GRID_X = 442;
const GRID_Y = 262;

export function GridPlay() {
  const cells: Array<[number, number]> = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push([GRID_X + c * 27, GRID_Y + r * 27]);
  return (
    <g>
      {cells.map(([cx, cy], i) => (
        <motion.rect key={i} x={cx} y={cy} width={22} height={22} rx={4} fill={GREEN}
          initial={{ opacity: 0.14 }} animate={{ opacity: [0.14, 0.85, 0.14] }}
          transition={{ delay: 1.9 + i * 0.08, duration: 0.5, times: [0, 0.4, 1], ease: "linear" }} />
      ))}
      <motion.rect x={GRID_X - 3} y={GRID_Y - 3} width={82} height={82} rx={7} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }}
        transition={{ delay: 2.75, duration: 0.45, times: [0, 0.4, 1], ease: "linear" }} />
    </g>
  );
}

export function TablePlay() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <motion.g key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.0 + i * 0.25, duration: 0.4, ease: "linear" }}>
          <rect x={655} y={264 + i * 26} width={130} height={18} rx={4}
            fill={i === 0 ? AMBER : "var(--panel)"} stroke={INK3} strokeWidth={1} opacity={i === 0 ? 0.25 : 1} />
          <rect x={664} y={269 + i * 26} width={i === 0 ? 40 : 70 - i * 18} height={8} rx={3} fill={INK3} opacity={0.35} />
        </motion.g>
      ))}
    </g>
  );
}
