"use client";
/* py-sets MOBILE scene — STEPS module: the s1/s2 390×230 bounded-fit
   redraws (S0 phone fit, the py-dicts FL52 pattern — the 680 canvas
   retired; the router header lists the disclosed retires).

   s1: the code line + the 1-row table left, the walkers' lane under
   the table, the set ellipse right — the duplicate 3 dissolves at the
   gate mouth (the ellipse's left rim). s2: the two-line add/discard
   panel (the bar follows the flights) + the 2-row table left, the
   seated pool right. Same clocks as
   the 680 composition. Importer: py-sets-scene-mobile.tsx. */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura } from "../shared";
import type { PySetsLabels } from "./py-sets-labels";
import { ACC, CYAN, GREEN, VIOLET, DANGER, Fade, Pop, EmptySlot } from "./py-sets-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { PyCodePanel } from "./py-code-panel";
import { Hint, SetVars, MDot } from "./py-sets-scene-mobile-parts";

const STAGE = "var(--stage-ink)";

/* ---------- s1: duplicates dissolve at the gate ---------- */

/* [value, start x, lane mid x, slot x, slot y, delay, isDuplicate] */
const WALKERS_M: Array<[string, number, number, number, number, number, boolean]> = [
  ["3", 34, 120, 262, 128, 0.3, false],
  ["7", 70, 140, 322, 128, 0.55, false],
  ["3", 106, 160, 216, 148, 0.8, true],
  ["9", 142, 180, 292, 160, 1.05, false],
];
const GATE_X_M = 216; /* the ellipse's left rim — the gate mouth */
const LANE_Y = 148;

export function PySetsDissolveFit({ labels: L }: { labels: PySetsLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={0} rowH={24}
          lines={[[["my_set = {3, 7, 9}", STAGE]]]} />
        <SetVars x={16} y={80} w={180} title={L.varsTitle} rows={[{ name: "my_set", value: "{3, 7, 9}" }]} />
        {/* the set body draws itself; the my_set tag drops onto it */}
        <motion.ellipse cx={292} cy={142} rx={76} ry={36} fill="var(--card)" stroke={ACC} strokeWidth={2.4}
          initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
          transition={{ pathLength: { delay: 0.15, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.75, duration: 0.3 } }} />
        <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: [0, 1], y: [-8, 0] }} transition={{ delay: 0.5, duration: 0.4 }}>
          <Chip x={292} y={91} label="my_set" color={ACC} fontSize={16} h={22} />
        </motion.g>
        {/* the four values walk the lane; the duplicate dissolves at the gate */}
        {WALKERS_M.map(([n, x0, mid, sx, sy, d, dup], i) => (
          <motion.g key={i} initial={{ opacity: 0, x: x0, y: LANE_Y }}
            animate={dup ? { opacity: [0, 1, 1, 0], scale: [1, 1, 1, 0.45], x: [x0, mid, GATE_X_M, GATE_X_M], y: [LANE_Y, LANE_Y, LANE_Y, LANE_Y] } :
              { opacity: [0, 1, 1], x: [x0, mid, sx], y: [LANE_Y, LANE_Y, sy] }}
            transition={dup ? { delay: d, duration: 2.0, times: [0, 0.5, 0.71, 1], ease: "linear" } :
              { delay: d, duration: 1.5, times: [0, 0.5, 1], ease: "linear", opacity: { delay: d, duration: 1.5, times: [0, 0.07, 1] } }}>
            <MDot n={n} color={dup ? DANGER : CYAN} />
          </motion.g>
        ))}
        {/* landing ticks where each survivor parks */}
        {[0, 1, 3].map((i) => (
          <motion.circle key={i} cx={WALKERS_M[i][3]} cy={WALKERS_M[i][4]} r={14} fill="none" stroke={GREEN} strokeWidth={2}
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0] }} transition={{ delay: WALKERS_M[i][5] + 1.5, duration: 0.45, times: [0, 0.4, 1] }} />
        ))}
        {/* the duplicate's ghost + its callout (under the lane, off the shapes) */}
        <motion.circle cx={GATE_X_M} cy={LANE_Y} r={12} fill="none" stroke={DANGER} strokeWidth={1.6} strokeDasharray="4 4"
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.85, 0] }} transition={{ delay: 0.8, duration: 2.0, times: [0, 0.66, 0.78, 1] }} />
        <Fade delay={1.7}><Lbl x={118} y={172} size={16} fill={DANGER}>{L.secondCopy}</Lbl></Fade>
      </motion.g>
    </Scene>
  );
}

