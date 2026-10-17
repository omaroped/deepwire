"use client";

/* ============================================================
   Rb-actuators glyph kit — polar geometry (pt / arcPath /
   sectorPath) + the three mini motor glyphs for the choose
   step, each with its characteristic motion: brushed spins
   continuously, brushless spins fast, servo snaps and holds.
   Imported by rb-actuators-scene.tsx exclusively.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";

export const rad = (a: number) => (a * Math.PI) / 180;

/* quantize to 2 decimals — Node and browser trig differ in the last
 * ULP; unquantized coords made the server/client d= strings mismatch
 * (hydration error, audit page-error class). Deterministic everywhere. */
const q2 = (v: number) => Math.round(v * 100) / 100;

export const pt = (cx: number, cy: number, r: number, a: number): [number, number] => [
  q2(cx + r * Math.cos(rad(a))),
  q2(cy + r * Math.sin(rad(a))),
];

/* open arc a0→a1 (clockwise, SVG y-down) */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const [x0, y0] = pt(cx, cy, r, a0);
  const [x1, y1] = pt(cx, cy, r, a1);
  return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
}

/* filled annular sector — one commutator segment */
export function sectorPath(cx: number, cy: number, r1: number, r2: number, a0: number, a1: number): string {
  const [xa, ya] = pt(cx, cy, r2, a0);
  const [xb, yb] = pt(cx, cy, r2, a1);
  const [xc, yc] = pt(cx, cy, r1, a1);
  const [xd, yd] = pt(cx, cy, r1, a0);
  return `M ${xa} ${ya} A ${r2} ${r2} 0 0 1 ${xb} ${yb} L ${xc} ${yc} A ${r1} ${r1} 0 0 0 ${xd} ${yd} Z`;
}

/* continuous spin: mini drum under two brush nubs */
export function MiniBrushed({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={17} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <motion.g style={{ transformOrigin: `${cx}px ${cy}px` }} animate={{ rotate: [0, 360] }} transition={{ duration: 2.8, ease: "linear", repeat: Infinity }}>
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const [x0, y0] = pt(cx, cy, 6, a);
          const [x1, y1] = pt(cx, cy, 17, a);
          return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={1.6} opacity={0.8} />;
        })}
      </motion.g>
      <rect x={cx - 27} y={cy - 8} width={9} height={16} rx={2} fill="var(--ink-2)" />
      <rect x={cx + 18} y={cy - 8} width={9} height={16} rx={2} fill="var(--ink-2)" />
    </g>
  );
}

/* fast spin: mini stator dots around a 2-lobe rotor bar */
export function MiniBrushless({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <g>
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const [x, y] = pt(cx, cy, 19, a);
        return <circle key={a} cx={x} cy={y} r={4} fill="none" stroke={color} strokeWidth={1.5} />;
      })}
      <motion.g style={{ transformOrigin: `${cx}px ${cy}px` }} animate={{ rotate: [0, 360] }} transition={{ duration: 1.3, ease: "linear", repeat: Infinity }}>
        <rect x={cx - 3.5} y={cy - 13} width={7} height={26} rx={3.5} fill={color} opacity={0.85} />
      </motion.g>
      <circle cx={cx} cy={cy} r={4} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.2} />
    </g>
  );
}

/* stepped snap: box + horn that snaps to an angle, holds, snaps back */
export function MiniServo({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  const py = cy - 14; /* the horn pivot rides the box top */
  return (
    <g>
      <rect x={cx - 21} y={cy - 14} width={42} height={28} rx={5} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <motion.g
        style={{ transformOrigin: `${cx}px ${py}px` }}
        animate={{ rotate: [0, 65, 65, 0, 0] }}
        transition={{ duration: 2.6, times: [0, 0.2, 0.65, 0.85, 1], repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x={cx} y={py - 3.5} width={26} height={7} rx={3.5} fill={color} />
      </motion.g>
      <circle cx={cx} cy={py} r={4.5} fill="var(--card)" stroke={color} strokeWidth={1.6} />
    </g>
  );
}
