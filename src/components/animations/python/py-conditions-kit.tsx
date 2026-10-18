"use client";

/* ============================================================
   Py-conditions kit — shared glyphs for the conditions scene
   (imported by py-conditions-scene.tsx only).
   CodeRow · Dot · Bulb · MemoryCell · GlowBox · DrawPath ·
   Stamp · FooterChip — the small cast on one house clock.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const INK3 = "var(--ink-3)";

/* ---------- one syntax-colored code line (data-dw-code contract) ---------- */

export function CodeRow({ x, y, parts, size = 13.5 }: {
  x: number;
  y: number;
  parts: Array<[string, string]>;
  size?: number;
}) {
  return (
    <g data-dw-code="true">
      <Lbl x={x} y={y + 1} size={size} anchor="start" fill="var(--stage-ink)">
        {parts.map((p, i) => (
          <tspan key={i} fill={p[1]}>
            {p[0]}
          </tspan>
        ))}
      </Lbl>
    </g>
  );
}

/* ---------- the execution dot ---------- */

export function Dot({ color = ACC }: { color?: string }) {
  return (
    <g>
      <circle r={11} fill={color} opacity={0.25} />
      <circle r={6.5} fill={color} className="dw-glow-python" />
      <circle r={2.2} fill="var(--card)" opacity={0.85} />
    </g>
  );
}

/* ---------- the condition lamp bulb (pulse overlays animated by the scene) ---------- */

export function Bulb({ x, y, r = 12 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="var(--card)" stroke={INK3} strokeWidth={1.6} />
      <path
        d={`M ${x - 3.5} ${y + 4.5} L ${x} ${y - 4.5} L ${x + 3.5} ${y + 4.5}`}
        fill="none"
        stroke="var(--ink-2)"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* ---------- memory cell: name + value (or an empty dashed slot) ---------- */

export function MemoryCell({ x, y, w = 220, h = 80, name, color = ACC, children }: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  name: string;
  color?: string;
  children?: React.ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <Lbl x={x + w / 2} y={y + 26} size={12} fill="var(--ink-2)">
        {name}
      </Lbl>
      {children != null ? (
        <Lbl x={x + w / 2} y={y + h - 33} size={18} weight={800} fill={GREEN}>
          {children}
        </Lbl>
      ) : (
        <rect x={x + 30} y={y + h - 48} width={w - 60} height={28} rx={7} fill="none" stroke={INK3} strokeWidth={1.2} strokeDasharray="4 4" />
      )}
    </g>
  );
}

/* ---------- gate valve on the fall rail (verdicts stamp over it) ---------- */

export function Valve({ x, y, dim = false }: { x: number; y: number; dim?: boolean }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={15}
      fill="var(--card)"
      stroke={dim ? INK3 : "var(--ink-2)"}
      strokeWidth={1.6}
      strokeDasharray={dim ? "4 4" : undefined}
      opacity={dim ? 0.5 : 0.9}
    />
  );
}

/* ---------- translucent block glow ---------- */

export function GlowBox({ x, y, w, h, color, tint = 0.14 }: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  tint?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={color} opacity={tint} />
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={1.3} opacity={0.55} />
    </g>
  );
}

/* ---------- self-drawing stroke (pathLength draw-on) ---------- */

export function DrawPath({ d, color, width = 2.2, dash, delay, dur = 0.7, opacity = 1 }: {
  d: string;
  color: string;
  width?: number;
  dash?: string;
  delay: number;
  dur?: number;
  opacity?: number;
}) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash}
      strokeLinecap="round"
      opacity={opacity}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay, duration: dur, ease: "linear" }}
    />
  );
}

/* ---------- stamp-in wrapper (scale 1.5 → 1) ---------- */

export function Stamp({ x, y, delay, dur = 0.45, children }: {
  x: number;
  y: number;
  delay: number;
  dur?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 1.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...EASE, delay, duration: dur }}
      style={{ transformOrigin: `${x}px ${y}px` }}
    >
      {children}
    </motion.g>
  );
}

/* ---------- entrance wrapper: staggered slide-in from the left ---------- */

export function Row({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay, ...EASE }}>
      {children}
    </motion.g>
  );
}

/* ---------- traveling dot on a waypoint route (linear + times) ---------- */

export function TravelDot({ xs, ys, times, delay, dur }: {
  xs: number[];
  ys: number[];
  times: number[];
  delay: number;
  dur: number;
}) {
  return (
    <motion.g
      initial={{ opacity: 0, x: xs[0], y: ys[0] }}
      animate={{ opacity: 1, x: xs, y: ys }}
      transition={{ delay, duration: dur, times, ease: "linear", opacity: { duration: 0.2, delay } }}
    >
      <Dot />
    </motion.g>
  );
}

/* ---------- cascade gate band: card + code row (valve placed by the scene) ---------- */

export function GateBand({ y, parts, dim = false, dash = false }: {
  y: number;
  parts: Array<[string, string]>;
  dim?: boolean;
  dash?: boolean;
}) {
  return (
    <g opacity={dim ? 0.5 : 1}>
      <rect x={140} y={y} width={310} height={52} rx={10} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} strokeDasharray={dash ? "5 5" : undefined} />
      <CodeRow x={170} y={y + 26} parts={parts} />
    </g>
  );
}

/* ---------- lamp pulse overlay (the scene writes the beat keyframes) ---------- */

export function BulbPulse({ x, y, r = 12, color, keys, times, delay, dur }: {
  x: number;
  y: number;
  r?: number;
  color: string;
  keys: number[];
  times: number[];
  delay: number;
  dur: number;
}) {
  return (
    <motion.circle cx={x} cy={y} r={r} fill={color}
      initial={{ opacity: 0 }} animate={{ opacity: keys }} transition={{ delay, duration: dur, times }} />
  );
}

/* ---------- footer verdict chip ---------- */

export function FooterChip({ x, y, label, color, delay, fontSize = 12.5 }: {
  x: number;
  y: number;
  label: string;
  color: string;
  delay: number;
  fontSize?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Chip x={x} y={y} label={label} color={color} fontSize={fontSize} h={28} />
    </motion.g>
  );
}
