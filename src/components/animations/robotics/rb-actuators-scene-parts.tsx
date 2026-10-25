"use client";

/* ============================================================
   Rb-actuators scene parts (D11 rebuild) — cutaway icons (stator
   · rotor · shaft), the spinning wheel, the servo arm on its
   dial, the stepper dials (main + one-step magnifier), the scope
   box and the shared pure-clock math. One importer:
   rb-actuators-scene.tsx. Movers are PURE functions of the clock;
   angles come from src/lib/actuators/signals — never ad-hoc.
   Angles are MATH degrees (CCW from +x, R4); pol() flips y once
   and every trig-derived coordinate passes q2 (hydration law);
   math-CCW arcs are sweep-flag 0 in y-down SVG. Zero literals.
   ============================================================ */

import { motion } from "framer-motion";
import { Lbl } from "../shared";
import { arDigits, q2 } from "./rb-kit";
import { dutyToOmega } from "@/lib/actuators/signals";

/* ---------- palette (the kit's dark tokens) ---------- */
export const ACC = "var(--mod-robotics)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const AMBER = "var(--net-amber)";
export const VIOLET = "var(--net-violet)";
export const INK3 = "var(--ink-3)";

/* ---------- pure player-clock math (deterministic) ---------- */
export const clamp01 = (t: number): number => Math.max(0, Math.min(1, t));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** smoothstep — the guided glide (the sibling scenes' `smooth`) */
export const smooth = (t: number): number => {
  const u = clamp01(t);
  return u * u * (3 - 2 * u);
};

/** the documented duty ramp: 0.25 → 1.0 on smooth(stepT) — the DC
 *  wheel, its trace and the step-5 UGV all ride this ONE ramp */
export const dutyRamp = (u: number): number => 0.25 + 0.75 * smooth(u);

/** ω(u) through the SIGNALS mapping (never ad-hoc) */
export const omegaAt = (u: number): number => dutyToOmega(dutyRamp(u));

/** the wheel angle (rad) under the RAMPING duty over tS seconds:
 *  the exact integral of ω, trapezoid on N fixed samples — same
 *  inputs → same number, everywhere (CI-pinned signals law). */
const SPIN_N = 96;
export function spinAngle(u: number, tS: number): number {
  let acc = 0;
  const du = u / SPIN_N;
  for (let i = 0; i <= SPIN_N; i++) {
    acc += omegaAt(i * du) * (i === 0 || i === SPIN_N ? 0.5 : 1);
  }
  return q2(acc * du * tS);
}

/* ---------- geometry helpers ---------- */

/** polar in MATH degrees (CCW from +x) → screen px, y-flip inside */
export const pol = (cx: number, cy: number, r: number, aDeg: number): [number, number] => [
  q2(cx + r * Math.cos((aDeg * Math.PI) / 180)),
  q2(cy - r * Math.sin((aDeg * Math.PI) / 180)),
];

/** a dashed label leader — text stays in its lane, the leader may enter */
export function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={q2(x1)} y1={q2(y1)} x2={q2(x2)} y2={q2(y2)} stroke={INK3} strokeWidth={1} strokeDasharray="3 4" opacity={0.8} />;
}

/** small filled chevron pointing along angleDeg (math CCW, 0 = +x) */
export function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 7) {
  const a1 = angleDeg + 152;
  const a2 = angleDeg - 152;
  const [bx, by] = pol(x, y, s, a1);
  const [cx2, cy2] = pol(x, y, s, a2);
  return <polygon points={`${x},${y} ${bx},${by} ${cx2},${cy2}`} fill={color} />;
}

/* ---------- label-template helpers (no literals live here) ---------- */

/** fill a labels-tree template: "{x}" placeholders ← signal numbers */
export function fillTpl(tpl: string, pairs: Record<string, string>): string {
  let out = tpl;
  for (const k of Object.keys(pairs)) out = out.split(`{${k}}`).join(pairs[k]);
  return out;
}

/** a bare count in the label language (R6 — never mix digit systems) */
export const fmtCount = (n: number, lang: "ar" | "en"): string =>
  lang === "ar" ? arDigits(String(n)) : String(n);

