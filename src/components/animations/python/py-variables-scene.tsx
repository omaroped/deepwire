"use client";

/* ============================================================
   M61 — py-variables guided scene (960×540)
   Variables as named boxes; Python nuance: names BIND to
   objects. Step 5 is an interactive sandbox.
   ============================================================ */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

export function PyVariablesScene({ step, labels }: GuidedSceneProps) {
  return (
    <Scene title={labels.title} dwg="DWG PY-01 · VARIABLES" accentVar="var(--mod-python)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>
      {step === 0 ? <StepBox labels={labels} /> : null}
      {step === 1 ? <StepAssign labels={labels} /> : null}
      {step === 2 ? <StepReassign labels={labels} /> : null}
      {step === 3 ? <StepBind labels={labels} /> : null}
      {step === 4 ? <StepTry labels={labels} /> : null}
    </Scene>
  );
}

/* ---------- a named box ---------- */

function NamedBox({
  x,
  y,
  name,
  value,
  color = "var(--mod-python)",
  w = 150,
}: {
  x: number;
  y: number;
  name: string;
  value: string;
  color?: string;
  w?: number;
}) {
  return (
    <g>
      {/* name tag */}
      <rect x={x - w / 2} y={y - 52} width={w} height={32} rx={8} fill="var(--panel)" stroke={color} strokeWidth={1.4} />
      <text x={x} y={y - 36} className="svg-lbl" fontSize={16} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color}>
        {name}
      </text>
      {/* the box */}
      <rect x={x - w / 2} y={y - 16} width={w} height={56} rx={10} fill="var(--card)" stroke={color} strokeWidth={2} />
      {/* value */}
      <text x={x} y={y + 14} className="svg-lbl" fontSize={22} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
        {value}
      </text>
      {/* tag to box connector */}
      <line x1={x} y1={y - 20} x2={x} y2={y - 16} stroke={color} strokeWidth={1.4} />
    </g>
  );
}

/* ---------- Step 1: a box with a name ---------- */

