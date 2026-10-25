"use client";

/* ============================================================
   Rb-actuators scene ICON PARTS (D11 rebuild) — the shared
   drawing widgets of the cutaway scene: the label leader, the
   chevron head, the ScopeTrace box, the brushed-DC cutaway and
   its spinning wheel. Importers: rb-actuators-scene.tsx and
   rb-actuators-scene-mobile.tsx. The pure clock math and the
   palette live in rb-actuators-scene-math.ts; the servo and
   stepper icons in rb-actuators-scene-motors.tsx. Every angle
   comes from src/lib/actuators/signals — never ad-hoc.
   ============================================================ */

import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { q2 } from "./rb-kit";
import { ACC, AMBER, CYAN, INK3, VIOLET, pol } from "./rb-actuators-scene-math";

/** a dashed label leader — text stays in its lane, the leader may enter */
export function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line
      x1={q2(x1)} y1={q2(y1)} x2={q2(x2)} y2={q2(y2)}
      stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.8}
    />
  );
}

/** small filled chevron pointing along angleDeg (math CCW, 0 = +x) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 7) {
  const a1 = angleDeg + 152;
  const a2 = angleDeg - 152;
  const [bx, by] = pol(x, y, s, a1);
  const [cx2, cy2] = pol(x, y, s, a2);
  return <polygon points={`${x},${y} ${bx},${by} ${cx2},${cy2}`} fill={color} />;
}

/* ---------- ScopeTrace — the input-signal box ----------
   A binary waveform (240 deterministic samples) as a square-wave
   polyline inside a card box; the title lives in the lane ABOVE
   the box (a lane the trace can never enter). Optional clock
   cursor (0..1) for the counted pulse train. */

export const SCOPE_PAD_X = 12;

export function ScopeTrace({ x, y, w, h, samples, title, color, cursor, delay = 0.3 }: {
  x: number;
  y: number;
  w: number;
  h: number;
  samples: ReadonlyArray<number>;
  title: string;
  color: string;
  /** 0..1 — the player clock's position in the window (stepper) */
  cursor?: number;
  delay?: number;
}) {
  const x0 = x + SCOPE_PAD_X;
  const span = w - 2 * SCOPE_PAD_X;
  const yHi = q2(y + 14);
  const yLo = q2(y + h - 14);
  const yMid = q2((yHi + yLo) / 2);
  const pts = samples
    .map((v, i) => `${q2(x0 + (i / (samples.length - 1)) * span)},${v ? yHi : yLo}`)
    .join(" ");
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.5 }}>
      <Lbl x={x + 120} y={y - 10} size={14} weight={700} fill={color}>{title}</Lbl>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      <line
        x1={q2(x0)} y1={yMid} x2={q2(x0 + span)} y2={yMid}
        stroke={INK3} strokeWidth={1} strokeDasharray="3 5" opacity={0.55}
      />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" opacity={0.95} />
      {cursor !== undefined && (
        <line
          x1={q2(x0 + cursor * span)} y1={y + 5} x2={q2(x0 + cursor * span)} y2={y + h - 5}
          stroke={ACC} strokeWidth={1.6} strokeDasharray="4 3"
        />
      )}
    </motion.g>
  );
}

/* ---------- CutawayMotor — brushed DC, face view ----------
   Case · two stator magnet bands (N left / S right) · the coil
   rotor (rect + winding hatch) that SPINS with the shaft · two
   carbon brushes with their supply wires · centre shaft. */

