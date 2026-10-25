/* ============================================================
   Rb-actuators MOBILE shared pieces (D11) — split from
   rb-actuators-scene-mobile.tsx (file-size law: split by
   responsibility): the phone scope wrapper, the cutaway
   callout label, and the three compact cutaway glyphs.
   ============================================================ */

"use client";

import type { ReactNode } from "react";
import { Lbl } from "../shared";
import { q2 } from "./rb-kit";
import { pol } from "./rb-actuators-scene-parts";
import { ScopeTrace, Leader, ACC, AMBER, CYAN, GREEN, VIOLET, INK3 } from "./rb-actuators-scene-parts";

/* the full-width signal scope (title lane ABOVE the box, y 296) */
export function MScope({ samples, title, color, cursor }: {
  samples: ReadonlyArray<number>; title: string; color: string; cursor?: number;
}) {
  return <ScopeTrace x={15} y={306} w={360} h={80} samples={samples} title={title} color={color} cursor={cursor} />;
}

/* a cutaway callout: the label's LEFT edge pinned at x 188 (the
   Lbl anchor law keeps that box identical in AR and EN), the
   dashed leader reaches into the glyph at (tx, ty) */
export function MCutLabel({ y, color, label, tx, ty }: {
  y: number; color: string; label: string; tx: number; ty: number;
}) {
  return (
    <g>
      <Leader x1={184} y1={y} x2={tx} y2={ty} />
      <Lbl x={188} y={y} size={12.5} weight={700} anchor="start" fill={color}>{label}</Lbl></g>
  );
}

/* ---------- compact cutaways — the desktop icons' anatomy
   (stator · rotor · shaft) at phone scale; the gears suggest
   teeth with dashed strokes; angles still come from the
   signals module, coordinates pass pol/q2 ---------- */
