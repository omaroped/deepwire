"use client";
/* py-tuples MOBILE scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   The shared mobile primitives plus the later steps live here; the mobile
   scene file imports them back. Same 390×680 truth, same clocks, zero
   copied data. One importer: py-tuples-scene-mobile.tsx.

   D15-line (FINISH-LINE 20, w1i round 9): s3 runs the pack→unpack pair
   (the bar moves to the unpack row on the 3.45 s beat — the desktop
   clock) with the point + x/y/z tables; s4 runs the swap line + the
   a/b table; s5 runs the dict-key line + the distances table. The fake
   MCode bands retire; the s3 column/slots/chips art and the s4 tag
   boxes above the slots retire with them (each disclosed in VIEWED,
   never a shrink — the panel + the settled tables carry the state). */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura } from "../shared";
import { Fade, Flight, Stamp, WaxSeal, TupleStrip, TupleColumn, SwapValue, arrowHead } from "./py-tuples-kit";
import {
  PY_TUPLES_SCENE_T1, PY_TUPLES_SCENE_T2, PY_TUPLES_SCENE_T3,
  PY_TUPLES_SCENE_T4, PY_TUPLES_SCENE_T5, PY_TUPLES_SCENE_T6, PY_TUPLES_SCENE_T7,
} from "./py-tuples-scene-texts";
import { CodeTspan } from "../scene-text";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import type { PyTuplesLabels } from "./py-tuples-labels";
import { PyCodePanel, PyVarsTable, PyLitValue } from "./py-code-panel";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const STAGE = "var(--stage-ink)";
const INK2 = "var(--ink-2)";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const q2 = (v: number) => Math.round(v * 100) / 100;

/* greedy wrap at 32 chars — lines stay inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 32) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 32 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [14.5, 32.5] : [24];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>
          {ln}
        </Lbl>
      ))}
    </>
  );
}

export function MCard({ children }: { children: React.ReactNode }) {
  return null;
}

/* Python's repr quotes str items with single quotes (the desktop q pair) */
const q = (v: string) => `'${v.slice(1, -1)}'`;

/* glowing value dot, origin-centered (rides flights) */
export function MDot({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <circle r={10} fill="var(--card)" stroke={color} strokeWidth={2} className="dw-glow-python" />
      <Lbl x={0} y={0.5} size={16} weight={700} fill={STAGE}>{label}</Lbl>
    </g>
  );
}

/* one unpacking slot: name tag + empty value bay (the copy stamps in later) */
export function MSlot({ x, y, name }: { x: number; y: number; name: string }) {
  return (
    <g>
      <rect x={x - 30} y={y - 24} width={60} height={48} rx={9} fill="var(--card)" stroke={VIOLET} strokeWidth={1.7} />
      <Lbl x={x} y={y - 10} size={16} weight={700} fill={VIOLET}>{name}</Lbl>
    </g>
  );
}

/* horizontal tuple strip whose walls HUG the cells (the kit's right wall
   rides +w past the last cell — unaffordable at 390 u) */
export function MStrip({ x, y, items, w = 76, gap = 8, h = 52, glazed = false, color = ACC }: {
  x: number; y: number; items: string[]; w?: number; gap?: number; h?: number; glazed?: boolean; color?: string;
}) {
  const total = items.length * w + (items.length - 1) * gap;
  const lx = x - total / 2;
  const rx = lx + total;
  return (
    <g>
      <path d={`M ${lx - 4} ${y - h / 2 - 1} C ${lx - 10} ${y - h / 2 + 4} ${lx - 10} ${y + h / 2 - 4} ${lx - 4} ${y + h / 2 + 1}`}
        fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      <path d={`M ${rx + 4} ${y - h / 2 - 1} C ${rx + 10} ${y - h / 2 + 4} ${rx + 10} ${y + h / 2 - 4} ${rx + 4} ${y + h / 2 + 1}`}
        fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      {items.map((it, i) => (
        <g key={i}>
          <rect x={lx + i * (w + gap)} y={y - h / 2} width={w} height={h} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.8} />
          {glazed ? <line x1={lx + i * (w + gap) + 5} y1={y - h / 2 + 4} x2={lx + i * (w + gap) + w - 9} y2={y - h / 2 + 4}
            stroke={CYAN} strokeWidth={1.2} opacity={0.3} pointerEvents="none" /> : null}
          <Lbl x={lx + i * (w + gap) + w / 2} y={y + 0.5} size={16} weight={700} fill={STAGE}>{it}</Lbl>
        </g>
      ))}
    </g>
  );
}

