"use client";

/* ============================================================
   M55 — rb-cognition guided scene (960×540)
   Cognition & planning:
   1. what do I do now? — known pose, three candidate goals
   2. the deliberative mind — exhaustive BFS wavefront search
   3. A* aims the search — real A* (integer math, deterministic)
      expanding only the promising region via the heuristic
   4. safety reflexes — a fallen crate fires the reactive layer
      instantly, bypassing the planner
   5. the behavior tree — sequence + selector nodes ticking
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbCognitionLabels } from "./rb-cognition-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* ---------------- the grid world (integer math only) ---------------- */

const COLS = 8;
const ROWS = 5;
const CELL = 62;
const GX = 250;
const GY = 180;

const OBSTACLES = new Set(["2,1", "2,2", "2,3", "4,3", "4,4", "5,1", "6,3"]);
const START = { c: 0, r: 4 };
const GOAL = { c: 7, r: 0 };

const key = (c: number, r: number) => `${c},${r}`;
const inBounds = (c: number, r: number) => c >= 0 && c < COLS && r >= 0 && r < ROWS;
const passable = (c: number, r: number) => inBounds(c, r) && !OBSTACLES.has(key(c, r));
const manhattan = (c: number, r: number) => Math.abs(c - GOAL.c) + Math.abs(r - GOAL.r);

/** exhaustive BFS expansion order (the deliberative baseline) */
function bfsOrder(): string[] {
  const seen = new Set([key(START.c, START.r)]);
  const order: string[] = [key(START.c, START.r)];
  const queue = [START];
  while (queue.length) {
    const cur = queue.shift()!;
    for (const [dc, dr] of [
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, 0],
    ] as const) {
      const nc = cur.c + dc;
      const nr = cur.r + dr;
      if (passable(nc, nr) && !seen.has(key(nc, nr))) {
        seen.add(key(nc, nr));
        order.push(key(nc, nr));
        queue.push({ c: nc, r: nr });
      }
    }
  }
  return order;
}

/** real A*: returns expansion order + the final path (ties broken
    deterministically by insertion order — pure integer arithmetic) */
function aStar(): { order: string[]; path: string[] } {
  const gScore = new Map<string, number>([[key(START.c, START.r), 0]]);
  const cameFrom = new Map<string, string>();
  const open: Array<{ k: string; f: number; g: number }> = [{ k: key(START.c, START.r), f: manhattan(START.c, START.r), g: 0 }];
  const closed = new Set<string>();
  const order: string[] = [];
  while (open.length) {
    /* pop lowest f (then lowest g for determinism) */
    let bi = 0;
    for (let i = 1; i < open.length; i++) {
      if (open[i].f < open[bi].f || (open[i].f === open[bi].f && open[i].g < open[bi].g)) bi = i;
    }
    const cur = open.splice(bi, 1)[0];
    if (closed.has(cur.k)) continue;
    closed.add(cur.k);
    order.push(cur.k);
    if (cur.k === key(GOAL.c, GOAL.r)) break;
    const [cc, cr] = cur.k.split(",").map(Number);
    for (const [dc, dr] of [
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, 0],
    ] as const) {
      const nc = cc + dc;
      const nr = cr + dr;
      if (!passable(nc, nr)) continue;
      const nk = key(nc, nr);
      const ng = cur.g + 1;
      if (ng < (gScore.get(nk) ?? Infinity)) {
        gScore.set(nk, ng);
        cameFrom.set(nk, cur.k);
        open.push({ k: nk, f: ng + manhattan(nc, nr), g: ng });
      }
    }
  }
  /* reconstruct */
  const path: string[] = [];
  let k: string | undefined = key(GOAL.c, GOAL.r);
  while (k) {
    path.unshift(k);
    k = cameFrom.get(k);
  }
  return { order, path };
}

const BFS = bfsOrder();
const ASTAR = aStar();

/* cell → pixel center */
const px = (c: number) => GX + c * CELL + CELL / 2;
const py = (r: number) => GY + r * CELL + CELL / 2;

