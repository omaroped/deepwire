"use client";
/* Py-lists MOBILE scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   The compact s4 (slice window) and s5 (comprehension conveyor), both
   390x230 bounded-fit redraws (the py-dicts FL52 pattern — the 390x680
   canvas retired: its lower half scrolled out of the 240 px phone stage
   frame), plus the shared phone primitives (HintW, ShelfCell, GhostBox,
   Bead). Same truth, same clocks, zero copied data. One importer:
   py-lists-scene-mobile.tsx.

   D15-line: s4 runs the slice read (bar on `part = fruits[1:3]`) with the
   part §8 row under it (the cell-order PyLitValue shape); s5 runs the
   comprehension line (bar on it) + the squares §8 row.
   Disclosed retires (the narration card carries the teaching VERBATIM;
   never a shrink, never a hide): s4 — the MCard (the «[1:3]» title, the
   s4CardLine predicate — the hint names «[1:3] takes indexes 1 and 2» on
   stage, the green window + the excluded gate + the ✗ on index 3 carry
   «stops before 3»), the duplicate [1:3] chip (the code row carries it),
   and the ghost copies + their new 0/1 indexes (the part §8 row IS the
   copied list, in code order);
   s5 — the MCard «squares → [1, 4, 9]» echo (the squares §8 row IS it);
   the comprehension / born-in-one-line pair rides one caption row. */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Check, Cross } from "../shared";
import { Fade, Rotor, ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01 } from "./py-lists-kit";
import type { PyListsLabels } from "./py-lists-labels";
import { PyCodePanel, PyLitValue } from "./py-code-panel";
import { VarsRow } from "./py-lists-scene-mobile-steps";
import { wrapHintLines } from "./py-hint-wrap";
import { PY_LISTS_SCENE_T6, PY_LISTS_SCENE_T9, PY_LISTS_SCENE_T10 } from "./py-lists-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";
const DWG = "DWG PY-06 · LISTS";

/* the width-aware balanced 2-line hint (every word stays on stage) */
export function HintW({ text }: { text: string }) {
  const lines = wrapHintLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [17, 37] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* Python's repr quotes str items with single quotes (the desktop q
   pair). The per-literal LTR islands ride the VALUE NODE (PyLitValue) —
   the old iso() string marks retire with the mirror (ORDERS 08:08). */
const q = (v: string) => `'${v.slice(1, -1)}'`;

/* the three shared mobile primitives — the compact s4/s5 redraws below */

export function ShelfCell({ x, y, label, hot = false, w = 86, h = 56 }: { x: number; y: number; label?: string; hot?: boolean; w?: number; h?: number }) {
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={hot ? 2.4 : 1.8} />
    {label ? <Lbl x={x + w / 2} y={y + h / 2 + 1} size={16} weight={hot ? 800 : 600} fill={hot ? ACC : "var(--ink-2)"}>{label}</Lbl> : null}
  </g>);
}

/* dashed copy cell — the slice ghost (16 u label) */
export function GhostBox({ x, y, label, w = 76, h = 40 }: { x: number; y: number; label: string; w?: number; h?: number }) {
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" opacity={0.9} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4" />
    <Lbl x={x + w / 2} y={y + h / 2 + 1} size={16} weight={600} fill="var(--ink-2)">{label}</Lbl>
  </g>);
}

/* conveyor bead (16 u digit) */
export function Bead({ x, y, n, color, r = 17 }: { x: number; y: number; n: number; color: string; r?: number }) {
  return (<g>
    <circle cx={x} cy={y} r={r} fill="var(--card)" stroke={color} strokeWidth={1.8} />
    <Lbl x={x} y={y + 0.5} size={16} weight={700} fill={color}>{n}</Lbl>
  </g>);
}

/* ---------- s4 (390x230): a slice with an excluded bound (stepT-driven) ----------
   ORDERS 23:03: the highlight is the slice range from ENTRY — the
   window sits on indexes 1 and 2 for the whole step; it never glides
   in from index 0. */

/* pure functions of stepT — every frame a deterministic scrub */
const sliceWin = (u: number) => ({ x: 98, w: 138 });

