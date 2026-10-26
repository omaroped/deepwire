"use client";

/* ============================================================
   Py-sets guided scene (960×540) — DWG PY-09 · SETS
   The through-line: a set is a hash-gated pool where every
   element gets at most one seat — and membership is instant.
   1. duplicates dissolve — 3, 7, 3, 9 walk to the gate; the
      second 3 dissolves in a ghost fade + scale-down while the
      survivors pass; the set settles on {3, 7, 9}
   2. add()/discard() — the add(5) chip flies in and the empty
      slot glows green and fills; discard(7) dims and empties
      the 7 slot; the len readout ticks 4 → 3
   3. union — both venn circles draw themselves (pathLength),
      the | chip drops between, the union region floods with
      tint and the member dots pop in (0.25 stagger)
   4. intersection — the shared lens ignites amber while its two
      true arcs draw themselves; 3 lights up, everything else dims
   5. the speed race (deterministic stepT choreography): the set
      dot TELEPORTS one beat through the hash gate (Aura) while
      the list scanner sweeps five cells linearly; verdict chips
      land under both tracks
   Phone (D14-py): below 640 px the authored-at-phone layout
   (py-sets-scene-mobile, 390×680, ≥16 u) serves the same 5 steps.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PySetsLabels } from "./py-sets-labels";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, VENN, ValueDot, EmptySlot, Pop, Fade, ChipPop, MarkPop, ScanCell } from "./py-sets-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PySetsMobileScene } from "./py-sets-scene-mobile";

export function PySetsScene({ step, stepT = 0, labels }: GuidedSceneProps<PySetsLabels>) {
  const L = labels;
  /* D14-py phone (390): the 960×540 stage scaled its labels to
     ~4.6 px below 640 px (the P1 reject) — hand off to the mobile
     scene. SSR-safe (D4l): server + first render stay desktop. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PySetsMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepDissolve labels={L} /> : null}
      {step === 1 ? <StepAddDiscard labels={L} /> : null}
      {step === 2 ? <StepUnion labels={L} /> : null}
      {step === 3 ? <StepIntersection labels={L} /> : null}
      {step === 4 ? <StepRace labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: duplicates dissolve at the gate ---------- */

/* [value, start x, lane mid x, slot x, slot y, delay, isDuplicate] */
const WALKERS: Array<[string, number, number, number, number, number, boolean]> = [
  ["3", 140, 560, 698, 272, 0.3, false],
  ["7", 215, 585, 795, 272, 0.55, false],
  ["3", 290, 590, 640, 310, 0.8, true],
  ["9", 365, 640, 746, 340, 1.05, false],
];
const GATE_X = 640; /* the ellipse's left rim — the gate mouth */

function StepDissolve({ labels: L }: { labels: PySetsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>
      <Lbl x={255} y={258} size={12.5} fill="var(--ink-2)">{L.walkIn}</Lbl>

      {/* the set body draws itself; the my_set tag drops onto it */}
      <motion.ellipse cx={760} cy={310} rx={115} ry={88} fill="var(--card)" stroke={ACC} strokeWidth={2.4}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.15, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.75, duration: 0.3 } }} />
      <Fade delay={0.5} y={-6}>
        <Chip x={760} y={200} label="my_set" color={ACC} fontSize={12} h={26} />
      </Fade>

      {/* the four values walk the lane; the duplicate dissolves at the gate */}
      {WALKERS.map(([n, x0, mid, sx, sy, d, dup], i) => (
        <motion.g key={i} initial={{ opacity: 0, x: x0, y: 310 }}
          animate={dup ? { opacity: [0, 1, 1, 0], scale: [1, 1, 1, 0.45], x: [x0, mid, GATE_X, GATE_X], y: [310, 310, 310, 310] } : { opacity: [0, 1, 1], x: [x0, mid, sx], y: [310, 310, sy] }}
          transition={dup ? { delay: d, duration: 2.0, times: [0, 0.5, 0.71, 1], ease: "linear" } : { delay: d, duration: 1.5, times: [0, 0.5, 1], ease: "linear", opacity: { delay: d, duration: 1.5, times: [0, 0.07, 1] } }}>
          <ValueDot n={n} color={dup ? DANGER : CYAN} />
        </motion.g>
      ))}

      {/* landing ticks where each survivor parks */}
      {[0, 1, 3].map((i) => (
        <motion.circle key={i} cx={WALKERS[i][3]} cy={WALKERS[i][4]} r={20} fill="none" stroke={GREEN} strokeWidth={2}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0] }} transition={{ delay: WALKERS[i][5] + 1.5, duration: 0.45, times: [0, 0.4, 1] }} />
      ))}

      {/* the duplicate's ghost — appears as the solid copy dissolves */}
      <motion.circle cx={GATE_X} cy={310} r={16} fill="none" stroke={DANGER} strokeWidth={1.6} strokeDasharray="4 4"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.85, 0] }} transition={{ delay: 0.8, duration: 2.0, times: [0, 0.66, 0.78, 1] }} />
      <Fade delay={1.7} y={-6}>
        <Lbl x={575} y={248} size={12} fill={DANGER}>{L.secondCopy}</Lbl>
      </Fade>
      <ChipPop x={545} y={392} delay={1.9} label={L.duplicatesDissolve} color={DANGER} />

      {/* the settled set — {3, 7, 9} */}
      <Fade delay={3.0} y={8}>
        {/* the D15 shared panel — the settled binding line */}
        <PyCodePanel x={645} y={430} w={240} active={0} lines={[[["my_set = {3, 7, 9}", "var(--stage-ink)"]]]} />
        {/* the §8 variables table — the set is born deduped. Kept in
            the bottom-left clear zone: the verdict chip stamps at
            (480, 476) and would land on a table at the panel's foot. */}
        <PyVarsTable x={60} y={424} w={200} title={L.varsTitle}
          rows={[{ name: "my_set", value: "{3, 7, 9}" }]} />
      </Fade>
      <MarkPop x={856} y={200} delay={3.2} />
      <ChipPop x={480} y={476} delay={3.4} label={L.uniqueVerdict} color={GREEN} h={28} />
    </motion.g>
  );
}

