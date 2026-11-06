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

   D15-line (FINISH-LINE 20, round 11 — ORDERS 14:3x): every step
   RUNS its line and carries its variables — the SHARED PyCodePanel
   (bar on the running statement, size 16) + PyVarsTable (rowH 22,
   size 16, titleSize 16) at the accepted py-dicts phone idiom:
   panel y110, table below it, the geometry band re-stacked under
   the cell, the MCard at 446..636. s1 the settled literal runs;
   s2 the add/discard pair runs (the bar follows the flights, the
   table rides the dis swap — the MCard len rows retire, the §8
   table owns len now); steps 3–5 in py-sets-scene-mobile-parts.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import type { PySetsLabels } from "./py-sets-labels";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, q2, Fade, Pop, ChipPop, MarkPop, EmptySlot } from "./py-sets-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { Hint, MCard, MDot, StepUnion, StepIntersection, StepRace } from "./py-sets-scene-mobile-parts";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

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
  ["3", 32, 96, 205, 314, 0.3, false],
  ["7", 68, 112, 300, 314, 0.55, false],
  ["3", 104, 128, 147, 386, 0.8, true],
  ["9", 140, 144, 245, 386, 1.05, false],
];
const GATE_X_M = 147; /* the ellipse's left rim — the gate mouth */

function StepDissolve({ labels: L }: { labels: PySetsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the settled binding line RUNS (bar on it) + the §8 table —
          the fake MCode band retires (the py-dicts phone idiom) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[[["my_set = {3, 7, 9}", "var(--stage-ink)"]]]} />
      <PyVarsTable x={16} y={150} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "my_set", value: "{3, 7, 9}" }]} />
      {/* the set body draws itself; the my_set tag drops onto it */}
      <motion.ellipse cx={252} cy={350} rx={105} ry={62} fill="var(--card)" stroke={ACC} strokeWidth={2.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.15, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.75, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: [0, 1], y: [-12, 0] }} transition={{ delay: 0.5, duration: 0.4 }}>
        <Chip x={252} y={264} label="my_set" color={ACC} fontSize={16} h={28} />
      </motion.g>
      {/* the four values walk the lane; the duplicate dissolves at the gate */}
      {WALKERS_M.map(([n, x0, mid, sx, sy, d, dup], i) => (
        <motion.g key={i} initial={{ opacity: 0, x: x0, y: 350 }}
          animate={dup ? { opacity: [0, 1, 1, 0], scale: [1, 1, 1, 0.45], x: [x0, mid, GATE_X_M, GATE_X_M], y: [350, 350, 350, 350] } :
            { opacity: [0, 1, 1], x: [x0, mid, sx], y: [350, 350, sy] }}
          transition={dup ? { delay: d, duration: 2.0, times: [0, 0.5, 0.71, 1], ease: "linear" } :
            { delay: d, duration: 1.5, times: [0, 0.5, 1], ease: "linear", opacity: { delay: d, duration: 1.5, times: [0, 0.07, 1] } }}>
          <MDot n={n} color={dup ? DANGER : CYAN} />
        </motion.g>
      ))}
      {/* landing ticks where each survivor parks */}
      {[0, 1, 3].map((i) => (
        <motion.circle key={i} cx={WALKERS_M[i][3]} cy={WALKERS_M[i][4]} r={20} fill="none" stroke={GREEN} strokeWidth={2}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0] }} transition={{ delay: WALKERS_M[i][5] + 1.5, duration: 0.45, times: [0, 0.4, 1] }} />
      ))}
      {/* the duplicate's ghost + its callout (above the lane, off the shapes) */}
      <motion.circle cx={GATE_X_M} cy={350} r={16} fill="none" stroke={DANGER} strokeWidth={1.6} strokeDasharray="4 4"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.85, 0] }} transition={{ delay: 0.8, duration: 2.0, times: [0, 0.66, 0.78, 1] }} />
      <Fade delay={1.7}><Lbl x={126} y={240} size={16} fill={DANGER}>{L.secondCopy}</Lbl></Fade>
      <ChipPop x={252} y={428} delay={1.9} label={L.duplicatesDissolve} color={DANGER} fontSize={16} h={28} />
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.uniqueVerdict}</Lbl>
        <Lbl x={195} y={512} size={16} fill={INK2}>{L.walkIn}</Lbl>
        <MarkPop x={320} y={478} delay={3.2} size={18} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: add() fills, discard() empties ---------- */

const FLY_ADD_M: Array<[number, number]> = [[374, 252], [326, 296], [282, 342], [257, 388]];
const FLY_DIS_M: Array<[number, number]> = [[374, 224], [330, 252], [290, 288], [257, 316]];

