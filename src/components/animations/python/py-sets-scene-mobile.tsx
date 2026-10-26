"use client";

/* ============================================================
   Py-sets scene — MOBILE composition (D14-py phone lane).
   Below 640 px the 960×540 stage scaled the labels to ~4.6 px —
   the P1 reject. Authored AT the phone width (viewBox 390×680):
   title, a ≤3-line hint lane, the step's geometry in the y
   110..430 band, a full-width note card at y 446..636. Nothing
   under 16 u (≈ 14.7 px @390 / 13.5 px @360 — the ≥12 px law at
   BOTH widths). Same truth, zero copied data (TEAM §12): the
   desktop steps re-stacked at phone coords, timings intact; the
   SAME typed labels ride through (PySetsLabels); code rows stay
   LTR islands under data-dw-code (Q3.5) — the «O(n)» complexity
   verdict lives in the note lane, never inline next to shapes
   (the P1 walk finding). Kit palette/motion glyphs are imported;
   ValueDot / ScanCell / CodeText stay desktop-only (their text
   renders under 16 u). One importer: py-sets-scene.tsx
   (useNarrowViewport(640), the SSR-safe D4l pattern).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PySetsLabels } from "./py-sets-labels";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, q2, Fade, Pop, ChipPop, MarkPop, EmptySlot } from "./py-sets-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)";

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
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

function Hint({ text }: { text: string }) {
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

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* phone-local member dot — the kit ValueDot labels its digit at 13 u */
function MDot({ n, color, x = 0, y = 0, r = 16, glow }: { n: string; color: string; x?: number; y?: number; r?: number; glow?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={1.8} className={glow} />
      {n ? <Lbl x={0} y={1} size={16} weight={700} fill={color}>{n}</Lbl> : null}
    </g>
  );
}

/* phone race cell — the kit ScanCell labels at 13.5 u */
function RaceCell({ x, v, passed, found }: { x: number; v: string; passed: boolean; found: boolean }) {
  return (
    <g>
      <rect x={x - 30} y={314} width={60} height={44} rx={8} fill="var(--card)"
        stroke={found ? GREEN : passed ? DANGER : "var(--ink-3)"} strokeWidth={passed ? 1.8 : 1.4} />
      {passed ? <rect x={x - 30} y={314} width={60} height={44} rx={8} fill={found ? GREEN : DANGER} opacity={found ? 0.18 : 0.12} /> : null}
      <Lbl x={x} y={336} size={16} weight={600} fill={INK2}>{v}</Lbl>
    </g>
  );
}

export function PySetsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PySetsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepDissolve labels={L} /> : null}
      {step === 1 ? <StepAddDiscard labels={L} /> : null}
      {step === 2 ? <StepUnion labels={L} /> : null}
      {step === 3 ? <StepIntersection labels={L} /> : null}
      {step === 4 ? <StepRace labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- step 1: duplicates dissolve at the gate ---------- */

/* [value, start x, lane mid x, slot x, slot y, delay, isDuplicate] */
const WALKERS_M: Array<[string, number, number, number, number, number, boolean]> = [
  ["3", 32, 96, 205, 262, 0.3, false],
  ["7", 68, 112, 300, 262, 0.55, false],
  ["3", 104, 128, 147, 300, 0.8, true],
  ["9", 140, 144, 245, 338, 1.05, false],
];
const GATE_X_M = 147; /* the ellipse's left rim — the gate mouth */

function StepDissolve({ labels: L }: { labels: PySetsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <Lbl x={195} y={132} size={16} fill={INK2}>{L.walkIn}</Lbl>
      {/* the set body draws itself; the my_set tag drops onto it */}
      <motion.ellipse cx={252} cy={300} rx={105} ry={75} fill="var(--card)" stroke={ACC} strokeWidth={2.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.15, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.75, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: [0, 1], y: [-12, 0] }} transition={{ delay: 0.5, duration: 0.4 }}>
        <Chip x={252} y={164} label="my_set" color={ACC} fontSize={16} h={28} />
      </motion.g>
      {/* the four values walk the lane; the duplicate dissolves at the gate */}
      {WALKERS_M.map(([n, x0, mid, sx, sy, d, dup], i) => (
        <motion.g key={i} initial={{ opacity: 0, x: x0, y: 300 }}
          animate={dup ? { opacity: [0, 1, 1, 0], scale: [1, 1, 1, 0.45], x: [x0, mid, GATE_X_M, GATE_X_M], y: [300, 300, 300, 300] } : { opacity: [0, 1, 1], x: [x0, mid, sx], y: [300, 300, sy] }}
          transition={dup ? { delay: d, duration: 2.0, times: [0, 0.5, 0.71, 1], ease: "linear" } : { delay: d, duration: 1.5, times: [0, 0.5, 1], ease: "linear", opacity: { delay: d, duration: 1.5, times: [0, 0.07, 1] } }}>
          <MDot n={n} color={dup ? DANGER : CYAN} />
        </motion.g>
      ))}
      {/* landing ticks where each survivor parks */}
      {[0, 1, 3].map((i) => (
        <motion.circle key={i} cx={WALKERS_M[i][3]} cy={WALKERS_M[i][4]} r={20} fill="none" stroke={GREEN} strokeWidth={2}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0] }} transition={{ delay: WALKERS_M[i][5] + 1.5, duration: 0.45, times: [0, 0.4, 1] }} />
      ))}
      {/* the duplicate's ghost + its callout (above the lane, off the shapes) */}
      <motion.circle cx={GATE_X_M} cy={300} r={16} fill="none" stroke={DANGER} strokeWidth={1.6} strokeDasharray="4 4"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.85, 0] }} transition={{ delay: 0.8, duration: 2.0, times: [0, 0.66, 0.78, 1] }} />
      <Fade delay={1.7}><Lbl x={126} y={206} size={16} fill={DANGER}>{L.secondCopy}</Lbl></Fade>
      <ChipPop x={252} y={410} delay={1.9} label={L.duplicatesDissolve} color={DANGER} fontSize={16} h={28} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.uniqueVerdict}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={514} size={16} fill="var(--stage-ink)">{`my_set = {3, 7, 9}`}</Lbl></g>
        <MarkPop x={320} y={514} delay={3.2} size={18} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: add() fills, discard() empties ---------- */