/* ---------- Step 2: add() fills, discard() empties ---------- */

const FLY_ADD: Array<[number, number]> = [[740, 300], [620, 336], [520, 340], [446, 340]];
const FLY_DIS: Array<[number, number]> = [[770, 430], [640, 392], [540, 320], [438, 268]];

function StepAddDiscard({ labels: L }: { labels: PySetsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the pool + its seated members + the empty slot awaiting add(5) */}
      <Fade delay={0.2} y={12}>
        <ellipse cx={390} cy={300} rx={150} ry={95} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <Chip x={320} y={182} label="my_set" color={ACC} fontSize={12} h={26} />
        <ValueDot n="3" color={CYAN} x={322} y={262} r={19} />
        <ValueDot n="9" color={CYAN} x={322} y={340} r={19} />
        <g transform="translate(430 340)"><EmptySlot /></g>
      </Fade>

      {/* the 7 sits until discard(7) lands — then it dims and empties */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.22] }} transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1] }}>
        <g transform="translate(430 262)"><EmptySlot /><ValueDot n="" color={CYAN} r={19} /></g>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 6 }} animate={{ opacity: [0, 1, 1, 0], y: [6, 0, 0, -18] }} transition={{ delay: 0.2, duration: 3.9, times: [0, 0.05, 0.897, 1], ease: "linear" }}>
        <Lbl x={430} y={263} size={14} weight={700} anchor="middle" fill={CYAN}>7</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.75, duration: 0.35 }}>
        <g transform="translate(430 262)"><EmptySlot /></g>
      </motion.g>

      {/* the empty slot glows green while add(5) is inbound */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55, 0.9] }} transition={{ delay: 0.85, duration: 1.1, times: [0, 0.3, 0.6, 1] }}>
        <Aura x={430} y={340} r={34} color={GREEN} pulse={false} />
      </motion.g>

      {/* add(5) flies in; the 5 stamps into the glowing slot */}
      <motion.g initial={{ opacity: 0, x: FLY_ADD[0][0], y: FLY_ADD[0][1] }}
        animate={{ opacity: [0, 1, 1, 0], x: FLY_ADD.map((p) => p[0]), y: FLY_ADD.map((p) => p[1]) }}
        transition={{ delay: 0.85, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear", opacity: { delay: 0.85, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
        <Chip x={0} y={0} label="add(5)" color={GREEN} fontSize={12} h={26} glow />
      </motion.g>
      <Pop x={430} y={340} delay={1.95}>
        <ValueDot n="5" color={GREEN} x={430} y={340} r={19} glow="dw-glow-green" />
      </Pop>
      <motion.circle cx={430} cy={340} r={22} fill="none" stroke={GREEN} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0] }} transition={{ delay: 1.95, duration: 0.5, times: [0, 0.35, 1] }} />
      <MarkPop x={494} y={340} delay={2.2} size={16} />

      {/* discard(7) flies to the 7 slot */}
      <motion.g initial={{ opacity: 0, x: FLY_DIS[0][0], y: FLY_DIS[0][1] }}
        animate={{ opacity: [0, 1, 1, 0], x: FLY_DIS.map((p) => p[0]), y: FLY_DIS.map((p) => p[1]) }}
        transition={{ delay: 2.5, duration: 1.1, times: [0, 0.35, 0.7, 1], ease: "linear", opacity: { delay: 2.5, duration: 1.1, times: [0, 0.08, 0.82, 1] } }}>
        <Chip x={0} y={0} label="discard(7)" color={DANGER} fontSize={12} h={26} />
      </motion.g>

      {/* readouts: the len row ticks 4 → 3; membership note; captions */}
      <Fade delay={0.6} y={8}>
        {/* the D15 shared panel — the len readout row crossfades
            4 → 3 as the duplicate dissolves (ReactNode row) */}
        <PyCodePanel x={150} y={430} w={230} lines={[
          <g key="len-row">
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0, duration: 4.0, times: [0, 0.075, 0.85, 0.9] }}>
              <text className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">{`len(my_set) = 4`}</text>
            </motion.g>
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1] }} transition={{ delay: 0, duration: 4.0, times: [0, 0.9, 0.96] }}>
              <text className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">{`len(my_set) = 3`}</text>
            </motion.g>
          </g>,
        ]} />
      </Fade>
      <Fade delay={0.45} y={-6}>
        <Note x={630} y={150} w={270} title={L.memberChip} lines={["5 in my_set → True", "7 in my_set → False"]} color={ACC} />
      </Fade>
      <Fade delay={0.9} y={-6}>
        <Lbl x={450} y={408} size={12} fill="var(--ink-2)">{L.slotGlows}</Lbl>
      </Fade>
      <Fade delay={2.3} y={-6}>
        <Lbl x={500} y={190} size={12} fill="var(--ink-2)">{L.emptiesQuiet}</Lbl>
      </Fade>
      <ChipPop x={480} y={476} delay={3.8} label={L.safeDelete} color={GREEN} h={28} />
    </motion.g>
  );
}

