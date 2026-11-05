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
import { PyFilesDoorsFit, PyFilesReadsFit } from "./py-files-scene-mobile-steps";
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

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a code row band: full width, LTR island under data-dw-code (Q3.5) */
function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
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
  /* FL65-w8b: the census-red steps s1 + s3 ride the compact
     390x230 bounded-fit redraws (the FL27/w7c pattern) — the
     680 canvas keeps the uncensus'd s2/s4/s5 until their own order. */
  if (step === 0) return <PyFilesDoorsFit labels={L} />;
  if (step === 2) return <PyFilesReadsFit labels={L} />;
  return (
    <Scene title={L.title} dwg="DWG PY-13 · FILES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 1 ? <StepWrite labels={L} /> : null}
      {step === 3 ? <StepWith labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEncoding labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 2: write() — buffer fills, then one bulk flush ---------- */

const CHUNK_Y = [228, 258, 288];

function StepWrite({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* the write() call — the \n moves writing to a new line; the
          Arabic literal keeps its Q3.5 CodeTspan island */}
      <MCode>
        <Lbl x={195} y={146} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>f</tspan><tspan fill={INK2}>.write(</tspan><tspan fill={GREEN}>&quot;</tspan><tspan fill={GREEN}><CodeTspan text={PY_FILES_SCENE_T3[0]} /></tspan><tspan fill={GREEN}>&quot;</tspan><tspan fill={INK2}> + </tspan><tspan fill={CYAN}>{'"\\n"'}</tspan><tspan fill={INK2}>)</tspan></Lbl>
      </MCode>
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
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={AMBER}>{L.bufferToDisk}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>f</tspan><tspan fill={INK2}>.write(</tspan><tspan fill={GREEN}>&quot;</tspan><tspan fill={GREEN}><CodeTspan text={PY_FILES_SCENE_T3[0]} /></tspan><tspan fill={GREEN}>&quot;</tspan><tspan fill={INK2}>)</tspan></Lbl></g>
        <Lbl x={195} y={556} size={16} weight={700} fill={GREEN}>data.txt ✓</Lbl>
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
      {/* the with block — Q3.5 island + its indented body line */}
      <MCode>
        <Lbl x={195} y={146} size={16} fill={STAGE}><tspan fill={AMBER} fontWeight={700}>with </tspan><tspan fill={CYAN} fontWeight={700}>open(</tspan><tspan fill={GREEN}>&quot;data.txt&quot;</tspan><tspan fill={INK2}>) as </tspan><tspan fill={VIOLET} fontWeight={700}>f</tspan><tspan fill={INK2}>:</tspan></Lbl>
      </MCode>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}>
        <rect x={16} y={172} width={358} height={34} rx={9} fill="var(--panel)" />
        <g data-dw-code="true"><Lbl x={195} y={189} size={16} fill={STAGE}><tspan fill={INK2}>{"    "}</tspan><tspan fill={CYAN} fontWeight={700}>process(</tspan><tspan fill={VIOLET} fontWeight={700}>f</tspan><tspan fill={CYAN} fontWeight={700}>)</tspan></Lbl></g>
      </motion.g>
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
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.withCloses}</Lbl>
        {/* string children → Lbl textDir rtl (the tspan rows above
            inherited ltr and tripped the vt bidi check) */}
        <Lbl x={195} y={516} size={16} fill={GREEN} weight={700}>{`✓ ${L.laneOk}`}</Lbl>
        <Lbl x={195} y={554} size={16} fill={GREEN} weight={700}>{`✓ ${L.laneErr}`}</Lbl>
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.evenOnError}</Lbl>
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
      <MCard>
        <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={GREEN}>{L.utf8Chip}</Lbl>
        <Check x={350} y={478} size={16} color={GREEN} />
        <Lbl x={36} y={516} size={16} anchor="start" fill={INK2}>{L.safeArabic}</Lbl>
        <Lbl x={36} y={554} size={16} weight={700} anchor="start" fill={DANGER}>cp1252</Lbl>
        <Cross x={350} y={554} size={16} color={DANGER} />
        <Lbl x={36} y={592} size={16} anchor="start" fill={INK2}>{L.agreeVsGuess}</Lbl>
      </MCard>
    </motion.g>
  );
}
