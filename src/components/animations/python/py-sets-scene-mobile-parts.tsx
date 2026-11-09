"use client";
/* py-sets MOBILE scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   The shared mobile primitives plus the later steps live here; the mobile
   scene file imports them back. Same 390×680 truth, same clocks, zero
   copied data. One importer: py-sets-scene-mobile.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura } from "../shared";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, q2, Pop, Fade, MarkPop, ChipPop, ValueDot, EmptySlot } from "./py-sets-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import type { PySetsLabels } from "./py-sets-labels";
import { PyCodePanel, PyVarsTable, type PyCodeTok } from "./py-code-panel";

const INK2 = "var(--ink-2)";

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
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={214} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}


/* D15b: the shared code panel (bar on the running statement) + the
   variables table, stacked inside the note card at phone scale
   (size 16, rowH 20). Returns the y where the stack ends. */
export function MCodeVars({ labels: L, lines, active, rows, y0 = 452, codeW = 358 }: {
  labels: PySetsLabels; lines: PyCodeTok[][]; active: number; codeW?: number;
  rows: Array<{ name: string; value: string; fresh?: boolean }>; y0?: number;
}) {
  const codeH = lines.length * 26 + 6;
  return (
    <>
      <PyCodePanel x={26} y={y0} w={codeW - 20} lineNumbers={false} size={16} active={active} lines={lines} />
      <PyVarsTable x={26} y={y0 + codeH + 4} w={codeW - 20} rowH={20} size={16} titleSize={16} title={L.varsTitle} rows={rows} />
    </>
  );
}

/* phone-local member dot — the kit ValueDot labels its digit at 13 u */
export function MDot({ n, color, x = 0, y = 0, r = 16, glow }: { n: string; color: string; x?: number; y?: number; r?: number; glow?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={1.8} className={glow} />
      {n ? <Lbl x={0} y={1} size={16} weight={700} fill={color}>{n}</Lbl> : null}
    </g>
  );
}

/* phone race cell — the kit ScanCell labels at 13.5 u */
export function RaceCell({ x, v, passed, found }: { x: number; v: string; passed: boolean; found: boolean }) {
  return (
    <g>
      <rect x={x - 30} y={314} width={60} height={44} rx={8} fill="var(--card)"
        stroke={found ? GREEN : passed ? DANGER : "var(--ink-3)"} strokeWidth={passed ? 1.8 : 1.4} />
      {passed ? <rect x={x - 30} y={314} width={60} height={44} rx={8} fill={found ? GREEN : DANGER} opacity={found ? 0.18 : 0.12} /> : null}
      <Lbl x={x} y={336} size={16} weight={600} fill={INK2}>{v}</Lbl>
    </g>
  );
}

const VM = { ax: 150, ay: 290, bx: 255, r: 78, lx: 202.5, lh: q2(Math.sqrt(78 * 78 - 52.5 * 52.5)) };

/* ---------- step 3: union — everything pours into one pool ---------- */

const MEMBERS_M: Array<[string, number, number, string, number]> = [
  ["1", 118, 252, CYAN, 2.05], ["2", 110, 325, CYAN, 2.3], ["3", 202, 290, GREEN, 2.55],
  ["4", 288, 252, VIOLET, 2.8], ["5", 295, 325, VIOLET, 3.05],
];

