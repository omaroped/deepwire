"use client";

/* ============================================================
   Py-types guided scene (960×540) — DWG PY-02 · TYPES
   The through-line: every value wears its own type badge.
   1. two value cards stand; their int / str badges STAMP in
      (scale 1.6→1 + rotate −8→0) and leader lines draw card→badge
   2. int has no ceiling: a glowing chip doubles 1→2→4→8→16 in
      five 0.35s hops (times keyframes) while the digit-count
      readout ticks along; the no-ceiling note slides in
   3. float: the 0.1 and 0.2 dots roll together and merge; the sum
      card pops and 0.30000000000000004 types out — head digits
      stamp, the danger tail reveals digit-by-digit driven by
      stepT with the write head sweeping the frontier
   4. str is sealed: a replacement letter tile flies in, BOUNCES
      off the strip (x reversal), a Cross stamps, the strip
      re-glow washes green — the cells untouched
   5. dynamic typing: the name x never moves while the value card
      swaps — old exits left, new enters right, its badge stamps
   PHONE (D14-py): below 640 px this scene renders the authored-
   at-phone composition of py-types-scene-mobile (390×230, every
   label ≥ 16 u) — the 960 stage would scale labels to ~4.6 px.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross, Aura, MotionTrail } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyTypesLabels } from "./py-types-labels";
import { PY_TYPES_SCENE_T1, PY_TYPES_SCENE_T2, PY_TYPES_SCENE_X4, PY_TYPES_SCENE_T5 } from "./py-types-scene-texts";
import { TypedValue, BadgePill, GlowDot, CountBadge, DigitCell, SealMark } from "./py-types-kit";
import { PyCodePanel, PyVarsTable, type PyCodeTok } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, STAGGER } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyTypesMobileScene } from "./py-types-scene-mobile";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK3 = "var(--ink-3)";
const INK2 = "var(--ink-2)";

/* D15 §8: name VIOLET, op AMBER, literal CYAN; vars values via python3 */
const asg = (name: string, ...rest: PyCodeTok[]): PyCodeTok[] => [[name, VIOLET], [" = ", INK2], ...rest];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function PyTypesScene({ step, stepT = 0, labels }: GuidedSceneProps<PyTypesLabels>) {
  const L = labels;
  /* ---------- D14-py phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage scaled the labels to ~4.6 px
     (the P1 reject); switch to the authored-at-phone layout of
     py-types-scene-mobile (390×230, nothing under 16 u).
     SSR-safe like the accepted D4l pattern: the server render and
     the first client render are desktop, then matchMedia flips. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyTypesMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-02 · TYPES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepBadge labels={L} /> : null}
      {step === 1 ? <StepInt labels={L} /> : null}
      {step === 2 ? <StepFloat labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepStr labels={L} /> : null}
      {step === 4 ? <StepDynamic labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the badge belongs to the value ---------- */

function StepBadge({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* name tags (names carry no type) + their drop arrows */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.5 }}>
        <rect x={280} y={156} width={100} height={32} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={330} y={172} size={14} weight={700} anchor="middle" fill={VIOLET}>n</Lbl>
        <line x1={330} y1={188} x2={330} y2={250} stroke={VIOLET} strokeWidth={1.6} />
        <rect x={550} y={156} width={100} height={32} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={600} y={172} size={14} weight={700} anchor="middle" fill={VIOLET}>s</Lbl>
        <line x1={600} y1={188} x2={600} y2={250} stroke={VIOLET} strokeWidth={1.6} />
      </motion.g>

      {/* two value cards stand */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <TypedValue x={330} y={280} value="5" color={CYAN} w={110} />
        <Lbl x={330} y={336} size={12} fill="var(--ink-2)">{L.intValue}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <TypedValue x={600} y={280} value={PY_TYPES_SCENE_T1} color={GREEN} w={160} />
        <Lbl x={600} y={336} size={12} fill="var(--ink-2)">{L.strValue}</Lbl>
      </motion.g>

      {/* badges STAMP in (scale 1.6→1 + rotate −8→0), leaders draw card→badge */}
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.95, duration: 0.32, ...EASE }} style={{ transformOrigin: "455px 280px" }}>
        <BadgePill x={455} y={280} label="int" color={CYAN} />
      </motion.g>
      <motion.path d="M 389 280 L 424 280" stroke={CYAN} strokeWidth={1.6} strokeLinecap="round" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.25, duration: 0.35, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 1.45, duration: 0.32, ...EASE }} style={{ transformOrigin: "760px 280px" }}>
        <BadgePill x={760} y={280} label="str" color={GREEN} />
      </motion.g>
      <motion.path d="M 684 280 L 729 280" stroke={GREEN} strokeWidth={1.6} strokeLinecap="round" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.75, duration: 0.35, ease: "linear" }} />

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, ...EASE }}>
        <Chip x={480} y={424} label={L.badgePart} color={ACC} fontSize={12} h={27} />
      </motion.g>

      {/* D15 §8: the program + its variables (python3: type(5) is int,
          type of the T1 string is str); the Arabic literal rides a row island */}
      <PyCodePanel x={24} y={150} w={200} lineNumbers={false} active={1} lines={[
        asg("n", ["5", CYAN]),
        <text key="s-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)"><tspan fill={VIOLET}>s</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_TYPES_SCENE_T1}</tspan></text>,
      ]} />
      <PyVarsTable x={24} y={226} w={200} title={L.varsTitle} rows={[{ name: "n", value: "5" }, { name: "s", value: `\u2066${PY_TYPES_SCENE_T1}\u2069`, fresh: true }]} />
    </motion.g>
  );
}

