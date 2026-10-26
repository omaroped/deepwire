"use client";

/* ============================================================
   Py-files guided scene (960×540) — DWG PY-13 · FILES
   A file is a door plus a promise: pick the mode, mind the
   buffer, read in grades, close on every path.
   1. three doors — a key card flies r → w → a, mode lamps light
   2. write() — chunks fill the buffer, then ONE flush to the
      spinning platter (bulk-transfer beat)
   3. read grades — read() fills the cup, readline() one droplet,
      readlines() stacks line chips in a rack
   4. with (stepT) — the red lane's Cross flashes mid-work, yet
      BOTH doors close themselves together on one clock
   5. encoding — UTF-8 reassembles the word intact from byte
      tiles; latin-1 scrambles the same tiles into mojibake
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyFilesLabels } from "./py-files-labels";
import { PY_FILES_SCENE_T3, PY_FILES_SCENE_T5, PY_FILES_SCENE_T6, PY_FILES_SCENE_T7, PY_FILES_SCENE_X4 } from "./py-files-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01, win, tri, Fade, Pop, Flyer, PopCheck, FileGlyph, KeyCard, DoorGlyph, CupGlyph, RackChip, PlatterGlyph, Gate, TileFlight, ResultRow, pathD } from "./py-files-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyFilesMobileScene } from "./py-files-scene-mobile";
/* the REAL UTF-8 bytes of the step-5 word (2 bytes/letter), in order */
const UTF8_BYTES = ["D9", "85", "D8", "B1", "D8", "AD", "D8", "A8", "D8", "A7"];
/* the latin-1 gate lands the same tiles SCRAMBLED (deterministic tables) */
const L1_X = [548, 584, 620, 656, 692, 548, 584, 620, 656, 692];
const L1_Y = [384, 384, 384, 384, 384, 410, 410, 410, 410, 410];
const L1_ROT = [14, -11, 18, -16, 9, -18, 12, -7, 16, -13];
/* step-1 door beams (door top → the file's bottom corners) */
const BEAMS = ["M 240 242 C 240 220 380 210 448 202", "M 480 242 V 210", "M 720 242 C 720 220 580 210 512 202"];

