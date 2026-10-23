"use client";

/* ============================================================
   RB-KIT MobileRobotGlyph — the ONE robot for localization,
   SLAM, planning, sensors, vision, FSM, ROS, AI (§4.3).
   TOP-DOWN: a 0.40 × 0.30 m chassis drawn to scale via the
   view, two dark drive-wheel bars + one caster dot, a clear
   heading notch at the front, a lidar puck on top. Options:
   real lidar rays (true ray–segment hits, L5), a camera FOV
   wedge, a footprint trail, and the 1σ uncertainty ellipse
   from a 2×2 covariance. MobileRobotSide is the side view for
   rb-actuators / rb-sensors (4 wheels, low deck, sensor mast).
   The retired "box with two eyes" robot is gone (§4.3).
   ============================================================ */

import React from "react";
import { covarianceToEllipse, rayHits, type Segment } from "./geometry";
import { makeView, q2, type View, type WorldPt } from "./units";

export interface MobileRobotPose {
  x: number; /* metres, world */
  y: number;
  th: number; /* rad, CCW from +x */
}

export interface MobileRobotGlyphProps {
  pose: MobileRobotPose;
  view?: View;
  lang?: "ar" | "en";
  /** lidar rays — TRUE ray–segment intersection against these walls */
  rays?: { walls: readonly Segment[]; count?: number; fov?: number; range?: number };
  /** camera FOV wedge (deg) */
  fov?: number;
  /** footprint trail (world metres) */
  trail?: readonly WorldPt[];
  /** 2×2 covariance drawn as the 1σ ellipse */
  covariance?: { sxx: number; syy: number; sxy: number };
}

const INK = "var(--ink)";
const BODY = "var(--mod-robotics)";
const CARD = "var(--card)";
const HAIR = "var(--hairline)";

export function MobileRobotGlyph({
  pose,
  view = makeView({ x: 80, y: 300 }, 200),
  rays,
  fov,
  trail,
  covariance,
}: MobileRobotGlyphProps) {
  const px = view.pxPerM;
  const p = view.toScreen({ x: pose.x, y: pose.y });
  const deg = q2(-pose.th * (180 / Math.PI));
  const L = q2(0.4 * px); /* chassis length (forward axis) */
  const W = q2(0.3 * px); /* chassis width */

  return (
    <g>
      {/* footprint trail */}
      {trail && trail.length > 1 && (
        <polyline
          points={trail.map((w) => { const s = view.toScreen(w); return `${s.x},${s.y}`; }).join(" ")}
          fill="none"
          stroke={BODY}
          strokeWidth={1.6}
          strokeDasharray="3 4"
          opacity={0.55}
        />
      )}

      {/* 1σ uncertainty ellipse (world frame → screen flip) */}
      {covariance &&
        (() => {
          const e = covarianceToEllipse({ x: pose.x, y: pose.y }, covariance.sxx, covariance.syy, covariance.sxy);
          return (
            <ellipse
              cx={view.toScreen({ x: e.cx, y: e.cy }).x}
              cy={view.toScreen({ x: e.cx, y: e.cy }).y}
              rx={q2(e.a * px)}
              ry={q2(e.b * px)}
              transform={`rotate(${q2(-e.th * (180 / Math.PI))} ${view.toScreen({ x: e.cx, y: e.cy }).x} ${view.toScreen({ x: e.cx, y: e.cy }).y})`}
              fill="var(--net-violet)"
              opacity={0.14}
              stroke="var(--net-violet)"
              strokeWidth={1.4}
              strokeDasharray="4 3"
            />
          );
        })()}

      {/* lidar rays — stop at the first wall hit (real intersection) */}
      {rays &&
        (() => {
          /* NOTE: the ?? defaults live in locals — an SWC temp-var leak
             (undeclared _rays_count in the minified chunk) fires when a
             member ?? default sits inside an object-literal argument. */
          const count = rays.count ?? 17;
          const half = ((rays.fov ?? 240) * Math.PI) / 180 / 2;
          const range = rays.range ?? 1.4;
          return Array.from({ length: count }, (_, i) => {
            const n = count;
            const a = pose.th - half + (2 * half * i) / (n - 1);
            const hit = rayHits({ x: pose.x, y: pose.y }, a, rays.walls);
            const far = hit ? hit.p : { x: pose.x + range * Math.cos(a), y: pose.y + range * Math.sin(a) };
            const s0 = view.toScreen({ x: pose.x, y: pose.y });
            const s1 = view.toScreen(far);
            return (
              <g key={`ray${i}`}>
                <line x1={s0.x} y1={s0.y} x2={s1.x} y2={s1.y} stroke="var(--net-cyan)" strokeWidth={1} opacity={0.5} />
                {hit && <circle cx={s1.x} cy={s1.y} r={2.2} fill="var(--net-cyan)" opacity={0.85} />}
              </g>
            );
          });
        })()}

      {/* camera FOV wedge (r in WORLD metres — toScreen scales it) */}
      {fov &&
        (() => {
          const half = ((fov * Math.PI) / 180) / 2;
          const r = 0.55;
          const p0 = view.toScreen({ x: pose.x, y: pose.y });
          const steps = 14;
          const arc = Array.from({ length: steps + 1 }, (_, i) => {
            const a = pose.th - half + (2 * half * i) / steps;
            const s = view.toScreen({ x: pose.x + r * Math.cos(a), y: pose.y + r * Math.sin(a) });
            return `${s.x},${s.y}`;
          }).join(" ");
          return <polygon points={`${p0.x},${p0.y} ${arc}`} fill="var(--net-amber)" opacity={0.18} stroke="var(--net-amber)" strokeOpacity={0.5} strokeWidth={1} />;
        })()}

      {/* the robot itself (local frame: +x = forward) */}
      <g transform={`translate(${p.x} ${p.y}) rotate(${deg})`}>
        <rect x={-L / 2} y={-W / 2} width={L} height={W} rx={q2(0.06 * px)} fill={BODY} stroke={INK} strokeWidth={1.6} opacity={0.95} />
        {/* drive wheels: dark bars on both sides */}
        {[-1, 1].map((s) => (
          <rect key={`w${s}`} x={-L * 0.18} y={s * (W / 2) - (s > 0 ? 0 : 5)} width={L * 0.3} height={5} rx={2} fill={INK} opacity={0.9} transform={s < 0 ? `translate(0 0)` : undefined} />
        ))}
        {/* caster dot (rear) */}
        <circle cx={-L * 0.32} cy={0} r={Math.max(2.5, L * 0.045)} fill={INK} opacity={0.55} />
        {/* heading notch (front) */}
        <polygon points={`${L / 2 + 7},0 ${L / 2 - 2},${-5} ${L / 2 - 2},5`} fill="var(--net-green)" stroke={INK} strokeWidth={0.8} />
        {/* lidar puck with its 0° tick */}
        <circle cx={2} cy={0} r={Math.max(4, L * 0.09)} fill={CARD} stroke={INK} strokeWidth={1.2} />
        <line x1={2} y1={0} x2={2 + Math.max(4, L * 0.09) + 3} y2={0} stroke={INK} strokeWidth={1.4} />
      </g>
    </g>
  );
}

