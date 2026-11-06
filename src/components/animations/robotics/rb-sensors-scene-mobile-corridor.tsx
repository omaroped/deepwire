"use client";

/* split from rb-sensors-scene-mobile.tsx (file-size ratchet) — verbatim move, no behavior change */

import { Lbl } from "../shared";
import { q2, type MobileRobotPose } from "./rb-kit";
import { poseAlong } from "@/lib/sensors/sensors";
import {
  AMBER,
  GREEN,
  LANDMARK,
  T_STOP_S,
  TRIAD_ARM,
  ULTRA_FOV_DEG,
  ULTRA_MAX,
  VIEW,
  VIOLET,
  qw,
} from "./rb-sensors-scene-mobile-chrome";

/* ---------- shared corridor drawing ---------- */

/* a filled triangle at the tip of a screen-space direction (q2'd) */
export function head(x: number, y: number, ang: number, color: string, s: number) {
  const b1 = ang - 2.65;
  const b2 = ang + 2.65;
  const p = `${q2(x)} ${q2(y)} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* the driven path so far: poseAlong samples — the drawn path IS the
   driven path (the s2 wander's curve comes from the module) */
export function pathPts(frac: number): string {
  return Array.from({ length: 25 }, (_, i) => VIEW.toScreen(poseAlong((frac * i * T_STOP_S) / 24)))
    .map((s) => `${s.x},${s.y}`)
    .join(" ");
}

/* a body-axis triad on the corridor: 0.10 m arrows, x forward amber,
   y left green (the contract's colours). Body triad: solid arms +
   violet hub. World triad (faint): dashed arms, pinned at the start. */
export function Triad({ pose, faint }: { pose: MobileRobotPose; faint?: boolean }) {
  const c = VIEW.toScreen({ x: pose.x, y: pose.y });
  const tx = VIEW.toScreen(qw({ x: pose.x + TRIAD_ARM * Math.cos(pose.th), y: pose.y + TRIAD_ARM * Math.sin(pose.th) }));
  const ty = VIEW.toScreen(
    qw({ x: pose.x + TRIAD_ARM * Math.cos(pose.th + Math.PI / 2), y: pose.y + TRIAD_ARM * Math.sin(pose.th + Math.PI / 2) })
  );
  return (
    <g opacity={faint ? 0.38 : 1}>
      <line x1={c.x} y1={c.y} x2={tx.x} y2={tx.y} stroke={AMBER} strokeWidth={3.5} strokeDasharray={faint ? "6 5" : undefined} strokeLinecap="round" />
      <line x1={c.x} y1={c.y} x2={ty.x} y2={ty.y} stroke={GREEN} strokeWidth={3.5} strokeDasharray={faint ? "6 5" : undefined} strokeLinecap="round" />
      {head(tx.x, tx.y, Math.atan2(tx.y - c.y, tx.x - c.x), AMBER, 11)}
      {head(ty.x, ty.y, Math.atan2(ty.y - c.y, ty.x - c.x), GREEN, 11)}
      {faint ? null : <circle cx={c.x} cy={c.y} r={4} fill={VIOLET} />}
    </g>
  );
}

/* the ultrasonic cone: ULTRA_FOV_DEG wide, filled green @ 0.14, drawn
   to the module's echo distance clamped at the 0.60 m max; the dashed
   rim shows the max reach only while a reading is live */
export function Cone({ pose, d }: { pose: MobileRobotPose; d: number | null }) {
  const half = ((ULTRA_FOV_DEG / 2) * Math.PI) / 180;
  const r = Math.min(d ?? ULTRA_MAX, ULTRA_MAX);
  const apex = VIEW.toScreen({ x: pose.x, y: pose.y });
  const arc = Array.from({ length: 5 }, (_, i) => {
    const a = pose.th - half + (2 * half * i) / 4;
    return VIEW.toScreen(qw({ x: pose.x + r * Math.cos(a), y: pose.y + r * Math.sin(a) }));
  });
  const pts = [apex, ...arc].map((s) => `${s.x},${s.y}`).join(" ");
  const rim = Array.from({ length: 5 }, (_, i) => {
    const a = pose.th - half + (2 * half * i) / 4;
    return VIEW.toScreen(qw({ x: pose.x + ULTRA_MAX * Math.cos(a), y: pose.y + ULTRA_MAX * Math.sin(a) }));
  })
    .map((s) => `${s.x},${s.y}`)
    .join(" ");
  return (
    <g>
      <polygon points={pts} fill={GREEN} fillOpacity={0.14} stroke={GREEN} strokeOpacity={0.55} strokeWidth={1.5} />
      {d != null ? <polyline points={rim} fill="none" stroke={GREEN} strokeWidth={1.5} strokeDasharray="6 6" opacity={0.7} /> : null}
    </g>
  );
}

/* the phone-scale landmark beacon (the kit Landmark numeral is ≈ 9.5 u
   ≈ 3.6 px here — under the text law, so the corridor draws its own) */
export function Beacon({ label }: { label: string }) {
  const s = VIEW.toScreen(LANDMARK);
  return (
    <g>
      <circle cx={s.x} cy={s.y} r={22} fill={AMBER} opacity={0.28} stroke={AMBER} strokeWidth={2.5} />
      {/* the numeral rides ABOVE the corridor's top wall (box
          120..171.1 vs wall y=179.5): on s0 the lidar fan sweeps the
          whole interior at the landmark's x (the born-RED s1 «1» row)
          and no interior seat clears 11 rays — above the wall the fan
          cannot reach; the stem ties the numeral to its disc (the
          w0b rb-ros stem precedent), the disc stays ON the landmark */}
      <line x1={s.x} y1={s.y - 64} x2={s.x} y2={s.y - 23.5} stroke={AMBER} strokeWidth={1.5} opacity={0.8} />
      <Lbl x={s.x} y={s.y - 88} size={38} weight={800} fill="var(--ink)">
        {label}
      </Lbl>
    </g>
  );
}
