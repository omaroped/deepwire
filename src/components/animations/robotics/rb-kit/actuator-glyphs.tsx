"use client";

/* rb-kit/actuator-glyphs.tsx — MOVED here per LAW §8 (the rb-kit is the only
 * robot drawing code): the actuator DRIVE glyphs that draw robot hardware —
 *   - SpinWheel: the DC motor's visible load (tire + spoke + rim dots + stand),
 *     verbatim from rb-actuators-scene-parts.tsx (re-exported there).
 *   - ServoArm: the output shaft + horn on its 0..180° dial, verbatim from
 *     rb-actuators-scene-motors.tsx (re-exported there).
 * pol() and the dark-token palette are copied locally — rb-actuators-scene-math
 * already imports the kit (q2), so the kit cannot import it back (no cycles,
 * no reaching past the barrel). Values are identical; q2 hydration law holds. */

import { q2 } from "./units";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

export const pol = (cx: number, cy: number, r: number, aDeg: number): [number, number] => [
  q2(cx + r * Math.cos((aDeg * Math.PI) / 180)),
  q2(cy - r * Math.sin((aDeg * Math.PI) / 180)),
];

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
