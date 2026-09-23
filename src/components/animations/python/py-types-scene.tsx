"use client";

/* ============================================================
   M62 — py-types guided scene (960×540)
   1. the type badge — int and str values wearing their badges
   2. an integer with no ceiling — doubling cascade, no overflow
   3. a 64-bit decimal — 0.1 + 0.2 machine with the long tail
   4. a sealed Unicode text — mutation rejected (immutable str)
   5. the name flips; the value declares — dynamic typing
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyTypesLabels } from "./py-types-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* a value chip wearing its type badge */
function TypedValue({ x, y, value, badge, color, w = 120 }: { x: number; y: number; value: string; badge: string; color: string; w?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 24} width={w} height={48} rx={10} fill="var(--card)" stroke={color} strokeWidth={2} />
      <text x={x} y={y + 1} className="svg-lbl" fontSize={17} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
        {value}
      </text>
      {/* the badge clipped on the value's corner */}
      <rect x={x + w / 2 - 34} y={y - 34} width={54} height={21} rx={7} fill={color} />
      <text x={x + w / 2 - 7} y={y - 23.5} className="svg-lbl" fontSize={11} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
        {badge}
      </text>
    </g>
  );
}

export function PyTypesScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyTypesLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-02 · TYPES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepBadge labels={L} /> : null}
      {step === 1 ? <StepInt labels={L} /> : null}
      {step === 2 ? <StepFloat labels={L} /> : null}
      {step === 3 ? <StepStr labels={L} /> : null}
      {step === 4 ? <StepDynamic labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the type badge ---------- */

function StepBadge({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <TypedValue x={330} y={280} value="5" badge="int" color={CYAN} w={110} />
        <Lbl x={330} y={336} size={11} fill="var(--ink-2)">
          {L.intValue}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <TypedValue x={630} y={280} value={'"مرحبا"'} badge="str" color={GREEN} w={150} />
        <Lbl x={630} y={336} size={11} fill="var(--ink-2)">
          {L.strValue}
        </Lbl>
      </motion.g>

      {/* the names pointing at values — nameless of type */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <rect x={280} y={170} width={100} height={32} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <text x={330} y={186} className="svg-lbl" fontSize={14} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          n
        </text>
        <path d="M 330 202 L 330 252" stroke={VIOLET} strokeWidth={1.6} />
        <rect x={580} y={170} width={100} height={32} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <text x={630} y={186} className="svg-lbl" fontSize={14} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          s
        </text>
        <path d="M 630 202 L 630 252" stroke={VIOLET} strokeWidth={1.6} />
      </motion.g>

      <Chip x={480} y={430} label={L.badgePart} color={ACC} fontSize={11.5} h={27} w={230} />
    </motion.g>
  );
}

/* ---------- Step 2: an integer with no ceiling ---------- */

function StepInt({ labels: L }: { labels: PyTypesLabels }) {
  /* doubling cascade with exact values */
  const doublings = ["2", "4", "8", "16", "1024", "1048576"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the doubling steps */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        {doublings.map((v, i) => (
          <motion.g key={v} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.28, ...EASE }} style={{ transformOrigin: `${190 + i * 120}px 280px` }}>
            <TypedValue x={190 + i * 120} y={280} value={v} badge="int" color={CYAN} w={104} />
            {i < doublings.length - 1 ? (
              <path d={`M ${248 + i * 120} 280 L ${276 + i * 120} 280`} stroke="var(--ink-3)" strokeWidth={1.6} markerEnd={undefined} />
            ) : null}
          </motion.g>
        ))}
        {/* ×2 labels between */}
        {doublings.slice(0, -1).map((_, i) => (
          <Lbl key={i} x={262 + i * 120} y={258} size={11} fill={AMBER}>
            ×2
          </Lbl>
        ))}
      </motion.g>

      {/* the overflow monitor — forever silent */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, ...EASE }}>
        <rect x={300} y={380} width={360} height={92} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={480} y={408} size={12} fill="var(--ink-2)">
          overflow monitor
        </Lbl>
        <Lbl x={480} y={440} size={15} weight={700} fill={GREEN}>
          {L.noOverflow}
        </Lbl>
      </motion.g>

      <Chip x={480} y={180} label={L.noCeiling} color={CYAN} fontSize={12} h={28} w={150} />
    </motion.g>
  );
}

/* ---------- Step 3: a 64-bit decimal ---------- */

function StepFloat({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the adding machine */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        {/* two input discs */}
        <TypedValue x={260} y={280} value="0.1" badge="float" color={AMBER} w={110} />
        <Lbl x={370} y={280} size={22} weight={800} fill="var(--ink-2)">
          +
        </Lbl>
        <TypedValue x={480} y={280} value="0.2" badge="float" color={AMBER} w={110} />
        {/* the machine */}
        <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7, ...EASE }} style={{ transformOrigin: "610px 280px" }}>
          <rect x={580} y={240} width={60} height={80} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
          <g stroke={AMBER} strokeWidth={1.8} fill="none">
            <line x1={598} y1={266} x2={622} y2={266} />
            <line x1={598} y1={280} x2={622} y2={280} />
            <line x1={598} y1={294} x2={622} y2={294} />
            <line x1={604} y1={300} x2={616} y2={288} />
          </g>
        </motion.g>
        {/* the output with the long tail */}
        <motion.g initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, ...EASE }}>
          <rect x={668} y={252} width={224} height={56} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
          <text x={780} y={273} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
            0.30000000000000004
          </text>
          <Lbl x={780} y={336} size={10.5} fill={DANGER}>
            {L.unexpectedTail}
          </Lbl>
        </motion.g>
      </motion.g>

      <Note x={250} y={380} w={300} title={L.bits64} lines={[L.s3Hint]} color={AMBER} />
    </motion.g>
  );
}

