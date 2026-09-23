"use client";

/* ============================================================
   M71 — py-oop guided scene (960×540)
   1. the class is a blueprint — drawn on drafting paper
   2. birth through __init__ — the call stamps an instance
   3. attributes & methods — the object's card
   4. inheritance bridges across — Drone(Robot)
   5. super() calls the parent — parent init runs first
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, CodeTspan } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyOopLabels } from "./py-oop-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* the blueprint frame — drafting-paper style */
function BlueprintFrame({ x, y, w, h, title }: { x: number; y: number; w: number; h: number; title: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.4} strokeDasharray="10 5" />
      {/* corner rivets */}
      {[
        [x + 12, y + 12],
        [x + w - 12, y + 12],
        [x + 12, y + h - 12],
        [x + w - 12, y + h - 12],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3.4} fill="none" stroke={ACC} strokeWidth={1.4} />
      ))}
      <rect x={x + w / 2 - 92} y={y - 14} width={184} height={28} rx={9} fill={ACC} />
      <text x={x + w / 2} y={y + 0.5} className="svg-lbl" fontSize={13} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
        {title}
      </text>
    </g>
  );
}

export function PyOopScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyOopLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-11 · OOP" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepBlueprint labels={L} /> : null}
      {step === 1 ? <StepBirth labels={L} /> : null}
      {step === 2 ? <StepCard labels={L} /> : null}
      {step === 3 ? <StepInherit labels={L} /> : null}
      {step === 4 ? <StepSuper labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the class is a blueprint ---------- */

function StepBlueprint({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <BlueprintFrame x={280} y={170} w={400} h={280} title={L.className} />
        {/* the drawn attributes */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.5 }}>
          <text x={320} y={216} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill={VIOLET}>
            name
          </text>
          <line x1={320} y1={228} x2={420} y2={228} stroke={VIOLET} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.6} />
          <text x={320} y={256} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill={VIOLET}>
            battery
          </text>
          <line x1={320} y1={268} x2={420} y2={268} stroke={VIOLET} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.6} />
        </motion.g>
        {/* the drawn methods */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.5 }}>
          <rect x={480} y={196} width={170} height={38} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.6} />
          <text x={565} y={216} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            charge()
          </text>
          <rect x={480} y={244} width={170} height={38} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.6} />
          <text x={565} y={264} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            speak()
          </text>
        </motion.g>
        {/* labels */}
        <Lbl x={370} y={310} size={10.5} fill={VIOLET}>
          {L.attributes}
        </Lbl>
        <Lbl x={565} y={310} size={10.5} fill={GREEN}>
          {L.methods}
        </Lbl>
        {/* the __init__ constructor slot */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.5 }}>
          <rect x={320} y={340} width={330} height={44} rx={9} fill={ACC} opacity={0.1} />
          <rect x={320} y={340} width={330} height={44} rx={9} fill="none" stroke={ACC} strokeWidth={1.8} />
          <Lbl x={485} y={363} size={12.5} weight={700} anchor="middle" fill={ACC}>
            <CodeTspan text="__init__" /> — {L.birth}
          </Lbl>
        </motion.g>
      </motion.g>

      <Lbl x={480} y={486} size={12} fill="var(--ink-2)">
        {L.blueprint} · {L.s1Hint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: birth through __init__ ---------- */

function StepBirth({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the call line */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={300} y={150} width={360} height={46} rx={10} fill="var(--panel)" />
        <text x={326} y={174} className="svg-lbl" fontSize={14} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>r1</tspan>
          <tspan fill="var(--ink-2)"> = Robot(</tspan>
          <tspan fill={GREEN}>&quot;رفيق&quot;</tspan>
          <tspan fill="var(--ink-2)">)</tspan>
        </text>
      </motion.g>

      {/* the blueprint (small, left) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <BlueprintFrame x={170} y={240} w={280} h={190} title={L.className} />
        <rect x={210} y={310} width={200} height={40} rx={9} fill={ACC} opacity={0.12} />
        <text x={310} y={331} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
          {L.initChip}
        </text>
      </motion.g>

      {/* the stamping arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 458 330 L 560 330" stroke={ACC} strokeWidth={2.6} strokeDasharray="7 5" />
        <path d="M 574 330 L 558 322 L 558 338 Z" fill={ACC} />
        <Lbl x={516} y={308} size={10.5} fill={ACC}>
          {L.birth}
        </Lbl>
      </motion.g>

      {/* the born instance (right) — a robot card */}
      <motion.g initial={{ opacity: 0, x: 20, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay: 1.3, ...EASE }} style={{ transformOrigin: "700px 330px" }}>
        <rect x={580} y={236} width={240} height={196} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
        {/* instance label */}
        <rect x={640} y={222} width={120} height={28} rx={9} fill={GREEN} />
        <text x={700} y={237} className="svg-lbl" fontSize={12.5} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
          r1
        </text>
        {/* the robot glyph */}
        <rect x={676} y={266} width={48} height={34} rx={9} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
        <circle cx={690} cy={280} r={2.6} fill={CYAN} />
        <circle cx={710} cy={280} r={2.6} fill={CYAN} />
        {/* the filled card */}
        <rect x={600} y={314} width={200} height={34} rx={8} fill="var(--panel)" />
        <text x={700} y={332} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill={VIOLET} data-dw-code="true">
          name = &quot;رفيق&quot;
        </text>
        <rect x={600} y={356} width={200} height={34} rx={8} fill="var(--panel)" />
        <text x={700} y={374} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
          battery = 100
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: attributes & methods ---------- */

function StepCard({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the object with its two wings */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        {/* the object core */}
        <rect x={400} y={260} width={160} height={120} rx={16} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
        <rect x={436} y={246} width={88} height={28} rx={9} fill={ACC} />
        <text x={480} y={261} className="svg-lbl" fontSize={13} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
          r1
        </text>
        {/* the robot glyph */}
        <rect x={456} y={290} width={48} height={34} rx={9} fill="var(--panel)" stroke={ACC} strokeWidth={1.8} />
        <circle cx={470} cy={304} r={2.6} fill={CYAN} />
        <circle cx={490} cy={304} r={2.6} fill={CYAN} />

        {/* attributes wing (data) */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, ...EASE }}>
          <path d="M 400 300 C 340 300 320 250 280 240" fill="none" stroke={VIOLET} strokeWidth={1.8} strokeDasharray="4 4" />
          <rect x={120} y={190} width={170} height={100} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
          <Lbl x={205} y={214} size={11} fill={VIOLET}>
            {L.attributes}
          </Lbl>
          <text x={205} y={244} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)" data-dw-code="true">
            name = &quot;رفيق&quot;
          </text>
          <text x={205} y={270} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            battery = 100
          </text>
        </motion.g>

        {/* methods wing (actions) */}
        <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, ...EASE }}>
          <path d="M 560 300 C 620 300 640 250 680 240" fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="4 4" />
          <rect x={670} y={190} width={170} height={100} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <Lbl x={755} y={214} size={11} fill={GREEN}>
            {L.methods}
          </Lbl>
          <text x={755} y={244} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            r1.charge()
          </text>
          <text x={755} y={270} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            r1.speak()
          </text>
        </motion.g>
      </motion.g>

      {/* the method call demo */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, ...EASE }}>
        <rect x={330} y={430} width={300} height={46} rx={10} fill="var(--panel)" />
        <text x={480} y={454} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>r1</tspan>
          <tspan fill={CYAN}>.speak()</tspan>
          <tspan fill="var(--ink-2)"> → </tspan>
          <tspan fill={GREEN}>&quot;أنا رفيق&quot;</tspan>
        </text>
        <Check x={670} y={453} size={17} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: inheritance bridges across ---------- */