/* ---------- s2: add() fills, discard() empties ---------- */

const FLY_ADD_M: Array<[number, number]> = [[300, 104], [302, 120], [312, 140], [332, 158]];
const FLY_DIS_M: Array<[number, number]> = [[300, 104], [312, 110], [324, 114], [332, 118]];

export function PySetsAddDiscardFit({ labels: L }: { labels: PySetsLabels }) {
  /* the discard line runs once its chip lands (2.5 s + 1.1 s flight) */
  const [dis, setDis] = React.useState(false);
  React.useEffect(() => {
    const id = setTimeout(() => setDis(true), 3600);
    return () => clearTimeout(id);
  }, []);
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s2Hint} />
        <PyCodePanel x={16} y={46} w={358} lineNumbers={false} size={16} active={dis ? 1 : 0} rowH={22} lines={[
          [["my_set", VIOLET], [".add(5)", GREEN]],
          [["my_set", VIOLET], [".discard(7)", DANGER]],
        ]} />
        <SetVars x={16} y={100} w={206} title={L.varsTitle} rows={[
          { name: "my_set", value: dis ? "{9, 3, 5}" : "{9, 3, 5, 7}", fresh: true },
          { name: "len(my_set)", value: dis ? "3" : "4" },
        ]} />
        {/* the pool + its seated members + the empty slot awaiting add(5) */}
        <Fade delay={0.2}>
          <ellipse cx={304} cy={138} rx={66} ry={42} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
          <MDot n="3" color={CYAN} x={276} y={118} r={14} />
          <MDot n="9" color={CYAN} x={276} y={158} r={14} />
          <g transform="translate(332 158)"><EmptySlot r={14} /></g>
        </Fade>
        {/* the 7 sits until discard(7) lands — then it dims and empties */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.22] }} transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1] }}>
          <g transform="translate(332 118)"><EmptySlot r={14} /><MDot n="" color={CYAN} r={14} /></g>
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: [0, 1, 1, 0], y: [6, 0, 0, -10] }}
          transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1], ease: "linear" }}>
          <Lbl x={332} y={119} size={16} weight={700} fill={CYAN}>7</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.75, duration: 0.35 }}>
          <g transform="translate(332 118)"><EmptySlot r={14} /></g>
        </motion.g>
        {/* the empty slot glows green while add(5) is inbound */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55, 0.9] }} transition={{ delay: 0.85, duration: 1.1, times: [0, 0.3, 0.6, 1] }}>
          <Aura x={332} y={158} r={20} color={GREEN} pulse={false} />
        </motion.g>
        {/* add(5) flies in; the 5 stamps into the glowing slot */}
        <motion.g initial={{ opacity: 0, x: FLY_ADD_M[0][0], y: FLY_ADD_M[0][1] }}
          animate={{ opacity: [0, 1, 1, 0], x: FLY_ADD_M.map((p) => p[0]), y: FLY_ADD_M.map((p) => p[1]) }}
          transition={{ delay: 0.85, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear",
            opacity: { delay: 0.85, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
          <Chip x={0} y={0} label="add(5)" color={GREEN} fontSize={16} h={22} glow />
        </motion.g>
        <Pop x={332} y={158} delay={1.95}><MDot n="5" color={GREEN} x={332} y={158} r={14} glow="dw-glow-green" /></Pop>
        <motion.circle cx={332} cy={158} r={17} fill="none" stroke={GREEN} strokeWidth={2.4}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0] }} transition={{ delay: 1.95, duration: 0.5, times: [0, 0.35, 1] }} />
        {/* discard(7) flies to the 7 slot */}
        <motion.g initial={{ opacity: 0, x: FLY_DIS_M[0][0], y: FLY_DIS_M[0][1] }}
          animate={{ opacity: [0, 1, 1, 0], x: FLY_DIS_M.map((p) => p[0]), y: FLY_DIS_M.map((p) => p[1]) }}
          transition={{ delay: 2.5, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear", opacity: { delay: 2.5, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
          <Chip x={0} y={0} label="discard(7)" color={DANGER} fontSize={16} h={22} />
        </motion.g>
      </motion.g>
    </Scene>
  );
}
