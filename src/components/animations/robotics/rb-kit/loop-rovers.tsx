"use client";

/* rb-kit/loop-rovers.tsx — MOVED here per LAW §8 (the rb-kit is the only
 * robot drawing code) and ORDERS 02:20 (work the ALLOWED ratchet 8→0 with
 * the owners): the ambient SMIL loops' robot bodies, verbatim from the
 * ambient/robotics loop files — byte-identical JSX; each scene keeps its
 * samples' dims and passes them as props, so the kit imports nothing
 * shared and no cycle can form:
 *   - LoopRobotGlyph: the A* / localization loop rover body (two track
 *     bars, chassis, green heading nose), verbatim from
 *     rb-planning-loop.tsx and rb-localization-loop.tsx (byte-identical
 *     twins, owner w1 — msgs/20261101T0230Z-w8-to-w1.md).
 * The loops stay hand-drawn SMIL: this component renders SHAPES only;
 * every <animate*> primitive stays scene-side. */

type LoopRobotGlyphProps = {
  CH_W: number;
  CH_H: number;
  ACC: string;
};

export function LoopRobotGlyph({ CH_W, CH_H, ACC }: LoopRobotGlyphProps) {
  const hw = CH_W / 2;
  const hh = CH_H / 2;
  return (
    <>
      <rect x={-CH_W * 0.18} y={-hh - 1.4} width={CH_W * 0.36} height={3.2} rx={1.4} fill="var(--ink)" opacity={0.9} />
      <rect x={-CH_W * 0.18} y={hh - 1.8} width={CH_W * 0.36} height={3.2} rx={1.4} fill="var(--ink)" opacity={0.9} />
      <rect x={-hw} y={-hh} width={CH_W} height={CH_H} rx={2} fill={ACC} stroke="var(--ink)" strokeWidth={1.4} opacity={0.95} />
      <polygon points={`${hw + 4.6},0 ${hw - 1.5},-3 ${hw - 1.5},3`} fill="var(--net-green)" stroke="var(--ink)" strokeWidth={0.8} />
    </>
  );
}

export type LoopRoverDims = {
  L: number;
  W: number;
  rx: number;
  wheelX: number;
  wheelW: number;
  wheelH: number;
  casterX: number;
  casterR: number;
  notchTip: number;
  notchBase: number;
  notchHalf: number;
  puckX: number;
  puckR: number;
};

/* LoopRover: the SLAM/sensors SMIL rover — the SAME 0.40 × 0.30 m top-down
 * chassis as the kit's MobileRobotGlyph (construction mirrored through the
 * samples' ROVER dims: chassis, two drive-wheel bars, caster, green heading
 * notch, lidar puck with its 0° tick), drawn in the local frame (+x forward)
 * inside the rotating child <g>. Verbatim from rb-slam-loop-parts.tsx
 * (owner w1) with ONE parametrisation: the puck tick line's x2 (slam reads
 * ROVER.puckTick; rb-sensors passes puckX + puckR + puckTickPad — entry 4).
 * Dims + palette ride in as props; the kit imports nothing shared. */
export function LoopRover({
  ROVER,
  ACC,
  GREEN,
  INK,
  tickX2,
}: {
  ROVER: LoopRoverDims;
  ACC: string;
  GREEN: string;
  INK: string;
  tickX2: number;
}) {
  return (
    <g>
      <rect
        x={-ROVER.L / 2}
        y={-ROVER.W / 2}
        width={ROVER.L}
        height={ROVER.W}
        rx={ROVER.rx}
        fill={ACC}
        stroke={INK}
        strokeWidth={1.6}
        opacity={0.95}
      />
      {[-1, 1].map((s) => (
        <rect
          key={`wheel${s}`}
          x={ROVER.wheelX}
          y={s > 0 ? ROVER.W / 2 : -ROVER.W / 2 - ROVER.wheelH}
          width={ROVER.wheelW}
          height={ROVER.wheelH}
          rx={2}
          fill={INK}
          opacity={0.9}
        />
      ))}
      <circle cx={ROVER.casterX} cy={0} r={ROVER.casterR} fill={INK} opacity={0.55} />
      <polygon
        points={`${ROVER.notchTip},0 ${ROVER.notchBase},${-ROVER.notchHalf} ${ROVER.notchBase},${ROVER.notchHalf}`}
        fill={GREEN}
        stroke={INK}
        strokeWidth={0.8}
      />
      <circle cx={ROVER.puckX} cy={0} r={ROVER.puckR} fill="var(--card)" stroke={INK} strokeWidth={1.2} />
      <line x1={ROVER.puckX} y1={0} x2={tickX2} y2={0} stroke={INK} strokeWidth={1.4} />
    </g>
  );
}
