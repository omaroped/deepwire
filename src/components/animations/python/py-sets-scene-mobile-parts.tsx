"use client";
/* py-sets MOBILE scene — PARTS module: the shared compact primitives
   (Hint, SetVars, MDot) plus the s3–s5 390×230 bounded-fit redraws
   (S0 phone fit, the py-dicts FL52 pattern — the 680 canvas retired;
   the router header lists the disclosed retires).

   Bands (u): hint 14.5/32.5 · code panel 46.. · geometry ..184 ·
   DWG plate 186..212. s3/s4: the 3-row table left (16..224), the
   venn right (r 36, centers 48 apart < 2r — the circles genuinely
   overlap; the lens is the true arc pair of both circles). s5: the
   two-line panel left, the growing table right, the set + list
   tracks full width, the list verdict row below (the s5 verdict-fit
   law: cells ≥ 2 u inside the track, the ring ≥ 2 u left of its
   chip). Importers: py-sets-scene-mobile.tsx (router) and
   py-sets-scene-mobile-steps.tsx (the shared primitives). */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, q2, Pop, Fade } from "./py-sets-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import type { PySetsLabels } from "./py-sets-labels";
import { PyCodePanel } from "./py-code-panel";

const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

/* greedy wrap — ≤ 2 hint lines inside the 358 u stage */
const wrapLines = (s: string, max = 36): string[] => {
  if (s.length <= max) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > max && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [14.5, 32.5] : [27];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the compact §8 variables table (data-dw-vars): a 24 u caption band,
   18 u rows, name left / value right (the PyVarsTable contract at the
   phone density — its 40 u chrome cannot fit the 230 canvas) */
export function SetVars({ x, y, w, title, rows }: {
  x: number; y: number; w: number; title: string;
  rows: Array<{ name: string; value: string; fresh?: boolean }>;
}) {
  const h = 26 + rows.length * 18;
  return (
    <g data-dw-vars="true">
      <rect x={x} y={y} width={w} height={h} rx={8} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} opacity={0.98} />
      <Lbl x={x + 10} y={y + 12} size={16} weight={700} anchor="start" fill={INK2}>{title}</Lbl>
      {rows.map((r, i) => {
        const ry = y + 33 + i * 18;
        return (
          <g key={r.name}>
            {r.fresh ? <rect x={x + 3} y={ry - 8} width={3} height={16} rx={1.5} fill={GREEN} /> : null}
            <Lbl x={x + 10} y={ry} size={16} anchor="start" fill={STAGE}>{r.name}</Lbl>
            <Lbl x={x + w - 10} y={ry} size={16} anchor="end" fill={r.fresh ? GREEN : INK2}>{r.value}</Lbl>
          </g>
        );
      })}
    </g>
  );
}

/* phone member dot — the kit ValueDot labels its digit at 13 u */
export function MDot({ n, color, x = 0, y = 0, r = 12, glow }: { n: string; color: string; x?: number; y?: number; r?: number; glow?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={1.8} className={glow} />
      {n ? <Lbl x={0} y={1} size={16} weight={700} fill={color}>{n}</Lbl> : null}
    </g>
  );
}

/* the compact venn: lens cusps at x=298, y=122±lh (q2'd, ULP law) */
const VM = { ax: 274, ay: 122, bx: 322, r: 36, lx: 298, lh: q2(Math.sqrt(36 * 36 - 24 * 24)) };
const SETS_ROWS = (result: string) => [
  { name: "s1", value: "{1, 2, 3}" }, { name: "s2", value: "{3, 4, 5}" },
  { name: "result", value: result, fresh: true },
];

function VennTags() {
  return (
    <Fade delay={1.9}>
      <Lbl x={248} y={170} size={16} weight={700} fill={CYAN}>s1</Lbl>
      <Lbl x={348} y={170} size={16} weight={700} fill={VIOLET}>s2</Lbl>
    </Fade>
  );
}

/* the operator chip drops into the left lane under the table */
function OpChip({ label }: { label: string }) {
  return (
    <motion.g initial={{ opacity: 0, y: 150 }} animate={{ opacity: [0, 1, 1], y: [130, 177, 173] }}
      transition={{ delay: 1.15, duration: 0.55, times: [0, 0.75, 1], ease: CURVE.standard, opacity: { delay: 1.15, duration: 0.2 } }}>
      <Chip x={120} y={0} label={label} color={AMBER} fontSize={16} h={22} glow />
    </motion.g>
  );
}