export function PyFilesScene({ step, stepT = 0, labels }: GuidedSceneProps<PyFilesLabels>) {
  const L = labels;
  const narrow = useNarrowViewport(640);
  if (narrow) { return <PyFilesMobileScene step={step} stepT={stepT} labels={L} />; } /* D14-py phone */
  return (
    <Scene title={L.title} dwg="DWG PY-13 · FILES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepDoors labels={L} /> : null}
      {step === 1 ? <StepWrite labels={L} /> : null}
      {step === 2 ? <StepRead labels={L} /> : null}
      {step === 3 ? <StepWith labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepEncoding labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: three doors, one key card ---------- */

function StepDoors({ labels: L }: { labels: PyFilesLabels }) {
  const doors = [
    { x: 240, mode: L.readMode, cap: L.doorRead, c: GREEN },
    { x: 480, mode: L.writeMode, cap: L.doorWrite, c: AMBER },
    { x: 720, mode: L.appendMode, cap: L.doorAppend, c: VIOLET },
  ];
  const lampAt = [1.85, 2.72, 3.63];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the file the doors open into */}
      <Fade delay={0.2}>
        <FileGlyph x={480} y={168} scale={0.72} hot />
        <Lbl x={540} y={168} size={12.5} anchor="start" fill="var(--ink-2)">data.txt</Lbl>
      </Fade>

      {doors.map((d, i) => (
        <motion.g key={d.cap} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
          <rect x={d.x - 62} y={246} width={124} height={118} rx={10} fill="var(--card)" stroke={d.c} strokeWidth={2} />
          <circle cx={d.x} cy={272} r={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} opacity={0.6} />
          {/* the mode lamp lights when the key arrives */}
          <motion.g initial={{ opacity: 0.35 }} animate={{ opacity: [0.35, 0.35, 1, 1], scale: [1, 1, 1.6, 1] }} transition={{ delay: lampAt[i], duration: 0.5, times: [0, 0.45, 0.7, 1] }} style={{ transformOrigin: `${d.x}px 272px` }}>
            <circle cx={d.x} cy={272} r={8} fill={d.c} />
          </motion.g>
          <Lbl x={d.x} y={314} size={26} weight={800} anchor="middle" fill={d.c}>{d.mode}</Lbl>
          <circle cx={d.x} cy={344} r={5} fill="none" stroke="var(--ink-3)" strokeWidth={2} />
          <Lbl x={d.x} y={388} size={12.5} anchor="middle" fill={d.c}>{d.cap}</Lbl>
          <motion.path d={BEAMS[i]} fill="none" stroke={d.c} strokeWidth={1.5} strokeDasharray="4 5" opacity={0.55}
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.05 + i * 0.2, duration: 0.5, ease: "linear" }} />
        </motion.g>
      ))}

      {/* the key card flies r → w → a */}
      <motion.g
        initial={{ opacity: 0, x: 480, y: 436 }}
        animate={{ opacity: [0, 1, 1, 1], x: [480, 240, 240, 480, 480, 720, 720], y: [436, 344, 344, 344, 344, 344, 344] }}
        transition={{ delay: 1.15, duration: 2.7, times: [0, 0.26, 0.4, 0.58, 0.72, 0.92, 1], ease: "linear", opacity: { delay: 1.15, duration: 0.3 } }}
      >
        <KeyCard />
      </motion.g>

      <Fade delay={0.6} y={10}>
        <Chip x={480} y={474} label={'open("data.txt", mode)'} color={ACC} fontSize={12} h={27} />
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: write() — buffer fills, then one bulk flush ---------- */

const CHUNK_SLOTS = [294, 320, 346];

function StepWrite({ labels: L }: { labels: PyFilesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the write() call — the \n is what moves writing to a new line */}
      <Fade delay={0.25}>
        {/* the D15 shared panel — the write row runs; the Arabic
            literal keeps its Q3.5 CodeTspan island */}
        <PyCodePanel x={140} y={152} w={400} active={0} lines={[
          <text key="write-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>f</tspan>
            <tspan fill="var(--ink-2)">.write(</tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill={GREEN}><CodeTspan text={PY_FILES_SCENE_T3[0]} /></tspan>
            <tspan fill={GREEN}>&quot;</tspan>
            <tspan fill="var(--ink-2)"> + </tspan>
            <tspan fill={CYAN}>{'"\\n"'}</tspan>
            <tspan fill="var(--ink-2)">)</tspan>
          </text>,
        ]} />
        {/* the §8 variables table — the file the handle writes */}
        <PyVarsTable x={140} y={258} w={170} size={12.5} titleSize={13.5} title={L.varsTitle}
          rows={[{ name: "data.txt", value: `"\u2066${PY_FILES_SCENE_T3[0]}\u2069"` }]} />
      </Fade>

      {/* the buffer card */}
      <Fade delay={0.55}>
        <rect x={320} y={252} width={170} height={110} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} />
        <Lbl x={332} y={266} size={12.5} weight={700} anchor="start" fill={AMBER}>buffer</Lbl>
      </Fade>
      {/* rows fill chunk by chunk (each flight lands → its row appears) */}
      {CHUNK_SLOTS.map((sy, i) => (
        <Fade key={i} delay={1.45 + i * 0.55} y={0}>
          <rect x={336} y={sy - 10} width={138} height={20} rx={5} fill={AMBER} opacity={0.16} />
          <Lbl x={405} y={sy + 0.5} size={12} anchor="middle" fill="var(--ink-2)">{PY_FILES_SCENE_T3[i]}</Lbl>
        </Fade>
      ))}
      {/* chunk chips fly from under the code line into their rows */}
      {CHUNK_SLOTS.map((sy, i) => (
        <Flyer key={`fly-${i}`} delay={0.9 + i * 0.55} dur={0.55} times={[0, 0.45, 0.85, 1]} xs={[340, 560, 460, 440]} ys={[216, 240, sy, sy]}>
          <Chip x={0} y={0} label={PY_FILES_SCENE_T3[i]} color={GREEN} fontSize={12} h={24} />
        </Flyer>
      ))}
      {/* the flush: the buffer empties as its whole content slides to the platter */}
      <motion.rect x={336} y={284} width={138} height={72} rx={5} fill="var(--card)"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.85] }} transition={{ duration: 3.5, times: [0, 3.1 / 3.5, 1] }} />
      <motion.path d="M 496 308 C 560 276 610 276 660 300" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="6 5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.7, duration: 0.35, ease: "linear" }} />
      <Flyer delay={2.95} dur={0.75} times={[0, 0.25, 0.9, 1]} xs={[405, 560, 664, 664]} ys={[320, 266, 302, 302]}>
        {[-34, -10, 14].map((dy, i) => (
          <g key={dy}>
            <rect x={-58} y={dy - 9} width={116} height={18} rx={4} fill="var(--panel)" stroke={AMBER} strokeWidth={1.2} />
            <Lbl x={0} y={dy + 0.5} size={12} anchor="middle" fill="var(--ink-2)">{PY_FILES_SCENE_T3[i]}</Lbl>
          </g>
        ))}
      </Flyer>

      {/* the disk platter spins as data lands */}
      <Fade delay={0.7}>
        <PlatterGlyph x={720} y={300} />
        <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 3.0, duration: 0.9, ease: "linear" }} style={{ transformOrigin: "720px 300px" }}>
          <g stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" opacity={0.85}>
            <line x1={738} y1={300} x2={772} y2={300} />
            <line x1={711} y1={315.59} x2={694} y2={345.03} />
            <line x1={711} y1={284.41} x2={694} y2={254.97} />
          </g>
        </motion.g>
        <Lbl x={720} y={382} size={12.5} anchor="middle" fill="var(--ink-2)">data.txt</Lbl>
      </Fade>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 3.55, duration: 0.4 }}>
        <Aura x={720} y={300} r={70} color={AMBER} pulse={false} />
      </motion.g>
      <motion.circle cx={720} cy={300} r={58} fill={AMBER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} transition={{ delay: 3.45, duration: 0.45, times: [0, 0.4, 1] }} />
      <PopCheck x={806} y={238} delay={3.75} size={19} color={GREEN} />
      <Lbl x={480} y={472} size={13} fill="var(--ink-2)">{L.bufferToDisk}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: three grades of reading ---------- */