export function StepUnion({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, r } = VM;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* both circles draw themselves, then the union flood tints */}
      <motion.circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.7, ease: "linear" }} />
      <motion.circle cx={bx} cy={ay} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55, duration: 0.7, ease: "linear" }} />
      <motion.circle cx={ax} cy={ay} r={r} fill={CYAN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.35, duration: 1.1, times: [0, 0.55, 1] }} />
      <motion.circle cx={bx} cy={ay} r={r} fill={VIOLET}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.6, duration: 1.1, times: [0, 0.55, 1] }} />
      {/* the | operator chip drops between the circles */}
      <motion.g initial={{ opacity: 0, y: 122 }} animate={{ opacity: [0, 1, 1], y: [122, 184, 178] }}
        transition={{ delay: 1.15, duration: 0.55, times: [0, 0.75, 1], ease: CURVE.standard, opacity: { delay: 1.15, duration: 0.2 } }}>
        <Chip x={202} y={0} label={L.unionChip} color={AMBER} fontSize={16} h={28} glow />
      </motion.g>
      {/* member dots pop into the union (0.25 stagger) + set tags */}
      {MEMBERS_M.map(([n, x, y, c, d]) => (
        <Pop key={n} x={x} y={y} delay={d}>
          <MDot n={n} color={c} x={x} y={y} glow={n === "3" ? "dw-glow-green" : undefined} />
        </Pop>
      ))}
      <Fade delay={1.9}>
        <Lbl x={118} y={204} size={16} weight={700} fill={CYAN}>s1</Lbl>
        <Lbl x={288} y={204} size={16} weight={700} fill={VIOLET}>s2</Lbl>
      </Fade>
      <MCard>
        <MCodeVars labels={L} active={0}
          lines={[[["result", "var(--stage-ink)"], [" = ", INK2], ["s1", CYAN], [" | ", AMBER], ["s2", VIOLET]]]}
          rows={[{ name: "s1", value: "{1, 2, 3}" }, { name: "s2", value: "{3, 4, 5}" }, { name: "result", value: "{1, 2, 3, 4, 5}", fresh: true }]} />
        <MarkPop x={346} y={468} delay={3.5} size={18} />
        <Lbl x={195} y={614} size={16} fill={INK2}>{L.bothCircles}</Lbl>
        <Lbl x={195} y={640} size={16} fill={INK2}>{L.unionFlood}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: intersection — only the shared lens burns ---------- */

export function StepIntersection({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, r, lx, lh } = VM;
  const lens = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 1 ${lx} ${ay + lh}`;
  const lensBack = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 0 ${lx} ${ay + lh}`;
  const lensFill = `${lens} A ${r} ${r} 0 0 1 ${lx} ${ay - lh} Z`;
  const others: Array<[string, number, number, string]> = [
    ["1", 118, 252, CYAN], ["2", 110, 325, CYAN], ["4", 288, 252, VIOLET], ["5", 295, 325, VIOLET],
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
        <circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={bx} cy={ay} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2} />
      </motion.g>
      {/* the lens ignites amber; its two true arcs draw themselves */}
      <motion.path d={lensFill} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 1.1, duration: 0.7 }} />
      <motion.path d={lens} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.55, ease: "linear" }} />
      <motion.path d={lensBack} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.25, duration: 0.55, ease: "linear" }} />
      {/* the & operator chip drops */}
      <motion.g initial={{ opacity: 0, y: 122 }} animate={{ opacity: [0, 1, 1], y: [122, 184, 178] }}
        transition={{ delay: 1.15, duration: 0.55, times: [0, 0.75, 1], ease: CURVE.standard, opacity: { delay: 1.15, duration: 0.2 } }}>
        <Chip x={202} y={0} label={L.intersectionChip} color={AMBER} fontSize={16} h={28} glow />
      </motion.g>
      {/* 3 emerges as the shared element and lights up amber; the rest dims */}
      <motion.circle cx={202} cy={290} r={16} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.45, duration: 1.9, times: [0, 0.08, 0.72, 0.82] }} />
      <Pop x={202} y={290} delay={1.85}><MDot n="3" color={AMBER} x={202} y={290} glow="dw-glow-amber" /></Pop>
      {others.map(([n, x, y, c]) => (
        <motion.g key={n} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.28] }} transition={{ delay: 0.5, duration: 2.0, times: [0, 0.07, 0.7, 1] }}>
          <MDot n={n} color={c} x={x} y={y} />
        </motion.g>
      ))}
      <Fade delay={1.9}>
        <Lbl x={118} y={204} size={16} weight={700} fill={CYAN}>s1</Lbl>
        <Lbl x={288} y={204} size={16} weight={700} fill={VIOLET}>s2</Lbl>
      </Fade>
      <MCard>
        <MCodeVars labels={L} active={0}
          lines={[[["result", "var(--stage-ink)"], [" = ", INK2], ["s1", CYAN], [" & ", AMBER], ["s2", VIOLET]]]}
          rows={[{ name: "s1", value: "{1, 2, 3}" }, { name: "s2", value: "{3, 4, 5}" }, { name: "result", value: "{3}", fresh: true }]} />
        <MarkPop x={346} y={468} delay={2.8} size={18} />
        <Lbl x={195} y={614} size={16} fill={INK2}>{L.sharedOnly}</Lbl>
        <Lbl x={195} y={640} size={16} fill={INK2}>{L.dimsOut}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the speed race (pure stepT choreography) ----------
   The set dot TELEPORTS one beat through the hash gate while the list
   scanner sweeps five cells linearly; verdicts live in the note card —
   the «O(n)» complexity label never sits inline next to the shapes. */

