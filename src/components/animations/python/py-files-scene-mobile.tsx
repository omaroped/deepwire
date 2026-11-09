"use client";

/* ============================================================
   Py-files scene — MOBILE composition (D14-py phone lane,
   ORDERS 17-c). Below 640 px the 960×540 stage scaled the
   labels to ~4.6 px — the P1 reject. Authored AT the phone
   width (viewBox 390×680): title, a ≤3-line hint lane, the
   step's geometry in y 110..430, a readout card y 446..636,
   nothing under 16 u (≈ 13.5 px @360 — the ≥12 px law at BOTH
   widths). Same truth, zero copied data (TEAM §12): the five
   desktop steps re-stacked (doors → write → read → with →
   encoding); the SAME typed labels (PyFilesLabels) + texts
   literals (T3/T6/T7/X4) ride through; the f.write row keeps
   its data-dw-code LTR island, the Arabic fragment an
   rtl-isolated CodeTspan (Q3.5); the kit's 12 u glyphs are
   re-authored phone-local at 16 u. One importer: the scene.
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyFilesLabels } from "./py-files-labels";
import { PY_FILES_SCENE_T3, PY_FILES_SCENE_T6, PY_FILES_SCENE_T7, PY_FILES_SCENE_X4 } from "./py-files-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, win, tri, Fade, Pop, Flyer, PopCheck, FileGlyph, KeyCard, DoorGlyph, PlatterGlyph, pathD } from "./py-files-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel"; /* D15-line: the running line + bar + the bindings table */
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

