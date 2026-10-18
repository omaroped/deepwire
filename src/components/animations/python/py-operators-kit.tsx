"use client";

/* ============================================================
   Py-operators kit — shared glyphs for the operators scene.
   Imported by py-operators-scene.tsx ONLY (≤390-line ratchet).
   ExprTile (S0) · Stamp / Dot (universal) · CmpRow (S2) ·
   LogicRow (S3) · TreeEval (S4) + q2 / clamp01 / smooth math.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura, Check, Cross, glowClassOf } from "../shared";
import { SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* deterministic math helpers (q2 = the hydration-safe quantizer) */
export const q2 = (v: number) => Math.round(v * 100) / 100;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (u: number) => u * u * (3 - 2 * u);

/* ---------- Stamp: the scale-in pop wrapper (results, marks, chips) ---------- */

export function Stamp({ at, ox, oy, from = 1.4, children }: { at: number; ox: number; oy: number; from?: number; children: React.ReactNode }) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: from }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...EASE, delay: at, duration: 0.3 }}
      style={{ transformOrigin: `${ox}px ${oy}px` }}
    >
      {children}
    </motion.g>
  );
}

/* ---------- Dot: a truth/value dot (optional color-matched glow) ---------- */

export function Dot({ x, y, r = 9, color, glow = false }: { x: number; y: number; r?: number; color: string; glow?: boolean }) {
  return <circle cx={x} cy={y} r={r} fill={color} opacity={0.92} className={glow ? glowClassOf(color) : undefined} />;
}

/* ---------- ExprTile: S0 — operands slide together, operator pulses, result stamps ---------- */

export function ExprTile({ cx, cy, lhs, op, rhs, res, color, at }: { cx: number; cy: number; lhs: string; op: string; rhs: string; res: string; color: string; at: number }) {
  return (
    <g>
      <motion.rect x={cx - 150} y={cy - 34} width={300} height={68} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: at, ...EASE }} />
      <motion.g initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: [-30, -8, 0] }}
        transition={{ delay: at + 0.15, duration: 0.5, times: [0, 0.7, 1], ease: "linear", opacity: { delay: at + 0.15, duration: 0.2 } }}>
        <Lbl x={cx - 96} y={cy + 1} size={18} weight={700} fill={CYAN}>{lhs}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: [30, 8, 0] }}
        transition={{ delay: at + 0.15, duration: 0.5, times: [0, 0.7, 1], ease: "linear", opacity: { delay: at + 0.15, duration: 0.2 } }}>
        <Lbl x={cx - 22} y={cy + 1} size={18} weight={700} fill={CYAN}>{rhs}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: [0.4, 1.4, 1] }}
        transition={{ delay: at + 0.45, duration: 0.55, times: [0, 0.5, 1], ease: "linear" }}
        style={{ transformOrigin: `${cx - 58}px ${cy}px` }}>
        <Lbl x={cx - 58} y={cy + 1} size={20} weight={800} fill={color}>{op}</Lbl>
      </motion.g>
      <Stamp at={at + 0.8} ox={cx + 84} oy={cy}>
        <Lbl x={cx + 16} y={cy + 1} size={15} fill="var(--ink-3)">=</Lbl>
        <rect x={cx + 40} y={cy - 19} width={88} height={38} rx={9} fill="var(--panel)" stroke={color} strokeWidth={1.8} />
        <Lbl x={cx + 84} y={cy + 1} size={17} weight={800} fill={color}>{res}</Lbl>
      </Stamp>
    </g>
  );
}

/* ---------- CmpRow: S2 — a comparison gate opens/closes ---------- */

