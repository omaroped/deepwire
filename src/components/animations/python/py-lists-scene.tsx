"use client";

/* ============================================================
   M67 — py-lists guided scene (960×540)
   1. a shelf numbered from zero — order preserved, indexes 0..2
   2. direct & negative addressing — [0] jumps front, [-1] back
   3. growing & shrinking in place — append lands, pop lifts
   4. a slice with an excluded bound — [1:3] takes 1 and 2 only
   5. a list born in one line — the comprehension conveyor
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross, Check } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyListsLabels } from "./py-lists-labels";
import { FRUITS, PY_LISTS_SCENE_T1, PY_LISTS_SCENE_T2, PY_LISTS_SCENE_T3, PY_LISTS_SCENE_T4, PY_LISTS_SCENE_T5, PY_LISTS_SCENE_T6, PY_LISTS_SCENE_X7, PY_LISTS_SCENE_X8, PY_LISTS_SCENE_T9, PY_LISTS_SCENE_T10, PY_LISTS_SCENE_T11, PY_LISTS_SCENE_T12, PY_LISTS_SCENE_T13 } from "./py-lists-scene-texts";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* the shelf: cells with a numbering rail */
function Shelf({ x, y, items, cellW = 96, cellH = 64, showIndexes = true, highlight = -1 }: { x: number; y: number; items: string[]; cellW?: number; cellH?: number; showIndexes?: boolean; highlight?: number }) {
  return (
    <g>
      {items.map((it, i) => {
        const cx = x + i * cellW;
        const hot = i === highlight;
        return (
          <g key={`${it}-${i}`}>
            <rect x={cx} y={y - cellH / 2} width={cellW - 10} height={cellH} rx={10} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
            <rect x={cx} y={y - cellH / 2} width={cellW - 10} height={cellH} rx={10} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={hot ? 2.4 : 1.8} />
            {/* Q3.2: through Lbl → per-string direction (Arabic fruit names) */}
            <Lbl x={cx + (cellW - 10) / 2} y={y + 1} size={14} weight={hot ? 800 : 600} fill={hot ? ACC : "var(--ink-2)"}>
              {it}
            </Lbl>
            {showIndexes ? (
              <Lbl x={cx + (cellW - 10) / 2} y={y + cellH / 2 + 16} size={11} anchor="middle" fill={hot ? ACC : "var(--ink-3)"}>
                {i}
              
            </Lbl>
            ) : null}
          </g>
        );
      })}
      {/* the shelf rail */}
      <line x1={x - 8} y1={y + cellH / 2 + 5} x2={x + items.length * cellW - 2} y2={y + cellH / 2 + 5} stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

export function PyListsScene({ step, labels }: GuidedSceneProps<PyListsLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG PY-07 · LISTS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepShelf labels={L} /> : null}
      {step === 1 ? <StepAddressing labels={L} /> : null}
      {step === 2 ? <StepGrowShrink labels={L} /> : null}
      {step === 3 ? <StepSlice labels={L} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: a shelf numbered from zero ---------- */

function StepShelf({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Shelf x={330} y={280} items={FRUITS} highlight={0} />
        {/* the code — data-dw-code: Python source is intentionally LTR.
            Each Arabic literal is a CodeTspan LTR island (Q3.5): without
            isolation the ", " neutrals between two RTL runs resolve RTL
            (UAX#9 N1) and the list displays in reversed order. */}
        <rect x={300} y={380} width={360} height={46} rx={10} fill="var(--panel)" />
        <text x={326} y={404} className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>fruits</tspan>
          <tspan fill="var(--ink-2)"> = [</tspan>
          <tspan fill={GREEN}>
            <CodeTspan text={PY_LISTS_SCENE_T1} />, <CodeTspan text={PY_LISTS_SCENE_T2} />, <CodeTspan text={PY_LISTS_SCENE_T3} />
          </tspan>
          <tspan fill="var(--ink-2)">]</tspan>
        </text>
      </motion.g>

      <Chip x={480} y={170} label={L.indexFromZero} color={CYAN} fontSize={11.5} h={27} w={200} />
      <Note x={660} y={160} w={210} title="len(fruits)" lines={["→ 3"]} color={CYAN} />
    </motion.g>
  );
}

/* ---------- Step 2: direct & negative addressing ---------- */

function StepAddressing({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the shelf with dual numbering: 0,1,2 above / -3,-2,-1 below */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Shelf x={330} y={300} items={FRUITS} showIndexes={false} />
        {/* positive rail above */}
        {FRUITS.map((_, i) => (
          <motion.g key={`p${i}`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.15, ...EASE }}>
            <Lbl x={378 + i * 96} y={252} size={12} weight={700} anchor="middle" fill={CYAN}>
              {i}
            
            </Lbl>
          </motion.g>
        ))}
        <Lbl x={276} y={228} size={12} fill={CYAN} anchor="end">
          {L.positiveIndex}
        </Lbl>
        {/* negative rail below */}
        {FRUITS.map((_, i) => (
          <motion.g key={`n${i}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 + i * 0.15, ...EASE }}>
            <Lbl x={378 + i * 96} y={366} size={12} weight={700} anchor="middle" fill={AMBER}>
              {i - 3}
            
            </Lbl>
          </motion.g>
        ))}
        <Lbl x={276} y={366} size={12} fill={AMBER} anchor="end">
          {L.negativeIndex}
        </Lbl>
      </motion.g>

      {/* the two jumps */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.5 }}>
        <path d="M 200 210 C 240 210 330 232 368 254" fill="none" stroke={CYAN} strokeWidth={2.2} />
        <path d="M 376 260 L 360 258 L 372 248 Z" fill={CYAN} />
        <Chip x={180} y={210} label="fruits[0]" color={CYAN} fontSize={11} h={26} w={120} />
        <Lbl x={180} y={244} size={12} fill={CYAN}>
          {L.directJump}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.5 }}>
        <path d="M 760 420 C 700 420 620 396 576 372" fill="none" stroke={AMBER} strokeWidth={2.2} />
        <path d="M 568 366 L 584 368 L 572 378 Z" fill={AMBER} />
        <Chip x={762} y={420} label="fruits[-1]" color={AMBER} fontSize={11} h={26} w={124} />
        <Lbl x={762} y={454} size={12} fill={AMBER}>
          {L.reverseJump}
        </Lbl>
      </motion.g>

      {/* the two results */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.5 }}>
        <rect x={380} y={430} width={200} height={46} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        {/* code result: Arabic string literals isolated as LTR islands
            (CodeTspan, Q3.5) — the " · " separator stays LTR-ordered */}
        <text x={480} y={454} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN} data-dw-code="true">
          <CodeTspan text={PY_LISTS_SCENE_T4} /> · <CodeTspan text={PY_LISTS_SCENE_T5} />
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: growing & shrinking in place ---------- */

function StepGrowShrink({ labels: L }: { labels: PyListsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* before: 3 items */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <Shelf x={310} y={170} items={FRUITS} showIndexes={false} />
        <Lbl x={290} y={170} size={12} fill="var(--ink-2)" anchor="end">
          len 3
        </Lbl>
      </motion.g>

      {/* append lands "سكر" at the end — the call chip sits beside its
          result row (Q1.6: it used to share the caption band and collide
          with the hint in AR; now the chip owns the right margin at the
          row's height and the arrow points into the highlighted cell) */}
      <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <Chip x={810} y={200} label={`${L.appendChip}${PY_LISTS_SCENE_T11}`} color={GREEN} fontSize={12} h={26} w={180} />
        <path d="M 782 216 L 700 244" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="5 4" />
        <path d="M 700 238 L 689 247 L 703 251 Z" fill={GREEN} />
        <Shelf x={310} y={270} items={[...FRUITS, PY_LISTS_SCENE_T12]} showIndexes={false} highlight={3} />
        <Lbl x={290} y={270} size={12} fill={GREEN} anchor="end">
          len 4
        </Lbl>
      </motion.g>

      {/* pop lifts the last one */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <Shelf x={310} y={375} items={FRUITS} showIndexes={false} />
        <Lbl x={290} y={375} size={12} fill={AMBER} anchor="end">
          len 3
        </Lbl>
        <Chip x={670} y={375} label={`${L.popChip}${PY_LISTS_SCENE_T13}`} color={AMBER} fontSize={12} h={28} w={180} />
        <path d="M 605 375 L 660 375" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="5 4" />
        <path d="M 660 370 L 670 375 L 660 380 Z" fill={AMBER} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: a slice with an excluded bound ---------- */

function StepSlice({ labels: L }: { labels: PyListsLabels }) {
  const items = PY_LISTS_SCENE_T6;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the shelf with the slice gates */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Shelf x={280} y={240} items={items} showIndexes={false} />
        {/* index rail */}
        {items.map((_, i) => (
          <text key={i} x={328 + i * 96} y={296} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={i === 1 || i === 2 ? GREEN : "var(--ink-3)"}>
            {i}
          </text>
        ))}
        {/* the included window over indexes 1..2 */}
        <motion.rect x={366} y={196} width={182} height={76} rx={10} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 0.15 }} transition={{ delay: 0.9, duration: 0.5 }} />
        <motion.rect x={366} y={196} width={182} height={76} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }} />
        {/* the left gate (included) */}
        <line x1={366} y1={184} x2={366} y2={286} stroke={GREEN} strokeWidth={2.4} />
        {/* the right gate (EXCLUDED) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.4 }}>
          <line x1={548} y1={184} x2={548} y2={286} stroke={DANGER} strokeWidth={2.4} strokeDasharray="5 4" />
          <Cross x={590} y={200} size={14} />
          <Lbl x={590} y={228} size={12} fill={DANGER}>
            {L.excluded}
          </Lbl>
        </motion.g>
        {/* start/end labels */}
        <Lbl x={366} y={172} size={12} fill={GREEN}>
          {PY_LISTS_SCENE_X7}</Lbl>
        <Lbl x={548} y={172} size={12} fill={DANGER}>
          {PY_LISTS_SCENE_X8}</Lbl>
      </motion.g>

      {/* code + result */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <rect x={280} y={380} width={400} height={46} rx={10} fill="var(--panel)" />
        <text x={306} y={404} className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>fruits</tspan>
          <tspan fill={CYAN}>[1:3]</tspan>
          <tspan fill="var(--ink-2)"> = [</tspan>
          <tspan fill={GREEN}>
            <CodeTspan text={PY_LISTS_SCENE_T9} />, <CodeTspan text={PY_LISTS_SCENE_T10} />
          </tspan>
          <tspan fill="var(--ink-2)">]</tspan>
        </text>
        <Check x={720} y={404} size={18} color={GREEN} />
      </motion.g>

      <Chip x={480} y={470} label={L.sliceSyntax} color={GREEN} fontSize={11.5} h={26} w={140} />
    </motion.g>
  );
}

/* ---------- Step 5: a list born in one line ---------- */

function StepComprehension({ labels: L }: { labels: PyListsLabels }) {
  /* the comprehension conveyor: 1,2,3 → squared → [1,4,9] */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={240} y={150} width={480} height={46} rx={10} fill="var(--panel)" />
        <Lbl x={266} y={174} size={13.5} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>squares</tspan>
          <tspan fill="var(--ink-2)"> = [</tspan>
          <tspan fill={CYAN}>n**2</tspan>
          <tspan fill={AMBER}> for</tspan>
          <tspan fill={VIOLET}> n</tspan>
          <tspan fill={AMBER}> in</tspan>
          <tspan fill={CYAN}> (1, 2, 3)</tspan>
          <tspan fill="var(--ink-2)">]</tspan>
        
            </Lbl>
      </motion.g>

      {/* the transformation conveyor */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        {/* source beads */}
        {[1, 2, 3].map((n, i) => (
          <motion.g key={n} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.2, ...EASE }}>
            <circle cx={260 + i * 70} cy={300} r={19} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
            <Lbl x={260 + i * 70} y={301} size={13} weight={700} anchor="middle" fill={CYAN}>
              {n}
            
            </Lbl>
          </motion.g>
        ))}
        {/* the squaring machine */}
        <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, ...EASE }} style={{ transformOrigin: "500px 300px" }}>
          <rect x={440} y={262} width={120} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
          <Lbl x={500} y={290} size={13} weight={800} anchor="middle" fill={ACC}>
            n**2
          
            </Lbl>
          <Lbl x={500} y={314} size={12} anchor="middle" fill="var(--ink-2)">
            for n in (1,2,3)
          
            </Lbl>
        </motion.g>
        {/* flowing arrows */}
        <path d="M 344 300 L 432 300" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" />
        <path d="M 566 300 L 640 300" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" />
        {/* the result shelf */}
        <Shelf x={646} y={300} items={["1", "4", "9"]} cellW={70} cellH={54} showIndexes={false} />
      </motion.g>

      <Chip x={480} y={430} label={L.comprehension} color={ACC} fontSize={11.5} h={27} w={170} />
      <Lbl x={480} y={474} size={12} fill="var(--ink-2)">
        {L.bornInOneLine}
      </Lbl>
    </motion.g>
  );
}
