"use client";

/* ============================================================
   M69 — py-sets guided scene (960×540)
   1. duplicates dissolve — {3, 7, 3, 9} → {3, 7, 9}
   2. add() & discard() — slots glow on insert, dim on remove
   3. union with | — venn merge
   4. intersection with & — the shared lens glows
   5. the speed secret — the in-race: set jumps vs list scans
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PySetsLabels } from "./py-sets-labels";
import { PY_SETS_SCENE_X1 } from "./py-sets-scene-texts";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function PySetsScene({ step, labels }: GuidedSceneProps<PySetsLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG PY-09 · SETS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepDissolve labels={L} /> : null}
      {step === 1 ? <StepAddDiscard labels={L} /> : null}
      {step === 2 ? <StepUnion labels={L} /> : null}
      {step === 3 ? <StepIntersection labels={L} /> : null}
      {step === 4 ? <StepRace labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: duplicates dissolve ---------- */

function StepDissolve({ labels: L }: { labels: PySetsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the incoming elements */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        {[3, 7, 3, 9].map((n, i) => {
          const dup = i === 2;
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: -14 }}
              animate={dup ? { opacity: [0, 1, 0.15], y: [-14, 0, 26] } : { opacity: 1, y: 0 }}
              transition={dup ? { delay: 0.9 + i * 0.25, duration: 1.2, times: [0, 0.35, 1] } : { delay: 0.5 + i * 0.25, ...EASE }}
            >
              <circle cx={300 + i * 90} cy={210} r={20} fill={dup ? DANGER : "var(--card)"} opacity={dup ? 0.25 : 1} />
              <circle cx={300 + i * 90} cy={210} r={20} fill="none" stroke={dup ? DANGER : CYAN} strokeWidth={1.8} />
              <Lbl x={300 + i * 90} y={211} size={13} weight={700} anchor="middle" fill={dup ? DANGER : CYAN}>
                {n}
              
            </Lbl>
            </motion.g>
          );
        })}
        {/* the dissolve marker on the duplicate */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.4 }}>
          <line x1={480} y1={194} x2={500} y2={226} stroke={DANGER} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={500} y1={194} x2={480} y2={226} stroke={DANGER} strokeWidth={2.2} strokeLinecap="round" />
          <Lbl x={490} y={248} size={12} fill={DANGER}>
            {L.secondCopy}
          </Lbl>
        </motion.g>
      </motion.g>

      {/* the arrow into the set */}
      <motion.path d="M 480 288 L 480 316" stroke={ACC} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.4 }} />

      {/* the resulting set — unique elements only */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <ellipse cx={480} cy={390} rx={170} ry={72} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <Lbl x={480} y={344} size={11} fill="var(--ink-2)">
          {`{3, 7, 9}`}
        </Lbl>
        {[3, 7, 9].map((n, i) => (
          <motion.g key={n} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5 + i * 0.2, ...EASE }} style={{ transformOrigin: `${414 + i * 66}px 396px` }}>
            <circle cx={414 + i * 66} cy={396} r={19} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
            <Lbl x={414 + i * 66} y={397} size={13} weight={700} anchor="middle" fill={CYAN}>
              {n}
            
            </Lbl>
          </motion.g>
        ))}
      </motion.g>

      <Chip x={790} y={210} label={L.duplicatesDissolve} color={DANGER} fontSize={12} h={25} w={170} />
    </motion.g>
  );
}

/* ---------- Step 2: add() & discard() ---------- */

