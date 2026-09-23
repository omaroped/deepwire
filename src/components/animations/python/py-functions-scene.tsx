"use client";

/* ============================================================
   M66 — py-functions guided scene (960×540)
   1. a machine with a name — def builds, nothing runs yet
   2. the call & the argument — a fresh stack frame opens
   3. return ends execution — result ribbon out, later lines dim
   4. a default & local scope — cups = 3 fills the gap
   5. the docstring — the documenting line glows
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyFunctionsLabels } from "./py-functions-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* the machine glyph */
function Machine({ x, y, w = 340, h = 200, label }: { x: number; y: number; w?: number; h?: number; label: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={18} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
      {/* the nameplate */}
      <rect x={x - 70} y={y - h / 2 - 15} width={140} height={30} rx={9} fill={ACC} />
      <text x={x} y={y - h / 2 + 1} className="svg-lbl" fontSize={13.5} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
        {label}
      </text>
      {/* input funnel (left) + output slot (right) */}
      <path d={`M ${x - w / 2 - 34} ${y - 18} L ${x - w / 2} ${y - 30} L ${x - w / 2} ${y + 30} L ${x - w / 2 - 34} ${y + 18} Z`} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
      <rect x={x + w / 2 - 4} y={y - 14} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.6} />
      {/* gear inside */}
      <g transform={`translate(${x - 40} ${y})`}>
        {[0, 60, 120, 180, 240, 300].map((a) => {
          /* quantized to 2dp — trig differs in the final ULP between the
             SSR engine and the browser; raw floats broke hydration once */
          const q = (v: number) => Math.round(v * 100) / 100;
          const ca = Math.cos((a * Math.PI) / 180);
          const sa = Math.sin((a * Math.PI) / 180);
          return <line key={a} x1={q(ca * 10)} y1={q(sa * 10)} x2={q(ca * 17)} y2={q(sa * 17)} stroke="var(--ink-3)" strokeWidth={2.6} strokeLinecap="round" />;
        })}
        <circle r={9} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
      </g>
    </g>
  );
}

export function PyFunctionsScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyFunctionsLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-06 · FUNCTIONS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepDef labels={L} /> : null}
      {step === 1 ? <StepCall labels={L} /> : null}
      {step === 2 ? <StepReturn labels={L} /> : null}
      {step === 3 ? <StepScope labels={L} /> : null}
      {step === 4 ? <StepDoc labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: a machine with a name ---------- */

function StepDef({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: "480px 310px" }}>
        <Machine x={480} y={310} label={L.machineName} />
        {/* the parameter slot on the funnel */}
        <Chip x={388} y={310} label={L.param} color={VIOLET} fontSize={11.5} h={26} w={100} />
      </motion.g>

      {/* the def code — defined, not executed */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={270} y={150} width={420} height={50} rx={10} fill="var(--panel)" />
        <text x={296} y={176} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>def</tspan>
          <tspan fill={CYAN}> greet</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={VIOLET}>name</tspan>
          <tspan fill="var(--ink-2)">):</tspan>
        </text>
        {/* the "defined, not executed" badge */}
        <Chip x={760} y={175} label="def ≠ run" color={AMBER} fontSize={10.5} h={24} w={110} />
      </motion.g>

      <Lbl x={480} y={452} size={12} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: the call & the argument ---------- */

function StepCall({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the call line */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={270} y={150} width={420} height={50} rx={10} fill="var(--panel)" />
        <text x={296} y={176} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={CYAN}>greet</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={GREEN}>&quot;سارة&quot;</tspan>
          <tspan fill="var(--ink-2)">)</tspan>
        </text>
      </motion.g>

      {/* the machine with a fresh frame */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Machine x={480} y={330} label={L.machineName} />
        {/* the argument chip traveling into the funnel */}
        <motion.g initial={{ opacity: 0, x: -110 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 1.0, ease: "easeIn" }}>
          <Chip x={290} y={324} label={'"سارة"'} color={GREEN} fontSize={11.5} h={27} w={110} />
        </motion.g>
        {/* the fresh stack frame inside */}
        <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.7, ...EASE }} style={{ transformOrigin: "520px 330px" }}>
          <rect x={460} y={296} width={150} height={68} rx={10} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
          <Lbl x={535} y={316} size={10} fill="var(--ink-2)">
            {L.frame}
          </Lbl>
          <text x={535} y={342} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET} data-dw-code="true">
            name = &quot;سارة&quot;
          </text>
        </motion.g>
      </motion.g>

      <Lbl x={480} y={470} size={12} fill="var(--ink-2)">
        {L.argument} → {L.param}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: return ends execution ---------- */