/** one-decimal value in the label language (ω, angles, the 1.8° step) */
export const fmtNum = (v: number, lang: "ar" | "en"): string => {
  const s = v.toFixed(1);
  return lang === "ar" ? arDigits(s) : s;
};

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
      <line x1={q2(x0)} y1={yMid} x2={q2(x0 + span)} y2={yMid} stroke={INK3} strokeWidth={1} strokeDasharray="3 5" opacity={0.55} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" opacity={0.95} />
      {cursor !== undefined && (
        <line x1={q2(x0 + cursor * span)} y1={y + 5} x2={q2(x0 + cursor * span)} y2={y + h - 5} stroke={ACC} strokeWidth={1.6} strokeDasharray="4 3" />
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
          <path key={a} d={`M ${x0} ${y0} A 96 96 0 0 0 ${x1} ${y1}`} fill="none" stroke={VIOLET} strokeWidth={20} opacity={0.4} strokeLinecap="round" />
        );
      })}
      <Lbl x={pol(cx, cy, 96, 180)[0]} y={pol(cx, cy, 96, 180)[1] + 0.5} size={14} weight={800} fill="var(--ink)">{nMark}</Lbl>
      <Lbl x={pol(cx, cy, 96, 0)[0]} y={pol(cx, cy, 96, 0)[1] + 0.5} size={14} weight={800} fill="var(--ink)">{sMark}</Lbl>
      <circle cx={cx} cy={cy} r={66} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      {/* the rotor — spins with the shaft (same angle as the wheel) */}
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <g transform={`rotate(18 ${cx} ${cy})`}>
          <rect x={cx - 34} y={cy - 23} width={68} height={46} rx={9} fill="var(--panel)" stroke={CYAN} strokeWidth={2} />
          {[-24, -14.4, -4.8, 4.8, 14.4, 24].map((dx) => (
            <line key={dx} x1={q2(cx + dx)} y1={cy - 15} x2={q2(cx + dx)} y2={cy + 15} stroke={CYAN} strokeWidth={1.6} opacity={0.75} />
          ))}
        </g>
      </g>
      {/* carbon brushes + supply wires (static) */}
      <rect x={cx - 13} y={cy - 86} width={26} height={12} rx={3} fill="var(--ink-2)" stroke="var(--ink)" strokeWidth={1} />
      <rect x={cx - 13} y={cy + 74} width={26} height={12} rx={3} fill="var(--ink-2)" stroke="var(--ink)" strokeWidth={1} />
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
      <path d={`M ${q2(cx - 14)} ${q2(cy + r - 2)} L ${q2(cx - 24)} ${q2(cy + r + 34)} M ${q2(cx + 14)} ${q2(cy + r - 2)} L ${q2(cx + 24)} ${q2(cy + r + 34)}`} fill="none" stroke={INK3} strokeWidth={2} />
      <line x1={q2(cx - 34)} y1={q2(cy + r + 34)} x2={q2(cx + 34)} y2={q2(cy + r + 34)} stroke="var(--ink)" strokeWidth={2} />
    </g>
  );
}

/* ---------- CutawayServo — the sealed box ----------
   Motor box · three meshed gears on the centreline · feedback
   potentiometer (arc + wiper MIRRORING the commanded angle) ·
   output shaft stub exiting to the arm dial. */

export function CutawayServo({ cx, cy, wiperDeg }: { cx: number; cy: number; wiperDeg: number }) {
  const gears: Array<[number, number, number]> = [
    [cx - 44, cy, 9],
    [cx - 11, cy, 24],
    [cx + 26, cy, 13],
  ];
  const potX = cx - 76;
  const potY = cy + 48;
  const wiper = pol(potX, potY, 13, wiperDeg);
  return (
    <g>
      <rect x={cx - 120} y={cy - 70} width={240} height={140} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      <rect x={cx - 102} y={cy - 22} width={52} height={44} rx={6} fill="var(--panel)" stroke={INK3} strokeWidth={1.6} />
      <line x1={cx - 92} y1={cy - 8} x2={cx - 60} y2={cy - 8} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <line x1={cx - 92} y1={cy + 2} x2={cx - 60} y2={cy + 2} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      {gears.map(([gx, gy, gr], i) => (
        <g key={i}>
          <circle cx={gx} cy={gy} r={gr} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.8} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const [tx, ty] = pol(gx, gy, gr, a);
            const [ix, iy] = pol(gx, gy, gr - 4, a);
            return <line key={a} x1={ix} y1={iy} x2={tx} y2={ty} stroke={VIOLET} strokeWidth={1.3} opacity={0.7} />;
          })}
          <circle cx={gx} cy={gy} r={2.6} fill={VIOLET} />
        </g>
      ))}
      {/* the feedback pot: wiper rides the SAME commanded angle */}
      <path d={`M ${q2(potX + 16)} ${potY} A 16 16 0 0 0 ${q2(potX - 16)} ${potY}`} fill="none" stroke={INK3} strokeWidth={1.6} />
      <line x1={potX} y1={potY} x2={wiper[0]} y2={wiper[1]} stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={potX} cy={potY} r={2.6} fill={VIOLET} />
      <line x1={q2(cx + 39)} y1={cy} x2={cx + 120} y2={cy} stroke="var(--ink-2)" strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