/* ---------- Step 3: union — everything pours into one pool ---------- */

function StepUnion({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, by, r } = VENN;
  const members: Array<[string, number, number, string, number]> = [
    ["1", 352, 252, CYAN, 2.05], ["2", 338, 332, CYAN, 2.3], ["3", 480, 300, GREEN, 2.55],
    ["4", 622, 252, VIOLET, 2.8], ["5", 636, 332, VIOLET, 3.05],
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* both circles draw themselves */}
      <motion.circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.7, ease: "linear" }} />
      <motion.circle cx={bx} cy={by} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55, duration: 0.7, ease: "linear" }} />

      {/* the union flood — tint ramps over both pools */}
      <motion.circle cx={ax} cy={ay} r={r} fill={CYAN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.35, duration: 1.1, times: [0, 0.55, 1] }} />
      <motion.circle cx={bx} cy={by} r={r} fill={VIOLET}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.13] }} transition={{ delay: 1.6, duration: 1.1, times: [0, 0.55, 1] }} />

      {/* the | operator chip drops between the circles */}
      <motion.g initial={{ opacity: 0, y: 142 }} animate={{ opacity: [0, 1, 1], y: [142, 196, 190] }}
        transition={{ delay: 1.15, duration: 0.55, times: [0, 0.75, 1], ease: CURVE.standard, opacity: { delay: 1.15, duration: 0.2 } }}>
        <Chip x={480} y={0} label={L.unionChip} color={AMBER} fontSize={12} h={28} glow />
      </motion.g>

      {/* member dots pop into the union (0.25 stagger) + set tags */}
      {members.map(([n, x, y, c, d]) => (
        <Pop key={n} x={x} y={y} delay={d}>
          <ValueDot n={n} color={c} x={x} y={y} glow={n === "3" ? "dw-glow-green" : undefined} />
        </Pop>
      ))}
      <Fade delay={1.9} y={-6}>
        <Lbl x={352} y={214} size={13} weight={700} fill={CYAN}>s1</Lbl>
        <Lbl x={622} y={214} size={13} weight={700} fill={VIOLET}>s2</Lbl>
      </Fade>
      <Fade delay={1.5} y={-6}>
        <Lbl x={662} y={166} size={12} fill="var(--ink-2)">{L.bothCircles}</Lbl>
      </Fade>
      <Fade delay={1.9} y={-6}>
        <Lbl x={300} y={166} size={12} fill="var(--ink-2)">{L.unionFlood}</Lbl>
      </Fade>

      {/* the union readout */}
      <Fade delay={3.3} y={8}>
        {/* the D15 shared panel — the union row runs */}
        <PyCodePanel x={300} y={447} w={380} active={0} lines={[
          [["s1", CYAN], [" | ", AMBER], ["s2", VIOLET], [" = {1, 2, 3, 4, 5}", "var(--ink-2)"]],
        ]} />
      </Fade>
      <MarkPop x={706} y={461} delay={3.5} size={18} />
    </motion.g>
  );
}

