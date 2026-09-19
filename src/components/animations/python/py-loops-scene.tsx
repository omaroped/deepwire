"use client";

/* ============================================================
   M65 — py-loops guided scene (960×540)
   1. walking bead by bead — for over a list; item advances
   2. the number factory — range(5) faucet: 0..4, bound excluded
   3. as long as the condition holds — while: lamp checked first
   4. the two control levers — continue leaps, break halts
   5. the safe-failure branch — loop-else runs when no break
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyLoopsLabels } from "./py-loops-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

const WORDS = ["تمر", "قهوة", "هيل"];

export function PyLoopsScene({ step, stepT = 0, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyLoopsLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-05 · LOOPS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFor labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepRange labels={L} /> : null}
      {step === 2 ? <StepWhile labels={L} /> : null}
      {step === 3 ? <StepLevers labels={L} /> : null}
      {step === 4 ? <StepElse labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: walking bead by bead ---------- */

function StepFor({ labels: L, stepT }: { labels: PyLoopsLabels; stepT: number }) {
  /* the item pointer advances with the player clock (deterministic) */
  const idx = Math.min(2, Math.floor(stepT * 3));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <rect x={280} y={150} width={400} height={50} rx={10} fill="var(--panel)" />
        <text x={306} y={176} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>for</tspan>
          <tspan fill={VIOLET}> item</tspan>
          <tspan fill={AMBER}> in</tspan>
          <tspan fill={CYAN}> basket</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
        </text>
      </motion.g>

      {/* the bead wire with three words */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <line x1={250} y1={300} x2={710} y2={300} stroke="var(--ink-3)" strokeWidth={2} />
        {WORDS.map((w, i) => {
          const cx = 320 + i * 160;
          const active = i === idx;
          return (
            <g key={w}>
              <circle cx={cx} cy={300} r={active ? 34 : 26} fill={active ? ACC : "var(--card)"} opacity={active ? 0.16 : 1} />
              <circle cx={cx} cy={300} r={active ? 34 : 26} fill="none" stroke={active ? ACC : "var(--ink-3)"} strokeWidth={active ? 2.4 : 1.6} />
              <text x={cx} y={301} className="svg-lbl" fontSize={14} fontWeight={active ? 800 : 600} textAnchor="middle" dominantBaseline="middle" fill={active ? ACC : "var(--ink-2)"}>
                {w}
              </text>
            </g>
          );
        })}
        {/* the item hand — grips the current bead */}
        <motion.g animate={{ x: 0 }} transition={{ duration: 0.4 }}>
          <g transform={`translate(${320 + idx * 160} 244)`}>
            <path d="M -16 0 C -10 14 10 14 16 0" fill="none" stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
            <line x1={0} y1={12} x2={0} y2={26} stroke={VIOLET} strokeWidth={2} />
            <rect x={-30} y={-30} width={60} height={26} rx={7} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
            <text x={0} y={-16} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
              {L.loopVar}
            </text>
          </g>
        </motion.g>
      </motion.g>

      {/* the output console — one line per visited item */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={330} y={380} width={300} height={104} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={480} y={402} size={10.5} fill="var(--ink-2)">
          output
        </Lbl>
        {WORDS.slice(0, idx + 1).map((w, i) => (
          <text key={w} x={480} y={424 + i * 22} className="svg-lbl" fontSize={12.5} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            {`print(${w})`}
          </text>
        ))}
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the number factory ---------- */

function StepRange({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the faucet + pipe */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={140} y={190} width={680} height={220} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the factory body */}
        <rect x={180} y={240} width={130} height={110} rx={12} fill="var(--panel)" stroke={CYAN} strokeWidth={2} />
        <Chip x={245} y={276} label={L.rangeChip} color={CYAN} fontSize={12} h={28} w={110} />
        {/* the faucet valve */}
        <circle cx={345} cy={295} r={14} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <line x1={345} y1={295} x2={355} y2={285} stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
        {/* the pipe */}
        <line x1={360} y1={295} x2={770} y2={295} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
        {/* the numbers dropped */}
        {[0, 1, 2, 3, 4].map((n, i) => (
          <motion.g key={n} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.3, ...EASE }}>
            <circle cx={430 + i * 76} cy={295} r={17} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
            <text x={430 + i * 76} y={296} className="svg-lbl" fontSize={14} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
              {n}
            </text>
          </motion.g>
        ))}
        {/* the excluded bound — 5 gated off */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.5 }}>
          <circle cx={804} cy={295} r={17} fill="none" stroke={DANGER} strokeWidth={1.8} strokeDasharray="4 3" />
          <text x={804} y={296} className="svg-lbl" fontSize={14} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
            5
          </text>
          <line x1={784} y1={272} x2={824} y2={318} stroke={DANGER} strokeWidth={2} strokeLinecap="round" />
          <line x1={824} y1={272} x2={784} y2={318} stroke={DANGER} strokeWidth={2} strokeLinecap="round" />
          <Lbl x={804} y={340} size={10} fill={DANGER}>
            {L.exclusive}
          </Lbl>
        </motion.g>
      </motion.g>

      <Chip x={480} y={452} label={`${L.rangeChip} → 0 1 2 3 4`} color={CYAN} fontSize={11.5} h={27} w={230} />
    </motion.g>
  );
}

