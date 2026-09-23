"use client";

/* ============================================================
   M74 — py-exceptions guided scene (960×540)
   1. the error halts everything — uncaught ValueError, traceback
   2. the try / except net — the acrobat falls and is caught
   3. catch the specific type — the four common exceptions
   4. else and finally — success path + always-exit path
   5. raise broadcasts your error — the deliberate throw
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyExceptionsLabels } from "./py-exceptions-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function PyExceptionsScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyExceptionsLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-14 · EXCEPTIONS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepHalt labels={L} /> : null}
      {step === 1 ? <StepNet labels={L} /> : null}
      {step === 2 ? <StepTypes labels={L} /> : null}
      {step === 3 ? <StepElseFinally labels={L} /> : null}
      {step === 4 ? <StepRaise labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the error halts everything ---------- */

function StepHalt({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the program timeline — alive then dead */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={150} y={170} width={660} height={120} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* the running line */}
        <motion.line x1={180} y1={216} x2={790} y2={216} stroke={GREEN} strokeWidth={3} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 0.42 }} transition={{ delay: 0.6, duration: 1.2, ease: "linear" }} />
        {/* the boom marker */}
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, duration: 0.25 }} style={{ transformOrigin: "480px 216px" }}>
          <circle cx={480} cy={216} r={17} fill={DANGER} opacity={0.18} />
          <Cross x={480} y={216} size={18} />
        </motion.g>
        {/* the dead remainder — dashed grey */}
        <line x1={480} y1={216} x2={790} y2={216} stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="3 7" opacity={0.5} />
        {/* steps */}
        {[
          { x: 240, t: "start", ok: true },
          { x: 360, t: "load", ok: true },
          { x: 480, t: 'int("")', ok: false },
          { x: 640, t: "save()", ok: null },
          { x: 760, t: "done", ok: null },
        ].map((s, i) => (
          <motion.g key={s.t} initial={{ opacity: 0 }} animate={{ opacity: s.ok === null ? 0.4 : 1 }} transition={{ delay: 0.7 + i * 0.3, duration: 0.3 }}>
            <circle cx={s.x} cy={216} r={5} fill={s.ok === true ? GREEN : s.ok === false ? DANGER : "var(--ink-3)"} />
            <Lbl x={s.x} y={248} size={10} fill={s.ok === false ? DANGER : "var(--ink-3)"}>
              {s.t}
            </Lbl>
          </motion.g>
        ))}
      </motion.g>

      {/* the traceback card */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, ...EASE }}>
        <rect x={250} y={330} width={460} height={150} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
        <Lbl x={300} y={358} size={11.5} weight={700} fill={DANGER} anchor="start">
          {L.traceback}
        </Lbl>
        <text x={300} y={386} className="svg-lbl" fontSize={11.5} textAnchor="start" dominantBaseline="middle" fill="var(--ink-2)">
          ValueError: invalid literal for int()
        </text>
        <text x={300} y={412} className="svg-lbl" fontSize={11} textAnchor="start" dominantBaseline="middle" fill="var(--ink-2)">
          Program stopped — no net to catch it
        </text>
        <Cross x={660} y={398} size={18} />
      </motion.g>

      <Chip x={480} y={506} label={L.haltEverything} color={DANGER} fontSize={11} h={26} w={200} />
    </motion.g>
  );
}

/* ---------- Step 2: the try / except net ---------- */