const PACK = [{ y: 200, val: "10", name: "x" }, { y: 252, val: "20", name: "y" }, { y: 304, val: "30", name: "z" }];

export function StepPack({ labels: L }: { labels: PyTuplesLabels }) {
  const [unpacked, setUnpacked] = React.useState(false);
  React.useEffect(() => {
    const id = setTimeout(() => setUnpacked(true), 3450);
    return () => clearTimeout(id);
  }, []);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* Code panel at y=46..110 (>= 4 px under the 2-line hint lane) */}
      <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={unpacked ? 1 : 0} lines={[
        [["point", VIOLET], [" = ", INK2], ["10, 20, 30", CYAN]],
        [["x, y, z", VIOLET], [" = ", INK2], ["point", CYAN]],
      ]} />
      {/* Two vars tables side-by-side at y=114, rowH 22 clears inter-row labels */}
      <PyVarsTable x={16} y={114} w={170} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "point", value: "(10, 20, 30)", fresh: !unpacked }]} />
      <PyVarsTable x={196} y={114} w={178} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={PACK.map((r) => ({ name: r.name, value: r.val, fresh: unpacked }))} />
    </motion.g>
  );
}

/* ---------- step 4: the one-line swap (stepT-driven crossing) ---------- */
export function StepSwap({ labels: L, stepT }: { labels: PyTuplesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const draw = clamp01(u * 1.1);
  const dotOp = Math.min(clamp01((u - 0.05) * 14), clamp01((0.96 - u) * 14));
  /* Flight lane at y=170, with 7.5px air below arrow line (152) and 5.5px air above DWG plate (186) */
  const x5 = q2(105 + 180 * u);
  const y5 = q2(170 - 1.5 * Math.sin(Math.PI * u));
  const x9 = q2(285 - 180 * u);
  const y9 = q2(170 + 1.5 * Math.sin(Math.PI * u));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* Upper band: side-by-side code panel + vars table (y=44..122) */}
      <PyCodePanel x={16} y={46} w={186} lineNumbers={false} size={16} active={0}
        lines={[[["a", VIOLET], [", ", INK2], ["b", CYAN], [" = ", INK2], ["b", CYAN], [", ", INK2], ["a", VIOLET]]]} />
      <PyVarsTable x={212} y={46} w={162} rowH={18} size={16} titleSize={16} title={L.varsTitle}
        rows={[
          { name: "a", value: u >= 0.97 ? "9" : "5", fresh: u >= 0.97 },
          { name: "b", value: u >= 0.97 ? "5" : "9", fresh: u >= 0.97 },
        ]} />
      {/* Swap boxes band (y=126..146) — 4px air below vars table */}
      <Fade delay={0.35} dy={8}>
        <rect x={45} y={126} width={120} height={20} rx={6} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <Lbl x={65} y={136} size={16} weight={700} fill={CYAN}>a</Lbl>
      </Fade>
      <Fade delay={0.6} dy={8}>
        <rect x={225} y={126} width={120} height={20} rx={6} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={245} y={136} size={16} weight={700} fill={AMBER}>b</Lbl>
      </Fade>
      {/* Box values at rest inside their boxes (y=136, safe inside y=126..146) */}
      <SwapValue x={125} y={136} u={u} out="5" outColor={CYAN} inc="9" inColor={AMBER} size={16} />
      <SwapValue x={305} y={136} u={u} out="9" outColor={AMBER} inc="5" inColor={CYAN} size={16} />

      {/* Arrow line at y=152 (6px air below box bottom 146) */}
      <motion.path d="M 105 152 L 285 152" fill="none" stroke={VIOLET} strokeWidth={2.2} pathLength={draw} opacity={draw > 0 ? 1 : 0} />
      <g opacity={clamp01((draw - 0.9) / 0.1)}>{arrowHead(285, 152, 0, VIOLET)}</g>

      {/* Flight lane at y=170 (7.5px air below arrow line, 5.5px air above DWG plate) */}
      <g opacity={dotOp} transform={`translate(${x5} ${y5})`}><MDot label="5" color={CYAN} /></g>
      <g opacity={dotOp} transform={`translate(${x9} ${y9})`}><MDot label="9" color={AMBER} /></g>
      {u >= 0.97 ? (
        <motion.g key="verdict" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: CURVE.standard }}
          style={{ transformOrigin: "195px 170px" }}>
          <Check x={195} y={170} size={16} color={GREEN} />
        </motion.g>
      ) : null}
    </motion.g>
  );
}