/* ---------- Step 3: as long as the condition holds ---------- */

function StepWhile({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <rect x={260} y={150} width={440} height={50} rx={10} fill="var(--panel)" />
        <text x={286} y={176} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>while</tspan>
          <tspan fill={CYAN}> count {">"} 0</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
        </text>
      </motion.g>

      {/* the loop machine: lamp → body → back */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={190} y={250} width={580} height={180} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        {/* the lamp — checked FIRST */}
        <g>
          <circle cx={280} cy={320} r={26} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
          <circle cx={280} cy={320} r={12} fill={GREEN} opacity={0.8} />
          <line x1={280} y1={284} x2={280} y2={268} stroke={GREEN} strokeWidth={2} />
          <Lbl x={280} y={362} size={10.5} fill={GREEN}>
            {L.condLamp}
          </Lbl>
          <Lbl x={280} y={248} size={9.5} fill="var(--ink-2)">
            {L.checkedFirst}
          </Lbl>
        </g>
        {/* the body box */}
        <g>
          <rect x={430} y={288} width={200} height={64} rx={12} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
          <text x={530} y={314} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
            {L.bodyRuns}
          </text>
          <text x={530} y={336} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            print(count) · count -= 1
          </text>
        </g>
        {/* flow arrows: lamp → body → back to lamp */}
        <path d="M 310 320 L 424 320" stroke={GREEN} strokeWidth={2.2} />
        <path d="M 436 320 L 422 313 L 422 327 Z" fill={GREEN} />
        <path d="M 530 356 C 530 404 280 404 280 352" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="6 5" />
        <path d="M 280 340 L 273 354 L 287 354 Z" fill={AMBER} />
      </motion.g>

      {/* the counter state — syncs down: 3 → 2 → 1 */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={710} y={270} width={140} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={780} y={292} size={10.5} fill="var(--ink-2)">
          count
        </Lbl>
        <text x={780} y={322} className="svg-lbl" fontSize={20} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          2
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the two control levers ---------- */

function StepLevers({ labels: L }: { labels: PyLoopsLabels }) {
  /* a track with 5 items; item 2 is continue (leap), item 4 is break (wall) */
  const track = ["a", "b", "c", "d", "e"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the track */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={200} width={700} height={130} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <line x1={170} y1={280} x2={790} y2={280} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
        {track.map((t, i) => {
          const cx = 200 + i * 130;
          const isContinue = i === 2;
          const isBreak = i === 4;
          return (
            <g key={t}>
              <circle cx={cx} cy={280} r={20} fill={isContinue ? AMBER : isBreak ? DANGER : "var(--card)"} opacity={isContinue || isBreak ? 0.15 : 1} />
              <circle cx={cx} cy={280} r={20} fill="none" stroke={isContinue ? AMBER : isBreak ? DANGER : "var(--ink-3)"} strokeWidth={1.8} />
              <text x={cx} y={281} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
                {t}
              </text>
            </g>
          );
        })}
        {/* the continue leap arc */}
        <motion.path
          d="M 460 260 C 480 210 520 210 540 260"
          fill="none"
          stroke={AMBER}
          strokeWidth={2.4}
          strokeDasharray="6 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        />
        <path d="M 540 260 L 546 246 L 532 250 Z" fill={AMBER} />
        {/* the break wall */}
        <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5, ...EASE }} style={{ transformOrigin: "724px 280px" }}>
          <rect x={712} y={244} width={24} height={72} rx={4} fill="var(--panel)" stroke={DANGER} strokeWidth={2.2} />
          <line x1={716} y1={266} x2={732} y2={266} stroke={DANGER} strokeWidth={1.6} />
          <line x1={716} y1={280} x2={732} y2={280} stroke={DANGER} strokeWidth={1.6} />
          <line x1={716} y1={294} x2={732} y2={294} stroke={DANGER} strokeWidth={1.6} />
        </motion.g>
        {/* the runner */}
        <motion.g initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}>
          <circle cx={200} cy={280} r={9} fill={VIOLET} />
          <circle cx={200} cy={280} r={16} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0.5} />
        </motion.g>
      </motion.g>

      {/* the two lever chips */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <Chip x={300} y={390} label={`${L.continueChip} → ${L.current}`} color={AMBER} fontSize={11} h={27} w={220} />
        <Chip x={660} y={390} label={`${L.breakChip} → ⏹`} color={DANGER} fontSize={11} h={27} w={170} />
      </motion.g>

      <Lbl x={480} y={462} size={12} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: the safe-failure branch ---------- */

function StepElse({ labels: L }: { labels: PyLoopsLabels }) {
  /* hunting for "key" among items — never found, no break, else runs */
  const items = ["تمر", "قهوة", "هيل", "سكر"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <rect x={260} y={150} width={440} height={50} rx={10} fill="var(--panel)" />
        <text x={286} y={176} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>for</tspan>
          <tspan fill={VIOLET}> item</tspan>
          <tspan fill={AMBER}> in</tspan>
          <tspan fill={CYAN}> box</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
          <tspan fill={VIOLET}> …</tspan>
        </text>
        <rect x={260} y={210} width={440} height={50} rx={10} fill="var(--panel)" />
        <text x={286} y={236} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>else</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
          <tspan fill={VIOLET}> </tspan>
          <tspan fill={CYAN}>print(</tspan>
          <tspan fill={GREEN}>&quot;لا مفتاح&quot;</tspan>
          <tspan fill={CYAN}>)</tspan>
        </text>
      </motion.g>

      {/* the inspected items — all rejected (no key anywhere) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        {items.map((it, i) => (
          <motion.g key={it} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.22, ...EASE }} style={{ transformOrigin: `${250 + i * 150}px 360px` }}>
            <rect x={210 + i * 150} y={330} width={80} height={60} rx={10} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
            <text x={250 + i * 150} y={352} className="svg-lbl" fontSize={12.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
              {it}
            </text>
            {/* the rejection mark */}
            <line x1={238 + i * 150} y1={368} x2={262 + i * 150} y2={380} stroke={DANGER} strokeWidth={1.6} opacity={0.6} />
          </motion.g>
        ))}
        {/* the magnifier hunting */}
        <motion.g initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, duration: 1.6, ease: "linear" }}>
          <circle cx={250} cy={360} r={30} fill="none" stroke={ACC} strokeWidth={2.2} />
          <line x1={271} y1={381} x2={286} y2={396} stroke={ACC} strokeWidth={2.6} strokeLinecap="round" />
        </motion.g>
      </motion.g>

      {/* the verdict: noBreak → else runs */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, ...EASE }}>
        <Chip x={350} y={450} label={L.noBreak} color={AMBER} fontSize={11} h={26} w={170} />
        <path d="M 445 450 L 500 450" stroke={GREEN} strokeWidth={2} />
        <path d="M 512 450 L 498 443 L 498 457 Z" fill={GREEN} />
        <Chip x={600} y={450} label={L.elseRuns} color={GREEN} fontSize={11.5} h={27} w={160} />
        <Check x={700} y={450} size={17} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}
