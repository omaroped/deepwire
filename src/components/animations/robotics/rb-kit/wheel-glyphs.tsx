"use client";

/* rb-kit/wheel-glyphs.tsx — MOVED here per LAW §8 (the rb-kit is the only
 * robot drawing code):
 *   - WheelGlyph: the odometry zoom-inset wheel (verbatim from
 *     rb-sensors-scene-parts-draw.tsx; re-exported there, call sites unchanged).
 *   - ZoomWheel: the phone wheel-card twin (verbatim tick group from
 *     rb-sensors-scene-mobile-cards.tsx MWheelCard; the card keeps its
 *     MCard/Lbl chrome, the kit owns the wheel drawing).
 * TICKS is the shared odometry constant from the pure sensors lib — one
 * source of truth for ticks, register and wheel. */

import { TICKS } from "@/lib/sensors/sensors";
import { q2, type View } from "./units";
import { pol } from "./actuator-glyphs";

const WHEEL_ACC = "var(--mod-robotics)";
const WHEEL_AMBER = "var(--net-amber)";

/** the zoom-inset wheel: WHEEL_R at WHEEL_ZOOM× life size, TICKS
 *  ticks rotated by the module's ω·t (rolling forward = clockwise
 *  on the y-down card), the index tick amber */
export function WheelGlyph({ cx, cy, r, angleDeg }: { cx: number; cy: number; r: number; angleDeg: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--panel)" stroke={WHEEL_ACC} strokeWidth={2.4} />
      {Array.from({ length: TICKS }, (_, k) => {
        const a = ((angleDeg + (k * 360) / TICKS) * Math.PI) / 180;
        const ri = r * 0.66;
        return (
          <line
            key={k}
            x1={q2(cx + ri * Math.cos(a))}
            y1={q2(cy + ri * Math.sin(a))}
            x2={q2(cx + r * Math.cos(a))}
            y2={q2(cy + r * Math.sin(a))}
            stroke={k === 0 ? WHEEL_AMBER : WHEEL_ACC}
            strokeWidth={k === 0 ? 3 : 1.8}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={q2(r * 0.14)} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
    </g>
  );
}

/** the phone wheel-card wheel: panel disc + TICKS ticks rotating by
 *  revs·360° + hub (verbatim geometry from MWheelCard). */
export function ZoomWheel({ cx, cy, r, angleDeg }: { cx: number; cy: number; r: number; angleDeg: number }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="var(--panel)" stroke={WHEEL_ACC} strokeWidth={3} />
      <g transform={`rotate(${q2(angleDeg)} ${cx} ${cy})`}>
        {Array.from({ length: TICKS }, (_, k) => {
          const a = (2 * Math.PI * k) / TICKS;
          return (
            <line
              key={k}
              x1={q2(cx + (r * 0.775) * Math.cos(a))}
              y1={q2(cy + (r * 0.775) * Math.sin(a))}
              x2={q2(cx + (r * 0.975) * Math.cos(a))}
              y2={q2(cy + (r * 0.975) * Math.sin(a))}
              stroke={k === 0 ? WHEEL_AMBER : WHEEL_ACC}
              strokeWidth={k === 0 ? 6 : 4}
              strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle cx={cx} cy={cy} r={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
    </>
  );
}


/* WheelSpokes: the 4-spoke augmentation INSIDE the kit's MobileRobotSide
 * wheels, at the kit's own axle positions (the scene's View + metres → px
 * through the kit's view math — no scene-side geometry re-derivation),
 * counter-rotated with the wheel angle. Construction verbatim from
 * rb-actuators-scene.tsx (desktop: cy 430, r 13) with cy/r/strokeWidth as
 * props so the phone twin (cy 190, r 9) rides the SAME kit API. Added per
 * ORDERS 02:20 (ALLOWED 8→0 with the owners; lead messaged with the rovers,
 * msgs/20261101T0230Z-w8-to-w1.md). */
export function WheelSpokes({
  view,
  cy,
  r,
  wdeg,
  strokeWidth,
  opacity = 0.9,
  axlesM = [0.05, 0.14, 0.26, 0.35],
}: {
  view: View;
  cy: number;
  r: number;
  wdeg: number;
  strokeWidth: number;
  opacity?: number;
  axlesM?: number[];
}) {
  return (
    <>
      {axlesM.map((m) => {
        const cx = q2(view.origin.x + m * view.pxPerM);
        return (
          <g key={m} transform={`rotate(${q2(-wdeg)} ${cx} ${cy})`}>
            {[0, 90, 180, 270].map((a) => {
              const [sx, sy] = pol(cx, cy, r, a);
              return <line key={a} x1={cx} y1={cy} x2={sx} y2={sy} stroke="var(--card)" strokeWidth={strokeWidth} opacity={opacity} />;
            })}
          </g>
        );
      })}
    </>
  );
}