const RACE_M = { t0: 0.18, t1: 0.26, sweep0: 0.12, sweep1: 0.92, cells: [46, 116, 186, 256, 326] };
const CELL_VALS = ["12", "9", "3", "7", "5"];

export function StepRace({ labels: L, stepT }: { labels: PySetsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const { t0, t1, sweep0, sweep1, cells } = RACE_M;
  const jumped = u >= t1;
  const dotOp = u >= t0 && u < t1 ? 0 : 1;
  const landOp = jumped ? clamp01((u - t1) / 0.08) : 0;
  const flashOp = landOp * (1 - landOp) * 4 * 0.25;
  const trueOp = clamp01((u - 0.34) / 0.08);
  const setVerdict = clamp01((u - 0.5) / 0.1);
  const su = clamp01((u - sweep0) / (sweep1 - sweep0));
  const scanX = 16 + su * (cells[4] - 16);
  const scanOp = u > 0.94 ? clamp01((0.99 - u) / 0.05) : 1;
  const found = scanX >= cells[4] - 6;
  const listVerdict = clamp01((u - 0.96) / 0.04);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* top track: the set — one teleport through the hash gate */}
      <Fade delay={0.15}>
        <rect x={16} y={120} width={358} height={96} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={32} y={146} size={16} weight={700} anchor="start" fill={GREEN}>set</Lbl>
        <Chip x={86} y={172} label="5 in my_set" color={GREEN} fontSize={16} h={26} />
        <rect x={165} y={152} width={64} height={44} rx={12} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={197} y={174} size={16} weight={700} fill={AMBER}>hash</Lbl>
        <rect x={248} y={152} width={48} height={44} rx={9} fill={GREEN} opacity={0.1} stroke={GREEN} strokeWidth={1.6} />
        <Lbl x={272} y={174} size={17} weight={800} fill={GREEN}>5</Lbl>
      </Fade>
      {jumped ? <g opacity={landOp}><Aura x={272} y={174} r={30} color={GREEN} pulse={false} /></g> : null}
      <circle cx={jumped ? 272 : 155} cy={174} r={8} fill={GREEN} opacity={dotOp} className="dw-glow-python" />
      <rect x={248} y={152} width={48} height={44} rx={9} fill={GREEN} opacity={flashOp} />
      <g opacity={trueOp}><Chip x={330} y={174} label="True" color={GREEN} fontSize={16} h={26} /></g>
      {/* bottom track: the list — five cells scanned one by one */}
      <Fade delay={0.35}>
        <rect x={16} y={240} width={358} height={126} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={32} y={260} size={16} weight={700} anchor="start" fill={DANGER}>list</Lbl>
        <Chip x={92} y={282} label="5 in my_list" color={DANGER} fontSize={16} h={26} />
        <line x1={30} y1={306} x2={350} y2={306} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.6} />
        {CELL_VALS.map((v, i) => (
          <RaceCell key={i} x={cells[i]} v={v} passed={scanX >= cells[i] - 6} found={i === 4 && found} />
        ))}
      </Fade>
      <circle cx={scanX} cy={306} r={7} fill={DANGER} opacity={scanOp} />
      <MCard>
        <MCodeVars labels={L} active={0}
          lines={[[["in_list", "var(--stage-ink)"], [" = ", INK2], ["5", AMBER], [" in ", AMBER], ["my_list", VIOLET]]]}
          rows={[{ name: "in_set", value: "True" }, { name: "in_list", value: "True", fresh: true }]} />
        <g opacity={setVerdict}>
          <Check x={34} y={610} size={18} color={GREEN} />
          <Chip x={104} y={610} label={L.inO1} color={GREEN} fontSize={16} h={28} />
          <Lbl x={172} y={610} size={16} anchor="start" fill={INK2}>{L.instantJump}</Lbl>
        </g>
        <g opacity={listVerdict}>
          <Cross x={34} y={638} size={18} color={DANGER} />
          <Chip x={190} y={638} label={L.scanAll} color={DANGER} fontSize={16} h={28} />
        </g>
        <Lbl x={195} y={662} size={16} weight={700} fill={GREEN}>{L.raceResult}: {L.hashTable}</Lbl>
      </MCard>
    </motion.g>
  );
}
