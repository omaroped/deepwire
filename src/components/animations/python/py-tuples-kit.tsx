"use client";

/* ============================================================
   Py-tuples glyph kit — the shared cast for py-tuples-scene.tsx
   (imported by the scene only). Static glyphs + two motion
   helpers live here; every step's timeline stays in the scene.
   Movers are origin-centered and ride parent motion groups;
   anchors are absolute stage coordinates.
   ============================================================ */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { EASE as CURVE } from "../motion";

const ACC = "var(--mod-python)";

const q2 = (v: number) => Math.round(v * 100) / 100;

/* arrow head at a path tip — trig-derived points pass through q2 */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const pts = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={pts} fill={color} />;
}

/* ---------- Fade: the standard delayed entrance (INTRO at house timing,
   with optional dx/dy offset — the `initial={INTRO} …{...EASE}` block) ---------- */

export function Fade({ delay, dx = 0, dy = 0, children }: { delay: number; dx?: number; dy?: number; children: ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, x: dx, y: dy }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay, duration: 0.4, ease: CURVE.standard }}>
      {children}
    </motion.g>
  );
}

/* ---------- glowing value dot, origin-centered (rides a mover) ---------- */

export function ValueDot({ label, color, r = 16 }: { label: string; color: string; r?: number }) {
  return (
    <g>
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={2.2} className="dw-glow-python" />
      <Lbl x={0} y={0.5} size={13.5} weight={700} anchor="middle" fill="var(--stage-ink)">
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- one tuple cell (a value chip of the strip) ---------- */

export function TupleCell({
  x,
  y,
  value,
  w = 76,
  h = 56,
  color = ACC,
  size = 15,
  glazed = false,
}: {
  x: number;
  y: number;
  value: string;
  w?: number;
  h?: number;
  color?: string;
  size?: number;
  glazed?: boolean;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      {glazed ? (
        <line x1={x - w / 2 + 5} y1={y - h / 2 + 7} x2={x + w / 2 - 9} y2={y - h / 2 + 7} stroke="var(--net-cyan)" strokeWidth={1.5} opacity={0.6} />
      ) : null}
      {value ? (
        <Lbl x={x} y={y + 0.5} size={size} weight={700} anchor="middle" fill="var(--stage-ink)">
          {value}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ---------- horizontal tuple strip: parenthesis walls + cells ---------- */

export function TupleStrip({
  x,
  y,
  items,
  w = 76,
  gap = 8,
  h = 56,
  color = ACC,
  size = 15,
  glazed = false,
}: {
  x: number;
  y: number;
  items: string[];
  w?: number;
  gap?: number;
  h?: number;
  color?: string;
  size?: number;
  glazed?: boolean;
}) {
  const total = items.length * w + (items.length - 1) * gap;
  const lx = x - w / 2;
  const rx = x - w / 2 + total + w;
  return (
    <g>
      <path d={`M ${lx - 8} ${y - h / 2 - 12} C ${lx - 22} ${y - h / 2 + 4} ${lx - 22} ${y + h / 2 - 4} ${lx - 8} ${y + h / 2 + 12}`} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      <path d={`M ${rx + 8} ${y - h / 2 - 12} C ${rx + 22} ${y - h / 2 + 4} ${rx + 22} ${y + h / 2 - 4} ${rx + 8} ${y + h / 2 + 12}`} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      {items.map((it, i) => (
        <TupleCell key={i} x={x + i * (w + gap)} y={y} value={it} w={w} h={h} color={color} size={size} glazed={glazed} />
      ))}
    </g>
  );
}

/* ---------- a name slot (unpacking target): name tag + value bay ---------- */

export function NameSlot({
  x,
  y,
  name,
  value = "",
  w = 64,
  h = 58,
  placeholder = true,
}: {
  x: number;
  y: number;
  name: string;
  value?: string;
  w?: number;
  h?: number;
  placeholder?: boolean;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={9} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.7} />
      <Lbl x={x} y={y - h / 2 + 13} size={13} weight={700} anchor="middle" fill="var(--net-violet)">
        {name}
      </Lbl>
      {value ? (
        <Lbl x={x} y={y + h / 2 - 15} size={14} weight={800} anchor="middle" fill="var(--stage-ink)">
          {value}
        </Lbl>
      ) : placeholder ? (
        <line x1={x - w / 2 + 10} y1={y + 4} x2={x + w / 2 - 10} y2={y + 4} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 4" />
      ) : null}
    </g>
  );
}

/* ---------- wax seal (the freeze stamp / the hash stamp) ---------- */

export function WaxSeal({ x, y, r = 15, color = "var(--net-amber)" }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} opacity={0.92} />
      <circle cx={x} cy={y} r={r - 4.5} fill="none" stroke="var(--card)" strokeWidth={1.2} opacity={0.65} />
      <path d={`M ${x} ${y - r + 5} L ${x + 6.5} ${y - 1} L ${x + 4} ${y + r - 6} L ${x - 4} ${y + r - 6} L ${x - 6.5} ${y - 1} Z`} fill="var(--card)" opacity={0.55} />
    </g>
  );
}

/* ---------- vertical tuple column: parenthesis walls + a cell per row ---------- */

export function TupleColumn({ x = 480, ys, w = 110, h = 52, color = ACC }: { x?: number; ys: number[]; w?: number; h?: number; color?: string }) {
  const top = Math.min(...ys) - h / 2 - 8;
  const bot = Math.max(...ys) + h / 2 + 8;
  const span = bot - top;
  const lx = x - w / 2;
  return (
    <g>
      <path d={`M ${lx - 23} ${top} C ${lx - 53} ${top + span * 0.25} ${lx - 53} ${bot - span * 0.25} ${lx - 23} ${bot}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
      <path d={`M ${x + w / 2 + 23} ${top} C ${x + w / 2 + 53} ${top + span * 0.25} ${x + w / 2 + 53} ${bot - span * 0.25} ${x + w / 2 + 23} ${bot}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" />
      {ys.map((y) => (
        <rect key={y} x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      ))}
    </g>
  );
}

/* ---------- CodeRow: a mono code line on a panel (Q3.5 data-dw-code;
   children are the colored tspans / CodeTspan LTR islands) ---------- */

export function CodeRow({
  x,
  y,
  w,
  h,
  tx,
  ty,
  size = 14.5,
  stroke,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tx: number;
  ty: number;
  size?: number;
  stroke?: string;
  children: ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--panel)" stroke={stroke} strokeWidth={stroke ? 1.4 : 0} />
      <g data-dw-code="true">
        <Lbl x={tx} y={ty} size={size} anchor="start" fill="var(--stage-ink)">
          {children}
        </Lbl>
      </g>
    </g>
  );
}

/* ---------- CodeT: a bare code line without a panel, still data-dw-code ---------- */

export function CodeT({ x, y, size = 12.5, fill = "var(--ink-2)", children }: { x: number; y: number; size?: number; fill?: string; children: ReactNode }) {
  return (
    <g data-dw-code="true">
      <Lbl x={x} y={y} size={size} anchor="middle" fill={fill}>
        {children}
      </Lbl>
    </g>
  );
}

/* ---------- SwapValue: a slot's value glyph with its before/after states
   (u-gated: the old value goes out at 0.92, the new one stamps at 0.94) ---------- */

export function SwapValue({
  x,
  y,
  u,
  out,
  outColor,
  inc,
  inColor,
  size = 22,
}: {
  x: number;
  y: number;
  u: number;
  out: string;
  outColor: string;
  inc: string;
  inColor: string;
  size?: number;
}) {
  return u >= 0.94 ? (
    <motion.g key="in" initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: CURVE.standard }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <Lbl x={x} y={y} size={size} weight={800} anchor="middle" fill={inColor}>
        {inc}
      </Lbl>
    </motion.g>
  ) : (
    <g opacity={u >= 0.92 ? 0 : 1}>
      <Lbl x={x} y={y} size={size} weight={800} anchor="middle" fill={outColor}>
        {out}
      </Lbl>
    </g>
  );
}

/* ---------- Flight: waypoint rider on linear ease + times (the packets
   pattern). hold=true keeps the glyph parked at the last waypoint;
   otherwise it fades out over the final stretch (docking). ---------- */

export function Flight({
  xs,
  ys,
  times,
  delay,
  dur,
  hold = false,
  children,
}: {
  xs: number[];
  ys: number[];
  times: number[];
  delay: number;
  dur: number;
  hold?: boolean;
  children: ReactNode;
}) {
  return (
    <motion.g
      initial={{ opacity: 0, x: xs[0], y: ys[0] }}
      animate={{ opacity: hold ? [0, 1, 1] : [0, 1, 1, 0], x: xs, y: ys }}
      transition={{
        delay,
        duration: dur,
        times,
        ease: "linear",
        opacity: { delay, duration: dur, times: hold ? [0, 0.1, 1] : [0, 0.08, 0.85, 1] },
      }}
    >
      {children}
    </motion.g>
  );
}

/* ---------- Stamp: a scale pop that lands a verdict / value ---------- */

export function Stamp({ x, y, delay, from = 0.5, children }: { x: number; y: number; delay: number; from?: number; children: ReactNode }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: from }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.25, ease: CURVE.standard }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      {children}
    </motion.g>
  );
}