function StepAddDiscard({ labels: L }: { labels: PySetsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the set circle */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <ellipse cx={430} cy={320} rx={180} ry={100} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        {[3, 7].map((n, i) => (
          <g key={n}>
            <circle cx={360 + i * 72} cy={320} r={19} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
            <Lbl x={360 + i * 72} y={321} size={13} weight={700} anchor="middle" fill={CYAN}>
              {n}
            
            </Lbl>
          </g>
        ))}
        {/* the newly added 5 — glowing */}
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.0, ...EASE }} style={{ transformOrigin: "576px 320px" }}>
          <circle cx={576} cy={320} r={19} fill={GREEN} opacity={0.2} />
          <circle cx={576} cy={320} r={19} fill="none" stroke={GREEN} strokeWidth={2.2} />
          <Lbl x={576} y={321} size={13} weight={700} anchor="middle" fill={GREEN}>
            5
          
            </Lbl>
        </motion.g>
      </motion.g>

      {/* add() command */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <Chip x={200} y={200} label="add(5)" color={GREEN} fontSize={11.5} h={27} w={120} />
        <path d="M 262 214 C 320 244 480 272 560 300" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="5 4" />
      </motion.g>

      {/* discard() command */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <Chip x={700} y={450} label="discard(9)" color={DANGER} fontSize={11.5} h={27} w={140} />
        <path d="M 636 436 C 580 420 540 380 512 344" fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="5 4" />
        {/* the 9 — present from the start, dims away when discard fires */}
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0.18] }} transition={{ delay: 0.3, duration: 2.4, times: [0, 0.72, 1] }}>
          <circle cx={504} cy={320} r={19} fill="var(--panel)" stroke={DANGER} strokeWidth={1.8} />
          <Lbl x={504} y={321} size={13} weight={700} anchor="middle" fill={DANGER}>
            9
          
            </Lbl>
        </motion.g>
      </motion.g>

      <Note x={150} y={430} w={190} title={L.memberChip} lines={["5 in s → True", "9 in s → False"]} color={ACC} />
    </motion.g>
  );
}

/* ---------- Step 3: union with | ---------- */

