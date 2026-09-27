"use client";

/* ============================================================
   M70 — py-tuples guided scene (960×540)
   1. the tuple freezes — (10, 20, 30) sealed; mutation rejected
   2. read by index — t[0] works, t[0]=99 does not
   3. packing & unpacking — values line up onto names
   4. swapping in one line — a, b = b, a
   5. a tuple as dict key — hashable because immutable
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyTuplesLabels } from "./py-tuples-labels";
import { PY_TUPLES_SCENE_T1, PY_TUPLES_SCENE_T2, PY_TUPLES_SCENE_T3, PY_TUPLES_SCENE_T4, PY_TUPLES_SCENE_T5, PY_TUPLES_SCENE_T6, PY_TUPLES_SCENE_T7 } from "./py-tuples-scene-texts";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* a frozen tuple strip with an ice coating */
function FrozenTuple({ x, y, items, w = 90 }: { x: number; y: number; items: string[]; w?: number }) {
  const total = items.length * w;
  return (
    <g>
      {/* the parentheses walls */}
      <path d={`M ${x - 14} ${y - 40} C ${x - 26} ${y - 18} ${x - 26} ${y + 18} ${x - 14} ${y + 40}`} fill="none" stroke={ACC} strokeWidth={3.4} strokeLinecap="round" />
      <path d={`M ${x + total + 14} ${y - 40} C ${x + total + 26} ${y - 18} ${x + total + 26} ${y + 18} ${x + total + 14} ${y + 40}`} fill="none" stroke={ACC} strokeWidth={3.4} strokeLinecap="round" />
      {items.map((it, i) => (
        <g key={i}>
          <rect x={x + i * w} y={y - 26} width={w - 8} height={52} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
          <Lbl x={x + i * w + (w - 8) / 2} y={y + 1} size={15} weight={700} anchor="middle" fill="var(--ink-2)">
            {it}
          
            </Lbl>
          {/* the ice glaze */}
          <line x1={x + i * w + 4} y1={y - 20} x2={x + i * w + w - 16} y2={y - 20} stroke={CYAN} strokeWidth={1.6} opacity={0.6} />
        </g>
      ))}
    </g>
  );
}