function StepReturn({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the code with the dead line after return */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <rect x={260} y={150} width={300} height={40} rx={9} fill="var(--panel)" />
        <text x={282} y={171} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>return</tspan>
          <tspan fill={CYAN}> greeting</tspan>
        </text>
        {/* the dead line — dimmed */}
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.5 }} transition={{ delay: 1.3, duration: 0.6 }}>
          <rect x={260} y={198} width={300} height={40} rx={9} fill="var(--panel)" opacity={0.5} />
          <text x={282} y={219} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--ink-2)" data-dw-code="true">
            print(&quot;لن يعمل&quot;)
          </text>
          <line x1={268} y1={188} x2={556} y2={250} stroke={DANGER} strokeWidth={1.6} opacity={0.6} />
        </motion.g>
      </motion.g>

      {/* the machine + result ribbon */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <Machine x={420} y={360} label={L.machineName} w={300} h={160} />
        {/* the result ribbon exits the slot */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, duration: 0.7, ease: "easeOut" }}>
          <rect x={586} y={346} width={200} height={48} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <text x={686} y={372} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN} data-dw-code="true">
            &quot;أهلًا سارة&quot;
          </text>
          <Lbl x={686} y={414} size={10.5} fill={GREEN}>
            {L.result}
          </Lbl>
        </motion.g>
      </motion.g>

      <Chip x={330} y={470} label={L.returnEnds} color={AMBER} fontSize={11} h={26} w={170} />
      <Chip x={640} y={470} label={L.linesAfter} color={DANGER} fontSize={11} h={26} w={170} />
    </motion.g>
  );
}

/* ---------- Step 4: a default & local scope ---------- */

function StepScope({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the def with default */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={240} y={150} width={480} height={50} rx={10} fill="var(--panel)" />
        <text x={266} y={176} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>def</tspan>
          <tspan fill={CYAN}> tea</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={VIOLET}>count</tspan>
          <tspan fill="var(--ink-2)">, </tspan>
          <tspan fill={VIOLET}>cups</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={CYAN}>3</tspan>
          <tspan fill="var(--ink-2)">):</tspan>
        </text>
      </motion.g>

      {/* the call with ONE argument */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <rect x={240} y={214} width={480} height={46} rx={10} fill="var(--panel)" />
        <text x={266} y={238} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={CYAN}>tea</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={CYAN}>2</tspan>
          <tspan fill="var(--ink-2)">)  </tspan>
          <tspan fill={GREEN}># cups = 3</tspan>
        </text>
      </motion.g>

      {/* two scopes: global + local */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        {/* global */}
        <rect x={150} y={300} width={280} height={150} rx={14} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <Lbl x={290} y={326} size={11.5} fill="var(--ink-2)">
          {L.globalScope}
        </Lbl>
        <rect x={190} y={346} width={200} height={40} rx={9} fill="var(--panel)" />
        <text x={290} y={367} className="svg-lbl" fontSize={12.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          tea ✓ · count ✗
        </text>
        <Lbl x={290} y={414} size={10} fill="var(--ink-2)">
          count = 2
        </Lbl>
        {/* local */}
        <rect x={530} y={300} width={280} height={150} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} />
        <Lbl x={670} y={326} size={11.5} fill={VIOLET}>
          {L.localScope}
        </Lbl>
        <rect x={570} y={346} width={200} height={40} rx={9} fill="var(--panel)" />
        <text x={670} y={367} className="svg-lbl" fontSize={12.5} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          count = 2 · cups = 3
        </text>
        <Lbl x={670} y={414} size={10} fill={VIOLET}>
          {L.defaultValue}
        </Lbl>
        {/* the wall between scopes */}
        <line x1={480} y1={300} x2={480} y2={450} stroke="var(--hairline)" strokeWidth={2} strokeDasharray="6 6" />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the docstring ---------- */

function StepDoc({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code block with the glowing docstring */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={230} y={160} width={500} height={240} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <text x={258} y={196} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>def</tspan>
          <tspan fill={CYAN}> greet</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={VIOLET}>name</tspan>
          <tspan fill="var(--ink-2)">):</tspan>
        </text>
        {/* the docstring — glowing */}
        <motion.rect x={244} y={214} width={440} height={58} rx={10} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0.14] }} transition={{ delay: 0.8, duration: 1.4, times: [0, 0.4, 1] }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
          <text x={258} y={234} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill={GREEN} data-dw-code="true">
            &quot;&quot;&quot;تحيّة قصيرة للضيف&quot;&quot;&quot;
          </text>
          <text x={258} y={256} className="svg-lbl" fontSize={10.5} dominantBaseline="middle" fill="var(--ink-2)">
            one purpose, one line, human words
          </text>
        </motion.g>
        {/* body lines */}
        <text x={258} y={296} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>msg</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={GREEN}>&quot;أهلًا&quot;</tspan>
          <tspan fill="var(--ink-2)"> + </tspan>
          <tspan fill={VIOLET}>name</tspan>
        </text>
        <text x={258} y={328} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>return</tspan>
          <tspan fill={VIOLET}> msg</tspan>
        </text>
      </motion.g>

      {/* help() reads it */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <rect x={700} y={200} width={180} height={120} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={790} y={226} size={11} fill={GREEN}>
          help(greet)
        </Lbl>
        <text x={790} y={258} className="svg-lbl" fontSize={10.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)" data-dw-code="true">
          &quot;تحيّة قصيرة للضيف&quot;
        </text>
        <Check x={790} y={292} size={16} color={GREEN} />
      </motion.g>

      <Chip x={480} y={446} label={L.docstring} color={GREEN} fontSize={11.5} h={27} w={160} />
    </motion.g>
  );
}