/* ---------- shared grid renderer ---------- */

function GridWorld({
  lit,
  litColor,
  path,
  showRobot,
  litDelayStep = 0.045,
}: {
  lit: string[];
  litColor: string;
  path?: string[];
  showRobot?: boolean;
  litDelayStep?: number;
}) {
  return (
    <g>
      {/* cells */}
      {Array.from({ length: ROWS }).map((_, r) =>
        Array.from({ length: COLS }).map((_, c) => {
          const k = key(c, r);
          const idx = lit.indexOf(k);
          const obstacle = OBSTACLES.has(k);
          const onPath = path?.includes(k);
          return (
            <g key={k}>
              <rect x={px(c) - CELL / 2 + 2} y={py(r) - CELL / 2 + 2} width={CELL - 4} height={CELL - 4} rx={7} fill={obstacle ? "var(--panel)" : "var(--card)"} stroke={obstacle ? "var(--ink-3)" : "var(--hairline)"} strokeWidth={obstacle ? 1.8 : 1.2} />
              {obstacle ? (
                <g opacity={0.5}>
                  <line x1={px(c) - 14} y1={py(r) - 14} x2={px(c) + 14} y2={py(r) + 14} stroke="var(--ink-3)" strokeWidth={1.6} />
                  <line x1={px(c) + 14} y1={py(r) - 14} x2={px(c) - 14} y2={py(r) + 14} stroke="var(--ink-3)" strokeWidth={1.6} />
                </g>
              ) : null}
              {/* lit cells — staggered by expansion index */}
              {idx >= 0 ? (
                <motion.rect
                  x={px(c) - CELL / 2 + 2}
                  y={py(r) - CELL / 2 + 2}
                  width={CELL - 4}
                  height={CELL - 4}
                  rx={7}
                  fill={litColor}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.32 }}
                  transition={{ delay: 0.4 + idx * litDelayStep, duration: 0.22 }}
                />
              ) : null}
              {onPath ? (
                <motion.circle cx={px(c)} cy={py(r)} r={7} fill={VIOLET} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + lit.length * litDelayStep + 0.35, duration: 0.3 }} />
              ) : null}
            </g>
          );
        })
      )}
      {/* start + goal markers */}
      <circle cx={px(START.c)} cy={py(START.r)} r={9} fill={CYAN} stroke="var(--card)" strokeWidth={2.4} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
        <circle cx={px(GOAL.c)} cy={py(GOAL.r)} r={10} fill="none" stroke={GREEN} strokeWidth={2.4} strokeDasharray="3 3" />
        <circle cx={px(GOAL.c)} cy={py(GOAL.r)} r={4.6} fill={GREEN} />
      </motion.g>
      {/* the robot */}
      {showRobot ? (
        <g>
          <rect x={px(START.c) - 11} y={py(START.r) - 8} width={22} height={16} rx={5} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
          <circle cx={px(START.c) - 4.5} cy={py(START.r)} r={1.8} fill={CYAN} />
          <circle cx={px(START.c) + 4.5} cy={py(START.r)} r={1.8} fill={CYAN} />
        </g>
      ) : null}
    </g>
  );
}

/* ============================================================ */

export function RbCognitionScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbCognitionLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-10 · COGNITION & PLANNING" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepGoals labels={L} /> : null}
      {step === 1 ? <StepDeliberative labels={L} /> : null}
      {step === 2 ? <StepAStar labels={L} /> : null}
      {step === 3 ? <StepReflexes labels={L} /> : null}
      {step === 4 ? <StepTree labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: what do I do now? ---------- */

function StepGoals({ labels: L }: { labels: RbCognitionLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      <GridWorld lit={[]} litColor={CYAN} showRobot />
      {/* three candidate goals */}
      {[
        { c: 7, r: 0, label: L.goalA, delay: 0.5 },
        { c: 6, r: 4, label: L.goalB, delay: 0.75 },
        { c: 3, r: 0, label: L.goalC, delay: 1.0 },
      ].map((g, i) => (
        <motion.g key={i} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: g.delay, ...EASE }} style={{ transformOrigin: `${px(g.c)}px ${py(g.r)}px` }}>
          <circle cx={px(g.c)} cy={py(g.r)} r={13} fill="none" stroke={AMBER} strokeWidth={2.2} strokeDasharray="4 3" />
          <circle cx={px(g.c)} cy={py(g.r)} r={5} fill={AMBER} />
          <Lbl x={px(g.c)} y={py(g.r) - 24} size={10.5} fill={AMBER}>
            {g.label}
          </Lbl>
        </motion.g>
      ))}
      <Chip x={480} y={498} label={L.s1Question} color={ACC} fontSize={11.5} h={26} w={240} />
    </motion.g>
  );
}