function StepInherit({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the parent blueprint (top) */}
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <BlueprintFrame x={330} y={160} w={300} h={130} title={L.className} />
        <text x={480} y={216} className="svg-lbl" fontSize={10.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          name · battery · charge() · speak()
        </text>
      </motion.g>

      {/* the inheritance arrow */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <path d="M 480 292 L 480 322" stroke={ACC} strokeWidth={2.6} />
        <path d="M 480 336 L 472 320 L 488 320 Z" fill={ACC} />
        <Lbl x={540} y={312} size={10.5} fill={ACC}>
          {L.inheritance}
        </Lbl>
      </motion.g>

      {/* the child blueprint (bottom) */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, ...EASE }}>
        <BlueprintFrame x={280} y={340} w={400} h={150} title={L.childClass} />
        {/* inherited items — dimmed, marked */}
        <text x={320} y={396} className="svg-lbl" fontSize={10.5} dominantBaseline="middle" fill="var(--ink-2)">
          name · battery · charge() · speak()
        </text>
        {/* the child's own addition */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.5 }}>
          <rect x={500} y={414} width={150} height={38} rx={9} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
          <text x={575} y={434} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
            fly()
          </text>
          <Lbl x={430} y={434} size={10.5} fill={AMBER}>
            +
          </Lbl>
        </motion.g>
      </motion.g>

      <Note x={730} y={370} w={190} title={L.inheritance} lines={["Drone is-a Robot", "everything inherited"]} color={ACC} />
    </motion.g>
  );
}