/* ---------- Step 2: int has no ceiling — the doubling cascade ---------- */

const PADS = [
  { x: 150, v: "1", n: "1" },
  { x: 282, v: "2", n: "1" },
  { x: 414, v: "4", n: "1" },
  { x: 546, v: "8", n: "1" },
  { x: 678, v: "16", n: "2" },
  { x: 810, v: "…", n: "…" },
];
const DUR1 = 2.6;
const HOP_TIMES = [0, 0.135, 0.27, 0.405, 0.54, 0.675, 0.81, 1]; /* 0.35s dwell + five 0.35s hops */
const HOP_XS = [150, 150, 282, 414, 546, 678, 810, 810];

function StepInt({ labels: L }: { labels: PyTypesLabels }) {
  /* pad i (i≥1) beats when the chip lands: landT = (i+1)·0.135 of DUR1 */
  const landT = (i: number) => (i + 1) * 0.135;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <Chip x={480} y={180} label={L.noCeiling} color={CYAN} fontSize={12.5} h={28} />
      </motion.g>

      {/* the track: dashed pads; ×2 beats at each hop start; readout ticks */}
      {PADS.map((p, i) => (
        <g key={p.x}>
          <rect x={p.x - 48} y={222} width={96} height={48} rx={10} fill="var(--card)" stroke={i === 5 ? GREEN : "var(--hairline)"} strokeWidth={i === 5 ? 1.8 : 1.4} strokeDasharray={i === 5 ? "5 5" : undefined} />
          {i > 0 ? (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: DUR1, times: [0, i * 0.135 - 0.02, i * 0.135, 1] }}>
              <Lbl x={p.x - 66} y={208} size={12} weight={700} fill={AMBER}>×2</Lbl>
            </motion.g>
          ) : null}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: i === 0 ? [0, 1, 1] : [0, 0, 1, 1] }} transition={{ duration: DUR1, times: i === 0 ? [0, 0.08, 1] : [0, landT(i) - 0.046, landT(i), 1] }}>
            <CountBadge x={p.x} y={336} n={p.n} color={i === 5 ? GREEN : ACC} />
          </motion.g>
        </g>
      ))}
      <Lbl x={480} y={306} size={12} fill="var(--ink-2)">{L.digitsCount}</Lbl>

      {/* the chip doubles in flight: value swaps at every landing */}
      <motion.g
        initial={{ opacity: 0, x: 150, y: 246 }}
        animate={{ opacity: 1, x: HOP_XS, y: 246 }}
        transition={{ duration: DUR1, times: HOP_TIMES, ease: "linear", opacity: { duration: 0.2 } }}
      >
        <MotionTrail x={-4} y={0} dir="right" len={20} color={ACC} width={4} />
        <rect x={-32} y={-20} width={64} height={40} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-glow-python" />
        {PADS.map((p, i) => {
          const op = i === 0 ? [0, 1, 1, 0] : i === PADS.length - 1 ? [0, 0, 1, 1] : [0, 0, 1, 1, 0];
          const times = i === 0
            ? [0, 0.02, landT(1) - 0.02, landT(1)]
            : i === PADS.length - 1
              ? [0, landT(i) - 0.02, landT(i), 1]
              : [0, landT(i) - 0.02, landT(i), landT(i + 1) - 0.02, landT(i + 1)];
          return (
            <motion.g key={p.v} initial={{ opacity: 0 }} animate={{ opacity: op }} transition={{ duration: DUR1, times }}>
              <Lbl x={0} y={1} size={19} weight={700} anchor="middle" fill="var(--stage-ink)">{p.v}</Lbl>
            </motion.g>
          );
        })}
      </motion.g>

      {/* the no-ceiling note slides in */}
      <motion.g initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.35, ...EASE }}>
        <Note x={330} y={378} w={300} title={L.noOverflow} lines={[L.doubling]} color={GREEN} />
      </motion.g>

      {/* D15 §8 (python3: 1 doubled four times == 16, len(str(16)) == 2) */}
      <PyCodePanel x={40} y={366} w={250} lineNumbers={false} active={3} lines={[
        asg("x", ["1", CYAN]),
        [["for", AMBER], [" _ ", VIOLET], ["in", AMBER], [" range(", INK2], ["4", CYAN], ["):", INK2]],
        [["    ", INK2], ["x", VIOLET], [" = ", INK2], ["x", VIOLET], [" * ", AMBER], ["2", CYAN]],
        asg("d", ["len(str(", INK2], ["x", VIOLET], ["))", INK2]),
      ]} />
      <PyVarsTable x={670} y={366} w={180} title={L.varsTitle} rows={[{ name: "x", value: "16" }, { name: "d", value: "2", fresh: true }]} />
    </motion.g>
  );
}

