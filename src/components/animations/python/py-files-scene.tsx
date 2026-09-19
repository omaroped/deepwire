"use client";

/* ============================================================
   M73 — py-files guided scene (960×540)
   1. three doors to a file — r / w / a keys
   2. writing with write() — buffer then disk
   3. three grades of reading — read/readline/readlines
   4. with closes for you — auto-close even on error
   5. encoding keeps Arabic safe — UTF-8 vs mangled
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyFilesLabels } from "./py-files-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* the file glyph */
function FileGlyph({ x, y, hot }: { x: number; y: number; hot?: boolean }) {
  return (
    <g>
      <path d={`M ${x - 40} ${y - 50} L ${x + 12} ${y - 50} L ${x + 40} ${y - 22} L ${x + 40} ${y + 50} L ${x - 40} ${y + 50} Z`} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.12 : 1} />
      <path d={`M ${x - 40} ${y - 50} L ${x + 12} ${y - 50} L ${x + 40} ${y - 22} L ${x + 40} ${y + 50} L ${x - 40} ${y + 50} Z`} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={2} />
      <path d={`M ${x + 12} ${y - 50} L ${x + 12} ${y - 22} L ${x + 40} ${y - 22}`} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={1.6} />
      {[0, 1, 2].map((i) => (
        <line key={i} x1={x - 26} y1={y - 12 + i * 18} x2={x + 26} y2={y - 12 + i * 18} stroke={hot ? ACC : "var(--hairline)"} strokeWidth={2.2} opacity={0.8} />
      ))}
    </g>
  );
}

export function PyFilesScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyFilesLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-13 · FILES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepDoors labels={L} /> : null}
      {step === 1 ? <StepWrite labels={L} /> : null}
      {step === 2 ? <StepRead labels={L} /> : null}
      {step === 3 ? <StepWith labels={L} /> : null}
      {step === 4 ? <StepEncoding labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: three doors to a file ---------- */

function StepDoors({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the file */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: "480px 300px" }}>
        <FileGlyph x={480} y={300} hot />
      </motion.g>

      {/* the three key doors */}
      {[
        { x: 250, mode: L.readMode, c: CYAN, note: "read only" },
        { x: 480, mode: L.writeMode, c: DANGER, note: "erase + write" },
        { x: 710, mode: L.appendMode, c: GREEN, note: "add at end" },
      ].map((d, i) => (
        <motion.g key={d.mode} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.25, ...EASE }}>
          {/* key shape */}
          <circle cx={d.x} cy={190} r={22} fill="var(--card)" stroke={d.c} strokeWidth={2.4} />
          <text x={d.x} y={191} className="svg-lbl" fontSize={15} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={d.c}>
            {d.mode}
          </text>
          <line x1={d.x + 20} y1={198} x2={d.x + 44} y2={222} stroke={d.c} strokeWidth={3} strokeLinecap="round" />
          <Lbl x={d.x} y={244} size={10.5} fill={d.c}>
            {d.note}
          </Lbl>
          {/* the beam to the file */}
          <path d={`M ${d.x} ${256} C ${d.x} 290 ${480 - (480 - d.x) * 0.4} 300 ${d.x < 480 ? 430 : d.x > 480 ? 530 : 480} ${300 + (d.x === 480 ? 0 : d.x < 480 ? -30 : 30)}`} fill="none" stroke={d.c} strokeWidth={1.4} strokeDasharray="3 5" opacity={0.5} />
        </motion.g>
      ))}

      <Chip x={480} y={430} label={`open("data.txt", mode)`} color={ACC} fontSize={11.5} h={27} w={250} />
    </motion.g>
  );
}

/* ---------- Step 2: writing with write() ---------- */

