"use client";

/* ============================================================
   Rb-planning guided scene (960×540) — DWG RBT-11 · PLANNING
   The through-line: the floor becomes a grid, the wave floods it,
   the path reads against the current, then grows wheels.
   1. setup — 10×6 cells, three obstacle blocks, start and goal marked
   2. the cost wave floods from the goal in ring order (precomputed
      BFS table — the wave bends around every obstacle)
   3. the trace — arrows point downhill, path cells light in order,
      a rover dot rides the lit chain (position = stepT, deterministic)
   4. the smoothing — the blocky polyline draws, the spline overtakes it,
      the rover re-drives on the curve
   5. alternatives — a precomputed RRT sprouts from the start; one
      branch reaches the goal and glows
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbPlanningLabels } from "./rb-planning-scene-labels";
import { GX0, GY0, CW, CH, COLS, ROWS, GOAL, START, RINGS, ringAt, cellCenter, PATH_CELLS, SAMPLES, RRT, RRT_GOAL_BRANCH, RRT_NODES, StepArrow, FlagGlyph, MiniRover } from "./rb-planning-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

/* deterministic derivations of the precomputed table */
const ALL_CELLS: Array<[number, number, number]> = [];
const BLOCKED: Array<[number, number]> = [];
RINGS.forEach((ring, idx) => {
  const c = idx % COLS;
  const r = Math.floor(idx / COLS);
  if (ring < 0) BLOCKED.push([c, r]);
  else ALL_CELLS.push([c, r, ring]);
});

function GridFrame() {
  return (
    <g>
      <rect x={GX0} y={GY0} width={COLS * CW} height={ROWS * CH} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {Array.from({ length: COLS + 1 }).map((_, k) => (
        <line key={`v${k}`} x1={GX0 + k * CW} y1={GY0} x2={GX0 + k * CW} y2={GY0 + ROWS * CH} stroke="var(--hairline)" strokeWidth={1} />
      ))}
      {Array.from({ length: ROWS + 1 }).map((_, k) => (
        <line key={`h${k}`} x1={GX0} y1={GY0 + k * CH} x2={GX0 + COLS * CW} y2={GY0 + k * CH} stroke="var(--hairline)" strokeWidth={1} />
      ))}
      {BLOCKED.map(([c, r]) => (
        <rect key={`b${c}-${r}`} x={GX0 + c * CW + 3} y={GY0 + r * CH + 3} width={CW - 6} height={CH - 6} rx={5} fill={AMBER} opacity={0.3} stroke={AMBER} strokeWidth={1.4} />
      ))}
    </g>
  );
}

export function RbPlanningScene({ step, stepT = 0, labels }: GuidedSceneProps<RbPlanningLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-11 · PLANNING" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepSetup labels={L} /> : null}
      {step === 1 ? <StepWave labels={L} /> : null}
      {step === 2 ? <StepTrace labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepSmooth labels={L} /> : null}
      {step === 4 ? <StepTree labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the grid and the goal ---------- */

function StepSetup({ labels: L }: { labels: RbPlanningLabels }) {
  const [sc, sr] = cellCenter(...START);
  const [gc, gr] = cellCenter(...GOAL);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      <GridFrame />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        <rect x={GX0 + START[0] * CW + 3} y={GY0 + START[1] * CH + 3} width={CW - 6} height={CH - 6} rx={5} fill={GREEN} opacity={0.2} stroke={GREEN} strokeWidth={1.6} />
        <MiniRover x={sc} y={sr} />
        <Chip x={sc} y={440} label={L.startCell} color={GREEN} fontSize={12} h={27} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65, duration: 0.5 }}>
        <rect x={GX0 + GOAL[0] * CW + 3} y={GY0 + GOAL[1] * CH + 3} width={CW - 6} height={CH - 6} rx={5} fill={VIOLET} opacity={0.2} stroke={VIOLET} strokeWidth={1.6} />
        <FlagGlyph x={gc} y={gr} />
        <Chip x={gc} y={126} label={L.goalCell} color={VIOLET} fontSize={12} h={27} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the wave floods ---------- */

function StepWave({ labels: L }: { labels: RbPlanningLabels }) {
  const [gc, gr] = cellCenter(...GOAL);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <GridFrame />
      {/* ring-order flood: each cell pops when its ring arrives */}
      {ALL_CELLS.map(([c, r, ring]) => (
        <motion.rect
          key={`${c}-${r}`}
          x={GX0 + c * CW + 2}
          y={GY0 + r * CH + 2}
          width={CW - 4}
          height={CH - 4}
          rx={5}
          fill={GREEN}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ delay: 0.2 + ring * 0.16, duration: 0.35 }}
        />
      ))}
      {/* sample readouts: the counter the wave carries */}
      {SAMPLES.map(([c, r]) => (
        <motion.g key={`n${c}-${r}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 + ringAt(c, r) * 0.16, duration: 0.3 }}>
          <Lbl x={cellCenter(c, r)[0]} y={cellCenter(c, r)[1] + 1} size={13} weight={700} fill={GREEN}>
            {`${ringAt(c, r)}`}
          </Lbl>
        </motion.g>
      ))}
      <Chip x={480} y={124} label={L.waveChip} color={GREEN} fontSize={12} h={27} />
      <Chip x={gc} y={126} label={L.goalCell} color={VIOLET} fontSize={12} h={27} />
    </motion.g>
  );
}

/* ---------- Step 3: reading the path ---------- */

function StepTrace({ labels: L, stepT }: { labels: RbPlanningLabels; stepT: number }) {
  const [gc, gr] = cellCenter(...GOAL);
  /* the rover rides the lit chain — deterministic on the player clock */
  const idx = Math.min(PATH_CELLS.length - 1, stepT * (PATH_CELLS.length - 1));
  const i0 = Math.floor(idx);
  const f = idx - i0;
  const [ax, ay] = cellCenter(...PATH_CELLS[i0]);
  const [bx, by] = cellCenter(...PATH_CELLS[Math.min(i0 + 1, PATH_CELLS.length - 1)]);
  const rx = ax + (bx - ax) * f;
  const ry = ay + (by - ay) * f;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <GridFrame />
      {/* path cells light sequentially toward the goal */}
      {PATH_CELLS.map(([c, r], i) => (
        <motion.rect
          key={`p${c}-${r}`}
          x={GX0 + c * CW + 2}
          y={GY0 + r * CH + 2}
          width={CW - 4}
          height={CH - 4}
          rx={5}
          fill={GREEN}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.42 }}
          transition={{ delay: 0.25 + i * 0.14, duration: 0.25 }}
        />
      ))}
      {/* arrows read downhill: each cell points to its cheaper neighbor */}
      {PATH_CELLS.slice(0, -1).map(([c, r], i) => {
        const [nc, nr] = PATH_CELLS[i + 1];
        const angle = nc > c ? 0 : nc < c ? 180 : nr < r ? -90 : 90;
        const [cx, cy] = cellCenter(c, r);
        return (
          <motion.g key={`a${c}-${r}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 + i * 0.14, duration: 0.2 }}>
            <StepArrow cx={cx} cy={cy} angle={angle} />
          </motion.g>
        );
      })}
      <MiniRover x={rx} y={ry} />
      <Chip x={480} y={474} label={L.traceChip} color={GREEN} fontSize={12.5} h={28} />
      <Chip x={gc} y={126} label={L.goalCell} color={VIOLET} fontSize={12} h={27} />
    </motion.g>
  );
}