function StepNet({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={270} y={150} width={420} height={100} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <text x={300} y={182} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>try</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
          <tspan fill={CYAN}>  n = int(</tspan>
          <tspan fill={GREEN}>&quot;&quot;</tspan>
          <tspan fill={CYAN}>)</tspan>
        </text>
        <text x={300} y={218} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>except</tspan>
          <tspan fill={VIOLET}> ValueError</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
          <tspan fill={CYAN}>  n = 0</tspan>
        </text>
      </motion.g>

      {/* the acrobat scene: the error ball falls into the net */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={150} y={280} width={660} height={200} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* the trapeze (the try swing) */}
        <line x1={300} y1={300} x2={380} y2={300} stroke="var(--ink-3)" strokeWidth={2.4} />
        <line x1={340} y1={300} x2={340} y2={330} stroke="var(--ink-3)" strokeWidth={1.6} />
        {/* the falling error ball */}
        <motion.g initial={{ y: 0, opacity: 0 }} animate={{ y: [0, 96], opacity: [0, 1, 1] }} transition={{ delay: 1.0, duration: 1.1, times: [0, 0.2, 1], ease: "easeIn" }}>
          <circle cx={340} cy={336} r={15} fill={DANGER} />
          <text x={340} y={337} className="svg-lbl" fontSize={8.5} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
            Err
          </text>
        </motion.g>
        {/* the net — catches at the bottom of the fall */}
        <motion.path
          d="M 270 452 C 300 432 380 432 410 452"
          fill="none"
          stroke={GREEN}
          strokeWidth={3}
          strokeDasharray="7 5"
          initial={{ opacity: 0.4 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ delay: 1.9, duration: 0.8 }}
        />
        {[
          [285, 442],
          [315, 436],
          [345, 435],
          [375, 438],
          [398, 445],
        ].map(([nx, ny], i) => (
          <line key={i} x1={270} y1={452} x2={nx} y2={ny} stroke={GREEN} strokeWidth={1} opacity={0.5} />
        ))}
        <Lbl x={340} y={478} size={10.5} fill={GREEN}>
          {L.theNet} · except
        </Lbl>
        {/* the recovered program line on the right */}
        <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.4, ...EASE }}>
          <rect x={520} y={330} width={250} height={104} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <Lbl x={645} y={356} size={11} fill={GREEN}>
            n = 0
          </Lbl>
          <Check x={645} y={384} size={18} color={GREEN} />
          <Lbl x={645} y={410} size={10.5} fill={GREEN}>
            {L.programContinues}
          </Lbl>
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: catch the specific type ---------- */

function StepTypes({ labels: L }: { labels: PyExceptionsLabels }) {
  const types = [
    { y: 190, name: "ValueError", when: 'int("")', c: DANGER },
    { y: 270, name: "KeyError", when: 'user["x"]', c: AMBER },
    { y: 350, name: "IndexError", when: "lst[99]", c: VIOLET },
    { y: 430, name: "FileNotFoundError", when: 'open("x")', c: CYAN },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {types.map((t, i) => (
        <motion.g key={t.name} initial={{ opacity: 0, x: i % 2 === 0 ? -18 : 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.22, ...EASE }}>
          <rect x={220} y={t.y - 28} width={520} height={60} rx={12} fill="var(--card)" stroke={t.c} strokeWidth={2} />
          {/* the exception nameplate */}
          <rect x={240} y={t.y - 16} width={190} height={34} rx={8} fill={t.c} opacity={0.12} />
          <text x={335} y={t.y + 2} className="svg-lbl" fontSize={12.5} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={t.c}>
            {t.name}
          </text>
          {/* the trigger */}
          <text x={470} y={t.y + 2} className="svg-lbl" fontSize={11.5} textAnchor="start" dominantBaseline="middle" fill="var(--ink-2)">
            {t.when}
          </text>
          {/* the except clause */}
          <text x={660} y={t.y + 2} className="svg-lbl" fontSize={10.5} textAnchor="start" dominantBaseline="middle" fill={t.c}>
            except {t.name.split("Error")[0]}…
          </text>
        </motion.g>
      ))}

      <Chip x={790} y={150} label={L.specificType} color={ACC} fontSize={10.5} h={24} w={140} />
    </motion.g>
  );
}

/* ---------- Step 4: else and finally ---------- */

