"use client";

/* ============================================================
   M64 — py-conditions guided scene (960×540)
   1. the question fork — the condition lamp evaluated
   2. two branches, no third — if block runs, else is leapt over
   3. the chain of checks — if / elif / else waterfall
   4. a condition within a condition — indentation ruler
   5. choosing in one line — the ternary flip
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyConditionsLabels } from "./py-conditions-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* a code line with syntax coloring */
function CodeLine({ x, y, w, parts, active }: { x: number; y: number; w: number; parts: Array<[string, string]>; active?: boolean }) {
  return (
    <g>
      <rect x={x} y={y - 17} width={w} height={34} rx={8} fill={active ? "var(--panel)" : "transparent"} stroke={active ? ACC : "transparent"} strokeWidth={1.2} />
      <text x={x + 14} y={y + 1} className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
        {parts.map((p, i) => (
          <tspan key={i} fill={p[1]}>
            {p[0]}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export function PyConditionsScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyConditionsLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-04 · CONDITIONS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFork labels={L} /> : null}
      {step === 1 ? <StepTwo labels={L} /> : null}
      {step === 2 ? <StepChain labels={L} /> : null}
      {step === 3 ? <StepNested labels={L} /> : null}
      {step === 4 ? <StepTernary labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the question fork ---------- */

function StepFork({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the condition lamp */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={330} y={160} width={300} height={54} rx={12} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <text x={480} y={188} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>score</tspan>
          <tspan fill="var(--ink-2)"> {">="} </tspan>
          <tspan fill={CYAN}>90</tspan>
        </text>
        {/* the lamp glow — evaluates then settles true */}
        <motion.circle cx={480} cy={144} r={10} fill={GREEN} initial={{ opacity: 0.25 }} animate={{ opacity: [0.25, 1, 1] }} transition={{ delay: 0.8, duration: 1.1, times: [0, 0.45, 1] }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 1.6, duration: 0.4 }}>
          <circle cx={480} cy={144} r={18} fill="none" stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" />
        </motion.g>
      </motion.g>

      {/* the fork paths */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }}>
        <path d="M 480 220 C 480 260 340 270 300 320" fill="none" stroke={GREEN} strokeWidth={2.4} />
        <path d="M 480 220 C 480 260 620 270 660 320" fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="6 5" />
      </motion.g>

      {/* the two outcomes */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, ...EASE }}>
        <Chip x={300} y={346} label={L.trueChip} color={GREEN} fontSize={13} h={30} w={100} />
        <Check x={300} y={404} size={19} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <Chip x={660} y={346} label={L.falseChip} color={DANGER} fontSize={13} h={30} w={100} />
        <Cross x={660} y={404} size={19} color={DANGER} />
      </motion.g>

      {/* the value of score — 95 makes it true */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={690} y={160} width={120} height={54} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
        <Lbl x={750} y={180} size={10.5} fill="var(--ink-2)">
          score
        </Lbl>
        <text x={750} y={202} className="svg-lbl" fontSize={19} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          95
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: two branches, no third ---------- */

function StepTwo({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <CodeLine x={250} y={190} w={300} parts={[["if ", AMBER], ["score >= 90", CYAN], [":", "var(--ink-2)"]]} active />
        <CodeLine x={290} y={236} w={260} parts={[["grade = ", VIOLET], ['"ممتاز"', GREEN]]} active />
        <CodeLine x={250} y={290} w={300} parts={[["else", AMBER], [":", "var(--ink-2)"]]} />
        <CodeLine x={290} y={336} w={260} parts={[["grade = ", VIOLET], ['"جيد"', GREEN]]} />
      </motion.g>

      {/* the execution flow arrows */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.6 }}>
        {/* INTO the if block */}
        <path d="M 600 190 C 650 190 650 214 560 228" fill="none" stroke={GREEN} strokeWidth={2.4} />
        <path d="M 552 232 L 566 224 L 566 240 Z" fill={GREEN} />
        {/* line-by-line within if */}
        <path d="M 420 253 L 420 268" stroke={GREEN} strokeWidth={2} markerEnd={undefined} />
        <path d="M 414 266 L 420 276 L 426 266 Z" fill={GREEN} />
        {/* LEAP over the else block — lands on the skipped verdict chip */}
        <path d="M 420 253 C 420 330 470 420 536 420" fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="6 6" />
        <path d="M 548 420 L 534 413 L 534 427 Z" fill={DANGER} />
        <Lbl x={480} y={382} size={10.5} fill={DANGER}>
          {L.skipped}
        </Lbl>
      </motion.g>

      {/* verdict chips */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <Chip x={330} y={420} label={`${L.ifBranch} · ${L.executed}`} color={GREEN} fontSize={11} h={27} w={200} />
        <Chip x={640} y={420} label={`${L.elseBranch} · ${L.skipped}`} color={DANGER} fontSize={11} h={27} w={200} />
      </motion.g>

      {/* the live memory cell — state-sync rulebook */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <rect x={700} y={150} width={180} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={790} y={172} size={10.5} fill="var(--ink-2)">
          grade
        </Lbl>
        <motion.text
          x={790}
          y={200}
          className="svg-lbl"
          fontSize={18}
          fontWeight={800}
          textAnchor="middle"
          dominantBaseline="middle"
          fill={GREEN}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.4 }}
          data-dw-code="true"
        >
          "ممتاز"
        </motion.text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: the chain of checks ---------- */

function StepChain({ labels: L }: { labels: PyConditionsLabels }) {
  /* waterfall: if fails → elif passes → else skipped */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {[
        { y: 180, kw: "if", cond: "score >= 90", res: "A", state: "fail", c: DANGER },
        { y: 268, kw: "elif", cond: "score >= 80", res: "B", state: "pass", c: GREEN },
        { y: 356, kw: "elif", cond: "score >= 70", res: "C", state: "skip", c: "var(--ink-3)" },
        { y: 444, kw: "else", cond: "", res: "F", state: "skip", c: "var(--ink-3)" },
      ].map((row, i) => (
        <motion.g key={row.kw + i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.2, ...EASE }}>
          <CodeLine
            x={230}
            y={row.y}
            w={row.cond ? 310 : 120}
            parts={row.cond ? [[row.kw + " ", AMBER], [row.cond, CYAN], [":", "var(--ink-2)"]] : [[row.kw, AMBER], [":", "var(--ink-2)"]]}
            active={row.state === "pass"}
          />
          {/* the verdict badge */}
          {row.state === "fail" ? <Cross x={590} y={row.y} size={17} color={DANGER} /> : null}
          {row.state === "pass" ? <Check x={590} y={row.y} size={17} color={GREEN} /> : null}
          {row.state === "skip" ? (
            <g opacity={0.4}>
              <line x1={580} y1={row.y - 7} x2={604} y2={row.y + 7} stroke="var(--ink-3)" strokeWidth={2} />
              <line x1={604} y1={row.y - 7} x2={580} y2={row.y + 7} stroke="var(--ink-3)" strokeWidth={2} />
            </g>
          ) : null}
        </motion.g>
      ))}

      {/* the waterfall arrow: down through the fails to the pass */}
      <motion.path
        d="M 190 190 L 190 262"
        stroke={DANGER}
        strokeWidth={2.2}
        strokeDasharray="5 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      />
      <motion.path d="M 190 274 L 184 260 L 196 260 Z" fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: 0.2 }} />

      {/* the memory cell syncs to B */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <rect x={680} y={180} width={180} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={770} y={202} size={10.5} fill="var(--ink-2)">
          grade
        </Lbl>
        <motion.text x={770} y={230} className="svg-lbl" fontSize={20} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 0.4 }}>
          "B"
        </motion.text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: a condition within a condition ---------- */

function StepNested({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the indentation ruler */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 0.25, duration: 0.5 }}>
        {[0, 1].map((i) => (
          <g key={i}>
            <line x1={280 + i * 60} y1={160} x2={280 + i * 60} y2={420} stroke="var(--hairline)" strokeWidth={1.2} strokeDasharray="3 6" />
            <Lbl x={280 + i * 60} y={148} size={9.5} fill="var(--ink-2)">
              {i === 0 ? "1" : "2"}
            </Lbl>
          </g>
        ))}
        <Lbl x={250} y={148} size={10.5} fill="var(--ink-2)" anchor="end">
          {L.indentation}
        </Lbl>
      </motion.g>

      {/* nested code */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
        <CodeLine x={300} y={190} w={330} parts={[["if ", AMBER], ["logged_in", CYAN], [":", "var(--ink-2)"]]} active />
        <CodeLine x={360} y={240} w={290} parts={[["if ", AMBER], ["score >= 90", CYAN], [":", "var(--ink-2)"]]} active />
        <CodeLine x={420} y={290} w={230} parts={[["badge = ", VIOLET], ['"نجم"', GREEN]]} active />
        <CodeLine x={360} y={350} w={290} parts={[["else", AMBER], [":", "var(--ink-2)"]]} />
        <CodeLine x={420} y={400} w={230} parts={[["badge = ", VIOLET], ['"لا شيء"', GREEN]]} />
      </motion.g>

      {/* depth bracket */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 402 222 L 394 222 L 394 306 L 402 306" fill="none" stroke={ACC} strokeWidth={1.6} />
        <Lbl x={378} y={264} size={9.5} fill={ACC} anchor="end">
          {L.deeper}
        </Lbl>
      </motion.g>

      {/* the memory cell */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <rect x={680} y={210} width={190} height={80} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={775} y={234} size={10.5} fill="var(--ink-2)">
          badge
        </Lbl>
        <motion.text x={775} y={264} className="svg-lbl" fontSize={19} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.4 }} data-dw-code="true">
          "نجم"
        </motion.text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: choosing in one line ---------- */

function StepTernary({ labels: L }: { labels: PyConditionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the one-line ternary */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={170} y={170} width={620} height={56} rx={12} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
        <text x={480} y={199} className="svg-lbl" fontSize={15.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>label</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={GREEN}>&quot;ناجح&quot;</tspan>
          <tspan fill={AMBER}> if </tspan>
          <tspan fill={CYAN}>score {">="} 60</tspan>
          <tspan fill={AMBER}> else </tspan>
          <tspan fill={DANGER}>&quot;راسب&quot;</tspan>
        </text>
      </motion.g>

      {/* the anatomy callouts */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
        <line x1={350} y1={226} x2={350} y2={256} stroke={GREEN} strokeWidth={1.2} strokeDasharray="3 3" />
        <Chip x={330} y={276} label={L.trueChip} color={GREEN} fontSize={11} h={25} w={80} />
        <line x1={610} y1={226} x2={610} y2={256} stroke={DANGER} strokeWidth={1.2} strokeDasharray="3 3" />
        <Chip x={630} y={276} label={L.falseChip} color={DANGER} fontSize={11} h={25} w={80} />
      </motion.g>

      {/* the flip mechanism: score tilts the beam */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, ...EASE }}>
        <rect x={280} y={340} width={400} height={130} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* the pivot scale */}
        <g>
          <motion.g initial={{ rotate: 0 }} animate={{ rotate: [0, -9, -9] }} transition={{ delay: 1.6, duration: 1.1, times: [0, 0.5, 1], ease: "easeInOut" }} style={{ transformOrigin: "480px 400px" }}>
            <line x1={380} y1={400} x2={580} y2={400} stroke={ACC} strokeWidth={3} strokeLinecap="round" />
            <circle cx={400} cy={396} r={13} fill={GREEN} />
            <text x={400} y={397} className="svg-lbl" fontSize={9} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
              95
            </text>
            <circle cx={560} cy={396} r={13} fill="var(--ink-2)" opacity={0.4} />
          </motion.g>
          <path d="M 480 400 L 470 424 L 490 424 Z" fill={ACC} />
          <line x1={450} y1={428} x2={510} y2={428} stroke={ACC} strokeWidth={2.4} />
        </g>
        <Lbl x={336} y={452} size={10.5} fill={GREEN}>
          {L.trueChip}
        </Lbl>
        <Lbl x={616} y={452} size={10.5} fill="var(--ink-2)">
          {L.falseChip}
        </Lbl>
      </motion.g>

      {/* memory cell */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.0, ...EASE }}>
        <rect x={720} y={360} width={170} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={805} y={382} size={10.5} fill="var(--ink-2)">
          label
        </Lbl>
        <motion.text x={805} y={410} className="svg-lbl" fontSize={18} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.4 }}>
          "ناجح"
        </motion.text>
      </motion.g>
    </motion.g>
  );
}