function StepAddDiscard({ labels: L }: { labels: PySetsLabels }) {
  /* the discard line runs once its chip lands (2.5 s + 1.1 s flight) */
  const [dis, setDis] = React.useState(false);
  React.useEffect(() => {
    const id = setTimeout(() => setDis(true), 3600);
    return () => clearTimeout(id);
  }, []);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the add/discard pair RUNS (the bar follows the flights)
          + the §8 table rides the dis swap — the MCard len rows retire,
          the table owns len now (python3 CPython repr order) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={dis ? 1 : 0} lines={[
        [["my_set", VIOLET], [".add(5)", GREEN]],
        [["my_set", VIOLET], [".discard(7)", DANGER]],
      ]} />
      <PyVarsTable x={16} y={176} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "my_set", value: dis ? "{9, 3, 5}" : "{9, 3, 5, 7}", fresh: true },
        { name: "len(my_set)", value: dis ? "3" : "4" },
      ]} />
      {/* the pool + its seated members + the empty slot awaiting add(5) */}
      <Fade delay={0.2}>
        <ellipse cx={195} cy={356} rx={112} ry={64} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <Chip x={195} y={276} label="my_set" color={ACC} fontSize={16} h={28} />
        <MDot n="3" color={CYAN} x={135} y={320} r={19} />
        <MDot n="9" color={CYAN} x={135} y={392} r={19} />
        <g transform="translate(255 392)"><EmptySlot /></g>
      </Fade>
      {/* the 7 sits until discard(7) lands — then it dims and empties */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.22] }} transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1] }}>
        <g transform="translate(255 320)"><EmptySlot /><MDot n="" color={CYAN} r={19} /></g>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: [0, 1, 1, 0], y: [6, 0, 0, -14] }}
        transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1], ease: "linear" }}>
        <Lbl x={255} y={321} size={16} weight={700} fill={CYAN}>7</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.75, duration: 0.35 }}>
        <g transform="translate(255 320)"><EmptySlot /></g>
      </motion.g>
      {/* the empty slot glows green while add(5) is inbound */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55, 0.9] }} transition={{ delay: 0.85, duration: 1.1, times: [0, 0.3, 0.6, 1] }}>
        <Aura x={255} y={392} r={30} color={GREEN} pulse={false} />
      </motion.g>
      {/* add(5) flies in; the 5 stamps into the glowing slot */}
      <motion.g initial={{ opacity: 0, x: FLY_ADD_M[0][0], y: FLY_ADD_M[0][1] }}
        animate={{ opacity: [0, 1, 1, 0], x: FLY_ADD_M.map((p) => p[0]), y: FLY_ADD_M.map((p) => p[1]) }}
        transition={{ delay: 0.85, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear",
          opacity: { delay: 0.85, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
        <Chip x={0} y={0} label="add(5)" color={GREEN} fontSize={16} h={28} glow />
      </motion.g>
      <Pop x={255} y={392} delay={1.95}><MDot n="5" color={GREEN} x={255} y={392} r={19} glow="dw-glow-green" /></Pop>
      <motion.circle cx={255} cy={392} r={22} fill="none" stroke={GREEN} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0] }} transition={{ delay: 1.95, duration: 0.5, times: [0, 0.35, 1] }} />
      <MarkPop x={302} y={392} delay={2.2} size={16} />
      {/* discard(7) flies to the 7 slot */}
      <motion.g initial={{ opacity: 0, x: FLY_DIS_M[0][0], y: FLY_DIS_M[0][1] }}
        animate={{ opacity: [0, 1, 1, 0], x: FLY_DIS_M.map((p) => p[0]), y: FLY_DIS_M.map((p) => p[1]) }}
        transition={{ delay: 2.5, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear", opacity: { delay: 2.5, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
        <Chip x={0} y={0} label="discard(7)" color={DANGER} fontSize={16} h={28} />
      </motion.g>
      <Fade delay={0.9}><Lbl x={195} y={434} size={16} fill={INK2}>{L.slotGlows}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.memberChip}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={508} size={16} fill="var(--stage-ink)">{`5 in my_set → True`}</Lbl>
          <Lbl x={195} y={536} size={16} fill="var(--stage-ink)">{`7 in my_set → False`}</Lbl>
        </g>
        <Lbl x={195} y={568} size={16} fill={INK2}>{L.emptiesQuiet}</Lbl>
        <ChipPop x={195} y={604} delay={3.8} label={L.safeDelete} color={GREEN} fontSize={16} h={28} />
      </MCard>
    </motion.g>
  );
}