const ROUTES = [
  [[236, 246], [360, 156], [520, 138], [614, 155]] as Array<[number, number]>,
  [[236, 280], [360, 244], [520, 240], [614, 269]] as Array<[number, number]>,
  [[236, 306], [380, 348], [600, 366], [762, 372]] as Array<[number, number]>,
];
const ROW_C = [CYAN, GREEN, AMBER];
const ROW_D = [0.5, 1.35, 2.4];

function StepRead({ labels: L }: { labels: PyFilesLabels }) {
  const lines = PY_FILES_SCENE_T3;
  const full5 = PY_FILES_SCENE_T5.split("\n").join(" / ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* the written file (left) */}
      <Fade delay={0.25}>
        <FileGlyph x={185} y={300} lines={false} />
        <Lbl x={185} y={232} size={12.5} anchor="middle" fill="var(--ink-2)">data.txt</Lbl>
        {lines.map((ln, i) => (
          <Lbl key={ln} x={185} y={280 + i * 22} size={12} anchor="middle" fill="var(--ink-2)">{ln}</Lbl>
        ))}
      </Fade>

      {/* reader chips + their pour routes */}
      {[L.readAll, L.readLine, L.readLines].map((fn, i) => (
        <Fade key={fn} delay={0.45 + i * 0.25}>
          <Chip x={400} y={186 + i * 114} label={fn} color={ROW_C[i]} fontSize={12.5} h={28} />
        </Fade>
      ))}
      {ROUTES.map((pts, i) => (
        <motion.path key={i} d={pathD(pts)} fill="none" stroke={ROW_C[i]} strokeWidth={2} strokeDasharray="5 5" opacity={0.7}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: ROW_D[i], duration: 0.55, ease: "linear" }} />
      ))}

      {/* read(): the whole file pours — the cup fills to the brim */}
      <Fade delay={0.5}><CupGlyph x={640} y={188} /></Fade>
      <motion.rect x={616} width={48} fill={CYAN} opacity={0.5}
        initial={{ y: 216, height: 0 }} animate={{ y: [216, 182], height: [0, 34] }} transition={{ delay: 1.05, duration: 0.65, ease: "linear" }} />
      <PopCheck x={700} y={168} delay={1.8} color={CYAN} />

      {/* readline(): one droplet — the cup takes a single line */}
      <Fade delay={0.5}><CupGlyph x={640} y={302} /></Fade>
      <Flyer delay={1.55} dur={0.7} times={[0, 0.35, 0.8, 1]} xs={[236, 360, 520, 614]} ys={[280, 244, 240, 269]}>
        <circle r={6} fill={GREEN} className="dw-glow-python" />
      </Flyer>
      <motion.rect x={616} width={48} fill={GREEN} opacity={0.5}
        initial={{ y: 330, height: 0 }} animate={{ y: [330, 318], height: [0, 12] }} transition={{ delay: 2.25, duration: 0.3, ease: "linear" }} />
      <PopCheck x={700} y={282} delay={2.55} color={GREEN} />

      {/* readlines(): three droplets stack line chips in the rack */}
      <Fade delay={0.5}>
        <rect x={700} y={375} width={130} height={74} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 4" />
      </Fade>
      {[0, 1, 2].map((k) => (
        <Flyer key={`drop-${k}`} delay={2.8 + k * 0.22} dur={0.45} times={[0, 0.35, 0.8, 1]} xs={[236, 380, 600, 762]} ys={[306, 348, 366, 372]}>
          <circle r={6} fill={AMBER} className="dw-glow-python" />
        </Flyer>
      ))}
      {[0, 1, 2].map((k) => (
        <Pop key={`rack-${k}`} x={765} y={430 - k * 22} delay={3.3 + k * 0.22}>
          <RackChip x={765} y={430 - k * 22} label={lines[k]} />
        </Pop>
      ))}
      <PopCheck x={852} y={386} delay={3.88} color={AMBER} />

      {/* what each call returns */}
      {[{ y: 224, t: full5 }, { y: 338, t: PY_FILES_SCENE_T6 }, { y: 452, t: PY_FILES_SCENE_T7 }].map((r, i) => (
        <ResultRow key={i} x={400} y={r.y} delay={[1.8, 2.55, 3.75][i]} color={ROW_C[i]} text={r.t} />
      ))}
    </motion.g>
  );
}