/* ---------- Step 3: the 64-bit decimal — 0.1 + 0.2 ---------- */

const SUM = "0.30000000000000004"; /* the literal digit truth */
const SUM_X0 = 422;
const PITCH = 22;
const TAIL0 = 3; /* "0.3" head, then the dangerous tail */

function StepFloat({ labels: L, stepT }: { labels: PyTypesLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* stepT owns the tail: digit i fades in over its window; the write
     head rides the frontier — the deterministic continuous beat */
  const tailOp = (i: number) => clamp01((t - (0.22 + i * 0.042)) * 13);
  const frac = clamp01((t - 0.22) / 0.71);
  const caretX = SUM_X0 + TAIL0 * PITCH + frac * 16 * PITCH;
  const caretOn = clamp01(t * 40) * clamp01((0.97 - t) * 12);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* 0.1 and 0.2 roll together and merge */}
      {[{ label: "0.1", y0: 218, delay: 0.5 }, { label: "0.2", y0: 330, delay: 0.65 }].map((d) => (
        <motion.g key={d.label} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.7, delay: d.delay, times: [0, 0.08, 0.85, 1] }}>
          <motion.g initial={{ x: 130, y: d.y0 }} animate={{ x: 295, y: 274 }} transition={{ duration: 1.0, delay: d.delay, ease: "easeInOut" }}>
            <GlowDot label={d.label} color={AMBER} />
          </motion.g>
        </motion.g>
      ))}

      {/* merge glow, then the connector draws toward the sum card */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55] }} transition={{ duration: 0.8, delay: 1.55, times: [0, 0.4, 1] }}>
        <Aura x={295} y={274} r={30} color={AMBER} pulse={false} />
      </motion.g>
      <motion.path d="M 322 282 C 354 296 378 298 404 292" fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="4 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.95, duration: 0.45, ease: "linear" }} />

      {/* the sum card pops; head digits stamp, the tail follows stepT */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, ...EASE }} style={{ transformOrigin: "630px 292px" }}>
        <rect x={410} y={258} width={440} height={68} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        {[0, 1, 2].map((i) => (
          <motion.g key={`h${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.55 + i * 0.07, duration: 0.2 }}>
            <DigitCell x={SUM_X0 + i * PITCH} y={280} ch={SUM[i]} tail={false} />
          </motion.g>
        ))}
        {SUM.slice(TAIL0).split("").map((ch, i) => (
          <g key={`t${i}`} opacity={tailOp(i)}>
            <DigitCell x={SUM_X0 + (TAIL0 + i) * PITCH} y={280} ch={ch} tail={true} />
          </g>
        ))}
        <g opacity={caretOn}>
          <polygon points={`${caretX - 5},266 ${caretX + 5},266 ${caretX},276`} fill={DANGER} />
        </g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.4 }}>
        <Lbl x={630} y={352} size={12.5} weight={700} fill={DANGER}>{L.unexpectedTail}</Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7, ...EASE }}>
        <Note x={390} y={390} w={400} title={L.bits64} lines={[L.floatMachine]} color={AMBER} />
      </motion.g>

      {/* D15 §8 (python3: 0.1 + 0.2 == 0.30000000000000004) */}
      <PyCodePanel x={410} y={146} w={180} lineNumbers={false} active={0} lines={[asg("r", ["0.1", CYAN], [" + ", AMBER], ["0.2", CYAN])]} />
      <PyVarsTable x={610} y={130} w={240} title={L.varsTitle} rows={[{ name: "r", value: SUM, fresh: true }]} />
    </motion.g>
  );
}

/* ---------- Step 4: str is sealed — mutation bounces off ---------- */

function StepStr({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the sealed strip: connected word (never isolated glyphs) + codepoint ruler */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <motion.rect x={294} y={180} width={372} height={112} rx={17} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.3, 0] }} transition={{ delay: 2.65, duration: 0.9 }} />
        <motion.g initial={{ x: 0 }} animate={{ x: [0, -3, 3, -2, 1, 0] }} transition={{ delay: 1.94, duration: 0.45, times: [0, 0.25, 0.5, 0.7, 0.85, 1] }}>
          <rect x={300} y={186} width={360} height={100} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
          <SealMark x={300} y={186} color={GREEN} />
          <Lbl x={480} y={228} size={30} weight={700} anchor="middle" fill="var(--stage-ink)">{PY_TYPES_SCENE_T1}</Lbl>
          {PY_TYPES_SCENE_T2.map((c, i) => (
            <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.8 + i * STAGGER, duration: 0.3 }}>
              <line x1={351 + i * 62} y1={256} x2={351 + i * 62} y2={264} stroke="var(--ink-3)" strokeWidth={1.2} />
              <Lbl x={351 + i * 62} y={278} size={12} anchor="middle" baseline="alphabetic" fill="var(--ink-2)">
                {`U+0${c.charCodeAt(0).toString(16).toUpperCase()}`}
              </Lbl>
            </motion.g>
          ))}
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, ...EASE }}>
          <Chip x={480} y={318} label={L.sealed} color={GREEN} fontSize={12} h={26} />
        </motion.g>
      </motion.g>

      {/* the replacement letter flies in and BOUNCES off the strip */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.15, delay: 1.5, times: [0, 0.08, 0.85, 1] }}>
        <motion.g initial={{ x: 776, y: 240 }} animate={{ x: [776, 671, 692, 674, 784], y: 240 }} transition={{ duration: 1.15, delay: 1.5, times: [0, 0.4, 0.5, 0.58, 0.95], ease: "easeInOut" }}>
          <rect x={-13} y={-13} width={26} height={26} rx={6} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <Lbl x={0} y={0.5} size={15} weight={700} anchor="middle" fill={GREEN}>z</Lbl>
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, duration: 0.25, ...EASE }} style={{ transformOrigin: "700px 208px" }}>
        <Cross x={700} y={208} size={20} color={DANGER} />
      </motion.g>

      {/* the attempt, rejected */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        {/* the D15 shared panel — the rejected write runs */}
        <PyCodePanel x={280} y={369} w={400} active={0} size={15} lines={[
          <text key="reject-row" className="svg-lbl" fontSize={15} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>s</tspan>
            <tspan fill="var(--ink-2)">[0] = </tspan>
            <tspan fill={GREEN}>&quot;z&quot;</tspan>
          </text>,
        ]} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.35, duration: 0.2 }}>
          <Lbl x={430} y={383} size={12.5} weight={700} anchor="start" fill={DANGER}>{L.rejection}</Lbl>
        </motion.g>
      </motion.g>

      {/* §8 table (python3: s[0] = "z" → TypeError; s unchanged, no fresh row) */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <PyVarsTable x={700} y={356} w={190} title={L.varsTitle} rows={[{ name: "s", value: `\u2066${PY_TYPES_SCENE_T1}\u2069` }]} />
      </motion.g>

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.2, ...EASE }}>
        <Chip x={480} y={452} label={L.immutable} color={GREEN} fontSize={12} h={27} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: dynamic typing — the name never moves ---------- */

function StepDynamic({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the code line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        {/* the D15 shared panel — the rebinding line runs; the Arabic
            string rides the row as on dev (scene text, not a loop site) */}
        <PyCodePanel x={250} y={146} w={460} active={0} size={16} lines={[
          <text key="dyn-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>x</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={CYAN}>5</tspan>
            <tspan fill="var(--ink-2)"> … </tspan>
            <tspan fill={VIOLET}>x</tspan>
            <tspan fill="var(--ink-2)"> = </tspan>
            <tspan fill={GREEN}>{PY_TYPES_SCENE_X4}</tspan>
          </text>,
        ]} />
        {/* the §8 variables table — the name kept its tag, the object changed */}
        <PyVarsTable x={730} y={136} w={170} title={L.varsTitle} rows={[
          { name: "x", value: `\u2066${PY_TYPES_SCENE_X4}\u2069`, fresh: true },
        ]} />
      </motion.g>

      {/* the name tag x — FIXED, never moves */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Lbl x={480} y={204} size={12.5} fill={VIOLET}>{L.nameFlips}</Lbl>
        <rect x={430} y={218} width={100} height={34} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        <Lbl x={480} y={235} size={15} weight={700} anchor="middle" fill={VIOLET}>x</Lbl>
        <line x1={480} y1={252} x2={480} y2={302} stroke={VIOLET} strokeWidth={1.6} />
      </motion.g>

      {/* the old int value: attached at rest, then exits left */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 0, -40] }} transition={{ duration: 2.4, delay: 0.35, times: [0, 0.15, 0.4, 0.7], ease: "easeIn" }}>
        <TypedValue x={480} y={330} value="5" color={CYAN} w={110} />
      </motion.g>

      {/* the new str value enters from the right; its badge stamps on */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.05, ...EASE }}>
        <TypedValue x={480} y={330} value={PY_TYPES_SCENE_T5} color={GREEN} w={150} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.6, duration: 0.32, ...EASE }} style={{ transformOrigin: "547px 306px" }}>
        <BadgePill x={547} y={306} label="str" color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.1, duration: 0.25, ...EASE }} style={{ transformOrigin: "480px 386px" }}>
        <Check x={480} y={386} size={20} color={GREEN} />
      </motion.g>

      <motion.g data-motion-map="rule-chip:type-follows-value" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.35, ...EASE }}>
        <Chip x={480} y={442} label={L.typeFollowsValue} color={ACC} fontSize={12} h={27} />
      </motion.g>
      <Lbl x={480} y={490} size={12.5} fill="var(--ink-2)">{L.dynamicChip}</Lbl>
    </motion.g>
  );
}
