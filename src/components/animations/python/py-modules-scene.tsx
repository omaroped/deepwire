"use client";

/* ============================================================
   M72 — py-modules guided scene (960×540)
   1. the file becomes a module — mytools.py → mytools
   2. import math — the whole module box, namespaced access
   3. from … import … as — one name pulled, aliased
   4. the __main__ guard — direct run vs import
   5. packages gather modules — shop/ folder + __init__.py
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyModulesLabels } from "./py-modules-labels";
import { PY_MODULES_SCENE_X1, PY_MODULES_SCENE_X2, PY_MODULES_SCENE_X3, PY_MODULES_SCENE_X4 } from "./py-modules-scene-texts";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

export function PyModulesScene({ step, labels }: GuidedSceneProps<PyModulesLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFileToModule labels={L} /> : null}
      {step === 1 ? <StepImport labels={L} /> : null}
      {step === 2 ? <StepFromImport labels={L} /> : null}
      {step === 3 ? <StepMainGuard labels={L} /> : null}
      {step === 4 ? <StepPackages labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the file becomes a module ---------- */

function StepFileToModule({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the file (left) — a document glyph */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <path d="M 240 190 L 340 190 L 380 230 L 380 400 L 240 400 Z" fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
        <path d="M 340 190 L 340 230 L 380 230" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={262} y1={262 + i * 26} x2={358} y2={262 + i * 26} stroke="var(--hairline)" strokeWidth={2.4} opacity={0.8} />
        ))}
        <Chip x={310} y={432} label={L.fileChip} color={CYAN} fontSize={11.5} h={27} w={140} />
      </motion.g>

      {/* the transformation arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
        <path d="M 420 295 L 540 295" stroke={ACC} strokeWidth={2.6} />
        <path d="M 554 295 L 538 287 L 538 303 Z" fill={ACC} />
        <Lbl x={487} y={272} size={12} fill={ACC}>
          import
        </Lbl>
      </motion.g>

      {/* the module (right) — a crate */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, ...EASE }}>
        <rect x={580} y={200} width={280} height={200} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
        <rect x={660} y={186} width={120} height={28} rx={9} fill={ACC} />
        <Lbl x={720} y={201} size={13} weight={800} anchor="middle" fill="var(--card)">
          {L.moduleChip}
        
            </Lbl>
        {/* the contents: greet function */}
        <rect x={610} y={240} width={220} height={44} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={720} y={263} size={12} weight={700} anchor="middle" fill={GREEN}>
          greet()
        
            </Lbl>
        <rect x={610} y={296} width={220} height={44} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={720} y={319} size={12} weight={700} anchor="middle" fill={GREEN}>
          helper()
        
            </Lbl>
        <Lbl x={720} y={382} size={12} fill="var(--ink-2)">
          {L.wholeModule}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: import fetches the whole module ---------- */

function StepImport({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the import line */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={330} y={150} width={300} height={46} rx={10} fill="var(--panel)" />
        <Lbl x={356} y={174} size={14} anchor="start" fill="var(--stage-ink)">
          <tspan fill={AMBER}>import</tspan>
          <tspan fill={CYAN}> math</tspan>
        
            </Lbl>
      </motion.g>

      {/* the math module crate */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={340} y={230} width={280} height={220} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
        <rect x={420} y={216} width={120} height={28} rx={9} fill={ACC} />
        <Lbl x={480} y={231} size={13} weight={800} anchor="middle" fill="var(--card)">
          math
        
            </Lbl>
        {["pi", "sqrt()", "floor()", "sin()"].map((nm, i) => (
          <motion.g key={nm} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 + i * 0.16, ...EASE }}>
            <rect x={370} y={262 + i * 44} width={220} height={36} rx={8} fill="var(--panel)" stroke={GREEN} strokeWidth={1.4} />
            <Lbl x={480} y={281 + i * 44} size={11.5} weight={600} anchor="middle" fill={GREEN}>
              {nm}
            
            </Lbl>
          </motion.g>
        ))}
      </motion.g>

      {/* namespaced access */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6, ...EASE }}>
        <rect x={660} y={250} width={220} height={110} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={770} y={276} size={11} fill={VIOLET}>
          {L.namespaced}
        </Lbl>
        <Lbl x={770} y={306} size={12.5} anchor="middle" fill="var(--stage-ink)">
          <tspan fill={CYAN}>math</tspan>
          <tspan fill="var(--ink-2)">.</tspan>
          <tspan fill={GREEN}>pi</tspan>
        
            </Lbl>
        <Lbl x={770} y={336} size={12.5} anchor="middle" fill="var(--stage-ink)">
          <tspan fill={CYAN}>math</tspan>
          <tspan fill="var(--ink-2)">.</tspan>
          <tspan fill={GREEN}>sqrt(9)</tspan>
          <tspan fill="var(--ink-2)"> → </tspan>
          <tspan fill={CYAN}>3.0</tspan>
        
            </Lbl>
        <Check x={770} y={384} size={17} color={GREEN} />
      </motion.g>

      <Note x={150} y={250} w={170} title={L.wholeModule} lines={["one name: math", "everything inside"]} color={ACC} />
    </motion.g>
  );
}