/* ---------- Step 4: with — BOTH doors close (stepT, one clock) ---------- */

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
  const dotX = (bx: number, seed: number) => bx + 55 * tri(u * 9 + seed);
  const dotY = 330 + 16 * tri(u * 13 + 1.5);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the with block */}
      <Fade delay={0.25}>
        {/* the D15 shared panel — the with block keeps its green edge
            (additive stroke prop); the body line keeps its indent */}
        <PyCodePanel x={250} y={140} w={460} active={0} stroke={GREEN} lines={[
          [["with ", AMBER], ["open(", CYAN], ['"data.txt"', GREEN], [") as ", "var(--ink-2)"], ["f", VIOLET], [":", "var(--ink-2)"]],
          [["    process(", CYAN], ["f", VIOLET], [")", CYAN]],
        ]} />
      </Fade>

      {/* two lanes, one clock */}
      <Fade delay={0.45}>
        <rect x={150} y={240} width={305} height={188} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <rect x={505} y={240} width={305} height={188} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Chip x={302} y={262} label={L.laneOk} color={GREEN} fontSize={12} h={26} />
        <Chip x={657} y={262} label={L.laneErr} color={DANGER} fontSize={12} h={26} />
        <rect x={300} y={300} width={130} height={60} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 4" />
        <rect x={655} y={300} width={130} height={60} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 4" />
      </Fade>
      <DoorGlyph x={250} y={330} color={GREEN} leafScale={leaf} />
      <DoorGlyph x={605} y={330} color={DANGER} leafScale={leaf} />
      {/* the processing dots work inside (deterministic triangle-wave zigzag) */}
      {work > 0 ? (
        <g opacity={work}>
          <circle cx={dotX(365, 0)} cy={dotY} r={7} fill={ACC} className="dw-glow-python" />
          <circle cx={dotX(720, 3)} cy={dotY} r={7} fill={ACC} className="dw-glow-python" />
        </g>
      ) : null}
      {/* mid-work, the error explodes on the red lane… */}
      {errFlash > 0 ? (
        <g opacity={errFlash}>
          <rect x={655} y={300} width={130} height={60} rx={8} fill={DANGER} opacity={0.14} />
          <Cross x={720} y={390} size={17} color={DANGER} />
          <Lbl x={700} y={416} size={12} anchor="middle" fill={DANGER}>{L.evenOnError}</Lbl>
        </g>
      ) : null}
      {/* …yet BOTH doors still close themselves on the same clock */}
      {closeGlow > 0 ? (
        <g opacity={closeGlow}>
          <rect x={222} y={282} width={56} height={96} rx={6} fill="none" stroke={GREEN} strokeWidth={3} />
          <rect x={577} y={282} width={56} height={96} rx={6} fill="none" stroke={GREEN} strokeWidth={3} />
        </g>
      ) : null}
      {doneGate > 0 ? (
        <g opacity={doneGate}>
          <Check x={250} y={398} size={16} color={GREEN} />
          <Check x={605} y={398} size={16} color={GREEN} />
        </g>
      ) : null}
      {verdict > 0 ? (
        <motion.g animate={{ opacity: verdict, scale: 0.85 + 0.15 * verdict }} transition={{ duration: 0 }} style={{ transformOrigin: "480px 472px" }}>
          <Chip x={480} y={472} label={L.withCloses} color={GREEN} fontSize={13} h={30} />
        </motion.g>
      ) : null}
    </motion.g>
  );
}

