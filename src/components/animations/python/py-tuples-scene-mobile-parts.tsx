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

/* greedy wrap at 40 chars — lines stay inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* Python's repr quotes str items with single quotes (the desktop q pair) */
const q = (v: string) => `'${v.slice(1, -1)}'`;

/* glowing value dot, origin-centered (rides flights) */
export function MDot({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <circle r={16} fill="var(--card)" stroke={color} strokeWidth={2.2} className="dw-glow-python" />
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
      <path d={`M ${lx - 8} ${y - h / 2 - 12} C ${lx - 22} ${y - h / 2 + 4} ${lx - 22} ${y + h / 2 - 4} ${lx - 8} ${y + h / 2 + 12}`}
        fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      <path d={`M ${rx + 8} ${y - h / 2 - 12} C ${rx + 22} ${y - h / 2 + 4} ${rx + 22} ${y + h / 2 - 4} ${rx + 8} ${y + h / 2 + 12}`}
        fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      {items.map((it, i) => (
        <g key={i}>
          <rect x={lx + i * (w + gap)} y={y - h / 2} width={w} height={h} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.8} />
          {glazed ? <line x1={lx + i * (w + gap) + 5} y1={y - h / 2 + 7} x2={lx + i * (w + gap) + w - 9} y2={y - h / 2 + 7}
            stroke={CYAN} strokeWidth={1.5} opacity={0.6} /> : null}
          <Lbl x={lx + i * (w + gap) + w / 2} y={y + 0.5} size={16} weight={700} fill={STAGE}>{it}</Lbl>
        </g>
      ))}
    </g>
  );
}

const PACK = [{ y: 200, val: "10", name: "x" }, { y: 252, val: "20", name: "y" }, { y: 304, val: "30", name: "z" }];

export function StepPack({ labels: L }: { labels: PyTuplesLabels }) {
  /* the unpack line runs once the names pull their copies (3.45 s —
     the desktop clock); the bar moves to the unpack row on the beat */
  const [unpacked, setUnpacked] = React.useState(false);
  React.useEffect(() => {
    const id = setTimeout(() => setUnpacked(true), 3450);
    return () => clearTimeout(id);
  }, []);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the pack→unpack pair runs (bar on the running row) +
          the point table beside the x/y/z table — the settled state is
          machine-readable AND visible at rest. The column/slots/chips
          art retires — the panel rows + the fresh x/y/z rows carry the
          pack/unpack story (disclosed, never a shrink) */}
      <PyCodePanel x={16} y={104} w={358} lineNumbers={false} size={16} active={unpacked ? 1 : 0} lines={[
        [["point", VIOLET], [" = ", INK2], ["10, 20, 30", CYAN]],
        [["x, y, z", VIOLET], [" = ", INK2], ["point", CYAN]],
      ]} />
      <PyVarsTable x={16} y={170} w={170} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "point", value: "(10, 20, 30)", fresh: !unpacked }]} />
      <PyVarsTable x={198} y={170} w={176} rowH={20} size={16} titleSize={16} title={L.varsTitle}
        rows={PACK.map((r) => ({ name: r.name, value: r.val, fresh: unpacked }))} />
      <MCard>
        <g data-dw-code="true">
          <Lbl x={36} y={478} size={16} anchor="start" fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>point</tspan><tspan fill={INK2}> = (</tspan>
            <tspan fill={CYAN} fontWeight={600}>10, 20, 30</tspan><tspan fill={INK2}>)</tspan></Lbl>
        </g>
        <Lbl x={36} y={516} size={16} weight={700} anchor="start" fill={AMBER}>{L.packing}</Lbl>
        <g data-dw-code="true">
          <Lbl x={36} y={554} size={16} anchor="start" fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>x, y, z</tspan>
            <tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={600}>point</tspan></Lbl>
        </g>
        <Lbl x={36} y={592} size={16} weight={700} anchor="start" fill={GREEN}>{L.unpacking}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: the one-line swap (stepT-driven crossing) ---------- */