/* ---------- Step 2: the deliberative mind ---------- */

function StepDeliberative({ labels: L }: { labels: RbCognitionLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>
      <GridWorld lit={BFS} litColor={CYAN} showRobot />
      <Note x={120} y={196} w={118} title={L.bfsChip} lines={[L.s2Note]} color={CYAN} />
      <Chip x={780} y={170} label={`${BFS.length} ${L.cellsUnit}`} color={CYAN} fontSize={11} h={26} w={120} />
    </motion.g>
  );
}

/* ---------- Step 3: A* aims the search ---------- */

function StepAStar({ labels: L }: { labels: RbCognitionLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>
      <GridWorld lit={ASTAR.order} litColor={GREEN} path={ASTAR.path} />
      {/* the heuristic beacon line — start to goal */}
      <motion.line
        x1={px(START.c)}
        y1={py(START.r)}
        x2={px(GOAL.c)}
        y2={py(GOAL.r)}
        stroke={AMBER}
        strokeWidth={1.8}
        strokeDasharray="5 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      />
      <Lbl x={170} y={240} size={10.5} fill={AMBER}>
        {L.heuristic}
      </Lbl>
      <Note x={118} y={280} w={120} title={L.astarChip} lines={[L.s3Note]} color={GREEN} />
      <Chip x={782} y={170} label={`${ASTAR.order.length} ${L.cellsUnit}`} color={GREEN} fontSize={11} h={26} w={110} />
    </motion.g>
  );
}

/* ---------- Step 4: safety reflexes ---------- */

function StepReflexes({ labels: L }: { labels: RbCognitionLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the corridor scene (top) */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={150} width={680} height={160} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <line x1={170} y1={250} x2={790} y2={250} stroke="var(--ink-3)" strokeWidth={2} />
        {/* the robot advancing */}
        <motion.g initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}>
          <rect x={300} y={226} width={44} height={24} rx={7} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={314} cy={252} r={6.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
          <circle cx={332} cy={252} r={6.5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.5} />
        </motion.g>
        {/* the fallen crate — appears mid-step */}
        <motion.g initial={{ opacity: 0, y: -18, rotate: -14 }} animate={{ opacity: 1, y: 0, rotate: 8 }} transition={{ delay: 1.1, duration: 0.3 }} style={{ transformOrigin: "450px 236px" }}>
          <rect x={424} y={222} width={44} height={30} rx={4} fill="var(--panel)" stroke={DANGER} strokeWidth={2} />
          <line x1={424} y1={237} x2={468} y2={237} stroke={DANGER} strokeWidth={1.2} opacity={0.6} />
        </motion.g>
        <Cross x={496} y={200} size={18} />
        <Lbl x={600} y={196} size={11} fill={DANGER}>
          {L.s4Stop}
        </Lbl>
      </motion.g>

      {/* the two layers (bottom) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        {/* deliberative layer — slow, bypassed */}
        <rect x={160} y={360} width={300} height={100} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={310} y={392} size={12.5} weight={700} fill={VIOLET}>
          {L.planner}
        </Lbl>
        <Lbl x={310} y={420} size={10.5} fill="var(--ink-2)">
          {L.slowChip}
        </Lbl>
        <path d="M 310 434 L 310 448" stroke={VIOLET} strokeWidth={1.6} strokeDasharray="3 4" />
        {/* reactive layer — fast, fires */}
        <rect x={520} y={360} width={300} height={100} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2.4} />
        <Lbl x={670} y={392} size={12.5} weight={700} fill={DANGER}>
          {L.reactive}
        </Lbl>
        <Lbl x={670} y={420} size={10.5} fill="var(--ink-2)">
          {L.fastChip}
        </Lbl>
        {/* the reflex arrow cutting across */}
        <motion.path
          d="M 470 240 C 560 300 620 320 664 356"
          fill="none"
          stroke={DANGER}
          strokeWidth={2.6}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.3, duration: 0.5 }}
        />
        <motion.path d="M 672 366 L 654 358 L 664 346 Z" fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.75, duration: 0.2 }} />
        {/* the slow arrow — stopped */}
        <path d="M 380 240 C 380 290 340 320 322 356" fill="none" stroke={VIOLET} strokeWidth={1.8} strokeDasharray="4 6" opacity={0.5} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the behavior tree ---------- */