function MCard({ children, y = 446, h = 190 }: { children: React.ReactNode; y?: number; h?: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={y} width={358} height={h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* phone-local byte tile (the kit tile renders a 12 u hex — 16 u here) */
function TileM({ hex, color, delay, x0, y0, landX, landY, rot = 0, rest = false }: {
  hex: string; color: string; delay: number; x0: number; y0: number; landX: number; landY: number; rot?: number; rest?: boolean;
}) {
  return (
    <motion.g initial={{ opacity: 0, x: x0, y: y0 }} animate={{ opacity: rest ? [0, 1, 1, 0.9] : [0, 1, 1, 0], x: [x0, x0 + 50, x0 + 130, landX], y: [y0, y0, y0 - 6, landY], rotate: [0, 0, rot / 2, rot] }} transition={{ delay, duration: 0.6, times: [0, 0.3, 0.6, 1], ease: "linear", opacity: { delay, duration: 0.6, times: [0, 0.12, 0.82, 1] } }}>
      <g transform="translate(-15 -12)">
        <rect x={0} y={0} width={30} height={24} rx={5} fill="var(--card)" stroke={color} strokeWidth={1.5} />
        <Lbl x={15} y={12.5} size={16} weight={700} fill={color}>{hex}</Lbl>
      </g>
    </motion.g>
  );
}

/* phone-local encoding gate (the kit Gate pins desktop x + a 12 u chip) */
function GateM({ y, label, color }: { y: number; label: string; color: string }) {
  return (
    <g>
      <rect x={171} y={y - 32} width={8} height={64} rx={3} fill="var(--card)" stroke={color} strokeWidth={2} />
      <rect x={211} y={y - 32} width={8} height={64} rx={3} fill="var(--card)" stroke={color} strokeWidth={2} />
      <rect x={171} y={y - 42} width={48} height={12} rx={4} fill="var(--card)" stroke={color} strokeWidth={2} />
      <Chip x={195} y={y + 52} label={label} color={color} fontSize={16} h={28} />
    </g>
  );
}

/* phone-local cup (16 u lane pair; the kit cup is desktop-sized) */
function CupM({ x, y }: { x: number; y: number }) {
  return <path d={`M ${x - 28} ${y - 31} L ${x + 28} ${y - 31} L ${x + 21} ${y + 31} L ${x - 21} ${y + 31} Z`} fill="none" stroke="var(--ink-3)" strokeWidth={2} />;
}

/* phone-local rack chip (the kit RackChip renders a 12 u label) */
function RackM({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 62} y={y - 12} width={124} height={24} rx={5} fill="var(--panel)" stroke={AMBER} strokeWidth={1.4} />
      <Lbl x={x} y={y + 0.5} size={16} fill={INK2}>{label}</Lbl>
    </g>
  );
}

export function PyFilesMobileScene({ step, stepT = 0, labels: L }: { step: number; stepT: number; labels: PyFilesLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-13 · FILES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepDoors labels={L} /> : null}
      {step === 1 ? <StepWrite labels={L} /> : null}
      {step === 2 ? <StepRead labels={L} /> : null}
      {step === 3 ? <StepWith labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEncoding labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: three doors, one key card ---------- */

function StepDoors({ labels: L }: { labels: PyFilesLabels }) {
  const doors = [
    { x: 71, mode: L.readMode, cap: L.doorRead, c: GREEN }, { x: 195, mode: L.writeMode, cap: L.doorWrite, c: AMBER }, { x: 319, mode: L.appendMode, cap: L.doorAppend, c: VIOLET },
  ];
  const lampAt = [1.85, 2.72, 3.63];
  const beams = ["M 71 240 C 71 230 150 226 178 224", "M 195 240 V 228", "M 319 240 C 319 230 240 226 212 224"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* D15-line: the open() statement RUNS (bar) + the file binding */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["f", VIOLET], [" = ", INK2], ["open(", CYAN], ['"data.txt"', GREEN], [", ", INK2], ['"r"', GREEN], [")", CYAN]],
      ]} />
      <Fade delay={1.9}>
        <PyVarsTable x={16} y={146} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "f", value: "TextIOWrapper 'r'", fresh: true }]} />
      </Fade>
      <g transform="translate(0 40)">
      {/* the file the doors open into */}
      <Fade delay={0.2}><FileGlyph x={195} y={200} scale={0.5} hot /><Lbl x={245} y={200} size={16} anchor="start" fill={INK2}>data.txt</Lbl></Fade>
      {doors.map((d, i) => (
        <motion.g key={d.cap} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <rect x={d.x - 59} y={240} width={118} height={108} rx={10} fill="var(--card)" stroke={d.c} strokeWidth={2} />
          <circle cx={d.x} cy={258} r={7} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.6} />
          <motion.g initial={{ opacity: 0.35 }} animate={{ opacity: [0.35, 0.35, 1, 1], scale: [1, 1, 1.6, 1] }} transition={{ delay: lampAt[i], duration: 0.5, times: [0, 0.45, 0.7, 1] }} style={{ transformOrigin: `${d.x}px 258px` }}><circle cx={d.x} cy={258} r={7} fill={d.c} /></motion.g>
          <Lbl x={d.x} y={290} size={18} weight={800} fill={d.c}>{d.mode}</Lbl>
          <Lbl x={d.x} y={334} size={16} fill={d.c}>{d.cap}</Lbl>
          <motion.path d={beams[i]} fill="none" stroke={d.c} strokeWidth={1.5} strokeDasharray="4 5" opacity={0.55} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.05 + i * 0.2, duration: 0.5, ease: "linear" }} />
        </motion.g>
      ))}
      {/* the key card flies r → w → a (the desktop beats) */}
      <motion.g initial={{ opacity: 0, x: 195, y: 420 }} animate={{ opacity: [0, 1, 1, 1], x: [195, 71, 71, 195, 195, 319, 319], y: [420, 312, 312, 312, 312, 312, 312] }} transition={{ delay: 1.15, duration: 2.7, times: [0, 0.26, 0.4, 0.58, 0.72, 0.92, 1], ease: "linear", opacity: { delay: 1.15, duration: 0.3 } }}>
        <KeyCard />
      </motion.g>
      </g>
      <MCard y={470} h={166}>
        {/* two nodes per row — the Arabic caption is its own string-children
            Lbl so Lbl's textDir gives it rtl (Q3.2 Arabic-first law; a
            tspan row inherits ltr and trips the vt bidi check) */}
        <Lbl x={44} y={504} size={16} weight={800} fill={GREEN}>{L.readMode}</Lbl>
        <Lbl x={64} y={504} size={16} anchor="start" fill={INK2}>{L.doorRead}</Lbl>
        <Lbl x={44} y={542} size={16} weight={800} fill={AMBER}>{L.writeMode}</Lbl>
        <Lbl x={64} y={542} size={16} anchor="start" fill={INK2}>{L.doorWrite}</Lbl>
        <Lbl x={44} y={580} size={16} weight={800} fill={VIOLET}>{L.appendMode}</Lbl>
        <Lbl x={64} y={580} size={16} anchor="start" fill={INK2}>{L.doorAppend}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: write() — buffer fills, then one bulk flush ---------- */