/* ---------- step 5: a tuple as dict key ---------- */
export function StepKey({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* Code panel at y=53..83 (4.6px air below Hint line 2 at y=39) */}
      <PyCodePanel x={16} y={53} w={358} lineNumbers={false} size={16} active={0}
        lines={[
          <text key="key-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>distances</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={CYAN}>(</tspan>
            <CodeTspan text={PY_TUPLES_SCENE_T1} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T2} fill={GREEN} />
            <tspan fill={CYAN}>)</tspan><tspan fill={INK2}>: </tspan><tspan fill={CYAN}>79</tspan><tspan fill={INK2}>{"}"}</tspan>
          </text>,
        ]} />
      {/* Vars table at y=90..148 (4.4px air below code panel, rowH 18) */}
      <PyVarsTable x={16} y={90} w={358} rowH={18} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "distances", value: `{(${q(PY_TUPLES_SCENE_T4)}, ${q(PY_TUPLES_SCENE_T5)}): 79}`, fresh: true,
          valueNode: <PyLitValue open="{(" close="): 79}" items={[q(PY_TUPLES_SCENE_T4), q(PY_TUPLES_SCENE_T5)]} /> }]} />

      {/* Band A: Hash gate & Dict drawer (y=153..177, 4.4px air below vars table) */}
      <Fade delay={0.1}><Lbl x={50} y={165} size={16} weight={700} fill={GREEN}>{L.frozen} ✓</Lbl></Fade>

      <Fade delay={0.2}>
        <rect x={102} y={153} width={76} height={24} rx={6} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={126} y={165} size={16} weight={800} fill={AMBER}>hash()</Lbl>
      </Fade>
      <Stamp x={162} y={165} delay={0.3} from={1.5}><WaxSeal x={162} y={165} r={6.5} color={AMBER} /></Stamp>

      <Fade delay={0.2} dx={20}>
        <rect x={184} y={153} width={190} height={23} rx={6} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
      </Fade>
      <Stamp x={258} y={165} delay={0.4} from={1.3}>
        <g data-dw-code="true">
          <Lbl x={258} y={165} size={16} weight={700} fill={VIOLET}>
            (<CodeTspan text={PY_TUPLES_SCENE_T4} />, <CodeTspan text={PY_TUPLES_SCENE_T5} />)
          </Lbl>
        </g>
      </Stamp>
      <Stamp x={356} y={165} delay={0.5} from={1.3}>
        <Lbl x={356} y={165} size={16} weight={800} fill={GREEN}>79</Lbl>
      </Stamp>

      {/* Band B: List rejection (y=182..202, 4.4px air below Band A card bottom 177, clear of DWG plate text at x <= 195) */}
      <Flight xs={[225, 225, 225, 225]} ys={[192, 192, 192, 192]} times={[0, 0.3, 0.7, 1]} delay={0.6} dur={0.3} hold>
        <Chip x={0} y={0} label="list" color={DANGER} fontSize={16} h={20} />
      </Flight>
      <Stamp x={258} y={192} delay={0.9}><Cross x={258} y={192} size={14} color={DANGER} /></Stamp>
      <Fade delay={1.0}><Lbl x={274} y={192} size={16} weight={700} fill={DANGER} anchor="start">unhashable</Lbl></Fade>
    </motion.g>
  );
}