function StepElseFinally({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the structure diagram */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        {/* try block */}
        <rect x={170} y={170} width={200} height={130} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
        <Chip x={270} y={198} label="try:" color={AMBER} fontSize={12} h={28} w={100} />
        <text x={270} y={240} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          n = int(input())
        </text>
        <text x={270} y={266} className="svg-lbl" fontSize={10.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          risky work
        </text>

        {/* success arrow → else */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
          <path d="M 376 210 C 420 210 430 210 470 210" fill="none" stroke={GREEN} strokeWidth={2.2} />
          <path d="M 482 210 L 468 203 L 468 217 Z" fill={GREEN} />
          <Lbl x={428} y={190} size={10} fill={GREEN}>
            success ✓
          </Lbl>
        </motion.g>
        {/* the else block */}
        <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, ...EASE }}>
          <rect x={490} y={170} width={180} height={130} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
          <Chip x={580} y={198} label={`${L.elseChip}:`} color={GREEN} fontSize={12} h={28} w={90} />
          <text x={580} y={240} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            runs when no error
          </text>
        </motion.g>

        {/* error arrow → except */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.5 }}>
          <path d="M 376 290 C 420 310 440 330 480 346" fill="none" stroke={DANGER} strokeWidth={2.2} strokeDasharray="6 4" />
          <path d="M 492 352 L 476 348 L 484 336 Z" fill={DANGER} />
          <Lbl x={430} y={322} size={10} fill={DANGER}>
            error ✗
          </Lbl>
        </motion.g>
        {/* the except block */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, ...EASE }}>
          <rect x={490} y={340} width={180} height={110} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2.2} />
          <Chip x={580} y={366} label="except:" color={DANGER} fontSize={12} h={28} w={100} />
          <text x={580} y={404} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            handles the error
          </text>
        </motion.g>
      </motion.g>

      {/* the finally rail — under everything */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.0, ...EASE }}>
        <rect x={170} y={470} width={500} height={44} rx={10} fill={ACC} opacity={0.1} />
        <rect x={170} y={470} width={500} height={44} rx={10} fill="none" stroke={ACC} strokeWidth={2.2} />
        <Chip x={250} y={492} label={`${L.finallyChip}:`} color={ACC} fontSize={12} h={28} w={110} />
        <text x={470} y={493} className="svg-lbl" fontSize={11.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          always runs — close(), cleanup
        </text>
        {/* the always-arrows from all three blocks down into finally */}
        <path d="M 270 304 L 270 466" stroke={ACC} strokeWidth={1.4} strokeDasharray="3 5" opacity={0.6} />
        <path d="M 580 306 L 580 340" stroke={ACC} strokeWidth={1.4} strokeDasharray="3 5" opacity={0} />
        <path d="M 580 456 L 580 466 L 670 466 L 670 492" stroke={ACC} strokeWidth={1.4} strokeDasharray="3 5" opacity={0.6} fill="none" />
      </motion.g>

      <Note x={710} y={420} w={190} title={L.finallyChip} lines={["success or error —", "always runs"]} color={ACC} />
    </motion.g>
  );
}

/* ---------- Step 5: raise broadcasts your error ---------- */

function StepRaise({ labels: L }: { labels: PyExceptionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the function code */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={230} y={150} width={500} height={120} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <text x={260} y={182} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>def</tspan>
          <tspan fill={CYAN}> set_age</tspan>
          <tspan fill="var(--ink-2)">(</tspan>
          <tspan fill={VIOLET}>age</tspan>
          <tspan fill="var(--ink-2)">):</tspan>
        </text>
        <text x={292} y={212} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>if</tspan>
          <tspan fill={VIOLET}> age</tspan>
          <tspan fill="var(--ink-2)"> &lt; 0:</tspan>
        </text>
        <motion.rect x={310} y={226} width={330} height={32} rx={8} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 0.14 }} transition={{ delay: 1.2, duration: 0.5 }} />
        <text x={324} y={243} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={DANGER}>raise</tspan>
          <tspan fill={VIOLET}> ValueError(</tspan>
          <tspan fill={GREEN}>&quot;عمر مستحيل&quot;</tspan>
          <tspan fill={VIOLET}>)</tspan>
        </text>
      </motion.g>

      {/* the broadcast tower scene */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <rect x={150} y={300} width={660} height={190} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* the call site */}
        <rect x={190} y={330} width={190} height={60} rx={10} fill="var(--panel)" stroke={CYAN} strokeWidth={1.8} />
        <text x={285} y={364} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
          set_age(-5)
        </text>
        {/* the raise beam */}
        <motion.path
          d="M 390 360 L 520 360"
          stroke={DANGER}
          strokeWidth={2.6}
          strokeDasharray="8 5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.5, duration: 0.7 }}
        />
        <motion.path d="M 534 360 L 518 352 L 518 368 Z" fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 0.2 }} />
        <Chip x={462} y={326} label={L.raiseChip} color={DANGER} fontSize={11.5} h={26} w={100} />
        {/* the broadcast rings */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={560}
            cy={360}
            r={14 + i * 14}
            fill="none"
            stroke={DANGER}
            strokeWidth={1.6}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0] }}
            transition={{ delay: 2.3 + i * 0.18, duration: 0.9 }}
          />
        ))}
        <circle cx={560} cy={360} r={9} fill={DANGER} />
        {/* the received error above */}
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8, ...EASE }}>
          <rect x={610} y={330} width={180} height={60} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
          <text x={700} y={352} className="svg-lbl" fontSize={10.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
            {L.valueError}
          </text>
          <text x={700} y={374} className="svg-lbl" fontSize={10} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)" data-dw-code="true">
            &quot;عمر مستحيل&quot;
          </text>
        </motion.g>
        <Lbl x={480} y={452} size={11.5} fill="var(--ink-2)">
          {L.yourError} — بثٌّ عمدًا لمن يعلو في سلسلة النداء
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
