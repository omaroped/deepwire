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