export function PyTuplesScene({ step, labels }: GuidedSceneProps<PyTuplesLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG PY-10 · TUPLES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFreeze labels={L} /> : null}
      {step === 1 ? <StepRead labels={L} /> : null}
      {step === 2 ? <StepPack labels={L} /> : null}
      {step === 3 ? <StepSwap labels={L} /> : null}
      {step === 4 ? <StepKey labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the tuple freezes ---------- */

function StepFreeze({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={310} y={150} width={340} height={46} rx={10} fill="var(--panel)" />
        <Lbl x={336} y={174} size={14} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>t</tspan>
          <tspan fill="var(--ink-2)"> = (</tspan>
          <tspan fill={CYAN}>10, 20, 30</tspan>
          <tspan fill="var(--ink-2)">)</tspan>
        
            </Lbl>
      </motion.g>

      {/* the frozen tuple */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <FrozenTuple x={355} y={300} items={["10", "20", "30"]} />
        {/* snowflake ticks around it */}
        {[
          [330, 240],
          [610, 240],
          [330, 360],
          [610, 360],
        ].map(([sx, sy], i) => (
          <motion.g key={i} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 0.8, scale: 1 }} transition={{ delay: 1.0 + i * 0.12, ...EASE }} style={{ transformOrigin: `${sx}px ${sy}px` }}>
            <g stroke={CYAN} strokeWidth={1.4} strokeLinecap="round">
              <line x1={sx - 7} y1={sy} x2={sx + 7} y2={sy} />
              <line x1={sx} y1={sy - 7} x2={sx} y2={sy + 7} />
              <line x1={sx - 5} y1={sy - 5} x2={sx + 5} y2={sy + 5} />
              <line x1={sx - 5} y1={sy + 5} x2={sx + 5} y2={sy - 5} />
            </g>
          </motion.g>
        ))}
        <Chip x={480} y={396} label={L.frozen} color={CYAN} fontSize={11.5} h={27} w={130} />
      </motion.g>

      {/* the rejected mutation */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <rect x={280} y={440} width={400} height={44} rx={10} fill="var(--panel)" />
        <Lbl x={350} y={463} size={13} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>t</tspan>
          <tspan fill={CYAN}>[0]</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={CYAN}>99</tspan>
        
            </Lbl>
        <Cross x={620} y={462} size={19} />
        <Lbl x={700} y={462} size={12} weight={700} fill={DANGER}>
          {L.mutationRejected}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: read by index ---------- */

function StepRead({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <FrozenTuple x={330} y={250} items={["10", "20", "30"]} />
        {/* index rail */}
        {["10", "20", "30"].map((_, i) => (
          <text key={i} x={375 + i * 90} y={300} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
            {i}
          </text>
        ))}
      </motion.g>

      {/* the read: t[1] → 20 works */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={200} y={360} width={280} height={46} rx={10} fill="var(--panel)" />
        <Lbl x={226} y={384} size={13} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>t</tspan>
          <tspan fill={CYAN}>[1]</tspan>
          <tspan fill="var(--ink-2)"> → </tspan>
          <tspan fill={GREEN}>20</tspan>
        
            </Lbl>
        <Check x={520} y={383} size={18} color={GREEN} />
        <path d="M 420 300 C 420 330 380 344 344 352" fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="4 4" />
      </motion.g>

      {/* the write: rejected */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <rect x={560} y={360} width={280} height={46} rx={10} fill="var(--panel)" />
        <Lbl x={586} y={384} size={13} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>t</tspan>
          <tspan fill={CYAN}>[1]</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={CYAN}>99</tspan>
        
            </Lbl>
        <Cross x={824} y={383} size={18} />
        <Lbl x={700} y={428} size={12} fill={DANGER}>
          {L.mutationRejected}
        </Lbl>
      </motion.g>

      <Chip x={480} y={470} label={L.readByIndex} color={GREEN} fontSize={11.5} h={27} w={180} />
    </motion.g>
  );
}

/* ---------- Step 3: packing & unpacking ---------- */

function StepPack({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* packing: values fall into one box */}
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={170} width={330} height={280} rx={14} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Chip x={305} y={200} label={L.packing} color={AMBER} fontSize={12} h={27} w={120} />
        {[10, 20, 30].map((n, i) => (
          <motion.g key={n} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.25, ...EASE }}>
            <circle cx={230 + i * 76} cy={270} r={20} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
            <Lbl x={230 + i * 76} y={271} size={13} weight={700} anchor="middle" fill={CYAN}>
              {n}
            
            </Lbl>
          </motion.g>
        ))}
        {/* the packed tuple below */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.5 }}>
          <FrozenTuple x={205} y={370} items={["10", "20", "30"]} w={80} />
        </motion.g>
        <Lbl x={305} y={436} size={11} anchor="middle" fill="var(--ink-2)">
          point = 10, 20, 30
        
            </Lbl>
      </motion.g>

      {/* the flow arrow */}
      <motion.path d="M 470 310 L 490 310" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.7, duration: 0.3 }} />

      {/* unpacking: the tuple spreads onto names */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, ...EASE }}>
        <rect x={500} y={170} width={330} height={280} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Chip x={665} y={200} label={L.unpacking} color={GREEN} fontSize={12} h={27} w={120} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.5 }}>
          <FrozenTuple x={565} y={270} items={["10", "20", "30"]} w={80} />
        </motion.g>
        {["x", "y", "z"].map((nm, i) => (
          <motion.g key={nm} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6 + i * 0.2, ...EASE }}>
            <rect x={545 + i * 90} y={330} width={70} height={40} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
            <Lbl x={580 + i * 90} y={351} size={12.5} weight={700} anchor="middle" fill={VIOLET}>
              {nm}
            
            </Lbl>
            <path d={`M ${581 + i * 90} ${300} L ${581 + i * 90} ${324}`} stroke={GREEN} strokeWidth={1.6} strokeDasharray="3 4" />
          </motion.g>
        ))}
        <Lbl x={665} y={414} size={11} anchor="middle" fill="var(--ink-2)">
          x, y, z = point
        
            </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: swapping in one line ---------- */