export function StepSwap({ labels: L, stepT }: { labels: PyTuplesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const draw = clamp01(u * 1.1);
  const dotOp = Math.min(clamp01((u - 0.05) * 14), clamp01((0.96 - u) * 14));
  /* the X-crossing: both dots airborne on one beat, paths mirrored */
  const x5 = q2(110 + 170 * u);
  const y5 = q2(250 - 26 * Math.sin(Math.PI * u));
  const x9 = q2(280 - 170 * u);
  const y9 = q2(250 + 26 * Math.sin(Math.PI * u));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the swap line runs (the bar ON it) + the a/b table —
          the fake MCode band retires; the name tags ride INSIDE the
          slot boxes now (the above-box tag rows retired with the band) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[[["a", VIOLET], [", ", INK2], ["b", CYAN], [" = ", INK2], ["b", CYAN], [", ", INK2], ["a", VIOLET]]]} />
      <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[
          { name: "a", value: u >= 0.97 ? "9" : "5", fresh: u >= 0.97 },
          { name: "b", value: u >= 0.97 ? "5" : "9", fresh: u >= 0.97 },
        ]} />
      {/* the two slots (tags never move — only the values trade) */}
      <Fade delay={0.35} dy={14}>
        <rect x={45} y={222} width={130} height={56} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <Lbl x={110} y={236} size={16} weight={700} fill={CYAN}>a</Lbl>
      </Fade>
      <Fade delay={0.6} dy={14}>
        <rect x={215} y={222} width={130} height={56} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={280} y={236} size={16} weight={700} fill={AMBER}>b</Lbl>
      </Fade>
      {/* the swap arrows draw as the dots fly (straight X through the
          slot band — the arcs rode the retired tag rows) */}
      <motion.path d="M 110 250 L 280 250" fill="none" stroke={VIOLET} strokeWidth={2.2} pathLength={draw} opacity={draw > 0 ? 1 : 0} />
      <g opacity={clamp01((draw - 0.9) / 0.1)}>{arrowHead(280, 250, 0, VIOLET)}</g>
      {/* two dots launch together and CROSS mid-air (X, one beat) */}
      <g opacity={dotOp} transform={`translate(${x5} ${y5})`}><MDot label="5" color={CYAN} /></g>
      <g opacity={dotOp} transform={`translate(${x9} ${y9})`}><MDot label="9" color={AMBER} /></g>
      {/* the boxes trade values (deterministic stepT gate) */}
      <SwapValue x={110} y={262} u={u} out="5" outColor={CYAN} inc="9" inColor={AMBER} size={18} />
      <SwapValue x={280} y={262} u={u} out="9" outColor={AMBER} inc="5" inColor={CYAN} size={18} />
      {u >= 0.97 ? (
        <motion.g key="verdict" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: CURVE.standard }}
          style={{ transformOrigin: "195px 250px" }}>
          <Check x={195} y={250} size={17} color={GREEN} />
        </motion.g>
      ) : null}
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.swapChip}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>a, b</tspan>
          <tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>b, a</tspan></Lbl></g>
        <g data-dw-code="true"><Lbl x={195} y={554} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>a</tspan>
          <tspan fill={INK2}> → </tspan><tspan fill={AMBER} fontWeight={800}>9</tspan><tspan fill="var(--ink-3)"> · </tspan>
          <tspan fill={CYAN} fontWeight={700}>b</tspan><tspan fill={INK2}> → </tspan><tspan fill={VIOLET} fontWeight={800}>5</tspan></Lbl></g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: a tuple as dict key ---------- */