export function CmpRow({ y, expr, op, ok, res, at }: { y: number; expr: string; op: string; ok: boolean; res: string; at: number }) {
  const resC = ok ? GREEN : DANGER;
  return (
    <g>
      <Lbl x={584} y={y + 1} size={15} weight={700} anchor="start" fill="var(--stage-ink)">{expr}</Lbl>
      <Stamp at={at} ox={690} oy={y} from={0.6}>
        <Chip x={690} y={y} label={op} color={VIOLET} fontSize={14} h={30} />
      </Stamp>
      <motion.path d={`M 716 ${y} L 752 ${y}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: at + 0.35, duration: 0.35, ease: "linear" }} />
      <Stamp at={at + 0.7} ox={796} oy={y}>
        <Chip x={796} y={y} label={res} color={resC} fontSize={13} h={28} />
      </Stamp>
      <Stamp at={at + 0.95} ox={858} oy={y} from={0.3}>
        {ok ? <Check x={858} y={y} size={17} color={GREEN} /> : <Cross x={858} y={y} size={17} color={DANGER} />}
      </Stamp>
    </g>
  );
}

/* ---------- LogicRow: S3 — truth dots flow through one gate ---------- */

export function LogicRow({ y, op, gateColor, ins, res, ok, at }: { y: number; op: string; gateColor: string; ins: Array<{ label: string; ok: boolean }>; res: string; ok: boolean; at: number }) {
  const resC = ok ? GREEN : DANGER;
  const dotYs = ins.length === 2 ? [y - 17, y + 17] : [y];
  return (
    <g>
      {dotYs.map((dy, i) => (
        <line key={`w${i}`} x1={222} y1={dy} x2={336} y2={dy} stroke="var(--ink-3)" strokeWidth={1.4} />
      ))}
      <line x1={444} y1={y} x2={556} y2={y} stroke="var(--ink-3)" strokeWidth={1.4} />
      <rect x={336} y={y - 30} width={108} height={60} rx={12} fill="var(--panel)" stroke={gateColor} strokeWidth={2} />
      <motion.rect x={336} y={y - 30} width={108} height={60} rx={12} fill={resC}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.22, 0.1] }}
        transition={{ delay: at + 0.72, duration: 0.5, times: [0, 0.25, 0.6, 1] }} />
      <Lbl x={390} y={y + 1} size={15} weight={800} fill={gateColor}>{op}</Lbl>
      {ins.map((v, i) => (
        <g key={v.label + i}>
          <Stamp at={at + i * 0.12} ox={192} oy={dotYs[i]} from={0.5}>
            <Lbl x={192} y={dotYs[i] + 1} size={12} anchor="end" fill={v.ok ? GREEN : DANGER}>{v.label}</Lbl>
          </Stamp>
          <motion.g initial={{ opacity: 0, x: 210 }} animate={{ opacity: [0, 1, 1, 0], x: [210, 210, 336, 336] }}
            transition={{ delay: at + 0.15 + i * 0.14, duration: 0.55, times: [0, 0.15, 0.85, 1], ease: "linear" }}>
            <Dot x={0} y={dotYs[i]} r={8} color={v.ok ? GREEN : DANGER} glow />
          </motion.g>
        </g>
      ))}
      <motion.g initial={{ opacity: 0, x: 444 }} animate={{ opacity: [0, 1, 1, 0], x: [444, 444, 548, 548] }}
        transition={{ delay: at + 0.95, duration: 0.55, times: [0, 0.12, 0.88, 1], ease: "linear" }}>
        <Dot x={0} y={y} r={8} color={resC} glow />
      </motion.g>
      <Stamp at={at + 1.45} ox={612} oy={y}>
        <Chip x={612} y={y} label={res} color={resC} fontSize={13} h={28} />
      </Stamp>
      <Stamp at={at + 1.6} ox={700} oy={y} from={0.3}>
        {ok ? <Check x={700} y={y} size={17} color={GREEN} /> : <Cross x={700} y={y} size={17} color={DANGER} />}
      </Stamp>
    </g>
  );
}

/* ---------- TreeEval: S4 — one evaluation tree plays itself ---------- */

export function TreeEval({ x, w, stroke, title, cardAt, nodes, edges, evals, result, bubble }: {
  x: number; w: number; stroke: string; title: string; cardAt: number;
  nodes: Array<{ x: number; y: number; label: string; color: string; at: number }>;
  edges: Array<{ x1: number; y1: number; x2: number; y2: number; at: number }>;
  evals: Array<{ x: number; label: string; color: string; at: number }>;
  result: { x: number; label: string; color: string; at: number };
  bubble?: { x: number; y: number; rx: number; ry: number; at: number };
}) {
  return (
    <g>
      <motion.rect x={x} y={150} width={w} height={312} rx={14} fill="var(--card)" stroke={stroke} strokeWidth={stroke === GREEN ? 2 : 1.6}
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: cardAt, ...EASE }} />
      <Lbl x={x + w / 2} y={178} size={14} weight={700} fill="var(--stage-ink)">{title}</Lbl>
      {edges.map((e, i) => (
        <motion.path key={`e${i}`} d={`M ${e.x1} ${e.y1} L ${e.x2} ${e.y2}`} fill="none" stroke="var(--ink-3)" strokeWidth={1.6}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: e.at, duration: 0.35, ease: "linear" }} />
      ))}
      {bubble ? (
        <motion.ellipse cx={bubble.x} cy={bubble.y} rx={bubble.rx} ry={bubble.ry} fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 5"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.9 }} transition={{ delay: bubble.at, duration: 0.5, ease: "linear" }} />
      ) : null}
      {nodes.map((n) => (
        <Stamp key={`${n.label}-${n.x}`} at={n.at} ox={n.x} oy={n.y} from={0.6}>
          <Chip x={n.x} y={n.y} label={n.label} color={n.color} fontSize={14} h={28} />
        </Stamp>
      ))}
      {evals.map((v, i) => (
        <Stamp key={`v${i}`} at={v.at} ox={v.x} oy={424} from={0.6}>
          <Chip x={v.x} y={424} label={v.label} color={v.color} fontSize={12.5} h={26} />
        </Stamp>
      ))}
      <Stamp at={result.at} ox={result.x} oy={424}>
        <Aura x={result.x} y={424} r={34} color={result.color} pulse={false} />
        <Chip x={result.x} y={424} label={result.label} color={result.color} fontSize={16} h={32} />
      </Stamp>
    </g>
  );
}