function StepBox({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, ...EASE }} style={{ transformOrigin: "480px 250px" }}>
        <NamedBox x={480} y={250} name="x" value="5" />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <Note x={330} y={380} w={300} title={labels.boxNote} lines={[labels.boxNoteText]} color="var(--mod-python)" />
      </motion.g>
      <Lbl x={480} y={160} size={15} fill="var(--ink-2)">
        {labels.boxHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: assignment ---------- */

function StepAssign({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* code line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.3 }}>
        <rect x={280} y={130} width={400} height={48} rx={10} fill="var(--panel)" />
        <text x={310} y={155} className="svg-lbl" fontSize={19} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill="var(--net-violet)">x</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill="var(--net-amber)">5</tspan>
          <tspan fill="var(--ink-2)"> · </tspan>
          <tspan fill="var(--net-violet)">name</tspan>
          <tspan fill="var(--ink-2)"> = </tspan>
          <tspan fill="var(--net-green)">"DeepWire"</tspan>
        </text>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <NamedBox x={330} y={300} name="x" value="5" />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, ...EASE }}>
        <NamedBox x={630} y={300} name="name" value='"DeepWire"' w={190} />
      </motion.g>
      <Lbl x={480} y={420} size={15} fill="var(--ink-2)">
        {labels.assignHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: reassignment ---------- */

function StepReassign({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <rect x={280} y={120} width={400} height={48} rx={10} fill="var(--panel)" />
      <text x={320} y={145} className="svg-lbl" fontSize={19} dominantBaseline="middle" fill="var(--stage-ink)">
        <tspan fill="var(--net-violet)">x</tspan>
        <tspan fill="var(--ink-2)"> = </tspan>
        <tspan fill="var(--net-amber)">5</tspan>
        <tspan fill="var(--ink-2)"> → </tspan>
        <tspan fill="var(--net-violet)">x</tspan>
        <tspan fill="var(--ink-2)"> = </tspan>
        <tspan fill="var(--net-amber)">7</tspan>
      </text>
      <NamedBox x={430} y={280} name="x" value="7" />
      {/* the old value appears beside the box, then sinks away and fades
          (M15: never at rest over the name tag or the new value) */}
      <motion.text
        initial={{ opacity: 0, x: 0, y: 0 }}
        animate={{ opacity: [0, 0.85, 0.85, 0], x: [0, 0, -26, -58], y: [0, 0, 26, 62] }}
        transition={{ delay: 0.9, duration: 1.7, times: [0, 0.22, 0.6, 1], ease: "easeOut" }}
        x={330}
        y={300}
        className="svg-lbl"
        fontSize={20}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="var(--ink-2)"
      >
        5
      </motion.text>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.4 }}>
        <Note x={600} y={360} w={290} title={labels.reassignNote} lines={[labels.reassignNoteText]} color="var(--net-amber)" />
      </motion.g>
      <Lbl x={480} y={470} size={15} fill="var(--ink-2)">
        {labels.reassignHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: names bind to objects ---------- */

function StepBind({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <rect x={280} y={120} width={400} height={48} rx={10} fill="var(--panel)" />
      <text x={320} y={145} className="svg-lbl" fontSize={19} dominantBaseline="middle" fill="var(--stage-ink)">
        <tspan fill="var(--net-violet)">a</tspan>
        <tspan fill="var(--ink-2)"> = </tspan>
        <tspan fill="var(--net-amber)">100</tspan>
        <tspan fill="var(--ink-2)"> · </tspan>
        <tspan fill="var(--net-violet)">b</tspan>
        <tspan fill="var(--ink-2)"> = </tspan>
        <tspan fill="var(--net-violet)">a</tspan>
      </text>
      {/* object */}
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, ...EASE }} style={{ transformOrigin: "480px 300px" }}>
        <rect x={410} y={270} width={140} height={60} rx={12} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={2} />
        <text x={480} y={302} className="svg-lbl" fontSize={24} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--net-amber)">
          100
        </text>
        <Lbl x={480} y={354} size={12.5} fill="var(--ink-2)">
          {labels.objectLabel}
        </Lbl>
      </motion.g>
      {/* two name tags pointing at it */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <rect x={200} y={200} width={90} height={34} rx={9} fill="var(--panel)" stroke="var(--net-violet)" strokeWidth={1.4} />
        <text x={245} y={218} className="svg-lbl" fontSize={16} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--net-violet)">
          a
        </text>
        <path d="M 290 222 C 350 240 390 260 428 278" fill="none" stroke="var(--net-violet)" strokeWidth={1.6} />
        <rect x={670} y={200} width={90} height={34} rx={9} fill="var(--panel)" stroke="var(--net-cyan)" strokeWidth={1.4} />
        <text x={715} y={218} className="svg-lbl" fontSize={16} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--net-cyan)">
          b
        </text>
        <path d="M 670 222 C 610 240 570 260 532 278" fill="none" stroke="var(--net-cyan)" strokeWidth={1.6} />
      </motion.g>
      <Lbl x={480} y={420} size={15} fill="var(--ink-2)">
        {labels.bindHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: interactive sandbox ---------- */

function StepTry({ labels }: { labels: Record<string, string> }) {
  const [val, setVal] = useState(3);
  const [other, setOther] = useState(100);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <NamedBox x={300} y={250} name="x" value={String(val)} />
      <NamedBox x={660} y={250} name="y" value={String(other)} />
      {/* stepper buttons */}
      {[
        { x: 220, y: 250, d: -1, label: "−" },
        { x: 380, y: 250, d: +1, label: "+" },
        { x: 580, y: 250, d: -5, label: "−5" },
        { x: 740, y: 250, d: +5, label: "+5" },
      ].map((b) => (
        <g
          key={`${b.x}`}
          style={{ cursor: "pointer" }}
          onClick={() => (b.x < 480 ? setVal((v) => v + b.d) : setOther((v) => v + b.d))}
        >
          <circle cx={b.x} cy={b.y} r={17} fill="var(--card)" stroke="var(--mod-python)" strokeWidth={1.6} />
          <text x={b.x} y={b.y + 1} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--mod-python-text)">
            {b.label}
          </text>
        </g>
      ))}
      {/* live output console — state-sync rulebook */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={280} y={380} width={400} height={86} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={480} y={404} size={12.5} fill="var(--ink-2)">
          {labels.consoleLabel}
        </Lbl>
        <text x={480} y={434} className="svg-lbl" fontSize={17} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill="var(--net-violet)">x + y</tspan>
          <tspan fill="var(--ink-2)"> → </tspan>
          <tspan fill="var(--net-green)">{val + other}</tspan>
        </text>
      </motion.g>
      <Check x={716} y={423} size={20} color="var(--net-green)" />
      <Lbl x={480} y={160} size={15} fill="var(--ink-2)">
        {labels.tryHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- labels ---------- */

export interface PyVariablesLabels {
  title: string;
  boxHint: string;
  boxNote: string;
  boxNoteText: string;
  assignHint: string;
  reassignNote: string;
  reassignNoteText: string;
  reassignHint: string;
  objectLabel: string;
  bindHint: string;
  consoleLabel: string;
  tryHint: string;
}

export const PY_VARIABLES_SCENE_LABELS: Record<"ar" | "en", PyVariablesLabels> = {
  ar: {
    title: "المتغيرات",
    boxHint: "المتغير: صندوق يحمل اسمًا، وفيه قيمة",
    boxNote: "الاسم على الملصق",
    boxNoteText: "تختارون الاسم (x مثلًا) ليصير العنوان الذي تخاطبون به القيمة داخل البرنامج.",
    assignHint: "علامة = تسند القيمة إلى الاسم: الرقم يسقط في صندوقه",
    reassignNote: "ماذا حدث للقيمة القديمة؟",
    reassignNoteText: "الإسناد الجديد يستبدل القيمة — والقيمة القديمة (5) تُنسى وتذهب.",
    reassignHint: "إعادة الإسناد لا تجمع ولا تعدِّل — تستبدل فقط",
    objectLabel: "الكائن 100",
    bindHint: "في بايثون، الأسماء ملصقات تُلصق على الكائنات — والاسمان a و b يشيران الآن إلى الكائن نفسه",
    consoleLabel: "المخرجات الحية",
    tryHint: "انقروا الأزرار لتغيير القيمتين وشاهدوا المجموع يتحدث فورًا",
  },
  en: {
    title: "Variables",
    boxHint: "A variable: a box with a name, holding a value",
    boxNote: "The name on the tag",
    boxNoteText: "You choose the name (say x) — it becomes the address you use to reach the value inside your program.",
    assignHint: "The = sign assigns value to name: the number drops into its box",
    reassignNote: "What happened to the old value?",
    reassignNoteText: "New assignment replaces — the old value (5) is forgotten and discarded.",
    reassignHint: "Reassignment doesn't add or modify — it replaces",
    objectLabel: "the object 100",
    bindHint: "In Python, names are tags stuck on objects — both a and b now point at the very same object",
    consoleLabel: "Live output",
    tryHint: "Click the steppers to change both values and watch the sum update instantly",
  },
};