const CHUNK_Y = [228, 258, 288];

function StepWrite({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* D15-line: the write() statement RUNS (bar); the \n moves writing
          to a new line; the Arabic literal keeps its Q3.5 CodeTspan island */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} lines={[
        <text key="write-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
          <tspan fill={VIOLET}>f</tspan><tspan fill={INK2}>.write(</tspan><tspan fill={GREEN}>&quot;</tspan>
          <tspan fill={GREEN}><CodeTspan text={PY_FILES_SCENE_T3[0]} /></tspan><tspan fill={GREEN}>&quot;</tspan>
          <tspan fill={INK2}> + </tspan><tspan fill={CYAN}>{'"\\n"'}</tspan><tspan fill={INK2}>)</tspan>
        </text>,
      ]} />
      <Fade delay={3.5}>
        <PyVarsTable x={16} y={146} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "data.txt", value: `"\u2066${PY_FILES_SCENE_T3[0]}\u2069"`, fresh: true }]} />
      </Fade>
      <g transform="translate(0 24)">
      {/* the buffer card fills chunk by chunk */}
      <Fade delay={0.55}><rect x={96} y={192} width={198} height={124} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} /><Lbl x={110} y={210} size={16} weight={700} anchor="start" fill={AMBER}>buffer</Lbl></Fade>
      {CHUNK_Y.map((sy, i) => (<Fade key={i} delay={1.45 + i * 0.55} y={0}>
        <rect x={112} y={sy - 12} width={166} height={24} rx={5} fill={AMBER} opacity={0.16} /><Lbl x={195} y={sy + 0.5} size={16} fill={INK2}>{PY_FILES_SCENE_T3[i]}</Lbl>
      </Fade>))}
      {/* chunk chips fly from under the code line into their rows */}
      {CHUNK_Y.map((sy, i) => (<Flyer key={`fly-${i}`} delay={0.9 + i * 0.55} dur={0.55} times={[0, 0.45, 0.85, 1]} xs={[110, 290, 210, 195]} ys={[172, 186, sy, sy]}>
        <Chip x={0} y={0} label={PY_FILES_SCENE_T3[i]} color={GREEN} fontSize={16} h={28} />
      </Flyer>))}
      {/* the flush: the buffer empties as its content slides to the platter */}
      <motion.rect x={112} y={216} width={166} height={96} rx={5} fill="var(--card)" initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.85] }} transition={{ duration: 3.5, times: [0, 3.1 / 3.5, 1] }} />
      <motion.path d="M 294 258 C 322 248 316 288 284 316" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.7, duration: 0.35, ease: "linear" }} />
      <Flyer delay={2.95} dur={0.75} times={[0, 0.25, 0.9, 1]} xs={[195, 250, 292, 296]} ys={[258, 240, 330, 336]}>
        <g transform="translate(-65 0)">{[-26, 0, 26].map((dy, i) => (
          <g key={dy} transform={`translate(0 ${dy - 11})`}><rect x={0} y={0} width={130} height={22} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={1.2} /><Lbl x={65} y={11.5} size={16} fill={INK2}>{PY_FILES_SCENE_T3[i]}</Lbl></g>))}
        </g>
      </Flyer>
      {/* the disk platter spins as data lands */}
      <Fade delay={0.7}>
        <PlatterGlyph x={300} y={368} />
        <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 3.0, duration: 0.9, ease: "linear" }} style={{ transformOrigin: "300px 368px" }}>
          <g stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" opacity={0.85}>
            <line x1={318} y1={368} x2={352} y2={368} /><line x1={291} y1={383.59} x2={274} y2={413.03} /><line x1={291} y1={352.41} x2={274} y2={322.97} />
          </g>
        </motion.g>
        <Lbl x={300} y={436} size={16} fill={INK2}>data.txt</Lbl></Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 3.55, duration: 0.4 }}><Aura x={300} y={368} r={46} color={AMBER} pulse={false} /></motion.g>
      <motion.circle cx={300} cy={368} r={40} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} transition={{ delay: 3.45, duration: 0.45, times: [0, 0.4, 1] }} />
      <PopCheck x={352} y={306} delay={3.75} size={17} color={GREEN} />
      </g>
      <MCard y={480} h={156}>
        <Lbl x={195} y={522} size={16} weight={700} fill={AMBER}>{L.bufferToDisk}</Lbl>
        <Lbl x={195} y={582} size={16} weight={700} fill={GREEN}>data.txt ✓</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: three grades of reading ---------- */