/* ---------- ServoArm — output shaft + horn on its 0..180° dial ---------- */

export function ServoArm({ cx, cy, r, deg, color = VIOLET }: {
  cx: number;
  cy: number;
  r: number;
  deg: number;
  color?: string;
}) {
  const [ax, ay] = pol(cx, cy, r, 0);
  const [bx, by] = pol(cx, cy, r, 180);
  const tip = pol(cx, cy, r - 16, deg);
  const horn = pol(cx, cy, (r - 16) * 0.55, deg);
  return (
    <g>
      <path d={`M ${ax} ${ay} A ${r} ${r} 0 0 0 ${bx} ${by}`} fill="none" stroke={INK3} strokeWidth={1.6} />
      {[0, 45, 90, 135, 180].map((a) => {
        const [x0, y0] = pol(cx, cy, r, a);
        const [x1, y1] = pol(cx, cy, r + 8, a);
        return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke={INK3} strokeWidth={a % 90 === 0 ? 1.8 : 1.2} />;
      })}
      <line x1={cx} y1={cy} x2={tip[0]} y2={tip[1]} stroke={color} strokeWidth={7} strokeLinecap="round" opacity={0.92} className="dw-glow-robotics" />
      <circle cx={horn[0]} cy={horn[1]} r={6.5} fill="var(--card)" stroke={color} strokeWidth={2} />
      <circle cx={tip[0]} cy={tip[1]} r={4} fill={color} />
      <circle cx={cx} cy={cy} r={11} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={3.4} fill={ACC} />
    </g>
  );
}

/* ---------- CutawayStepper — toothed stator, polar rotor ----------
   Two toothed stator arcs (top / bottom) · the N/S rotor that
   STEPS by the pulse count · centre shaft. */