/* ---------- Step 4: the smoothing ---------- */

const BLOCKY = `M ${PATH_CELLS.map(([c, r]) => cellCenter(c, r).join(" ")).join(" L ")}`;
const SPLINE = "M 219 392 C 215 320 210 260 248 226 C 290 196 350 172 423 172 L 741 172";

function StepSmooth({ labels: L }: { labels: RbPlanningLabels }) {
  const [sc] = cellCenter(...START);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>
      <GridFrame />
      {/* the blocky grid path draws first */}
      <motion.path d={BLOCKY} fill="none" stroke={INK3} strokeWidth={2} strokeDasharray="5 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.35, duration: 1.2, ease: "linear" }} />
      {/* the spline overtakes it */}
      <motion.path d={SPLINE} fill="none" stroke={GREEN} strokeWidth={3} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.7, duration: 1.2, ease: "easeInOut" }} />
      {/* the rover re-drives on the curve */}
      <motion.g
        initial={{ opacity: 0, x: sc, y: 392 }}
        animate={{ opacity: 1, x: [219, 217, 240, 430, 741], y: [392, 310, 215, 172, 172] }}
        transition={{ duration: 1.4, delay: 3.0, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear", opacity: { duration: 0.2, delay: 3.0 } }}
      >
        <MiniRover x={0} y={0} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <Chip x={300} y={474} label={L.gridPath} color={INK3} fontSize={12.5} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.5 }}>
        <Chip x={620} y={474} label={L.smoothedPath} color={GREEN} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: when the tree? ---------- */

function StepTree({ labels: L }: { labels: RbPlanningLabels }) {
  const [gc, gr] = cellCenter(...GOAL);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>
      <GridFrame />
      {/* the sampled tree sprouts branch by branch */}
      {RRT.map(([x1, y1, x2, y2], k) => (
        <motion.path
          key={`br${k}`}
          d={`M ${x1} ${y1} L ${x2} ${y2}`}
          fill="none"
          stroke={k === RRT_GOAL_BRANCH ? GREEN : VIOLET}
          strokeWidth={k === RRT_GOAL_BRANCH ? 2.8 : 1.8}
          strokeLinecap="round"
          opacity={k === RRT_GOAL_BRANCH ? 0.95 : 0.45}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.25 + k * 0.22, duration: 0.45, ease: "linear" }}
        />
      ))}
      {RRT_NODES.map(([x, y], k) => (
        <motion.circle key={`nd${k}`} cx={x} cy={y} r={2.6} fill={VIOLET} opacity={0.55} initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ delay: 0.3 + k * 0.18, duration: 0.3 }} />
      ))}
      <Aura x={gc} y={gr} r={34} color={GREEN} pulse={false} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.5, ...EASE }} style={{ transformOrigin: `${gc}px ${gr}px` }}>
        <Check x={gc + 26} y={gr - 22} size={16} color={GREEN} />
      </motion.g>
      <Chip x={480} y={124} label={L.rrtChip} color={VIOLET} fontSize={12} h={27} />
      <Lbl x={480} y={440} size={12.5} fill="var(--ink-2)">
        {L.goldenRule}
      </Lbl>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8, duration: 0.5 }}>
        <Chip x={300} y={474} label={L.tightChip} color={GREEN} fontSize={12} h={28} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.1, duration: 0.5 }}>
        <Chip x={660} y={474} label={L.openChip} color={VIOLET} fontSize={12} h={28} />
      </motion.g>
    </motion.g>
  );
}