/* ---------- Step 5: super() calls the parent ---------- */

function StepSuper({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the child's __init__ code */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={240} y={150} width={480} height={80} rx={12} fill="var(--panel)" />
        <text x={268} y={178} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>def</tspan>
          <tspan fill={CYAN}> __init__</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={VIOLET}>self, name</tspan>
          <tspan fill="var(--ink-2)">):</tspan>
        </text>
        <text x={296} y={208} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={GREEN}>super()</tspan>
          <tspan fill={CYAN}>.__init__</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={VIOLET}>name</tspan>
          <tspan fill="var(--ink-2)">)</tspan>
          <tspan fill={AMBER}>   # 1</tspan>
        </text>
      </motion.g>

      {/* the execution ladder: super() up to parent, then back down */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        {/* parent box (top) */}
        <rect x={330} y={280} width={300} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <text x={480} y={308} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
          Robot.__init__
        </text>
        <text x={480} y={332} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          name · battery = 100
        </text>
        {/* child box (bottom) */}
        <rect x={330} y={410} width={300} height={76} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
        <text x={480} y={438} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
          Drone.__init__
        </text>
        <text x={480} y={462} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          altitude = 0
        </text>
      </motion.g>

      {/* the super() call arrow (up) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
        <path d="M 420 406 L 420 366" stroke={GREEN} strokeWidth={2.6} />
        <path d="M 420 354 L 412 370 L 428 370 Z" fill={GREEN} />
        <Chip x={420} y={384} label={L.superChip} color={GREEN} fontSize={10.5} h={22} w={100} />
        <Lbl x={348} y={384} size={9.5} fill={GREEN}>
          ①
        </Lbl>
      </motion.g>

      {/* the return arrow (down) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.4 }}>
        <path d="M 540 366 L 540 406" stroke={AMBER} strokeWidth={2.6} strokeDasharray="6 5" />
        <path d="M 540 418 L 532 402 L 548 402 Z" fill={AMBER} />
        <Lbl x={600} y={384} size={9.5} fill={AMBER}>
          ②
        </Lbl>
      </motion.g>

      {/* phase captions */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <Chip x={770} y={300} label={L.parentRuns} color={GREEN} fontSize={10.5} h={24} w={160} />
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.0, ...EASE }}>
        <Chip x={770} y={340} label={L.thenChild} color={AMBER} fontSize={10.5} h={24} w={160} />
      </motion.g>
    </motion.g>
  );
}