/* ---------- s3: union — everything pours into one pool ---------- */

const MEMBERS_M: Array<[string, number, number, string, number]> = [
  ["1", 256, 109, CYAN, 2.05], ["2", 256, 135, CYAN, 2.3], ["3", 298, 122, GREEN, 2.55],
  ["4", 340, 109, VIOLET, 2.8], ["5", 340, 135, VIOLET, 3.05],
];

export function PySetsUnionFit({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, r } = VM;
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} rowH={24} lines={[
          [["result", STAGE], [" = ", INK2], ["s1", CYAN], [" | ", AMBER], ["s2", VIOLET]],
        ]} />
        <SetVars x={16} y={80} w={208} title={L.varsTitle} rows={SETS_ROWS("{1, 2, 3, 4, 5}")} />
        <motion.circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.7, ease: "linear" }} />
        <motion.circle cx={bx} cy={ay} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55, duration: 0.7, ease: "linear" }} />
        <motion.circle cx={ax} cy={ay} r={r} fill={CYAN}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.35, duration: 1.1, times: [0, 0.55, 1] }} />
        <motion.circle cx={bx} cy={ay} r={r} fill={VIOLET}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.6, duration: 1.1, times: [0, 0.55, 1] }} />
        <OpChip label={L.unionChip} />
        {MEMBERS_M.map(([n, x, y, c, d]) => (
          <Pop key={n} x={x} y={y} delay={d}>
            <MDot n={n} color={c} x={x} y={y} r={11} glow={n === "3" ? "dw-glow-green" : undefined} />
          </Pop>
        ))}
        <VennTags />
      </motion.g>
    </Scene>
  );
}

/* ---------- s4: intersection — only the shared lens burns ---------- */

export function PySetsIntersectionFit({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, r, lx, lh } = VM;
  const lens = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 1 ${lx} ${ay + lh}`;
  const lensBack = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 0 ${lx} ${ay + lh}`;
  const lensFill = `${lens} A ${r} ${r} 0 0 1 ${lx} ${ay - lh} Z`;
  const others = MEMBERS_M.filter((m) => m[0] !== "3");
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s4Hint} />
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} rowH={24} lines={[
          [["result", STAGE], [" = ", INK2], ["s1", CYAN], [" & ", AMBER], ["s2", VIOLET]],
        ]} />
        <SetVars x={16} y={80} w={208} title={L.varsTitle} rows={SETS_ROWS("{3}")} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
          <circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2} />
          <circle cx={bx} cy={ay} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2} />
        </motion.g>
        <motion.path d={lensFill} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 1.1, duration: 0.7 }} />
        <motion.path d={lens} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.55, ease: "linear" }} />
        <motion.path d={lensBack} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.25, duration: 0.55, ease: "linear" }} />
        <OpChip label={L.intersectionChip} />
        {/* 3 emerges as the shared element and lights up amber; the rest dims */}
        <motion.circle cx={lx} cy={ay} r={11} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.45, duration: 1.9, times: [0, 0.08, 0.72, 0.82] }} />
        <Pop x={lx} y={ay} delay={1.85}><MDot n="3" color={AMBER} x={lx} y={ay} r={11} glow="dw-glow-amber" /></Pop>
        {others.map(([n, x, y, c]) => (
          <motion.g key={n} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.28] }} transition={{ delay: 0.5, duration: 2.0, times: [0, 0.07, 0.7, 1] }}>
            <MDot n={n} color={c} x={x} y={y} r={11} />
          </motion.g>
        ))}
        <VennTags />
      </motion.g>
    </Scene>
  );
}

/* ---------- s5: the speed race (pure stepT choreography) ----------
   The set dot TELEPORTS one beat through the hash gate while the list
   scanner sweeps five cells linearly. Both membership lines RUN (the
   bar follows the race) and the §8 table GROWS with it. */

const RACE_M = { t0: 0.18, t1: 0.26, sweep0: 0.12, sweep1: 0.92, cells: [76, 112, 148, 184, 220] };
const CELL_VALS = ["12", "9", "3", "7", "5"];

