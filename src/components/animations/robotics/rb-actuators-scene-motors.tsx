"use client";

/* ============================================================
   Rb-actuators scene MOTORS (D11 rebuild) — the servo and
   stepper icon family, split out of rb-actuators-scene-parts
   by responsibility: CutawayServo (the sealed box with its
   gears and feedback pot), ServoArm (the output horn on its
   dial), CutawayStepper (toothed stator, polar rotor),
   StepperDial (pulse count → angle) and MagStep (the honest
   ×MAG loupe). Importers: rb-actuators-scene.tsx and
   rb-actuators-scene-mobile.tsx. Angles come from
   src/lib/actuators/signals via the scene's clock math —
   never ad-hoc; coordinates pass pol/q2.
   ============================================================ */

import { Lbl } from "../shared";
import { q2 } from "./rb-kit";
import { ACC, CYAN, GREEN, INK3, VIOLET, pol } from "./rb-actuators-scene-math";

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
      <rect
        x={cx - 120} y={cy - 70} width={240} height={140} rx={14}
        fill="var(--card)" stroke={ACC} strokeWidth={2.2}
      />
      <rect
        x={cx - 102} y={cy - 22} width={52} height={44} rx={6}
        fill="var(--panel)" stroke={INK3} strokeWidth={1.6}
      />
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
      <path
        d={`M ${q2(potX + 16)} ${potY} A 16 16 0 0 0 ${q2(potX - 16)} ${potY}`}
        fill="none" stroke={INK3} strokeWidth={1.6}
      />
      <line x1={potX} y1={potY} x2={wiper[0]} y2={wiper[1]} stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={potX} cy={potY} r={2.6} fill={VIOLET} />
      <line
        x1={q2(cx + 39)} y1={cy} x2={cx + 120} y2={cy}
        stroke="var(--ink-2)" strokeWidth={5} strokeLinecap="round"
      />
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
      <line
        x1={cx} y1={cy} x2={tip[0]} y2={tip[1]}
        stroke={color} strokeWidth={7} strokeLinecap="round" opacity={0.92} className="dw-glow-robotics"
      />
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
            d={`M ${pol(cx, cy, 88, base - 36)[0]} ${pol(cx, cy, 88, base - 36)[1]} ` +
              `A 88 88 0 0 0 ${pol(cx, cy, 88, base + 36)[0]} ${pol(cx, cy, 88, base + 36)[1]}`}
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
        <Lbl x={pol(cx, cy, 30, 180)[0]} y={pol(cx, cy, 30, 180)[1] + 0.5} size={14} weight={800} fill="var(--ink)">
          {nMark}
        </Lbl>
        <Lbl x={pol(cx, cy, 30, 0)[0]} y={pol(cx, cy, 30, 0)[1] + 0.5} size={14} weight={800} fill="var(--ink)">
          {sMark}
        </Lbl>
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
      <line
        x1={q2(cx + 12)} y1={cy} x2={q2(cx + r + 8)} y2={cy}
        stroke={INK3} strokeWidth={1.4} strokeDasharray="5 4"
      />
      <path d={`M ${q2(cx + r)} ${cy} A ${r} ${r} 0 0 0 ${ex} ${ey}`} fill="none" stroke={INK3} strokeWidth={1.6} />
      {Array.from({ length: pulses + 1 }, (_, p) => {
        const a = p * 1.8;
        const major = p % 5 === 0;
        const [x0, y0] = pol(cx, cy, r, a);
        const [x1, y1] = pol(cx, cy, major ? r - 10 : r - 5, a);
        return (
          <line
            key={p} x1={x0} y1={y0} x2={x1} y2={y1}
            stroke={major ? GREEN : INK3} strokeWidth={major ? 1.8 : 1.1}
          />
        );
      })}
      <line
        x1={cx} y1={cy} x2={ptr[0]} y2={ptr[1]}
        stroke={GREEN} strokeWidth={5} strokeLinecap="round" className="dw-glow-robotics"
      />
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
      <line
        x1={cx} y1={cy} x2={pol(cx, cy, r - 8, 0)[0]} y2={pol(cx, cy, r - 8, 0)[1]}
        stroke={INK3} strokeWidth={1.2} strokeDasharray="4 4"
      />
      <path
        d={`M ${q2(cx + r - 10)} ${cy} A ${q2(r - 10)} ${q2(r - 10)} 0 0 0 ${bx} ${by}`}
        fill="none" stroke={color} strokeWidth={7} opacity={0.3} strokeLinecap="round"
      />
      <line x1={fx0} y1={fy0} x2={fx1} y2={fy1} stroke={color} strokeWidth={1.8} />
      <line x1={cx} y1={cy} x2={ptr[0]} y2={ptr[1]} stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4.5} fill={color} />
    </g>
  );
}