export function StepKey({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: the dict-key line runs (the bar ON it) + the distances
          table — the fake MCode band retires (disclosed, never a shrink) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[
          <text key="key-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>distances</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={CYAN}>(</tspan>
            <CodeTspan text={PY_TUPLES_SCENE_T1} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T2} fill={GREEN} />
            <tspan fill={CYAN}>)</tspan><tspan fill={INK2}>: </tspan><tspan fill={CYAN}>79</tspan><tspan fill={INK2}>{"}"}</tspan>
          </text>,
        ]} />
      {/* ORDERS 08:08 (reopened): the distances cell rides the valueNode
          path — ONE LTR isolate + one CodeTspan island per quoted key —
          exactly the accepted desktop §8 treatment. The bare string
          flipped the cell rtl and UAX#9 N1 printed the mirror
          {79 :('مكة','جدة')}; born RED in py-lists-cell-order. */}
      <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "distances", value: `{(${q(PY_TUPLES_SCENE_T4)}, ${q(PY_TUPLES_SCENE_T5)}): 79}`, fresh: true,
          valueNode: <PyLitValue open="{(" close="): 79}" items={[q(PY_TUPLES_SCENE_T4), q(PY_TUPLES_SCENE_T5)]} /> }]} />
      {/* the hash gate + the wax stamp that fires as the tuple crosses */}
      <Fade delay={0.5}>
        <rect x={150} y={224} width={90} height={48} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={195} y={252} size={16} weight={800} fill={AMBER}>hash()</Lbl>
      </Fade>
      <motion.rect x={150} y={224} width={90} height={48} rx={12} fill="none" stroke={AMBER} strokeWidth={3}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.2, 0.45, 0.75, 1] }} />
      <Stamp x={195} y={224} delay={1.6} from={1.6}><WaxSeal x={195} y={224} r={13} color={AMBER} /></Stamp>
      <Fade delay={0.4}><Lbl x={80} y={240} size={16} weight={700} fill={GREEN}>{L.frozen} ✓</Lbl></Fade>
      {/* the tuple chip flies through the gate (the drawer dock rides the
          fold below — the before frame had it at the fold edge already) */}
      <Flight xs={[100, 195, 240, 288]} ys={[248, 248, 262, 300]} times={[0, 0.45, 0.7, 1]} delay={0.9} dur={1.6}>
        <MStrip x={0} y={0} items={PY_TUPLES_SCENE_T3} w={60} gap={6} h={44} />
      </Flight>
      {/* the dict drawer receives the key (below the at-rest fold) */}
      <Fade delay={0.6} dx={24}><rect x={202} y={280} width={174} height={64} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} /></Fade>
      <Stamp x={289} y={304} delay={2.5} from={1.4}><rect x={206} y={292} width={166} height={24} rx={8} fill={VIOLET} />
        <g data-dw-code="true"><Lbl x={289} y={304} size={16} weight={700} fill="var(--card)">
          (<CodeTspan text={PY_TUPLES_SCENE_T4} />, <CodeTspan text={PY_TUPLES_SCENE_T5} />)</Lbl></g>
      </Stamp>
      <Stamp x={289} y={332} delay={2.75} from={1.4}><Lbl x={289} y={332} size={18} weight={800} fill={GREEN}>79 km</Lbl></Stamp>
      {/* the list chip tries the gate — REJECTED (Cross + bounce) */}
      <Flight xs={[60, 118, 118, 96, 60]} ys={[300, 262, 262, 286, 330]} times={[0, 0.3, 0.5, 0.72, 1]} delay={2.85} dur={1.15} hold>
        <Chip x={0} y={0} label="list" color={DANGER} fontSize={16} h={28} />
      </Flight>
      <Stamp x={118} y={268} delay={3.6}><Cross x={118} y={268} size={17} color={DANGER} /></Stamp>
      <Fade delay={3.8}><Lbl x={60} y={368} size={16} weight={700} fill={DANGER}>unhashable</Lbl></Fade>
      <MCard>
        <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={GREEN}>{L.dictKeyChip}</Lbl>
        <Check x={330} y={511} size={16} color={GREEN} />
        <Lbl x={36} y={516} size={16} weight={700} anchor="start" fill={GREEN}>{L.hashable}</Lbl>
        <g data-dw-code="true">
          <Lbl x={36} y={554} size={16} anchor="start" fill={STAGE}>
            <tspan fill={VIOLET}>distances</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={DANGER}>[</tspan>
            <CodeTspan text={PY_TUPLES_SCENE_T6} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T7} fill={GREEN} />
            <tspan fill={DANGER}>]</tspan><tspan fill={INK2}>: …{"}"}</tspan>
          </Lbl>
        </g>
        <Lbl x={36} y={592} size={16} weight={700} anchor="start" fill={DANGER}>unhashable</Lbl>
        <Cross x={330} y={587} size={16} color={DANGER} />
      </MCard>
    </motion.g>
  );
}