function StepUnion({ labels: L }: { labels: PySetsLabels }) {
  /* two venn circles merging — centers 136 apart so the pair genuinely
     overlaps (each circle crosses the other's rim by ~38% of r=110);
     a disjoint pair would draw a union of two islands, not a venn merge */
  const A = { x: 412, y: 330 };
  const B = { x: 548, y: 330 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* set A */}
      <motion.g initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <circle cx={A.x} cy={A.y} r={110} fill={CYAN} opacity={0.1} />
        <circle cx={A.x} cy={A.y} r={110} fill="none" stroke={CYAN} strokeWidth={2.2} />
        {[1, 2].map((n, i) => (
          <g key={n}>
            <circle cx={A.x - 34 + i * 40} cy={A.y - 30} r={16} fill="var(--card)" stroke={CYAN} strokeWidth={1.6} />
            <Lbl x={A.x - 34 + i * 40} y={A.y - 29} size={12} weight={700} anchor="middle" fill={CYAN}>
              {n}
            
            </Lbl>
          </g>
        ))}
        <circle cx={A.x - 14} cy={A.y + 34} r={16} fill="var(--card)" stroke={CYAN} strokeWidth={1.6} />
        <Lbl x={A.x - 14} y={A.y + 35} size={12} weight={700} anchor="middle" fill={CYAN}>
          3
        
            </Lbl>
        <Lbl x={A.x - 78} y={A.y - 90} size={11} fill={CYAN}>
          s1
        </Lbl>
      </motion.g>

      {/* set B */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <circle cx={B.x} cy={B.y} r={110} fill={VIOLET} opacity={0.1} />
        <circle cx={B.x} cy={B.y} r={110} fill="none" stroke={VIOLET} strokeWidth={2.2} />
        {[3, 4].map((n, i) => (
          <g key={n}>
            <circle cx={B.x - 6 + i * 40} cy={B.y - 30} r={16} fill="var(--card)" stroke={VIOLET} strokeWidth={1.6} />
            <Lbl x={B.x - 6 + i * 40} y={B.y - 29} size={12} weight={700} anchor="middle" fill={VIOLET}>
              {n}
            
            </Lbl>
          </g>
        ))}
        <circle cx={B.x + 34} cy={B.y + 34} r={16} fill="var(--card)" stroke={VIOLET} strokeWidth={1.6} />
        <Lbl x={B.x + 34} y={B.y + 35} size={12} weight={700} anchor="middle" fill={VIOLET}>
          5
        
            </Lbl>
        <Lbl x={B.x + 78} y={B.y - 90} size={11} fill={VIOLET}>
          s2
        </Lbl>
      </motion.g>

      {/* the union operator + result */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, ...EASE }}>
        <rect x={280} y={480} width={400} height={44} rx={10} fill="var(--panel)" />
        <Lbl x={480} y={503} size={13} anchor="start" fill="var(--stage-ink)">
          <tspan fill={CYAN}>s1</tspan>
          <tspan fill={AMBER}> | </tspan>
          <tspan fill={VIOLET}>s2</tspan>
          <tspan fill="var(--ink-2)"> = {`{1, 2, 3, 4, 5}`}</tspan>
        
            </Lbl>
      </motion.g>

      <Chip x={480} y={160} label={L.unionChip} color={AMBER} fontSize={12} h={28} w={130} />
      <Lbl x={480} y={196} size={12} fill="var(--ink-2)">
        {L.bothCircles}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: intersection with & ---------- */

function StepIntersection({ labels: L }: { labels: PySetsLabels }) {
  /* same truthful pair as StepUnion: r=110, centers 136 apart (< 2r) —
     the circles DO intersect. The lens is the real intersection region:
     its cusps sit at x=(A.x+B.x)/2, y=A.y ± √(r² − (d/2)²), and each
     lens edge is an arc OF one of the two circles (right edge = circle
     A's rim, left edge = circle B's rim) — no decorative fake lens. */
  const A = { x: 412, y: 330 };
  const B = { x: 548, y: 330 };
  const R = 110;
  const LENS_X = (A.x + B.x) / 2;
  const LENS_H = Math.sqrt(R * R - ((B.x - A.x) / 2) ** 2);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the two circles overlapping */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.5 }}>
        <circle cx={A.x} cy={A.y} r={R} fill="none" stroke={CYAN} strokeWidth={2.2} />
        <circle cx={B.x} cy={B.y} r={R} fill="none" stroke={VIOLET} strokeWidth={2.2} />
      </motion.g>
      {/* the lens — the shared region glowing (true intersection of A and B) */}
      <motion.path
        d={`M ${LENS_X} ${A.y - LENS_H} A ${R} ${R} 0 0 1 ${LENS_X} ${A.y + LENS_H} A ${R} ${R} 0 0 1 ${LENS_X} ${A.y - LENS_H} Z`}
        fill={GREEN}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.28 }}
        transition={{ delay: 0.9, duration: 0.7 }}
      />
      {/* lens edges = the rims themselves: right edge is circle A's arc, left edge circle B's */}
      <motion.path d={`M ${LENS_X} ${A.y - LENS_H} A ${R} ${R} 0 0 1 ${LENS_X} ${A.y + LENS_H}`} fill="none" stroke={GREEN} strokeWidth={2.4} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }} />
      <motion.path d={`M ${LENS_X} ${A.y - LENS_H} A ${R} ${R} 0 0 0 ${LENS_X} ${A.y + LENS_H}`} fill="none" stroke={GREEN} strokeWidth={2.4} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }} />

      {/* the shared element 3 in the lens */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.3, ...EASE }} style={{ transformOrigin: "480px 330px" }}>
        <circle cx={480} cy={330} r={18} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        <Lbl x={480} y={331} size={13} weight={700} anchor="middle" fill={GREEN}>
          3
        
            </Lbl>
      </motion.g>

      {/* non-shared elements fade */}
      {[
        { x: A.x - 40, y: A.y - 36, n: 1, c: CYAN },
        { x: A.x - 20, y: A.y + 40, n: 2, c: CYAN },
        { x: B.x + 40, y: B.y - 36, n: 4, c: VIOLET },
        { x: B.x + 20, y: B.y + 40, n: 5, c: VIOLET },
      ].map((e, i) => (
        <motion.g key={e.n} initial={{ opacity: 1 }} animate={{ opacity: 0.3 }} transition={{ delay: 1.3, duration: 0.6 }}>
          <circle cx={e.x} cy={e.y} r={16} fill="var(--card)" stroke={e.c} strokeWidth={1.6} />
          <Lbl x={e.x} y={e.y + 1} size={12} weight={700} anchor="middle" fill={e.c}>
            {e.n}
          
            </Lbl>
        </motion.g>
      ))}

      {/* the result */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, ...EASE }}>
        <rect x={280} y={480} width={400} height={44} rx={10} fill="var(--panel)" />
        <Lbl x={480} y={503} size={13} anchor="start" fill="var(--stage-ink)">
          <tspan fill={CYAN}>s1</tspan>
          <tspan fill={AMBER}> &amp; </tspan>
          <tspan fill={VIOLET}>s2</tspan>
          <tspan fill="var(--ink-2)"> = {`{3}`}</tspan>
        
            </Lbl>
      </motion.g>

      <Chip x={480} y={160} label={L.intersectionChip} color={GREEN} fontSize={12} h={28} w={150} />
      <Lbl x={480} y={196} size={12} fill="var(--ink-2)">
        {L.sharedOnly}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: the speed secret — the in-race ---------- */