const ROUTES = [
  [[105, 185], [200, 178], [283, 190]], [[105, 215], [200, 262], [283, 280]], [[105, 245], [200, 340], [253, 364]],
] as Array<Array<[number, number]>>;
const ROW_C = [CYAN, GREEN, AMBER];
const ROW_D = [0.5, 1.35, 2.4];

function StepRead({ labels: L }: { labels: PyFilesLabels }) {
  const lines = PY_FILES_SCENE_T3;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the read() statement RUNS (bar) + the string it bound */}
      <PyCodePanel x={16} y={108} w={160} lineNumbers={false} size={16} active={0} lines={[
        [["data", VIOLET], [" = ", INK2], ["f", VIOLET], [".read()", CYAN]],
      ]} />
      <Fade delay={1.8}>
        <PyVarsTable x={182} y={108} w={192} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "data", value: `\u2066"\u2068${lines[0]}\u2069\\n…"\u2069`, fresh: true }]} />
      </Fade>
      <g transform="translate(0 56)">
      {/* the written file (left) — the three lines it holds */}
      <Fade delay={0.25}>
        <FileGlyph x={72} y={170} scale={0.5} lines={false} />
        <Lbl x={72} y={128} size={16} fill={INK2}>data.txt</Lbl>
        {lines.map((ln, i) => (<Lbl key={ln} x={72} y={216 + i * 26} size={16} fill={INK2}>{ln}</Lbl>))}
      </Fade>
      {/* reader chips + their pour routes */}
      {[L.readAll, L.readLine, L.readLines].map((fn, i) => (
        <Fade key={fn} delay={0.45 + i * 0.25}><Chip x={160} y={190 + i * 89} label={fn} color={ROW_C[i]} fontSize={16} h={28} /></Fade>))}
      {ROUTES.map((pts, i) => (
        <motion.path key={i} d={pathD(pts)} fill="none" stroke={ROW_C[i]} strokeWidth={2} strokeDasharray="5 5" opacity={0.7} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: ROW_D[i], duration: 0.55, ease: "linear" }} />))}
      {/* read(): the whole file pours — the cup fills to the brim */}
      <Fade delay={0.5}><CupM x={317} y={190} /></Fade>
      <motion.rect x={305} width={24} fill={CYAN} opacity={0.5} initial={{ y: 217, height: 0 }} animate={{ y: [217, 165], height: [0, 52] }} transition={{ delay: 1.05, duration: 0.65, ease: "linear" }} />
      <PopCheck x={356} y={162} delay={1.8} size={16} color={CYAN} />
      {/* readline(): one droplet — the cup takes a single line */}
      <Fade delay={0.5}><CupM x={317} y={280} /></Fade>
      <Flyer delay={1.55} dur={0.7} times={[0, 0.35, 0.8, 1]} xs={[105, 200, 290, 308]} ys={[215, 262, 280, 280]}><circle r={6} fill={GREEN} className="dw-glow-python" /></Flyer>
      <motion.rect x={305} width={24} fill={GREEN} opacity={0.5} initial={{ y: 307, height: 0 }} animate={{ y: [307, 297], height: [0, 10] }} transition={{ delay: 2.25, duration: 0.3, ease: "linear" }} />
      <PopCheck x={356} y={252} delay={2.55} size={16} color={GREEN} />
      {/* readlines(): three droplets stack line chips in the rack */}
      <Fade delay={0.5}><rect x={247} y={336} width={140} height={92} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 4" /></Fade>
      {[0, 1, 2].map((k) => (<Flyer key={`drop-${k}`} delay={2.8 + k * 0.22} dur={0.45} times={[0, 0.35, 0.8, 1]} xs={[105, 200, 260, 300]} ys={[245, 340, 364, 368]}>
        <circle r={6} fill={AMBER} className="dw-glow-python" />
      </Flyer>))}
      {[0, 1, 2].map((k) => (
        <Pop key={`rack-${k}`} x={317} y={352 + k * 26} delay={3.3 + k * 0.22}><RackM x={317} y={352 + k * 26} label={lines[k]} /></Pop>))}
      <PopCheck x={372} y={344} delay={3.88} size={16} color={AMBER} />
      </g>
      <MCard y={490} h={146}>
        <Lbl x={195} y={522} size={16}><tspan fill={CYAN} fontWeight={700}>{L.readAll}</tspan><tspan fill={GREEN} fontWeight={800}> ✓</tspan></Lbl>
        <Lbl x={36} y={560} size={16} weight={700} anchor="start" fill={GREEN}>{L.readLine}</Lbl>
        <g data-dw-code="true"><Lbl x={354} y={560} size={16} anchor="end"><CodeTspan text={PY_FILES_SCENE_T6} fill={GREEN} /></Lbl></g>
        <Lbl x={36} y={598} size={16} weight={700} anchor="start" fill={AMBER}>{L.readLines}</Lbl>
        <g data-dw-code="true"><Lbl x={354} y={598} size={16} anchor="end"><CodeTspan text={PY_FILES_SCENE_T7} fill={AMBER} /></Lbl></g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: with — BOTH doors close (stepT, one clock) ---------- */