function StepWrite({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={270} y={150} width={420} height={46} rx={10} fill="var(--panel)" />
        <text x={296} y={174} className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>f</tspan>
          <tspan fill="var(--ink-2)">.write(</tspan>
          <tspan fill={GREEN}>&quot;سجل اليوم&quot;</tspan>
          <tspan fill="var(--ink-2)">)</tspan>
        </text>
      </motion.g>

      {/* the pipeline: text → buffer → disk */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, ...EASE }}>
        {/* the text chip */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
          <Chip x={200} y={310} label={'"سجل اليوم"'} color={GREEN} fontSize={11} h={28} w={150} />
        </motion.g>
        {/* arrow 1 */}
        <path d="M 284 310 L 330 310" stroke={ACC} strokeWidth={2.2} />
        <path d="M 342 310 L 328 303 L 328 317 Z" fill={ACC} />
        {/* the buffer box */}
        <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, ...EASE }} style={{ transformOrigin: "420px 310px" }}>
          <rect x={350} y={280} width={140} height={60} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
          <Lbl x={420} y={302} size={10.5} fill={AMBER}>
            buffer
          </Lbl>
          <rect x={366} y={312} width={108} height={16} rx={5} fill={AMBER} opacity={0.3} />
        </motion.g>
        {/* arrow 2 — flush */}
        <motion.path d="M 496 310 L 542 310" stroke={AMBER} strokeWidth={2.2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.7, duration: 0.5 }} />
        <motion.path d="M 554 310 L 540 303 L 540 317 Z" fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.2 }} />
        {/* the disk */}
        <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.2, ...EASE }} style={{ transformOrigin: "680px 310px" }}>
          <FileGlyph x={680} y={310} />
          <text x={680} y={396} className="svg-lbl" fontSize={10.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            data.txt
          </text>
        </motion.g>
        <Check x={780} y={250} size={19} color={GREEN} />
      </motion.g>

      <Lbl x={480} y={450} size={12} fill="var(--ink-2)">
        {L.bufferToDisk}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: three grades of reading ---------- */

function StepRead({ labels: L }: { labels: PyFilesLabels }) {
  /* the file holds three lines */
  const lines = ["السطر الأول", "السطر الثاني", "السطر الثالث"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the file (left) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <FileGlyph x={230} y={300} />
        {lines.map((ln, i) => (
          <text key={ln} x={230} y={282 + i * 20} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            {ln}
          </text>
        ))}
      </motion.g>

      {/* the three readers (right) */}
      {[
        { y: 190, fn: L.readAll, res: `"السطر الأول\nالسطر الثاني\nالسطر الثالث"`, c: CYAN, desc: "one big string" },
        { y: 300, fn: L.readLine, res: `"السطر الأول"`, c: GREEN, desc: "one line per call" },
        { y: 410, fn: L.readLines, res: `["السطر الأول", …]`, c: AMBER, desc: "a list of lines" },
      ].map((r, i) => (
        <motion.g key={r.fn} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.25, ...EASE }}>
          <rect x={400} y={r.y - 34} width={460} height={72} rx={12} fill="var(--card)" stroke={r.c} strokeWidth={2} />
          <Chip x={470} y={r.y - 8} label={r.fn} color={r.c} fontSize={11} h={25} w={120} />
          <text x={590} y={r.y - 8} className="svg-lbl" fontSize={10.5} textAnchor="start" dominantBaseline="middle" fill="var(--ink-2)">
            {r.desc}
          </text>
          <text x={560} y={r.y + 18} className="svg-lbl" fontSize={10.5} textAnchor="start" dominantBaseline="middle" fill={r.c}>
            → {r.res.replace("\n", " / ")}
          </text>
          {/* the link to the file */}
          <path d={`M 288 ${300 + (i - 1) * 26} C 330 ${300 + (i - 1) * 20} 350 ${r.y} 396 ${r.y}`} fill="none" stroke={r.c} strokeWidth={1.3} strokeDasharray="3 5" opacity={0.55} />
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 4: with closes for you ---------- */

function StepWith({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the with block */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={250} y={150} width={460} height={120} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        <text x={280} y={182} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={AMBER}>with</tspan>
          <tspan fill={CYAN}> open(</tspan>
          <tspan fill={GREEN}>&quot;data.txt&quot;</tspan>
          <tspan fill="var(--ink-2)">) as </tspan>
          <tspan fill={VIOLET}>f</tspan>
          <tspan fill="var(--ink-2)">:</tspan>
        </text>
        <text x={310} y={214} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={CYAN}>process(</tspan>
          <tspan fill={VIOLET}>f</tspan>
          <tspan fill={CYAN}>)</tspan>
        </text>
        <Lbl x={480} y={248} size={10.5} fill={GREEN}>
          {L.withCloses}
        </Lbl>
      </motion.g>

      {/* the lifecycle track */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <rect x={150} y={320} width={660} height={150} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {/* the track */}
        <line x1={200} y1={380} x2={760} y2={380} stroke="var(--ink-3)" strokeWidth={2} />
        {/* open door */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
          <circle cx={230} cy={380} r={17} fill={GREEN} opacity={0.2} />
          <circle cx={230} cy={380} r={17} fill="none" stroke={GREEN} strokeWidth={2.2} />
          <text x={230} y={381} className="svg-lbl" fontSize={11} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            open
          </text>
        </motion.g>
        {/* the danger zone */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.4 }}>
          <rect x={380} y={354} width={200} height={52} rx={10} fill={DANGER} opacity={0.1} />
          <rect x={380} y={354} width={200} height={52} rx={10} fill="none" stroke={DANGER} strokeWidth={1.8} strokeDasharray="6 4" />
          <Cross x={480} y={380} size={17} />
          <Lbl x={480} y={428} size={10.5} fill={DANGER}>
            {L.evenOnError}
          </Lbl>
        </motion.g>
        {/* the close gate — ALWAYS falls */}
        <motion.g initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.9, duration: 0.4, ease: "easeIn" }}>
          <rect x={690} y={348} width={26} height={64} rx={5} fill={GREEN} opacity={0.2} />
          <rect x={690} y={348} width={26} height={64} rx={5} fill="none" stroke={GREEN} strokeWidth={2.2} />
          <text x={703} y={430} className="svg-lbl" fontSize={10.5} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            close()
          </text>
        </motion.g>
        {/* the file token passing through */}
        <motion.circle r={8} fill={ACC} className="dw-glow-accent" initial={{ x: 0, opacity: 0 }} animate={{ x: [0, 460], opacity: [0, 1, 1, 0] }} transition={{ delay: 1.1, duration: 1.4, times: [0, 0.15, 0.85, 1], ease: "linear" }} cx={230} cy={380} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: encoding keeps Arabic safe ---------- */

function StepEncoding({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the same text written two ways */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={130} y={180} width={340} height={250} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <text x={300} y={214} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={CYAN}>open(</tspan>
          <tspan fill={GREEN}>&quot;f.txt&quot;</tspan>
          <tspan fill={CYAN}>, </tspan>
          <tspan fill={GREEN}>&quot;w&quot;</tspan>
          <tspan fill={CYAN}>)</tspan>
          <tspan fill={DANGER}>  ✗</tspan>
        </text>
        {/* mangled bytes */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
          <rect x={160} y={240} width={280} height={54} rx={9} fill="var(--panel)" />
          <text x={300} y={268} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
            Ù…Ø±Ø­Ø¨Ø§
          </text>
          <Lbl x={300} y={322} size={10.5} fill={DANGER}>
            {L.brokenText}
          </Lbl>
        </motion.g>
        {/* why: UTF-8 bytes decoded as cp1252 — the classic mojibake */}
        <Lbl x={300} y={348} size={9} fill={DANGER}>
          UTF-8 → cp1252
        </Lbl>
        <line x1={300} y1={356} x2={300} y2={356} stroke={DANGER} strokeWidth={1} />
        {/* byte salad glyph */}
        <line x1={300} y1={332} x2={300} y2={354} stroke={DANGER} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.6} />
        {["D9", "85", "D8", "B1", "CD", "88"].map((b, i) => (
          <motion.rect key={b} x={170 + i * 44} y={360} width={36} height={30} rx={5} fill={DANGER} initial={{ opacity: 0 }} animate={{ opacity: 0.22 }} transition={{ delay: 1.2 + i * 0.08, duration: 0.3 }} />
        ))}
        {["D9", "85", "D8", "B1", "CD", "88"].map((b, i) => (
          <text key={`t${b}`} x={188 + i * 44} y={376} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
            {b}
          </text>
        ))}
      </motion.g>

      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={510} y={180} width={340} height={250} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
        <text x={680} y={214} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={CYAN}>open(</tspan>
          <tspan fill={GREEN}>&quot;f.txt&quot;</tspan>
          <tspan fill={CYAN}>, </tspan>
          <tspan fill={GREEN}>&quot;w&quot;</tspan>
          <tspan fill={CYAN}>, encoding=</tspan>
          <tspan fill={GREEN}>&quot;utf-8&quot;</tspan>
          <tspan fill={CYAN}>)</tspan>
        </text>
        {/* intact Arabic */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.5 }}>
          <rect x={540} y={240} width={280} height={54} rx={9} fill="var(--panel)" />
          <text x={680} y={268} className="svg-lbl" fontSize={17} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            مرحبا
          </text>
          <Lbl x={680} y={322} size={10.5} fill={GREEN}>
            {L.safeArabic}
          </Lbl>
        </motion.g>
        <Chip x={680} y={376} label={L.utf8Chip} color={GREEN} fontSize={12} h={30} w={120} />
        <Check x={770} y={376} size={18} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}