function StepRace({ labels: L }: { labels: PySetsLabels }) {
  /* two lanes: list scan vs set jump */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the list lane (top) — scanning every cell */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={150} y={160} width={660} height={120} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={215} y={188} size={11} fill={DANGER}>
          list
        </Lbl>
        {/* the cells */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.rect key={i} x={250 + i * 44} y={204} width={36} height={32} rx={6} fill={DANGER} initial={{ opacity: 0.08 }} animate={{ opacity: [0.08, 0.35, 0.08] }} transition={{ duration: 0.5, delay: 0.7 + i * 0.22, repeat: 0 }} />
        ))}
        {/* the scanner dot */}
        <motion.circle r={7} fill={DANGER} className="dw-glow-accent" initial={{ x: 0, opacity: 0 }} animate={{ x: [0, 484], opacity: [0, 1, 1, 0] }} transition={{ delay: 0.7, duration: 2.6, times: [0, 0.1, 0.9, 1], ease: "linear" }} cx={268} cy={220} />
        <Lbl x={580} y={258} size={12} fill={DANGER}>
          {PY_SETS_SCENE_X1}</Lbl>
      </motion.g>

      {/* the set lane (bottom) — one jump */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={150} y={310} width={660} height={120} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={215} y={338} size={11} fill={GREEN}>
          set
        </Lbl>
        {/* the hash gate */}
        <rect x={250} y={330} width={70} height={56} rx={10} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
        <Lbl x={285} y={360} size={12} weight={700} anchor="middle" fill={AMBER}>
          hash
        
            </Lbl>
        {/* the one jump */}
        <motion.path d="M 328 358 C 400 358 480 358 560 358" fill="none" stroke={GREEN} strokeWidth={2.6} strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.7 }} />
        <motion.path d="M 574 358 L 558 350 L 558 366 Z" fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.85, duration: 0.2 }} />
        {/* the found slot */}
        <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.9, ...EASE }} style={{ transformOrigin: "620px 358px" }}>
          <rect x={590} y={336} width={60} height={44} rx={9} fill={GREEN} opacity={0.16} />
          <rect x={590} y={336} width={60} height={44} rx={9} fill="none" stroke={GREEN} strokeWidth={2} />
          <Lbl x={620} y={359} size={12} weight={800} anchor="middle" fill={GREEN}>
            5 ✓
          
            </Lbl>
        </motion.g>
        <Lbl x={660} y={400} size={12} fill={GREEN}>
          {L.inO1}
        </Lbl>
      </motion.g>

      {/* the race verdict */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.5 }}>
        <Check x={810} y={370} size={22} color={GREEN} />
        <Lbl x={480} y={462} size={12.5} fill={GREEN}>
          {L.raceResult}: {L.hashTable}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