function StepTree({ labels: L }: { labels: RbCognitionLabels }) {
  /* root (480,190) → sequence pill (280,271) + selector pill (640,271)
     sequence children at x-centers 215 / 353 / 491, fallback child at 640 */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* root */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <circle cx={480} cy={186} r={22} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <text x={480} y={187} className="svg-lbl" fontSize={11} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
          {L.root}
        </text>
      </motion.g>

      {/* edges from root to the two pills */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.5 }}>
        <path d="M 480 208 L 480 240 L 280 240 L 280 258" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} />
        <path d="M 480 208 L 480 240 L 640 240 L 640 258" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} />
      </motion.g>

      {/* the sequence pill */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.4 }}>
        <rect x={220} y={258} width={120} height={26} rx={13} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <text x={280} y={271} className="svg-lbl" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          {L.sequence}
        </text>
      </motion.g>
      {/* the selector pill */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05, duration: 0.4 }}>
        <rect x={580} y={258} width={120} height={26} rx={13} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <text x={640} y={271} className="svg-lbl" fontSize={11} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
          {L.selector}
        </text>
      </motion.g>

      {/* sequence children — the tick flows left to right */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.5 }}>
        <line x1={215} y1={296} x2={491} y2={296} stroke="var(--ink-3)" strokeWidth={1.6} />
        {[215, 353, 491].map((x) => (
          <line key={x} x1={x} y1={296} x2={x} y2={306} stroke="var(--ink-3)" strokeWidth={1.6} />
        ))}
        {[
          { cx: 215, title: L.condClear, sub: L.condition, c: AMBER },
          { cx: 353, title: L.actPlan, sub: L.action, c: GREEN },
          { cx: 491, title: L.actGo, sub: L.action, c: GREEN },
        ].map((n, i) => (
          <motion.g key={n.cx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 + i * 0.18, ...EASE }}>
            <rect x={n.cx - 65} y={306} width={130} height={64} rx={10} fill="var(--card)" stroke={n.c} strokeWidth={2} />
            <text x={n.cx} y={330} className="svg-lbl" fontSize={10.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={n.c}>
              {n.title}
            </text>
            <text x={n.cx} y={350} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
              {n.sub}
            </text>
          </motion.g>
        ))}
      </motion.g>

      {/* the fallback child */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
        <line x1={640} y1={284} x2={640} y2={306} stroke="var(--ink-3)" strokeWidth={1.6} />
        <rect x={575} y={306} width={130} height={64} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <text x={640} y={330} className="svg-lbl" fontSize={10.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
          {L.actStop}
        </text>
        <text x={640} y={350} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          {L.action}
        </text>
      </motion.g>

      {/* the failure path — condition fails → fallback fires */}
      <motion.path
        d="M 215 374 C 215 430 560 432 640 372"
        fill="none"
        stroke={DANGER}
        strokeWidth={1.8}
        strokeDasharray="5 5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      />
      <Lbl x={428} y={446} size={10.5} fill={DANGER}>
        {L.onFail}
      </Lbl>
    </motion.g>
  );
}