export function PyListsSliceFit({ labels: L, stepT }: { labels: PyListsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const win = sliceWin(u);
  const gateL = clamp01((u - 0.5) / 0.15);
  const gateR = clamp01((u - 0.72) / 0.12);
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <HintW text={L.s4Hint} />
        {/* D15-line: the slice READ runs (ORDERS 01:16 item 3 — never a
            slice assignment); the check confirms the read */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[
            <text key="slice-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={VIOLET}>part</tspan>
              <tspan fill={INK2}> = </tspan>
              <tspan fill={VIOLET}>fruits</tspan>
              <tspan fill={CYAN}>[1:3]</tspan>
            </text>,
          ]} />
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.25 }}
          style={{ transformOrigin: "350px 68px" }}>
          <Check x={350} y={68} size={16} color={GREEN} />
        </motion.g>
        {/* the part §8 row (ORDERS 08:08: ONE LTR isolate + one CodeTspan
            island per quoted literal — code order in BOTH locales) */}
        <VarsRow y={98} name="part" fresh={u >= 0.82}
          valueNode={<PyLitValue open="[" close="]" items={[q(PY_LISTS_SCENE_T9), q(PY_LISTS_SCENE_T10)]} />}
          value={`[${q(PY_LISTS_SCENE_T9)}, ${q(PY_LISTS_SCENE_T10)}]`} />
        {/* the shelf — the kept cells stay hot under the window (the
            slice range, no time gate: the highlight must survive rest) */}
        {PY_LISTS_SCENE_T6.map((it, i) => {
          const a = 30 + i * 70;
          const hot = win.x < a + 64 && win.x + win.w > a;
          return <ShelfCell key={it} x={a} y={116} w={64} h={24} label={it} hot={hot} />;
        })}
        {/* the selection window — static, on the slice range */}
        <rect x={win.x} y={112} width={win.w} height={32} rx={10} fill={GREEN} opacity={0.12} />
        <rect x={win.x} y={112} width={win.w} height={32} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} opacity={0.9} />
        {/* index badges — the kept ones go green; 3 carries the ✗ */}
        {PY_LISTS_SCENE_T6.map((_, i) => (
          <Lbl key={`t${i}`} x={62 + i * 70} y={153} size={16} weight={700} fill={i === 1 || i === 2 ? GREEN : INK3}>{i}</Lbl>
        ))}
        {/* the included left gate draws itself; the right gate stays EXCLUDED */}
        <motion.path d="M 97 108 V 162" fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: gateL }} transition={{ duration: 0 }} />
        <g opacity={gateR}>
          <line x1={237} y1={108} x2={237} y2={162} stroke={DANGER} strokeWidth={2.4} strokeDasharray="5 4" />
          <Cross x={340} y={153} size={16} />
        </g>
        <Lbl x={97} y={172} size={16} fill={GREEN} opacity={gateL}>{L.gateIn}</Lbl>
        <Lbl x={237} y={172} size={16} fill={DANGER} opacity={gateR}>{L.gateOut}</Lbl>
        <Lbl x={372} y={128} size={16} anchor="end" fill={DANGER} opacity={gateR}>{L.excluded}</Lbl>
      </motion.g>
    </Scene>
  );
}

/* ---------- s5 (390x230): a list born in one line ---------- */

const SRC = [52, 100, 148];
const MOUTH_X = 190, BELT_Y = 134;

export function PyListsComprehensionFit({ labels: L }: { labels: PyListsLabels }) {
  return (
    <Scene title={L.title} dwg={DWG} accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <HintW text={L.s5Hint} />
        {/* D15-line: the comprehension line runs (the bar ON it) */}
        <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0}
          lines={[[["squares", VIOLET], [" = [", INK2], ["n**2", CYAN], [" for", AMBER], [" n", VIOLET], [" in", AMBER], [" (1, 2, 3)", CYAN], ["]", INK2]]]} />
        <VarsRow y={98} name="squares" value="[1, 4, 9]" fresh />
        {/* source beads — each fades OUT the moment its ride copy takes over */}
        {SRC.map((sx, i) => (
          <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ delay: 0.5 + i * 0.2, duration: 0.65 + i * 0.3, times: [0, 0.15, 0.75, 1] }}>
            <Bead x={sx} y={BELT_Y} n={i + 1} color={CYAN} r={13} />
          </motion.g>
        ))}
        <path d={`M 30 ${BELT_Y + 16} H ${MOUTH_X}`} stroke={INK3} strokeWidth={1.6} strokeDasharray="5 5" opacity={0.6} />
        {/* the machine + its spinning rotor */}
        <Fade delay={0.9}>
          <rect x={190} y={110} width={80} height={48} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
          <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 1.2, duration: 2, ease: "linear", repeat: Infinity }}
            style={{ transformOrigin: "230px 123px" }}>
            <Rotor x={230} y={123} spin={0} r={8} />
          </motion.g>
          <Lbl x={230} y={145} size={16} weight={800} fill={ACC}>n**2</Lbl>
        </Fade>
        {/* the ride-in: each bead travels into the machine mouth */}
        {[0, 1, 2].map((i) => (
          <motion.g key={`ride-${i}`} initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0], x: [SRC[i], (SRC[i] + MOUTH_X) / 2, MOUTH_X - 6, MOUTH_X + 10], y: [BELT_Y, BELT_Y, BELT_Y, BELT_Y] }}
            transition={{ delay: 1.15 + i * 0.5, duration: 0.85, times: [0, 0.15, 0.85, 1], ease: "linear" }}>
            <circle cx={0} cy={0} r={13} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
            <Lbl x={0} y={0.5} size={16} weight={700} fill={CYAN}>{i + 1}</Lbl>
          </motion.g>
        ))}
        {/* machine flash per arrival */}
        {[0, 1, 2].map((i) => (
          <motion.rect key={`flash-${i}`} x={190} y={110} width={80} height={48} rx={12} fill={ACC}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.18, 0] }} transition={{ delay: 1.9 + i * 0.5, duration: 0.5, times: [0, 0.35, 1] }} />
        ))}
        {/* flow + the result shelf */}
        <path d={`M 272 ${BELT_Y} L 282 ${BELT_Y}`} stroke={INK3} strokeWidth={1.8} strokeDasharray="4 3" opacity={0.6} />
        {["1", "4", "9"].map((v, i) => (
          <g key={v}>
            <rect x={286 + i * 30} y={122} width={26} height={24} rx={8} fill="none" stroke={INK3} strokeWidth={1.8} />
            <motion.g initial={{ opacity: 0, scale: 0.75 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.0 + i * 0.5, ...EASE }}
              style={{ transformOrigin: `${299 + i * 30}px 134px` }}>
              <Lbl x={299 + i * 30} y={135} size={16} weight={800} fill={GREEN}>{v}</Lbl>
            </motion.g>
          </g>
        ))}
        <Lbl x={195} y={172} size={16} weight={700} fill={ACC}>{`${L.comprehension} · ${L.bornInOneLine}`}</Lbl>
      </motion.g>
    </Scene>
  );
}