function RaceCell({ x, v, passed, found }: { x: number; v: string; passed: boolean; found: boolean }) {
  return (
    <g data-dw-race-cell>
      <rect x={x - 15} y={133} width={30} height={21} rx={6} fill="var(--card)"
        stroke={found ? GREEN : passed ? DANGER : "var(--ink-3)"} strokeWidth={passed ? 1.8 : 1.4} />
      {passed ? <rect x={x - 15} y={133} width={30} height={21} rx={6} fill={found ? GREEN : DANGER} opacity={found ? 0.18 : 0.12} /> : null}
      <Lbl x={x} y={143.5} size={16} weight={600} fill={INK2}>{v}</Lbl>
    </g>
  );
}

export function PySetsRaceFit({ labels: L, stepT }: { labels: PySetsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const { t0, t1, sweep0, sweep1, cells } = RACE_M;
  const jumped = u >= t1;
  const dotOp = u >= t0 && u < t1 ? 0 : 1;
  const landOp = jumped ? clamp01((u - t1) / 0.08) : 0;
  const flashOp = landOp * (1 - landOp) * 4 * 0.25;
  const trueOp = clamp01((u - 0.34) / 0.08);
  const setVerdict = clamp01((u - 0.5) / 0.1);
  const su = clamp01((u - sweep0) / (sweep1 - sweep0));
  const scanX = 61 + su * (cells[4] - 61);
  const scanOp = u > 0.94 ? clamp01((0.99 - u) / 0.05) : 1;
  const found = scanX >= cells[4] - 6;
  const listVerdict = clamp01((u - 0.96) / 0.04);
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s5Hint} />
        <PyCodePanel x={16} y={46} w={230} padX={12} lineNumbers={false} size={16} active={setVerdict < 1 ? 0 : 1} rowH={20} lines={[
          [["in_set", STAGE], [" = ", INK2], ["5 in my_set", GREEN]],
          [["in_list", STAGE], [" = ", INK2], ["5 in my_list", DANGER]],
        ]} />
        <SetVars x={252} y={46} w={122} title={L.varsTitle} rows={[
          { name: "in_set", value: "True", fresh: trueOp > 0 && !found },
          ...(found ? [{ name: "in_list", value: "True", fresh: true }] : []),
        ]} />
        {/* the set track: one teleport through the hash gate */}
        <Fade delay={0.15}>
          <rect x={16} y={96} width={230} height={26} rx={9} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
          <Lbl x={24} y={109} size={16} weight={700} anchor="start" fill={GREEN}>set</Lbl>
          <rect x={68} y={99} width={52} height={20} rx={7} fill="var(--panel)" stroke={AMBER} strokeWidth={1.6} />
          <Lbl x={94} y={109} size={16} weight={700} fill={AMBER}>hash</Lbl>
          <rect x={142} y={99} width={28} height={20} rx={6} fill={GREEN} opacity={0.1} stroke={GREEN} strokeWidth={1.4} />
          <Lbl x={156} y={109} size={16} weight={800} fill={GREEN}>5</Lbl>
        </Fade>
        {jumped ? <g opacity={landOp}><Aura x={131} y={109} r={12} color={GREEN} pulse={false} /></g> : null}
        <circle cx={jumped ? 131 : 58} cy={109} r={5} fill={GREEN} opacity={dotOp} className="dw-glow-python" />
        <rect x={142} y={99} width={28} height={20} rx={6} fill={GREEN} opacity={flashOp} />
        <g opacity={setVerdict} data-dw-verdict-row="set">
          <Check x={262} y={124} size={16} color={GREEN} />
          <Chip x={322} y={124} label={L.inO1} color={GREEN} fontSize={16} h={22} />
        </g>
        {/* the list track: five cells scanned one by one */}
        <Fade delay={0.35}>
          <rect x={16} y={128} width={230} height={34} rx={9} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} data-dw-list-track />
          <Lbl x={24} y={142} size={16} weight={700} anchor="start" fill={DANGER}>list</Lbl>
          <line x1={61} y1={157} x2={235} y2={157} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.6} />
          {CELL_VALS.map((v, i) => (
            <RaceCell key={i} x={cells[i]} v={v} passed={scanX >= cells[i] - 6} found={i === 4 && found} />
          ))}
        </Fade>
        <circle cx={scanX} cy={157} r={2.5} fill={DANGER} opacity={scanOp} />
        <g opacity={listVerdict} data-dw-verdict-row="list">
          <Cross x={30} y={174} size={16} color={DANGER} />
          <Chip x={160} y={174} label={L.scanAll} color={DANGER} fontSize={16} h={22} />
        </g>
      </motion.g>
    </Scene>
  );
}