/* ---------- Step 5: encoding — UTF-8 keeps the word intact ---------- */

function StepEncoding({ labels: L }: { labels: PyFilesLabels }) {
  const word = PY_FILES_SCENE_X4.trim();
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* UTF-8 lane: the word dissolves into ordered byte tiles, reassembles intact */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.2, times: [0, 0.2, 0.75, 1] }}>
        <Chip x={150} y={210} label={word} color={GREEN} fontSize={13} h={30} />
      </motion.g>
      <Fade delay={0.4}><Gate y={210} label={L.utf8Chip} color={GREEN} /></Fade>
      {UTF8_BYTES.map((hex, i) => (
        <TileFlight key={hex + i} hex={hex} color={GREEN} delay={0.9 + i * 0.08} x0={350} y0={210} landX={640} landY={210} />
      ))}
      <Pop x={680} y={210} delay={2.35}>
        <Lbl x={680} y={210} size={17} weight={700} anchor="middle" fill={GREEN}>{word}</Lbl>
      </Pop>
      <PopCheck x={790} y={210} delay={2.6} size={18} color={GREEN} />
      <Fade delay={2.5} y={8}>
        <Lbl x={680} y={248} size={12} anchor="middle" fill={GREEN}>{L.safeArabic}</Lbl>
      </Fade>

      {/* latin-1 lane: the same tiles arrive SCRAMBLED — mojibake */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.2, times: [0, 0.2, 0.75, 1] }}>
        <Chip x={150} y={395} label={word} color={DANGER} fontSize={13} h={30} />
      </motion.g>
      <Fade delay={0.55}><Gate y={395} label="latin-1" color={DANGER} /></Fade>
      {UTF8_BYTES.map((hex, i) => (
        <TileFlight key={`s-${hex}-${i}`} hex={hex} color={DANGER} delay={1.1 + i * 0.08} x0={350} y0={395} landX={L1_X[i]} landY={L1_Y[i]} rot={L1_ROT[i]} rest />
      ))}
      <Pop x={770} y={395} delay={2.6}>
        <Lbl x={770} y={395} size={15} weight={700} anchor="middle" fill={DANGER}>Ù…Ø±Ø­Ø¨Ø§</Lbl>
      </Pop>
      <Pop x={845} y={395} delay={2.85}><Cross x={845} y={395} size={18} color={DANGER} /></Pop>
      <Fade delay={2.95} y={8}>
        <Lbl x={710} y={433} size={12} anchor="middle" fill={DANGER}>{L.brokenText}</Lbl>
      </Fade>
      <Fade delay={3.2} y={8}>
        <Lbl x={480} y={478} size={12.5} anchor="middle" fill="var(--ink-2)">{L.agreeVsGuess}</Lbl>
      </Fade>
    </motion.g>
  );
}
