"use client";

/* ============================================================
   M46 — rb-origins guided scene (960×540)
   From the word "robota" to a working definition.
   Steps: the word → the fiction (timeline) → the definition
   (sense/think/act anatomy) → who counts as a robot? →
   from fiction to reality.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Device, Check, Cross } from "../shared";
import { textDir } from "../typography";
import type { GuidedSceneProps } from "../registry";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

export function RbOriginsScene({ step, labels }: GuidedSceneProps) {
  return (
    <Scene title={labels.title} dwg="DWG RBT-01 · ROBOT ORIGINS" accentVar="var(--mod-robotics)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>
      {step === 0 ? <StepWord labels={labels} /> : null}
      {step === 1 ? <StepFiction labels={labels} /> : null}
      {step === 2 ? <StepDefinition labels={labels} /> : null}
      {step === 3 ? <StepWhoCounts labels={labels} /> : null}
      {step === 4 ? <StepReality labels={labels} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the word ---------- */

function StepWord({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, ...EASE }} style={{ transformOrigin: "480px 200px" }}>
        <text x={480} y={200} className="svg-lbl" fontSize={56} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          ROBOTA
        </text>
      </motion.g>
      <Lbl x={480} y={262} size={17} fill="var(--ink-2)">
        {labels.wordMeaning}
      </Lbl>
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <Note x={300} y={310} w={360} title={labels.wordOrigin} lines={[labels.wordOriginText]} color="var(--mod-robotics)" />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the fiction timeline ---------- */