/* ---------- Step 4: intersection — only the shared lens burns ---------- */

function StepIntersection({ labels: L }: { labels: PySetsLabels }) {
  const { ax, ay, bx, by, r, lx, lh } = VENN;
  const lens = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 1 ${lx} ${ay + lh}`;
  const lensBack = `M ${lx} ${ay - lh} A ${r} ${r} 0 0 0 ${lx} ${ay + lh}`;
  const lensFill = `${lens} A ${r} ${r} 0 0 1 ${lx} ${ay - lh} Z`;
  const others: Array<[string, number, number, string]> = [
    ["1", 352, 252, CYAN], ["2", 338, 332, CYAN], ["4", 622, 252, VIOLET], ["5", 636, 332, VIOLET],
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
        <circle cx={ax} cy={ay} r={r} fill="none" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={bx} cy={by} r={r} fill="none" stroke={VIOLET} strokeWidth={2.2} />
      </motion.g>

      {/* the lens ignites amber; its two true arcs draw themselves */}
      <motion.path d={lensFill} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} transition={{ delay: 1.1, duration: 0.7 }} />
      <motion.path d={lens} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.55, ease: "linear" }} />
      <motion.path d={lensBack} fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.25, duration: 0.55, ease: "linear" }} />

      {/* the & operator chip drops */}
      <motion.g initial={{ opacity: 0, y: 142 }} animate={{ opacity: [0, 1, 1], y: [142, 196, 190] }}
        transition={{ delay: 1.15, duration: 0.55, times: [0, 0.75, 1], ease: CURVE.standard, opacity: { delay: 1.15, duration: 0.2 } }}>
        <Chip x={480} y={0} label={L.intersectionChip} color={AMBER} fontSize={12} h={28} glow />
      </motion.g>

      {/* 3 emerges as the shared element and lights up amber */}
      <motion.circle cx={480} cy={300} r={17} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ delay: 0.45, duration: 1.9, times: [0, 0.08, 0.72, 0.82] }} />
      <Pop x={480} y={300} delay={1.85}>
        <ValueDot n="3" color={AMBER} x={480} y={300} r={17} glow="dw-glow-amber" />
      </Pop>
      {/* everything non-shared dims away */}
      {others.map(([n, x, y, c]) => (
        <motion.g key={n} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.28] }} transition={{ delay: 0.5, duration: 2.0, times: [0, 0.07, 0.7, 1] }}>
          <ValueDot n={n} color={c} x={x} y={y} />
        </motion.g>
      ))}
      <Fade delay={0.9} y={-6}>
        <Lbl x={352} y={214} size={13} weight={700} fill={CYAN}>s1</Lbl>
        <Lbl x={622} y={214} size={13} weight={700} fill={VIOLET}>s2</Lbl>
      </Fade>
      <Fade delay={1.6} y={-6}>
        <Lbl x={300} y={166} size={12} fill="var(--ink-2)">{L.sharedOnly}</Lbl>
      </Fade>
      <Fade delay={2.1} y={-6}>
        <Lbl x={662} y={166} size={12} fill="var(--ink-2)">{L.dimsOut}</Lbl>
      </Fade>

      {/* the intersection readout */}
      <Fade delay={2.6} y={8}>
        {/* the D15 shared panel — the intersection row runs */}
        <PyCodePanel x={300} y={447} w={380} active={0} lines={[
          [["s1", CYAN], [" & ", AMBER], ["s2", VIOLET], [" = {3}", "var(--ink-2)"]],
        ]} />
      </Fade>
      <MarkPop x={706} y={461} delay={2.8} size={18} />
    </motion.g>
  );
}

/* ---------- Step 5: the speed race (deterministic stepT choreography) ----------
   Every frame is a pure function of stepT: the set dot teleports in one
   beat through the hash gate while the list scanner sweeps five cells
   linearly. Verdict chips land under both tracks; the set wins by seconds. */

const RACE = { t0: 0.18, t1: 0.26, sweep0: 0.12, sweep1: 0.92, cells: [351, 439, 527, 615, 703] };
const CELL_VALS = ["12", "9", "3", "7", "5"];

function StepRace({ labels: L, stepT }: { labels: PySetsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const { t0, t1, sweep0, sweep1, cells } = RACE;
  /* set track: one-beat teleport */
  const jumped = u >= t1;
  const dotOp = u >= t0 && u < t1 ? 0 : 1;
  const landOp = jumped ? clamp01((u - t1) / 0.08) : 0;
  const flashOp = landOp * (1 - landOp) * 4 * 0.25;
  const trueOp = clamp01((u - 0.34) / 0.08);
  const setVerdict = clamp01((u - 0.5) / 0.1);
  /* list track: the linear scan */
  const su = clamp01((u - sweep0) / (sweep1 - sweep0));
  const scanX = 290 + su * (cells[4] - 290);
  const scanOp = u > 0.94 ? clamp01((0.99 - u) / 0.05) : 1;
  const found = scanX >= cells[4] - 6;
  const listVerdict = clamp01((u - 0.96) / 0.04);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* top track: the set — one teleport through the hash gate */}
      <Fade delay={0.15} y={10}>
        <rect x={120} y={122} width={720} height={128} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={152} y={150} size={13} weight={700} anchor="start" fill={GREEN}>set</Lbl>
        <Chip x={216} y={200} label="5 in my_set" color={GREEN} fontSize={12} h={24} />
        <rect x={330} y={170} width={84} height={60} rx={12} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={372} y={201} size={12.5} weight={700} anchor="middle" fill={AMBER}>hash</Lbl>
        <rect x={612} y={178} width={56} height={44} rx={9} fill={GREEN} opacity={0.1} stroke={GREEN} strokeWidth={1.6} />
        <Lbl x={640} y={201} size={14} weight={800} anchor="middle" fill={GREEN}>5</Lbl>
      </Fade>
      {jumped ? <g opacity={landOp}><Aura x={585} y={200} r={34} color={GREEN} pulse={false} /></g> : null}
      <circle cx={jumped ? 585 : 290} cy={200} r={8} fill={GREEN} opacity={dotOp} className="dw-glow-python" />
      <rect x={612} y={178} width={56} height={44} rx={9} fill={GREEN} opacity={flashOp} />
      <g opacity={trueOp}>
        <Chip x={742} y={200} label="True" color={GREEN} fontSize={12} h={24} />
      </g>
      <g opacity={setVerdict}>
        <Chip x={240} y={274} label={L.inO1} color={GREEN} fontSize={12} h={26} />
        <Check x={322} y={274} size={16} color={GREEN} />
      </g>
      <Lbl x={450} y={274} size={12} fill="var(--ink-2)" opacity={clamp01((u - 0.56) / 0.1)}>{L.instantJump}</Lbl>

      {/* bottom track: the list — five cells scanned one by one */}
      <Fade delay={0.35} y={10}>
        <rect x={120} y={300} width={720} height={124} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={152} y={328} size={13} weight={700} anchor="start" fill={DANGER}>list</Lbl>
        <Chip x={216} y={378} label="5 in my_list" color={DANGER} fontSize={12} h={24} />
        <line x1={282} y1={340} x2={712} y2={340} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="3 5" opacity={0.6} />
        {CELL_VALS.map((v, i) => (
          <ScanCell key={i} x={cells[i]} v={v} passed={scanX >= cells[i] - 6} found={i === 4 && found} />
        ))}
      </Fade>
      <circle cx={scanX} cy={340} r={8} fill={DANGER} opacity={scanOp} />
      <g opacity={listVerdict}>
        <Chip x={250} y={446} label={L.scanAll} color={DANGER} fontSize={12} h={26} />
        <Cross x={408} y={446} size={16} color={DANGER} />
      </g>

      <Fade delay={0.55} y={8}>
        <Lbl x={480} y={480} size={13} weight={700} fill={GREEN}>{L.raceResult}: {L.hashTable}</Lbl>
      </Fade>
    </motion.g>
  );
}