/* shared fate: open on entry (0..0.12), close on exit (0.55..0.75) — both lanes */
function leafOf(u: number): number {
  return 1 - 0.88 * (win(u, 0, 0.12) - win(u, 0.55, 0.75));
}

function StepWith({ labels: L, stepT }: { labels: PyFilesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const leaf = leafOf(u);
  const work = win(u, 0.1, 0.16) * (1 - win(u, 0.7, 0.76));
  const errFlash = win(u, 0.45, 0.5);
  const closeGlow = win(u, 0.76, 0.86) * (1 - win(u, 0.92, 0.98));
  const doneGate = win(u, 0.8, 0.88);
  const verdict = win(u, 0.86, 0.94);
  const dotX = (bx: number, seed: number) => bx + 44 * tri(u * 9 + seed);
  const dotY = 277 + 14 * tri(u * 13 + 1.5);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the with statement RUNS (bar) + f.closed flips on exit */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} stroke={GREEN} lines={[
        [["with ", AMBER], ["open(", CYAN], ['"data.txt"', GREEN], [") as ", INK2], ["f", VIOLET], [":", INK2]],
        [["    process(", CYAN], ["f", VIOLET], [")", CYAN]],
      ]} />
      <PyVarsTable x={16} y={172} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "f.closed", value: u >= 0.75 ? "True" : "False", fresh: u >= 0.75 }]} />
      <g transform="translate(0 30)">
      {/* two lanes, one clock */}
      <Fade delay={0.45}>
        <rect x={16} y={212} width={172} height={188} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <rect x={202} y={212} width={172} height={188} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Chip x={102} y={232} label={L.laneOk} color={GREEN} fontSize={16} h={26} />
        <Chip x={288} y={232} label={L.laneErr} color={DANGER} fontSize={16} h={26} />
        <rect x={44} y={254} width={116} height={46} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 4" />
        <rect x={230} y={254} width={116} height={46} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 4" />
      </Fade>
      <DoorGlyph x={70} y={352} color={GREEN} leafScale={leaf} />
      <DoorGlyph x={258} y={352} color={DANGER} leafScale={leaf} />
      {/* the processing dots work inside (deterministic triangle-wave zigzag) */}
      {work > 0 ? <g opacity={work}><circle cx={dotX(102, 0)} cy={dotY} r={7} fill={ACC} className="dw-glow-python" /><circle cx={dotX(288, 3)} cy={dotY} r={7} fill={ACC} className="dw-glow-python" /></g> : null}
      {/* mid-work, the error explodes on the red lane… */}
      {errFlash > 0 ? <g opacity={errFlash}><rect x={230} y={254} width={116} height={46} rx={8} fill={DANGER} opacity={0.14} /><Cross x={258} y={352} size={16} color={DANGER} /><Lbl x={288} y={416} size={16} weight={700} fill={DANGER}>{L.evenOnError}</Lbl></g> : null}
      {/* …yet BOTH doors still close themselves on the same clock */}
      {closeGlow > 0 ? <g opacity={closeGlow}><rect x={38} y={300} width={64} height={104} rx={6} fill="none" stroke={GREEN} strokeWidth={3} /><rect x={226} y={300} width={64} height={104} rx={6} fill="none" stroke={GREEN} strokeWidth={3} /></g> : null}
      {doneGate > 0 ? <g opacity={doneGate}><Check x={70} y={352} size={16} color={GREEN} /><Check x={258} y={352} size={16} color={GREEN} /></g> : null}
      {verdict > 0 ? <motion.g animate={{ opacity: verdict, scale: 0.85 + 0.15 * verdict }} transition={{ duration: 0 }} style={{ transformOrigin: "195px 428px" }}><Chip x={195} y={428} label={L.withCloses} color={GREEN} fontSize={16} h={30} /></motion.g> : null}
      </g>
      <MCard y={486} h={150}>
        <Lbl x={195} y={514} size={16} weight={700} fill={GREEN}>{L.withCloses}</Lbl>
        {/* string children → Lbl textDir rtl (the tspan rows above
            inherited ltr and tripped the vt bidi check) */}
        <Lbl x={195} y={544} size={16} fill={GREEN} weight={700}>{`✓ ${L.laneOk}`}</Lbl>
        <Lbl x={195} y={574} size={16} fill={GREEN} weight={700}>{`✓ ${L.laneErr}`}</Lbl>
        <Lbl x={195} y={604} size={16} fill={INK2}>{L.evenOnError}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: encoding — UTF-8 keeps the word intact ---------- */