/* ---------- Step 4: a sealed Unicode text ---------- */

function StepStr({ labels: L }: { labels: PyTypesLabels }) {
  /* the text rendered char by char in sealed cells */
  const chars = ["م", "ر", "ح", "ب", "ا"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the sealed text — char cells in a locked strip */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={300} y={200} width={360} height={90} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
        {/* the wax seal */}
        <circle cx={300} cy={200} r={17} fill={GREEN} opacity={0.85} />
        <path d="M 300 190 L 307 196 L 304 206 L 296 206 L 293 196 Z" fill="var(--card)" opacity={0.7} />
        {/* the word renders CONNECTED (one text element — Arabic letters must
            never be isolated); char boundaries shown as ticks on a ruler below */}
        <motion.text
          x={480}
          y={244}
          className="svg-lbl"
          fontSize={30}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--stage-ink)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          /* R7.2: the demo string is Arabic content — per-string direction
             inline (motion.text keeps its own entrance animation) */
          style={{ direction: "rtl", unicodeBidi: "isolate" }}
        >
          مرحبا
        </motion.text>
        {/* the codepoint ruler — each tick = one Unicode code point */}
        {chars.map((c, i) => (
          <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.9 + i * 0.14, duration: 0.3 }}>
            <line x1={351 + i * 62} y1={266} x2={351 + i * 62} y2={274} stroke="var(--ink-3)" strokeWidth={1.2} />
            <text x={351 + i * 62} y={284} className="svg-lbl" fontSize={8.5} textAnchor="middle" fill="var(--ink-2)">
              {`U+0${c.charCodeAt(0).toString(16).toUpperCase()}`}
            </text>
          </motion.g>
        ))}
        <Lbl x={480} y={322} size={11} fill="var(--ink-2)">
          {L.sealed}
        </Lbl>
      </motion.g>

      {/* the mutation attempt — rejected */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <rect x={280} y={370} width={400} height={54} rx={10} fill="var(--panel)" />
        <text x={470} y={398} className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>s</tspan>
          <tspan fill="var(--ink-2)">[0] = </tspan>
          <tspan fill={GREEN}>&quot;z&quot;</tspan>
        </text>
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.9, duration: 0.25 }} style={{ transformOrigin: "700px 397px" }}>
          <Cross x={700} y={397} size={22} />
          <line x1={716} y1={397} x2={736} y2={397} stroke={DANGER} strokeWidth={1.4} strokeDasharray="3 3" />
          <Lbl x={800} y={398} size={12} weight={700} fill={DANGER}>
            {L.rejection}
          </Lbl>
        </motion.g>
      </motion.g>

      <Chip x={480} y={462} label={L.immutable} color={GREEN} fontSize={11.5} h={27} w={190} />
    </motion.g>
  );
}

/* ---------- Step 5: the name flips; the value declares ---------- */

function StepDynamic({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <rect x={250} y={150} width={460} height={48} rx={10} fill="var(--panel)" />
        <text x={480} y={175} className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>x</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={CYAN}>5</tspan>
          <tspan fill="var(--ink-2)"> … </tspan>
          <tspan fill={VIOLET}>x</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill={GREEN}>"خمسة"</tspan>
        </text>
      </motion.g>

      {/* the name tag x (unchanged) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <rect x={430} y={230} width={100} height={34} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        <text x={480} y={247} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          x
        </text>
        <Lbl x={480} y={196} size={10.5} fill={VIOLET}>
          {L.nameFlips}
        </Lbl>
      </motion.g>

      {/* the old int value — attached at rest, then detaches and sinks away */}
      <motion.g
        initial={{ opacity: 1, y: 0, x: 0 }}
        animate={{ opacity: [1, 1, 1, 0], y: [0, 0, 20, 52], x: [0, 0, -22, -50] }}
        transition={{ delay: 0.9, duration: 1.8, times: [0, 0.35, 0.7, 1], ease: "easeIn" }}
      >
        <TypedValue x={250} y={330} value="5" badge="int" color={CYAN} w={110} />
      </motion.g>
      <motion.path d="M 410 316 C 380 320 356 324 336 330" fill="none" stroke={VIOLET} strokeWidth={1.6} strokeDasharray="4 5" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0] }} transition={{ delay: 0.9, duration: 1.2 }} />

      {/* the new str value arrives */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.0, ...EASE }}>
        <TypedValue x={700} y={330} value={'"خمسة"'} badge="str" color={GREEN} w={150} />
      </motion.g>
      <motion.path d="M 530 316 C 570 322 620 326 646 330" fill="none" stroke={VIOLET} strokeWidth={1.6} strokeDasharray="4 5" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 2.3, duration: 0.5 }} />

      <Chip x={480} y={440} label={L.typeFollowsValue} color={ACC} fontSize={11.5} h={27} w={200} />
      <Lbl x={480} y={494} size={12} fill="var(--ink-2)">
        {L.dynamicChip}
      </Lbl>
    </motion.g>
  );
}