export function CutawayMotor({ cx, cy, deg, nMark, sMark }: {
  cx: number;
  cy: number;
  deg: number;
  nMark: string;
  sMark: string;
}) {
  const bands = [180, 0];
  return (
    <g>
      <circle cx={cx} cy={cy} r={112} fill="var(--card)" stroke={ACC} strokeWidth={2.5} />
      {bands.map((a) => {
        const [x0, y0] = pol(cx, cy, 96, a - 38);
        const [x1, y1] = pol(cx, cy, 96, a + 38);
        return (
          <path
            key={a} d={`M ${x0} ${y0} A 96 96 0 0 0 ${x1} ${y1}`}
            fill="none" stroke={VIOLET} strokeWidth={20} opacity={0.4} strokeLinecap="round"
          />
        );
      })}
      <Lbl x={pol(cx, cy, 96, 180)[0]} y={pol(cx, cy, 96, 180)[1] + 0.5} size={14} weight={800} fill="var(--ink)">
        {nMark}
      </Lbl>
      <Lbl x={pol(cx, cy, 96, 0)[0]} y={pol(cx, cy, 96, 0)[1] + 0.5} size={14} weight={800} fill="var(--ink)">
        {sMark}
      </Lbl>
      <circle cx={cx} cy={cy} r={66} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      {/* the rotor — spins with the shaft (same angle as the wheel) */}
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <g transform={`rotate(18 ${cx} ${cy})`}>
          <rect
            x={cx - 34} y={cy - 23} width={68} height={46} rx={9}
            fill="var(--panel)" stroke={CYAN} strokeWidth={2}
          />
          {[-24, -14.4, -4.8, 4.8, 14.4, 24].map((dx) => (
            <line
              key={dx} x1={q2(cx + dx)} y1={cy - 15} x2={q2(cx + dx)} y2={cy + 15}
              stroke={CYAN} strokeWidth={1.6} opacity={0.75}
            />
          ))}
        </g>
      </g>
      {/* carbon brushes + supply wires (static) */}
      <rect
        x={cx - 13} y={cy - 86} width={26} height={12} rx={3}
        fill="var(--ink-2)" stroke="var(--ink)" strokeWidth={1}
      />
      <rect
        x={cx - 13} y={cy + 74} width={26} height={12} rx={3}
        fill="var(--ink-2)" stroke="var(--ink)" strokeWidth={1}
      />
      <line x1={cx} y1={cy - 86} x2={cx} y2={cy - 112} stroke={INK3} strokeWidth={1.6} />
      <line x1={cx} y1={cy + 86} x2={cx} y2={cy + 112} stroke={INK3} strokeWidth={1.6} />
      <circle cx={cx} cy={cy - 115} r={3.2} fill={AMBER} />
      <circle cx={cx} cy={cy + 115} r={3.2} fill={AMBER} />
      <circle cx={cx} cy={cy} r={13} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} stroke="var(--ink-3)" strokeWidth={1.4} />
    </g>
  );
}

/* ---------- SpinWheel — the DC motor's visible load ----------
   Tire + one spoke + two rim dots rotating by the SIGNALS angle;
   a small test stand grounds it. */

export function SpinWheel({ cx, cy, r, deg, color = CYAN }: {
  cx: number;
  cy: number;
  r: number;
  deg: number;
  color?: string;
}) {
  const [sx, sy] = pol(cx, cy, r - 10, 90);
  const [d1x, d1y] = pol(cx, cy, r - 4, 90);
  const [d2x, d2y] = pol(cx, cy, r - 4, 270);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--ink-2)" strokeWidth={9} opacity={0.92} />
      <circle cx={cx} cy={cy} r={q2(r - 9)} fill="none" stroke="var(--hairline)" strokeWidth={1.4} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <line x1={cx} y1={cy} x2={sx} y2={sy} stroke={color} strokeWidth={3.4} strokeLinecap="round" />
        <circle cx={d1x} cy={d1y} r={3} fill={color} />
        <circle cx={d2x} cy={d2y} r={3} fill={color} />
      </g>
      <circle cx={cx} cy={cy} r={11} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <path
        d={`M ${q2(cx - 14)} ${q2(cy + r - 2)} L ${q2(cx - 24)} ${q2(cy + r + 34)} ` +
          `M ${q2(cx + 14)} ${q2(cy + r - 2)} L ${q2(cx + 24)} ${q2(cy + r + 34)}`}
        fill="none" stroke={INK3} strokeWidth={2}
      />
      <line
        x1={q2(cx - 34)} y1={q2(cy + r + 34)} x2={q2(cx + 34)} y2={q2(cy + r + 34)}
        stroke="var(--ink)" strokeWidth={2}
      />
    </g>
  );
}