/* the REAL UTF-8 bytes of the step-5 word (2 bytes/letter), in order —
   the cp1252 gate lands the same tiles SCRAMBLED (deterministic tables) */
const UTF8_BYTES = ["D9", "85", "D8", "B1", "D8", "AD", "D8", "A8", "D8", "A7"];
const L1_X = [260, 285, 310, 335, 360, 260, 285, 310, 335, 360]; /* 25 u pitch — the 2-glyph hex labels clear each other down to 360 */
const L1_Y = [316, 316, 316, 316, 316, 344, 344, 344, 344, 344];
const L1_ROT = [14, -11, 18, -16, 9, -18, 12, -7, 16, -13];

function StepEncoding({ labels: L }: { labels: PyFilesLabels }) {
  const word = PY_FILES_SCENE_X4.trim();
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: the encode statement RUNS (bar); the Arabic literal keeps
          its Q3.5 CodeTspan island. python3: "..." .encode("utf-8") is
          10 bytes (2 per letter) */}
      <PyCodePanel x={16} y={108} w={358} lineNumbers={false} size={16} active={0} lines={[
        <text key="enc-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
          <tspan fill={VIOLET}>b</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>&quot;</tspan>
          <tspan fill={GREEN}><CodeTspan text={word} /></tspan><tspan fill={GREEN}>&quot;</tspan>
          <tspan fill={INK2}>.encode(</tspan><tspan fill={CYAN}>&quot;utf-8&quot;</tspan><tspan fill={INK2}>)</tspan>
        </text>,
      ]} />
      <Fade delay={2.4}>
        <PyVarsTable x={16} y={146} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle}
          rows={[{ name: "b", value: "b'\\xd9\\x85\\xd8\\xb1…'", fresh: true }, { name: "len(b)", value: "10" }]} />
      </Fade>
      <g transform="translate(0 90)">
      {/* UTF-8 lane: the word dissolves into ordered byte tiles, reassembles intact */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.2, times: [0, 0.2, 0.75, 1] }}><Chip x={80} y={190} label={word} color={GREEN} fontSize={16} h={30} /></motion.g>
      <Fade delay={0.4}><GateM y={190} label={L.utf8Chip} color={GREEN} /></Fade>
      {UTF8_BYTES.map((hex, i) => (
        <TileM key={hex + i} hex={hex} color={GREEN} delay={0.9 + i * 0.08} x0={130} y0={190} landX={280} landY={190} />))}
      <Pop x={310} y={190} delay={2.35}><Lbl x={310} y={190} size={16} weight={700} fill={GREEN}>{word}</Lbl></Pop>
      <PopCheck x={352} y={190} delay={2.6} size={17} color={GREEN} />
      <Fade delay={2.5}><Lbl x={310} y={224} size={16} fill={GREEN}>{L.safeArabic}</Lbl></Fade>
      {/* cp1252 lane: the same tiles arrive SCRAMBLED — mojibake */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.2, times: [0, 0.2, 0.75, 1] }}><Chip x={80} y={330} label={word} color={DANGER} fontSize={16} h={30} /></motion.g>
      <Fade delay={0.55}><GateM y={330} label="cp1252" color={DANGER} /></Fade>
      {UTF8_BYTES.map((hex, i) => (
        <TileM key={`s-${hex}-${i}`} hex={hex} color={DANGER} delay={1.1 + i * 0.08} x0={130} y0={330} landX={L1_X[i]} landY={L1_Y[i]} rot={L1_ROT[i]} rest />))}
      {/* the mojibake word rides ABOVE the resting tile cluster —
          inside it, its box hit all ten tile hexes (vt overlap 10) */}
      <Pop x={310} y={286} delay={2.6}><Lbl x={310} y={286} size={16} weight={700} fill={DANGER}>Ù…Ø±Ø­Ø¨Ø§</Lbl></Pop>
      <Pop x={352} y={330} delay={2.85}><Cross x={352} y={330} size={17} color={DANGER} /></Pop>
      <Fade delay={2.95}><Lbl x={310} y={364} size={16} fill={DANGER}>{L.brokenText}</Lbl></Fade>
      <Fade delay={3.2}><Lbl x={195} y={416} size={16} fill={INK2}>{L.agreeVsGuess}</Lbl></Fade>
      </g>
      <MCard y={524} h={112}>
        <Lbl x={36} y={548} size={16} weight={700} anchor="start" fill={GREEN}>{L.utf8Chip}</Lbl>
        <Check x={350} y={548} size={16} color={GREEN} />
        <Lbl x={36} y={574} size={16} anchor="start" fill={INK2}>{L.safeArabic}</Lbl>
        <Lbl x={36} y={600} size={16} weight={700} anchor="start" fill={DANGER}>cp1252</Lbl>
        <Cross x={350} y={600} size={16} color={DANGER} />
        <Lbl x={36} y={626} size={16} anchor="start" fill={INK2}>{L.agreeVsGuess}</Lbl>
      </MCard>
    </motion.g>
  );
}