const FLY_ADD_M: Array<[number, number]> = [[374, 240], [324, 284], [272, 316], [255, 330]];
const FLY_DIS_M: Array<[number, number]> = [[374, 402], [326, 348], [282, 296], [255, 262]];

function StepAddDiscard({ labels: L }: { labels: PySetsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <Fade delay={2.3}><Lbl x={195} y={140} size={16} fill={INK2}>{L.emptiesQuiet}</Lbl></Fade>
      {/* the pool + its seated members + the empty slot awaiting add(5) */}
      <Fade delay={0.2}>
        <ellipse cx={195} cy={290} rx={120} ry={80} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <Chip x={195} y={192} label="my_set" color={ACC} fontSize={16} h={28} />
        <MDot n="3" color={CYAN} x={135} y={255} r={19} />
        <MDot n="9" color={CYAN} x={135} y={330} r={19} />
        <g transform="translate(255 330)"><EmptySlot /></g>
      </Fade>
      {/* the 7 sits until discard(7) lands — then it dims and empties */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.22] }} transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1] }}>
        <g transform="translate(255 255)"><EmptySlot /><MDot n="" color={CYAN} r={19} /></g>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: [0, 1, 1, 0], y: [6, 0, 0, -14] }} transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1], ease: "linear" }}>
        <Lbl x={255} y={256} size={16} weight={700} fill={CYAN}>7</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.75, duration: 0.35 }}>
        <g transform="translate(255 255)"><EmptySlot /></g>
      </motion.g>
      {/* the empty slot glows green while add(5) is inbound */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55, 0.9] }} transition={{ delay: 0.85, duration: 1.1, times: [0, 0.3, 0.6, 1] }}>
        <Aura x={255} y={330} r={30} color={GREEN} pulse={false} />
      </motion.g>
      {/* add(5) flies in; the 5 stamps into the glowing slot */}
      <motion.g initial={{ opacity: 0, x: FLY_ADD_M[0][0], y: FLY_ADD_M[0][1] }}
        animate={{ opacity: [0, 1, 1, 0], x: FLY_ADD_M.map((p) => p[0]), y: FLY_ADD_M.map((p) => p[1]) }}
        transition={{ delay: 0.85, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear", opacity: { delay: 0.85, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
        <Chip x={0} y={0} label="add(5)" color={GREEN} fontSize={16} h={28} glow />
      </motion.g>
      <Pop x={255} y={330} delay={1.95}><MDot n="5" color={GREEN} x={255} y={330} r={19} glow="dw-glow-green" /></Pop>
      <motion.circle cx={255} cy={330} r={22} fill="none" stroke={GREEN} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0] }} transition={{ delay: 1.95, duration: 0.5, times: [0, 0.35, 1] }} />
      <MarkPop x={302} y={330} delay={2.2} size={16} />
      {/* discard(7) flies to the 7 slot */}
      <motion.g initial={{ opacity: 0, x: FLY_DIS_M[0][0], y: FLY_DIS_M[0][1] }}
        animate={{ opacity: [0, 1, 1, 0], x: FLY_DIS_M.map((p) => p[0]), y: FLY_DIS_M.map((p) => p[1]) }}
        transition={{ delay: 2.5, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear", opacity: { delay: 2.5, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
        <Chip x={0} y={0} label="discard(7)" color={DANGER} fontSize={16} h={28} />
      </motion.g>
      <Fade delay={0.9}><Lbl x={195} y={412} size={16} fill={INK2}>{L.slotGlows}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.memberChip}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={508} size={16} fill="var(--stage-ink)">{`5 in my_set → True`}</Lbl>
          <Lbl x={195} y={536} size={16} fill="var(--stage-ink)">{`7 in my_set → False`}</Lbl>
          {/* the len row ticks 4 → 3 in a DISCRETE swap (never co-visible) */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0, duration: 4.0, times: [0, 0.075, 0.85, 0.9] }}>
            <Lbl x={195} y={568} size={16} fill="var(--stage-ink)">{`len(my_set) = 4`}</Lbl>
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1] }} transition={{ delay: 0, duration: 4.0, times: [0, 0.9, 0.96] }}>
            <Lbl x={195} y={568} size={16} fill="var(--stage-ink)">{`len(my_set) = 3`}</Lbl>
          </motion.g>
        </g>
        <ChipPop x={195} y={604} delay={3.8} label={L.safeDelete} color={GREEN} fontSize={16} h={28} />
      </MCard>
    </motion.g>
  );
}