/** Side view for rb-actuators / rb-sensors: 4 wheels, a low deck,
 *  a mast with the lidar puck and a camera. Same palette. */
export function MobileRobotSide({
  view = makeView({ x: 80, y: 240 }, 200),
}: {
  view?: View;
}) {
  const px = view.pxPerM;
  const L = q2(0.4 * px);
  const H = q2(0.12 * px); /* deck height off the ground */
  const o = view.toScreen({ x: 0, y: 0 }); /* ground point under the deck centre */
  return (
    <g>
      {/* ground line */}
      <line x1={o.x - 40} y1={o.y} x2={o.x + L + 40} y2={o.y} stroke="var(--ink)" strokeWidth={2} />
      {/* deck */}
      <rect x={o.x} y={q2(o.y - H)} width={L} height={H} rx={4} fill="var(--mod-robotics)" stroke="var(--ink)" strokeWidth={1.5} opacity={0.95} />
      {/* 4 wheels */}
      {[0.12, 0.32, 0.62, 0.84].map((f, i) => (
        <circle key={`wh${i}`} cx={q2(o.x + L * f)} cy={o.y} r={q2(0.045 * px)} fill="var(--ink)" opacity={0.88} />
      ))}
      {/* mast + lidar puck + camera */}
      <line x1={q2(o.x + L * 0.72)} y1={q2(o.y - H)} x2={q2(o.x + L * 0.72)} y2={q2(o.y - H - 0.16 * px)} stroke="var(--ink)" strokeWidth={2.4} />
      <circle cx={q2(o.x + L * 0.72)} cy={q2(o.y - H - 0.2 * px)} r={Math.max(4, 0.05 * px)} fill="var(--card)" stroke="var(--ink)" strokeWidth={1.3} />
      <polygon
        points={`${q2(o.x + L * 0.3)},${q2(o.y - H)} ${q2(o.x + L * 0.3)},${q2(o.y - H - 9)} ${q2(o.x + L * 0.3 + 14)},${q2(o.y - H - 5)}`}
        fill="var(--net-amber)"
        opacity={0.55}
      />
    </g>
  );
}