export function CutawayStepper({ cx, cy, deg, nMark, sMark }: {
  cx: number;
  cy: number;
  deg: number;
  nMark: string;
  sMark: string;
}) {
  const teeth = (base: number): number[] => [-32, -24, -16, -8, 0, 8, 16, 24, 32].map((d) => base + d);
  return (
    <g>
      <circle cx={cx} cy={cy} r={104} fill="var(--card)" stroke={ACC} strokeWidth={2.5} />
      {[90, 270].map((base) => (
        <g key={base}>
          {teeth(base).map((a) => {
            const [x0, y0] = pol(cx, cy, 78, a);
            const [x1, y1] = pol(cx, cy, 98, a);
            return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke={GREEN} strokeWidth={2.2} opacity={0.75} />;
          })}
          <path
            d={`M ${pol(cx, cy, 88, base - 36)[0]} ${pol(cx, cy, 88, base - 36)[1]} A 88 88 0 0 0 ${pol(cx, cy, 88, base + 36)[0]} ${pol(cx, cy, 88, base + 36)[1]}`}
            fill="none" stroke={GREEN} strokeWidth={12} opacity={0.28} strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx={cx} cy={cy} r={64} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      {/* the rotor — steps by the pulse count (N/S poles ride it) */}
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <path d={`M ${cx} ${q2(cy - 52)} A 52 52 0 0 0 ${cx} ${q2(cy + 52)}`} fill={VIOLET} opacity={0.4} />
        <path d={`M ${cx} ${q2(cy + 52)} A 52 52 0 0 0 ${cx} ${q2(cy - 52)}`} fill={CYAN} opacity={0.4} />
        <circle cx={cx} cy={cy} r={52} fill="none" stroke="var(--ink-2)" strokeWidth={1.6} />
        <Lbl x={pol(cx, cy, 30, 180)[0]} y={pol(cx, cy, 30, 180)[1] + 0.5} size={14} weight={800} fill="var(--ink)">{nMark}</Lbl>
        <Lbl x={pol(cx, cy, 30, 0)[0]} y={pol(cx, cy, 30, 0)[1] + 0.5} size={14} weight={800} fill="var(--ink)">{sMark}</Lbl>
      </g>
      <circle cx={cx} cy={cy} r={12} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <line x1={cx - 6} y1={cy} x2={cx + 6} y2={cy} stroke="var(--ink-3)" strokeWidth={1.3} />
      <line x1={cx} y1={cy - 6} x2={cx} y2={cy + 6} stroke="var(--ink-3)" strokeWidth={1.3} />
    </g>
  );
}

/* ---------- StepperDial — the main dial: pulse count → angle ----------
   A dense tick per pulse (1.8° apart), the pointer at
   stepsToAngleDeg(pulses). The 0° baseline continues the shaft. */

export function StepperDial({ cx, cy, r, deg, spanDeg, pulses }: {
  cx: number;
  cy: number;
  r: number;
  deg: number;
  spanDeg: number;
  pulses: number;
}) {
  const [ex, ey] = pol(cx, cy, r, spanDeg);
  const ptr = pol(cx, cy, r - 14, deg);
  return (
    <g>
      <line x1={q2(cx + 12)} y1={cy} x2={q2(cx + r + 8)} y2={cy} stroke={INK3} strokeWidth={1.4} strokeDasharray="5 4" />
      <path d={`M ${q2(cx + r)} ${cy} A ${r} ${r} 0 0 0 ${ex} ${ey}`} fill="none" stroke={INK3} strokeWidth={1.6} />
      {Array.from({ length: pulses + 1 }, (_, p) => {
        const a = p * 1.8;
        const major = p % 5 === 0;
        const [x0, y0] = pol(cx, cy, r, a);
        const [x1, y1] = pol(cx, cy, major ? r - 10 : r - 5, a);
        return <line key={p} x1={x0} y1={y0} x2={x1} y2={y1} stroke={major ? GREEN : INK3} strokeWidth={major ? 1.8 : 1.1} />;
      })}
      <line x1={cx} y1={cy} x2={ptr[0]} y2={ptr[1]} stroke={GREEN} strokeWidth={5} strokeLinecap="round" className="dw-glow-robotics" />
      <circle cx={ptr[0]} cy={ptr[1]} r={3.4} fill={GREEN} />
      <circle cx={cx} cy={cy} r={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
    </g>
  );
}

/* ---------- MagStep — the honest magnifier (one step, zoomed) ----------
   A loupe ring around the shaft's region: inside, ONE 1.8° step is
   drawn ×MAG (the label states it) — the arc grows within the
   pulse interval and snaps with each counted pulse. */

export function MagStep({ cx, cy, r, frac, fullDeg, color = GREEN }: {
  cx: number;
  cy: number;
  r: number;
  /** 0..1 progress within the current pulse interval */
  frac: number;
  /** one step at the stated magnification (STEP_DEG × m) */
  fullDeg: number;
  color?: string;
}) {
  const a = frac * fullDeg;
  const [bx, by] = pol(cx, cy, r - 10, a);
  const [fx0, fy0] = pol(cx, cy, r - 14, fullDeg);
  const [fx1, fy1] = pol(cx, cy, r - 4, fullDeg);
  const ptr = pol(cx, cy, r - 18, a);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
      {[0, 90, 180, 270].map((qa) => {
        const [x0, y0] = pol(cx, cy, r, qa);
        const [x1, y1] = pol(cx, cy, r - 7, qa);
        return <line key={qa} x1={x0} y1={y0} x2={x1} y2={y1} stroke={ACC} strokeWidth={1.6} opacity={0.7} />;
      })}
      <line x1={cx} y1={cy} x2={pol(cx, cy, r - 8, 0)[0]} y2={pol(cx, cy, r - 8, 0)[1]} stroke={INK3} strokeWidth={1.2} strokeDasharray="4 4" />
      <path d={`M ${q2(cx + r - 10)} ${cy} A ${q2(r - 10)} ${q2(r - 10)} 0 0 0 ${bx} ${by}`} fill="none" stroke={color} strokeWidth={7} opacity={0.3} strokeLinecap="round" />
      <line x1={fx0} y1={fy0} x2={fx1} y2={fy1} stroke={color} strokeWidth={1.8} />
      <line x1={cx} y1={cy} x2={ptr[0]} y2={ptr[1]} stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4.5} fill={color} />
    </g>
  );
}
