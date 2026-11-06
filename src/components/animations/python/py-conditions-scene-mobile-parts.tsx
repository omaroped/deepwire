"use client";

/* ============================================================
   Py-conditions MOBILE parts — the shared phone primitives the
   compact bounded-fit steps share (CRow, GlowRect, MStamp, MDot,
   MBulb).

   FL52-rows-w7c (Director IM 02:59): the 680-canvas step bodies
   (StepNested, StepTernary) and their private chrome (Hint, MCard,
   MCell, the win/lerp/clamp01 trio, the wrap helper) RETIRED with
   the 680 composition — the compact fits in
   py-conditions-scene-mobile-steps.tsx carry the primitives below
   (the retired teaching rides the narration card VERBATIM, quoted
   in the steps file header). Importer:
   py-conditions-scene-mobile-steps.tsx. File budget <= 400.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { INTRO, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)", INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";

/* one LTR code line at 16 u — tspans keep mixed Latin/Arabic literals in
   reading order (Q3.5); `delay` adds the staggered slide-in row entrance */
export function CRow({ x, y, parts, delay }: { x: number; y: number; parts: Array<[string, string]>; delay?: number }) {
  const row = (
    <g data-dw-code="true">
      <Lbl x={x} y={y} size={16} anchor="start" fill="var(--stage-ink)">{parts.map((p, i) => (<tspan key={i} fill={p[1]}>{p[0]}</tspan>))}</Lbl>
    </g>
  );
  return delay === undefined ? row : (
    <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, ...EASE }}>{row}</motion.g>
  );
}

/* translucent block glow (the desktop kit's GlowBox) */
export function GlowRect({ x, y, w, h, color, tint = 0.14 }: { x: number; y: number; w: number; h: number; color: string; tint?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={color} opacity={tint} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={1.3} opacity={0.55} />
    </g>
  );
}

/* stamp-in wrapper (scale 1.5 → 1) */
export function MStamp({ x, y, delay, dur = 0.45, children }: { x: number; y: number; delay: number; dur?: number; children: React.ReactNode }) {
  return (<motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...EASE, delay, duration: dur }} style={{ transformOrigin: `${x}px ${y}px` }}>{children}</motion.g>);
}

/* the execution dot (mobile scale) */
export function MDot() {
  return (
    <g>
      <circle r={11} fill={ACC} opacity={0.25} /><circle r={6.5} fill={ACC} className="dw-glow-python" /><circle r={2.2} fill="var(--card)" opacity={0.85} />
    </g>
  );
}

/* the condition lamp bulb (pulse overlays are written by the steps) */
export function MBulb({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={12} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <path d={`M ${x - 3.5} ${y + 4.5} L ${x} ${y - 4.5} L ${x + 3.5} ${y + 4.5}`} fill="none" stroke={INK2} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