export function MCutDc({ deg, nMark, sMark }: { deg: number; nMark: string; sMark: string }) {
  const cx = 112, cy = 168, r = 58, rb = q2(r * 0.84);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      {[180, 0].map((a) => {
        const [x0, y0] = pol(cx, cy, rb, a - 38);
        const [x1, y1] = pol(cx, cy, rb, a + 38);
        return <path key={a} d={`M ${x0} ${y0} A ${rb} ${rb} 0 0 0 ${x1} ${y1}`} fill="none" stroke={VIOLET} strokeWidth={10} opacity={0.4} strokeLinecap="round" />;
      })}
      <Lbl x={pol(cx, cy, rb, 180)[0]} y={pol(cx, cy, rb, 180)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{nMark}</Lbl>
      <Lbl x={pol(cx, cy, rb, 0)[0]} y={pol(cx, cy, rb, 0)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{sMark}</Lbl>
      <circle cx={cx} cy={cy} r={35} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <g transform={`rotate(18 ${cx} ${cy})`}>
          <rect x={cx - 20} y={cy - 13} width={40} height={26} rx={6} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
          {[-15, -9, -3, 3, 9, 15].map((dx) => (
            <line key={dx} x1={q2(cx + dx)} y1={cy - 8} x2={q2(cx + dx)} y2={cy + 8} stroke={CYAN} strokeWidth={1.4} opacity={0.75} />
          ))}
        </g>
      </g>
      <rect x={cx - 8} y={cy - 49} width={16} height={8} rx={2} fill="var(--ink-2)" />
      <rect x={cx - 8} y={cy + 41} width={16} height={8} rx={2} fill="var(--ink-2)" />
      <line x1={cx} y1={cy - 49} x2={cx} y2={cy - r - 3} stroke={INK3} strokeWidth={1.4} />
      <line x1={cx} y1={cy + 49} x2={cx} y2={cy + r + 3} stroke={INK3} strokeWidth={1.4} />
      <circle cx={cx} cy={cy - r - 3} r={2.6} fill={AMBER} /><circle cx={cx} cy={cy + r + 3} r={2.6} fill={AMBER} />
      <circle cx={cx} cy={cy} r={8} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
      <line x1={cx - 4} y1={cy} x2={cx + 4} y2={cy} stroke="var(--ink-3)" strokeWidth={1.2} />
      <line x1={cx} y1={cy - 4} x2={cx} y2={cy + 4} stroke="var(--ink-3)" strokeWidth={1.2} />
    </g>
  );
}

export function MCutServo({ wiperDeg }: { wiperDeg: number }) {
  const cx = 112, cy = 170, potX = 70, potY = 200;
  const wiper = pol(potX, potY, 11, wiperDeg);
  return (
    <g>
      <rect x={46} y={128} width={132} height={84} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      <rect x={58} y={152} width={30} height={32} rx={4} fill="var(--panel)" stroke={INK3} strokeWidth={1.4} />
      <line x1={63} y1={164} x2={83} y2={164} stroke={INK3} strokeWidth={1} opacity={0.7} />
      <line x1={63} y1={172} x2={83} y2={172} stroke={INK3} strokeWidth={1} opacity={0.7} />
      {[[88, cy, 5], [106, cy, 13], [130, cy, 7]].map(([gx, gy, gr], i) => (
        <g key={i}>
          <circle cx={gx} cy={gy} r={gr} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} strokeDasharray="2.4 2.4" />
          <circle cx={gx} cy={gy} r={2} fill={VIOLET} /></g>
      ))}
      <path d={`M ${potX + 11} ${potY} A 11 11 0 0 0 ${potX - 11} ${potY}`} fill="none" stroke={INK3} strokeWidth={1.4} />
      <line x1={potX} y1={potY} x2={wiper[0]} y2={wiper[1]} stroke={VIOLET} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={potX} cy={potY} r={2.2} fill={VIOLET} />
      <line x1={137} y1={cy} x2={188} y2={cy} stroke="var(--ink-2)" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

export function MCutStepper({ deg, nMark, sMark }: { deg: number; nMark: string; sMark: string }) {
  const cx = 112, cy = 168;
  const toothArc = (base: number) => (
      <path
        d={`M ${pol(cx, cy, 44, base - 34)[0]} ${pol(cx, cy, 44, base - 34)[1]} A 44 44 0 0 0 ${pol(cx, cy, 44, base + 34)[0]} ${pol(cx, cy, 44, base + 34)[1]}`}
        fill="none" stroke={GREEN} strokeWidth={9} strokeDasharray="3 3" opacity={0.5} strokeLinecap="round" />
  );
  return (
    <g>
      <circle cx={cx} cy={cy} r={56} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      {toothArc(90)}
      {toothArc(270)}
      <circle cx={cx} cy={cy} r={30} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <path d={`M ${cx} ${q2(cy - 26)} A 26 26 0 0 0 ${cx} ${q2(cy + 26)}`} fill={VIOLET} opacity={0.4} />
        <path d={`M ${cx} ${q2(cy + 26)} A 26 26 0 0 0 ${cx} ${q2(cy - 26)}`} fill={CYAN} opacity={0.4} />
        <circle cx={cx} cy={cy} r={26} fill="none" stroke="var(--ink-2)" strokeWidth={1.4} />
        <Lbl x={pol(cx, cy, 15, 180)[0]} y={pol(cx, cy, 15, 180)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{nMark}</Lbl>
        <Lbl x={pol(cx, cy, 15, 0)[0]} y={pol(cx, cy, 15, 0)[1] + 0.5} size={12} weight={800} fill="var(--ink)">{sMark}</Lbl>
      </g>
      <circle cx={cx} cy={cy} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <line x1={cx - 3.5} y1={cy} x2={cx + 3.5} y2={cy} stroke="var(--ink-3)" strokeWidth={1.1} />
      <line x1={cx} y1={cy - 3.5} x2={cx} y2={cy + 3.5} stroke="var(--ink-3)" strokeWidth={1.1} />
    </g>
  );
}

/* ---------- step 1 · convert — the chain, stacked VERTICAL ---------- */