function StepSwap({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the one line */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={300} y={150} width={360} height={46} rx={10} fill="var(--panel)" />
        <Lbl x={326} y={174} size={14} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>a</tspan>
          <tspan fill="var(--ink-2)">, </tspan>
          <tspan fill={VIOLET}>b</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={VIOLET}>b</tspan>
          <tspan fill="var(--ink-2)">, </tspan>
          <tspan fill={VIOLET}>a</tspan>
        
            </Lbl>
      </motion.g>

      {/* before boxes */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <rect x={330} y={240} width={130} height={54} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <Lbl x={395} y={262} size={12} fill="var(--ink-2)">
          a
        </Lbl>
        <Lbl x={395} y={284} size={16} weight={800} anchor="middle" fill={CYAN}>
          5
        
            </Lbl>
        <rect x={500} y={240} width={130} height={54} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={565} y={262} size={12} fill="var(--ink-2)">
          b
        </Lbl>
        <Lbl x={565} y={284} size={16} weight={800} anchor="middle" fill={AMBER}>
          9
        
            </Lbl>
      </motion.g>

      {/* the crossing arcs */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.5 }}>
        <path d="M 395 306 C 395 380 565 380 565 316" fill="none" stroke={CYAN} strokeWidth={2.4} strokeDasharray="6 5" />
        <path d="M 565 306 C 565 380 395 380 395 316" fill="none" stroke={AMBER} strokeWidth={2.4} strokeDasharray="6 5" />
        <path d="M 565 304 L 556 318 L 572 318 Z" fill={AMBER} />
        <path d="M 395 304 L 386 318 L 402 318 Z" fill={CYAN} />
      </motion.g>

      {/* after boxes */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, ...EASE }}>
        <rect x={330} y={400} width={130} height={54} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={395} y={422} size={12} fill="var(--ink-2)">
          a
        </Lbl>
        <Lbl x={395} y={444} size={16} weight={800} anchor="middle" fill={AMBER}>
          9
        
            </Lbl>
        <rect x={500} y={400} width={130} height={54} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <Lbl x={565} y={422} size={12} fill="var(--ink-2)">
          b
        </Lbl>
        <Lbl x={565} y={444} size={16} weight={800} anchor="middle" fill={CYAN}>
          5
        
            </Lbl>
      </motion.g>

      {/* the intermediate tuple note */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <Note x={700} y={340} w={190} title={L.swapChip} lines={["b, a → (9, 5)", "then unpack"]} color={VIOLET} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: a tuple as dict key ---------- */

function StepKey({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code — data-dw-code (Q3.5 contract); each Arabic literal is a
          CodeTspan island: the ", " between two RTL runs would otherwise
          resolve RTL (UAX#9 N1) and display the tuple in reversed order */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={240} y={150} width={480} height={46} rx={10} fill="var(--panel)" />
        <g data-dw-code="true">
        <Lbl x={266} y={174} size={13.5} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>distances</tspan>
          <tspan fill="var(--ink-2)">{`{`}</tspan>
          <tspan fill={CYAN}>(</tspan>
          <CodeTspan text={PY_TUPLES_SCENE_T1} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T2} fill={GREEN} />
          <tspan fill={CYAN}>)</tspan>
          <tspan fill="var(--ink-2)">: </tspan>
          <tspan fill={CYAN}>79</tspan>
          <tspan fill="var(--ink-2)">{`}`}</tspan>
        
            </Lbl>
        </g>
      </motion.g>

      {/* the frozen key entering the hash gate */}
      <motion.g initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <FrozenTuple x={200} y={300} items={PY_TUPLES_SCENE_T3} w={110} />
        <Lbl x={255} y={356} size={12} fill="var(--ink-2)">
          {L.frozen} ✓
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 430 300 L 500 300" stroke={ACC} strokeWidth={2.4} />
        {/* the hash gate */}
        <rect x={504} y={266} width={90} height={68} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={549} y={292} size={12} weight={800} anchor="middle" fill={AMBER}>
          hash()
        
            </Lbl>
        <Lbl x={549} y={314} size={12} anchor="middle" fill="var(--ink-2)">
          {L.hashable}
        
            </Lbl>
        <path d="M 598 300 L 660 300" stroke={GREEN} strokeWidth={2.4} />
      </motion.g>

      {/* the dictionary drawer keyed by the tuple */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <rect x={664} y={264} width={210} height={72} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        <rect x={680} y={250} width={178} height={24} rx={7} fill={VIOLET} />
        {/* tuple key — order is the concept: CodeTspan islands keep
            جدة before مكة under the LTR code contract (Q3.5) */}
        <g data-dw-code="true">
        <Lbl x={769} y={263} size={12} weight={700} anchor="middle" fill="var(--card)">
          (<CodeTspan text={PY_TUPLES_SCENE_T4} />, <CodeTspan text={PY_TUPLES_SCENE_T5} />)
        
            </Lbl>
        </g>
        <Lbl x={769} y={304} size={17} weight={800} anchor="middle" fill={GREEN}>
          79 km
        
            </Lbl>
      </motion.g>

      {/* the contrast: a list key would fail */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, ...EASE }}>
        <rect x={240} y={400} width={480} height={44} rx={10} fill="var(--panel)" opacity={0.7} />
        {/* code row + CodeTspan islands (UAX#9 N1, Q3.5 contract) */}
        <g data-dw-code="true">
        <Lbl x={310} y={423} size={12.5} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>distances</tspan>
          <tspan fill="var(--ink-2)">{`{`}</tspan>
          <tspan fill={CYAN}>[</tspan>
          <CodeTspan text={PY_TUPLES_SCENE_T6} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T7} fill={GREEN} />
          <tspan fill={CYAN}>]</tspan>
          <tspan fill="var(--ink-2)">: …{`}`}</tspan>
        
            </Lbl>
        </g>
        <Cross x={700} y={422} size={17} />
        <Lbl x={770} y={422} size={12} fill={DANGER}>
          list ✗ unhashable
        </Lbl>
      </motion.g>

      <Chip x={330} y={478} label={L.dictKeyChip} color={GREEN} fontSize={11} h={26} w={150} />
    </motion.g>
  );
}