function StepFiction({ labels }: { labels: Record<string, string> }) {
  const events = [
    { x: 160, y: 300, year: "1920", label: labels.ev1920 },
    { x: 360, y: 300, year: "1942", label: labels.ev1942 },
    { x: 560, y: 300, year: "1950", label: labels.ev1950 },
    { x: 760, y: 300, year: "1956", label: labels.ev1956 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <line x1={120} y1={300} x2={840} y2={300} stroke="var(--ink-3)" strokeWidth={2} />
      {events.map((e, i) => (
        <motion.g key={e.year} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.18, ...EASE }}>
          <circle cx={e.x} cy={300} r={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2.4} />
          <Chip x={e.x} y={240} label={e.year} color="var(--mod-robotics)" fontSize={14} />
          <foreignObject x={e.x - 90} y={326} width={180} height={80}>
            {/* Q3.2 — font by role (R7.1) + per-string direction (R7.2) */}
            <div
              className="svg-lbl"
              style={{
                fontSize: 13,
                lineHeight: 1.5,
                textAlign: "center",
                color: "var(--ink-2)",
                direction: textDir(e.label),
                unicodeBidi: "isolate",
              }}
            >
              {e.label}
            </div>
          </foreignObject>
        </motion.g>
      ))}
      <Lbl x={480} y={150} size={15} fill="var(--ink-2)">
        {labels.fictionHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: the definition ----------
   Q1.6 layout contract for this step: the robot glyph owns the band
   y≈100..170 (drawn LAST — a key glyph is never covered, R6.10); the
   three pillar cards own y=220..354 with a content-derived height
   (header 26 + worst-case 4 wrapped EN lines ≈ 80 + padding) and
   overflow-visible text boxes, so no language/font metric can clip
   them (R6.9); the definition note owns the bottom band. */

const PILLAR_CARD_TOP = 220;
const PILLAR_CARD_H = 134;
const PILLAR_TEXT_H = 80;

function StepDefinition({ labels }: { labels: Record<string, string> }) {
  const pillars = [
    { x: 190, y: PILLAR_CARD_TOP, title: labels.pillarSense, text: labels.pillarSenseText, color: "var(--net-cyan)" },
    { x: 480, y: PILLAR_CARD_TOP, title: labels.pillarThink, text: labels.pillarThinkText, color: "var(--net-violet)" },
    { x: 770, y: PILLAR_CARD_TOP, title: labels.pillarAct, text: labels.pillarActText, color: "var(--net-amber)" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* pillar cards first; the robot draws after them (never covered) */}
      {pillars.map((p, i) => (
        <motion.g key={p.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.18, ...EASE }}>
          <rect x={p.x - 105} y={p.y} width={210} height={PILLAR_CARD_H} rx={12} fill="var(--card)" stroke={p.color} strokeWidth={1.6} />
          <Lbl x={p.x} y={p.y + 26} size={15} fill={p.color} weight={700}>
            {p.title}
          </Lbl>
          <foreignObject x={p.x - 92} y={p.y + 40} width={184} height={PILLAR_TEXT_H} style={{ overflow: "visible" }}>
            {/* Q3.2 — font by role (R7.1) + per-string direction (R7.2) */}
            <div
              className="svg-lbl"
              style={{ fontSize: 12.5, lineHeight: 1.5, color: "var(--ink-2)", direction: textDir(p.text), unicodeBidi: "isolate" }}
            >
              {p.text}
            </div>
          </foreignObject>
          <line x1={p.x} y1={p.y} x2={480} y2={182} stroke={p.color} strokeWidth={1.2} strokeDasharray="3 5" opacity={0.6} />
        </motion.g>
      ))}
      <Lbl x={480} y={196} size={14} fill="var(--ink-2)">
        {labels.definitionHint}
      </Lbl>
      <Device x={480} y={140} kind="robot" color="var(--mod-robotics)" scale={1.7} labelBelow={false} />
      <Note x={240} y={392} w={480} title={labels.definitionTitle} lines={[labels.definitionText]} color="var(--mod-robotics)" />
    </motion.g>
  );
}

/* ---------- Step 4: who counts? ---------- */

function StepWhoCounts({ labels }: { labels: Record<string, string> }) {
  const items = [
    { x: 240, y: 170, name: labels.itemWasher, robot: false, why: labels.itemWasherWhy },
    { x: 240, y: 330, name: labels.itemElevator, robot: false, why: labels.itemElevatorWhy },
    { x: 720, y: 170, name: labels.itemArm, robot: true, why: labels.itemArmWhy },
    { x: 720, y: 330, name: labels.itemVacuum, robot: true, why: labels.itemVacuumWhy },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={240} y={120} size={15} fill="var(--ink-2)">
        {labels.notRobots}
      </Lbl>
      <Lbl x={720} y={120} size={15} fill="var(--ink-2)">
        {labels.robots}
      </Lbl>
      {items.map((it, i) => (
        <motion.g key={it.name} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 + i * 0.15, ...EASE }} style={{ transformOrigin: `${it.x}px ${it.y + 30}px` }}>
          <rect x={it.x - 160} y={it.y} width={320} height={120} rx={14} fill="var(--card)" stroke={it.robot ? "var(--net-green)" : "var(--hairline)"} strokeWidth={it.robot ? 2 : 1.4} />
          {/* Q3.2: through Lbl → per-string direction (Arabic card names) */}
          <Lbl x={it.x} y={it.y + 32} size={17} weight={700}>
            {it.name}
          </Lbl>
          <foreignObject x={it.x - 140} y={it.y + 48} width={280} height={56}>
            {/* Q3.2 — font by role (R7.1): prose renders in the text
                families (the old inline mono-first stack gave Arabic
                wide monospace gaps), and direction follows the string
                itself (R7.2) instead of the LTR scene root. */}
            <div
              className="svg-lbl"
              style={{ fontSize: 12.5, lineHeight: 1.5, textAlign: "center", color: "var(--ink-2)", direction: textDir(it.why), unicodeBidi: "isolate" }}
            >
              {it.why}
            </div>
          </foreignObject>
          {it.robot ? <Check x={it.x + 130} y={it.y + 24} size={20} color="var(--net-green)" /> : <Cross x={it.x + 130} y={it.y + 24} size={20} color="var(--ink-3)" />}
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 5: fiction → reality ---------- */

function StepReality({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* left: fiction (book) */}
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15, ...EASE }}>
        <rect x={120} y={180} width={200} height={150} rx={12} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} />
        <line x1={220} y1={180} x2={220} y2={330} stroke="var(--net-violet)" strokeWidth={1.6} />
        <Lbl x={220} y={230} size={16} fill="var(--net-violet)" weight={700}>
          R.U.R.
        </Lbl>
        <Lbl x={220} y={262} size={13} fill="var(--ink-2)">
          1920
        </Lbl>
      </motion.g>
      {/* arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
        <path d="M 345 255 L 610 255" stroke="var(--mod-robotics)" strokeWidth={2.4} />
        <path d="M 600 247 L 616 255 L 600 263" fill="none" stroke="var(--mod-robotics)" strokeWidth={2.4} />
        <Lbl x={480} y={236} size={14} fill="var(--ink-2)">
          {labels.span41}
        </Lbl>
      </motion.g>
      {/* right: reality (factory arm) */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={630} y={170} width={220} height={170} rx={12} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2} />
        <g transform="translate(740 290)">
          <rect x={-30} y={24} width={60} height={9} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
          <rect x={-6} y={-40} width={12} height={66} rx={5} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
          <g transform="translate(0 -40)">
            <animateTransform attributeName="transform" type="rotate" additive="sum" values="0;-30;20;-30;0" dur="9s" repeatCount="indefinite" />
            <rect x={-4} y={-4} width={52} height={8} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
            <g transform="translate(52 0)">
              <animateTransform attributeName="transform" type="rotate" additive="sum" values="0;55;-20;55;0" dur="9s" repeatCount="indefinite" />
              <rect x={-3} y={-3} width={40} height={6} rx={3} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
            </g>
          </g>
        </g>
        <Lbl x={740} y={200} size={14} fill="var(--mod-robotics-text)" weight={700}>
          Unimate · 1961
        </Lbl>
      </motion.g>
      <Lbl x={480} y={400} size={15} fill="var(--ink-2)">
        {labels.realityHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- labels ---------- */

export interface RbOriginsLabels {
  title: string;
  wordMeaning: string;
  wordOrigin: string;
  wordOriginText: string;
  fictionHint: string;
  ev1920: string;
  ev1942: string;
  ev1950: string;
  ev1956: string;
  pillarSense: string;
  pillarSenseText: string;
  pillarThink: string;
  pillarThinkText: string;
  pillarAct: string;
  pillarActText: string;
  definitionHint: string;
  definitionTitle: string;
  definitionText: string;
  notRobots: string;
  robots: string;
  itemWasher: string;
  itemWasherWhy: string;
  itemElevator: string;
  itemElevatorWhy: string;
  itemArm: string;
  itemArmWhy: string;
  itemVacuum: string;
  itemVacuumWhy: string;
  span41: string;
  realityHint: string;
}

export const RB_ORIGINS_SCENE_LABELS: Record<"ar" | "en", RbOriginsLabels> = {
  ar: {
    title: "ما هو الروبوت؟",
    wordMeaning: "«العمل القسري» — من التشيكية القديمة",
    wordOrigin: "من أين جاءت الكلمة؟",
    wordOriginText: "من مسرحية R.U.R. للكاتب التشيكي كارل تشابيك عام 1920؛ اقترحها أخيه يوزف.",
    fictionHint: "ثلاثة عقود من الخيال سبقت أول آلة حقيقية",
    ev1920: "مسرحية R.U.R. تُقدِّم كلمة «روبوت» للعالم",
    ev1942: "أسيموف يصوغ القوانين الثلاثة للروبوتات",
    ev1950: "أدب الخيال العلمي يزدهر بالآلات البشرية (Android)",
    ev1956: "مؤتمر دارتموث يولِّد مصطلح «الذكاء الاصطناعي»",
    pillarSense: "يُحِسّ",
    pillarSenseText: "مستشعرات تقرأ العالم: كاميرات، مفاوضات، ليزر",
    pillarThink: "يُفكِّر",
    pillarThinkText: "حساب يفسر ما حسّ به ويقرر الخطوة التالية",
    pillarAct: "يتحرَّك",
    pillarActText: "مشغِّلات تنفذ القرار في العالم الفيزيائي",
    definitionHint: "الروبوت = آلة تُحِسّ وتُفكِّر وتتحرَّك — الثلاثة معًا",
    definitionTitle: "التعريف العملي",
    definitionText: "معالج متعدد الأغراض قابل لإعادة البرمجة، يتحرك ويؤثر في محيطه.",
    notRobots: "ليست روبوتات",
    robots: "روبوتات",
    itemWasher: "الغسالة",
    itemWasherWhy: "تتحرك لكنها لا تحسّ بمحيطها ولا تقرر — برنامج ثابت فقط",
    itemElevator: "المصعد",
    itemElevatorWhy: "يستشعر الأزرار لكنه لا يعيد برمجة سلوكه وفق الموقف",
    itemArm: "الذراع الصناعية",
    itemArmWhy: "تحسّ بالمفاصل، تفكر بالمسار، وتتحرك بدقة",
    itemVacuum: "مكنسة الروبوت",
    itemVacuumWhy: "خرائط الغرفة، تقرر المسار، وتتفادى العوائق",
    span41: "41 عامًا",
    realityHint: "من مسرحية براغ إلى خط إنتاج في نيوجيرسي — الفكرة انتظرت التقنية",
  },
  en: {
    title: "What is a Robot?",
    wordMeaning: "\"forced labor\" — from old Czech",
    wordOrigin: "Where did the word come from?",
    wordOriginText: "From Karel Čapek's 1920 play R.U.R.; his brother Josef coined it.",
    fictionHint: "Three decades of fiction preceded the first real machine",
    ev1920: "R.U.R. introduces the word \"robot\" to the world",
    ev1942: "Asimov formulates the Three Laws of Robotics",
    ev1950: "Science fiction flourishes with androids",
    ev1956: "The Dartmouth workshop coins \"artificial intelligence\"",
    pillarSense: "SENSE",
    pillarSenseText: "Sensors reading the world: cameras, encoders, lasers",
    pillarThink: "THINK",
    pillarThinkText: "Computation interpreting what was sensed and deciding the next step",
    pillarAct: "ACT",
    pillarActText: "Actuators executing the decision in the physical world",
    definitionHint: "A robot = a machine that senses, thinks and acts — all three",
    definitionTitle: "The working definition",
    definitionText: "A reprogrammable, multifunctional manipulator that moves and affects its environment.",
    notRobots: "Not robots",
    robots: "Robots",
    itemWasher: "Washing machine",
    itemWasherWhy: "It moves but neither senses its environment nor decides — fixed program",
    itemElevator: "Elevator",
    itemElevatorWhy: "It senses buttons but never reprograms its behavior per situation",
    itemArm: "Industrial arm",
    itemArmWhy: "Senses its joints, thinks about paths, moves precisely",
    itemVacuum: "Robot vacuum",
    itemVacuumWhy: "Maps the room, plans a route, avoids obstacles",
    span41: "41 years",
    realityHint: "From a Prague stage to a New Jersey production line — the idea waited for the technology",
  },
};