/* ---------- steps 3+4: the shared venn pair (phone scale) ----------
   r=78, centers 105 apart (< 2r) — the circles genuinely overlap;
   the lens cusps sit at x=202.5, y=290±lh (q2'd, ULP hydration law). */
const VM = { ax: 150, ay: 290, bx: 255, r: 78, lx: 202.5, lh: q2(Math.sqrt(78 * 78 - 52.5 * 52.5)) };

/* ---------- step 3: union — everything pours into one pool ---------- */

const MEMBERS_M: Array<[string, number, number, string, number]> = [
  ["1", 118, 252, CYAN, 2.05], ["2", 110, 325, CYAN, 2.3], ["3", 202, 290, GREEN, 2.55],
  ["4", 288, 252, VIOLET, 2.8], ["5", 295, 325, VIOLET, 3.05],
];

function StepUnion({ labels: L }: { labels: PySetsLabels }) {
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
        <g data-dw-code="true">
          <Lbl x={185} y={482} size={16} fill="var(--stage-ink)">
            <tspan fill={CYAN}>s1</tspan>
            <tspan fill={AMBER}> | </tspan>
            <tspan fill={VIOLET}>s2</tspan>
            <tspan fill="var(--ink-2)">{` = {1, 2, 3, 4, 5}`}</tspan>
          </Lbl>
        </g>
        <MarkPop x={322} y={482} delay={3.5} size={18} />
        <Lbl x={195} y={520} size={16} fill={INK2}>{L.bothCircles}</Lbl>
        <Lbl x={195} y={552} size={16} fill={INK2}>{L.unionFlood}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: intersection — only the shared lens burns ---------- */

function StepIntersection({ labels: L }: { labels: PySetsLabels }) {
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
        <g data-dw-code="true">
          <Lbl x={180} y={482} size={16} fill="var(--stage-ink)">
            <tspan fill={CYAN}>s1</tspan>
            <tspan fill={AMBER}> &amp; </tspan>
            <tspan fill={VIOLET}>s2</tspan>
            <tspan fill="var(--ink-2)">{` = {3}`}</tspan>
          </Lbl>
        </g>
        <MarkPop x={280} y={482} delay={2.8} size={18} />
        <Lbl x={195} y={520} size={16} fill={INK2}>{L.sharedOnly}</Lbl>
        <Lbl x={195} y={552} size={16} fill={INK2}>{L.dimsOut}</Lbl>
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

function StepRace({ labels: L, stepT }: { labels: PySetsLabels; stepT: number }) {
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
        <g opacity={setVerdict}>
          <Check x={34} y={482} size={18} color={GREEN} />
          <Chip x={104} y={482} label={L.inO1} color={GREEN} fontSize={16} h={28} />
          <Lbl x={172} y={482} size={16} anchor="start" fill={INK2}>{L.instantJump}</Lbl>
        </g>
        <g opacity={listVerdict}>
          <Cross x={34} y={518} size={18} color={DANGER} />
          <Chip x={190} y={518} label={L.scanAll} color={DANGER} fontSize={16} h={28} />
        </g>
        <Lbl x={195} y={556} size={16} weight={700} fill={GREEN}>{L.raceResult}: {L.hashTable}</Lbl>
      </MCard>
    </motion.g>
  );
}
