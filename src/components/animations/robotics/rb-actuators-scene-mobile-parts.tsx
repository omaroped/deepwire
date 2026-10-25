"use client";

/* ============================================================
   Rb-actuators MOBILE PARTS (11-d, D11) — the shared furniture
   and the compact cutaways of the phone composition, split out
   of rb-actuators-scene-mobile by responsibility. The furniture
   fixes the stacked grammar (hint 54 · panel 410..498 · sync
   note 512); the cutaways are the desktop icons' anatomy at
   phone scale. Angles still come from the signals module via
   the scene's clock math; coordinates pass pol/q2. One
   importer: rb-actuators-scene-mobile.tsx.
   ============================================================ */

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Lbl, Chip, Note } from "../shared";
import { q2 } from "./rb-kit";
import { ACC, AMBER, CYAN, GREEN, INK3, VIOLET, pol } from "./rb-actuators-scene-math";
import { Leader, ScopeTrace } from "./rb-actuators-scene-parts";
import { SCENE_EASE as EASE } from "../motion";

/* the phone centreline (the composition's axis of symmetry) */
export const MX = 195;

/* ---------- the shared phone furniture ---------- */

export function MHint({ text }: { text: string }) {
  return <Lbl x={MX} y={54} size={14.5} fill="var(--ink-2)">{text}</Lbl>;
}

export function MLaneChip({ y, label, color, glow = false, fontSize = 14.5, h = 30, delay = 0.55 }: {
  y: number; label: string; color: string; glow?: boolean; fontSize?: number; h?: number; delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Chip x={MX} y={y} label={label} color={color} fontSize={fontSize} h={h} glow={glow} />
    </motion.g>
  );
}

/* the readout panel (410..498): the motor's name row pinned at
   the left edge (x 36 — the Lbl box lands there in BOTH
   languages), the live signal chip centred below it */
export function MPanel({ name, nameColor, children }: { name: string; nameColor: string; children: ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect
        x={16} y={410} width={358} height={88} rx={12}
        fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6}
      />
      <Lbl x={36} y={438} size={14.5} weight={700} anchor="start" fill={nameColor}>{name}</Lbl>
      {children}
    </motion.g>
  );
}

/* the stacked note card (exact-metric wrap, grows downward —
   512 + 2 rows stays clear of the DWG block at 642) */
export function MSyncNote({ title, body, color, y = 512, delay = 0.7 }: {
  title?: string; body: string | string[]; color: string; y?: number; delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ...EASE }}>
      <Note x={16} y={y} w={358} title={title} lines={Array.isArray(body) ? body : [body]} color={color} size={14.5} />
    </motion.g>
  );
}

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
      <Lbl x={188} y={y} size={14.5} weight={700} anchor="start" fill={color}>{label}</Lbl></g>
  );
}

/* ---------- compact cutaways — the desktop icons' anatomy
   (stator · rotor · shaft) at phone scale; the gears suggest
   teeth with dashed strokes ---------- */

export function MCutDc({ deg, nMark, sMark }: { deg: number; nMark: string; sMark: string }) {
  const cx = 112, cy = 168, r = 58, rb = q2(r * 0.84);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
      {[180, 0].map((a) => {
        const [x0, y0] = pol(cx, cy, rb, a - 38);
        const [x1, y1] = pol(cx, cy, rb, a + 38);
        return (
          <path
            key={a} d={`M ${x0} ${y0} A ${rb} ${rb} 0 0 0 ${x1} ${y1}`}
            fill="none" stroke={VIOLET} strokeWidth={10} opacity={0.4} strokeLinecap="round"
          />
        );
      })}
      <Lbl x={pol(cx, cy, rb, 180)[0]} y={pol(cx, cy, rb, 180)[1] + 0.5} size={14.5} weight={800} fill="var(--ink)">
        {nMark}
      </Lbl>
      <Lbl x={pol(cx, cy, rb, 0)[0]} y={pol(cx, cy, rb, 0)[1] + 0.5} size={14.5} weight={800} fill="var(--ink)">
        {sMark}
      </Lbl>
      <circle cx={cx} cy={cy} r={35} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <g transform={`rotate(18 ${cx} ${cy})`}>
          <rect
            x={cx - 20} y={cy - 13} width={40} height={26} rx={6}
            fill="var(--panel)" stroke={CYAN} strokeWidth={1.8}
          />
          {[-15, -9, -3, 3, 9, 15].map((dx) => (
            <line
              key={dx} x1={q2(cx + dx)} y1={cy - 8} x2={q2(cx + dx)} y2={cy + 8}
              stroke={CYAN} strokeWidth={1.4} opacity={0.75}
            />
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
          <circle
            cx={gx} cy={gy} r={gr} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6}
            strokeDasharray="2.4 2.4"
          />
          <circle cx={gx} cy={gy} r={2} fill={VIOLET} /></g>
      ))}
      <path
        d={`M ${potX + 11} ${potY} A 11 11 0 0 0 ${potX - 11} ${potY}`}
        fill="none" stroke={INK3} strokeWidth={1.4}
      />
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
      d={`M ${pol(cx, cy, 44, base - 34)[0]} ${pol(cx, cy, 44, base - 34)[1]} ` +
        `A 44 44 0 0 0 ${pol(cx, cy, 44, base + 34)[0]} ${pol(cx, cy, 44, base + 34)[1]}`}
      fill="none" stroke={GREEN} strokeWidth={9} strokeDasharray="3 3" opacity={0.5} strokeLinecap="round"
    />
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
        <Lbl x={pol(cx, cy, 15, 180)[0]} y={pol(cx, cy, 15, 180)[1] + 0.5} size={14.5} weight={800} fill="var(--ink)">
          {nMark}
        </Lbl>
        <Lbl x={pol(cx, cy, 15, 0)[0]} y={pol(cx, cy, 15, 0)[1] + 0.5} size={14.5} weight={800} fill="var(--ink)">
          {sMark}
        </Lbl>
      </g>
      <circle cx={cx} cy={cy} r={7} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <line x1={cx - 3.5} y1={cy} x2={cx + 3.5} y2={cy} stroke="var(--ink-3)" strokeWidth={1.1} />
      <line x1={cx} y1={cy - 3.5} x2={cx} y2={cy + 3.5} stroke="var(--ink-3)" strokeWidth={1.1} />
    </g>
  );
}