/* ---------- Step 3: from … import … as ---------- */

function StepFromImport({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the line */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={260} y={150} width={440} height={46} rx={10} fill="var(--panel)" />
        {/* code row (Q3.5 data-dw-code exemption) */}
        <g data-dw-code="true">
        <Lbl x={286} y={174} size={13.5} anchor="start" fill="var(--stage-ink)">
          <tspan fill={AMBER}>from</tspan>
          <tspan fill={CYAN}> math</tspan>
          <tspan fill={AMBER}> import</tspan>
          <tspan fill={GREEN}> sqrt</tspan>
          <tspan fill={AMBER}> as</tspan>
          <tspan fill={GREEN}> {PY_MODULES_SCENE_X1}</tspan>
        
            </Lbl>
        </g>
      </motion.g>

      {/* the module crate (left) with one slot extracted */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={180} y={250} width={240} height={180} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <rect x={240} y={236} width={120} height={28} rx={9} fill={ACC} />
        <Lbl x={300} y={251} size={12.5} weight={800} anchor="middle" fill="var(--card)">
          math
        
            </Lbl>
        {["pi", "sqrt()", "floor()"].map((nm, i) => {
          const isSqrt = nm === "sqrt()";
          return (
            <motion.g key={nm} initial={{ opacity: 1 }} animate={{ opacity: isSqrt ? 0.3 : 0.85 }} transition={{ delay: 1.2, duration: 0.5 }}>
              <rect x={205} y={280 + i * 44} width={190} height={36} rx={8} fill="var(--panel)" stroke={isSqrt ? AMBER : GREEN} strokeWidth={isSqrt ? 2 : 1.4} />
              <Lbl x={300} y={299 + i * 44} size={11.5} weight={600} anchor="middle" fill={isSqrt ? AMBER : GREEN}>
                {nm}
              
            </Lbl>
            </motion.g>
          );
        })}
      </motion.g>

      {/* the extracted name flies out */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 424 324 C 470 324 490 324 530 324" fill="none" stroke={AMBER} strokeWidth={2.4} strokeDasharray="6 5" />
        <path d="M 542 324 L 526 316 L 526 332 Z" fill={AMBER} />
      </motion.g>

      {/* the direct name + alias (right) */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <rect x={550} y={280} width={300} height={110} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
        <Lbl x={700} y={306} size={11} fill={AMBER}>
          {L.directName}
        </Lbl>
        <rect x={580} y={322} width={110} height={38} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={635} y={342} size={12.5} weight={700} anchor="middle" fill={GREEN}>
          sqrt
        
            </Lbl>
        <Lbl x={712} y={342} size={11} fill={AMBER}>
          {L.aliasChip} →
        </Lbl>
        <rect x={748} y={322} width={80} height={38} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.8} />
        <Lbl x={788} y={342} size={12.5} weight={700} anchor="middle" fill={VIOLET}>
          {PY_MODULES_SCENE_X2}</Lbl>
        <Lbl x={700} y={386} size={11} anchor="middle" fill="var(--ink-2)">
          {PY_MODULES_SCENE_X3}</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the __main__ guard ---------- */

function StepMainGuard({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the guarded file */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={230} y={160} width={500} height={170} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <Lbl x={258} y={196} size={12.5} anchor="start" fill="var(--stage-ink)">
          <tspan fill={AMBER}>if</tspan>
          <tspan fill={CYAN}> __name__</tspan>
          <tspan fill="var(--ink-2)"> == </tspan>
          <tspan fill={GREEN}>&quot;__main__&quot;</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
        
            </Lbl>
        <motion.rect x={248} y={210} width={340} height={34} rx={8} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: 0.12 }} transition={{ delay: 0.9, duration: 0.5 }} />
        {/* code row (Q3.5 data-dw-code exemption) */}
        <g data-dw-code="true">
        <Lbl x={296} y={228} size={12} anchor="start" fill="var(--stage-ink)">
          <tspan fill={CYAN}>run_tests()</tspan>
          <tspan fill="var(--ink-2)">   {PY_MODULES_SCENE_X4}</tspan>
        
            </Lbl>
        </g>
        <Lbl x={480} y={296} size={11} fill="var(--ink-2)">
          {L.mainGuard}
        </Lbl>
      </motion.g>

      {/* the two scenarios */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={140} y={390} width={310} height={110} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Chip x={295} y={418} label={L.directRun} color={GREEN} fontSize={11} h={25} w={150} />
        <Lbl x={295} y={452} size={12} anchor="middle" fill="var(--ink-2)">
          __name__ = &quot;__main__&quot;
        
            </Lbl>
        <Check x={295} y={478} size={16} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <rect x={510} y={390} width={310} height={110} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Chip x={665} y={418} label={L.imported} color={VIOLET} fontSize={11} h={25} w={150} />
        <Lbl x={665} y={452} size={12} anchor="middle" fill="var(--ink-2)">
          __name__ = &quot;mytools&quot;
        
            </Lbl>
        <Lbl x={665} y={480} size={12} fill="var(--ink-2)">
          block skipped ✓
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: packages gather modules ---------- */

function StepPackages({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the package folder */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        {/* the folder tab */}
        <path d="M 300 190 L 300 172 L 380 172 L 396 190 L 660 190 L 660 430 L 300 430 Z" fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
        <rect x={440} y={176} width={110} height={28} rx={9} fill={ACC} />
        <Lbl x={495} y={191} size={13} weight={800} anchor="middle" fill="var(--card)">
          {L.packageChip}
        
            </Lbl>
        {/* __init__.py — the package marker */}
        <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, ...EASE }} style={{ transformOrigin: "480px 236px" }}>
          <rect x={330} y={214} width={300} height={44} rx={9} fill={ACC} opacity={0.1} />
          <rect x={330} y={214} width={300} height={44} rx={9} fill="none" stroke={ACC} strokeWidth={1.8} />
          <Lbl x={480} y={237} size={12} weight={700} anchor="middle" fill={ACC}>
            {L.initFile}
          
            </Lbl>
        </motion.g>
        {/* the modules inside */}
        {[
          { y: 286, nm: "cart.py", c: GREEN },
          { y: 344, nm: "prices.py", c: GREEN },
          { y: 402, nm: " __pycache__/", c: CYAN },
        ].map((m, i) => (
          <motion.g key={m.nm} initial={{ opacity: 0, x: -14 }} animate={{ opacity: i === 2 ? 0.45 : 1, x: 0 }} transition={{ delay: 1.1 + i * 0.2, ...EASE }}>
            <path d={`M ${350} ${m.y - 14} L ${410} ${m.y - 14} L ${424} ${m.y} L ${424} ${m.y + 16} L ${350} ${m.y + 16} Z`} fill="var(--panel)" stroke={m.c} strokeWidth={1.6} />
            <Lbl x={488} y={m.y + 2} size={11.5} anchor="middle" fill={m.c}>
              {m.nm.trim()}
            
            </Lbl>
          </motion.g>
        ))}
      </motion.g>

      {/* the import path */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.7, ...EASE }}>
        <rect x={700} y={250} width={190} height={100} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={795} y={276} size={12} fill={VIOLET}>
          import
        </Lbl>
        <Lbl x={795} y={304} size={12} anchor="middle" fill="var(--stage-ink)">
          <tspan fill={CYAN}>shop</tspan>
          <tspan fill="var(--ink-2)">.</tspan>
          <tspan fill={GREEN}>cart</tspan>
        
            </Lbl>
        <Check x={795} y={332} size={15} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}
