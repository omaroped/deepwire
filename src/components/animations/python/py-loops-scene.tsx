"use client";

/* ============================================================
   Py-loops guided scene (960×540) — DWG PY-05 · LOOPS
   The through-line: a loop is a machine that repeats on a clock.
   1. the bead walk (stepT-driven): the hand grips, lifts and drops
      each bead; the console TYPES print(word) as its bead activates
   2. the number factory: range(5) drips 0..4 onto the rail one by
      one; the 5 rolls to the gate, BOUNCES back and fades — bound
      excluded
   3. as long as the condition holds: the lamp pulses FIRST, the dot
      runs lamp→body three laps while the counter ticks 3→2→1→0,
      the return arc draws itself, at zero the lamp turns danger and
      the dot exits
   4. the two control levers: the runner actually runs the track,
      LEAPS the continue arc over c, SLAMS the break wall at d and
      stops — e is never reached
   5. the safe-failure branch: the magnifier hunts every item, Cross
      stamps land one by one, no break fires — so else runs
   PHONE (D14-py): below 640 px PyLoopsMobileScene re-stacks this truth
   at 390×680 — same five steps and stepT clocks, the code line stays a
   data-dw-code LTR island, and the y 446 card carries the readout.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyLoopsLabels } from "./py-loops-labels";
import { WORDS, PY_LOOPS_SCENE_T1, PY_LOOPS_SCENE_X2 } from "./py-loops-scene-texts";
import { win, Dot, GlowBox, DrawPath, Stamp, FooterChip, HandGlyph, BeadGlyph, PrintRow, StatusRow, Magnifier, Lamp, TrackStop, BreakWall, gapSegs, ItemCell, PanelCard, ReadoutCard, DropBall, GateBall, CounterCard } from "./py-loops-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyLoopsMobileScene } from "./py-loops-scene-mobile";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

export function PyLoopsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyLoopsLabels>) {
  const L = labels;
  /* ---------- D14-py phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage scaled the labels to ~4.6 px
     (the P1 reject); switch to the authored-at-phone layout of
     py-loops-scene-mobile (390×680, nothing under 16 u). SSR-safe
     like the accepted py-variables pattern (D4l): the server render
     and the first client render are desktop, then matchMedia flips. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyLoopsMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-05 · LOOPS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepFor labels={L} stepT={stepT} /> : null}
      {step === 1 ? <StepRange labels={L} /> : null}
      {step === 2 ? <StepWhile labels={L} /> : null}
      {step === 3 ? <StepLevers labels={L} /> : null}
      {step === 4 ? <StepElse labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: walking bead by bead (stepT-driven) ---------- */

function StepFor({ labels: L, stepT }: { labels: PyLoopsLabels; stepT: number }) {
  const idx = Math.min(2, Math.floor(stepT * 3));
  const sub = stepT * 3 - idx;
  const lift = -14 * Math.sin(Math.min(1, sub * 2.2) * Math.PI);
  const flash = sub > 0.12 && sub < 0.55 ? 0.9 : 0;
  const stateOf = (i: number): "idle" | "visited" | "active" => (i < idx ? "visited" : i === idx ? "active" : "idle");
  const opsOf = (i: number): [number, number, number] => {
    if (i < idx) return [1, 1, 1];
    if (i > idx) return [0, 0, 0];
    const p = win(sub, 0.25, 0.8);
    return [p > 0.1 ? 1 : 0, p > 0.5 ? 1 : 0, p > 0.85 ? 1 : 0];
  };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>
        {L.s1Hint}
      </Lbl>

      {/* the code — the D15 shared panel: the running line carries
          the highlight bar (painted under the glyphs) */}
      <PyCodePanel x={280} y={128} w={400} active={0} lines={[
        [["for ", AMBER], ["item", VIOLET], [" in ", AMBER], ["basket", CYAN], [":", INK2]],
      ]} />
      {/* the §8 variables table — item advances with the grip (the
          fresh edge marks the write that just happened) */}
      <PyVarsTable x={760} y={352} w={176} title={L.varsTitle} rows={[{ name: L.loopVar, value: WORDS[idx], fresh: flash > 0.5 }]} />

      {/* the bead wire runs BETWEEN the beads, never through a word */}
      {gapSegs(250, 710, WORDS.map((_, i) => [320 + i * 160, stateOf(i) === "active" ? 34 : 26])).map(([x1, x2]) => (
        <line key={`w${x1}`} x1={x1} y1={300} x2={x2} y2={300} stroke="var(--ink-3)" strokeWidth={2} />
      ))}
      {WORDS.map((w, i) => (
        <g key={w} transform={`translate(${320 + i * 160} 300)`}>
          <BeadGlyph word={w} state={stateOf(i)} />
        </g>
      ))}

      {/* the item hand — grips, lifts, drops (pure fn of stepT) */}
      <g transform={`translate(${320 + idx * 160} ${244 + lift})`}>
        <HandGlyph label={L.loopVar} />
      </g>

      {/* the current-item readout flashes green on each grip */}
      <ReadoutCard x={760} y={260} header={L.current} value={WORDS[idx]} flash={flash} />

      {/* the output console — print(word) types per visited bead */}
      <PanelCard x={330} y={390} w={300} h={90} />
      {WORDS.map((w, i) => (
        <PrintRow key={w} x={480} y={430 + i * 22} word={w} ops={opsOf(i)} />
      ))}
    </motion.g>
  );
}

/* ---------- Step 2: the number factory ---------- */

const SOCKETS = [400, 468, 536, 604, 672];

function StepRange({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>
        {L.s2Hint}
      </Lbl>

      <rect x={140} y={190} width={680} height={220} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      {/* the factory body + faucet + pipe */}
      <rect x={180} y={240} width={130} height={110} rx={12} fill="var(--panel)" stroke={CYAN} strokeWidth={2} />
      <Chip x={245} y={276} label={L.rangeChip} color={CYAN} fontSize={12} h={28} w={110} />
      <circle cx={345} cy={295} r={14} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
      <line x1={345} y1={295} x2={357} y2={284} stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={360} y1={295} x2={770} y2={295} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
      <line x1={396} y1={264} x2={396} y2={295} stroke={CYAN} strokeWidth={2} opacity={0.7} />

      {/* empty sockets */}
      {SOCKETS.map((sx, i) => (
        <motion.g key={sx} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.1, duration: 0.3 }}>
          <circle cx={sx} cy={308} r={17} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="3 4" />
        </motion.g>
      ))}

      {/* the drip: 0..4 fall and roll to their sockets */}
      {[0, 1, 2, 3, 4].map((n, i) => (
        <DropBall key={n} n={n} sx={SOCKETS[i]} delay={0.55 + i * 0.25} />
      ))}

      {/* the gate: the 5 rolls in and is thrown back */}
      <GateBall />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.55, duration: 0.35 }}>
        <line x1={752} y1={262} x2={752} y2={330} stroke={DANGER} strokeWidth={2.2} strokeDasharray="5 4" />
        <line x1={764} y1={276} x2={792} y2={310} stroke={DANGER} strokeWidth={2} strokeLinecap="round" />
        <line x1={792} y1={276} x2={764} y2={310} stroke={DANGER} strokeWidth={2} strokeLinecap="round" />
        <Lbl x={778} y={345} size={12} fill={DANGER}>
          {L.exclusive}
        </Lbl>
      </motion.g>

      <FooterChip x={480} y={452} label={L.rangeYields} color={CYAN} delay={4.0} fontSize={12} />

      {/* D15 §8: the loop line runs; i holds the last drip (python3:
          for i in range(5) → i ends at 4, the 5 never comes) */}
      <PyCodePanel x={300} y={128} w={360} active={0} lines={[[["for ", AMBER], ["i", VIOLET], [" in ", AMBER], ["range", CYAN], ["(5)", INK2], [":", INK2]]]} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.35 }}>
        <PyVarsTable x={830} y={200} w={116} title={L.varsTitle} rows={[{ name: "i", value: "4", fresh: true }]} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: as long as the condition holds ---------- */

function StepWhile({ labels: L }: { labels: PyLoopsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>
        {L.s3Hint}
      </Lbl>

      <PyCodePanel x={260} y={128} w={440} active={0} lines={[
          [["while ", AMBER], ["count > 0", CYAN], [":", INK2]],
          [["    print", CYAN], ["(count)", INK2]],
          [["    count", VIOLET], [" -= ", INK2], ["1", AMBER]],
      ]} />
      {/* D15 §8: count after the lamp turns red (python3: 3 → 0) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6, duration: 0.35 }}>
        <PyVarsTable x={56} y={250} w={124} title={L.varsTitle} rows={[{ name: "count", value: "0", fresh: true }]} />
      </motion.g>

      <rect x={190} y={250} width={580} height={180} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />

      {/* the lamp — checked FIRST (two pulses), then flips danger at zero;
          its name sits UNDER the return arc, which ran through it at 366 */}
      <Lbl x={280} y={262} size={12} fill={INK2}>
        {L.checkedFirst}
      </Lbl>
      <motion.g initial={{ scale: 1 }} animate={{ scale: [1, 1.18, 1, 1.18, 1] }} transition={{ delay: 0.25, duration: 0.9, times: [0, 0.25, 0.5, 0.75, 1] }} style={{ transformOrigin: "280px 320px" }}>
        <Lamp x={280} y={320} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 4, times: [0, 0.86, 0.875, 1], ease: "linear" }}>
        <Lbl x={280} y={412} size={12} fill={GREEN}>{L.condLamp}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 4, times: [0, 0.875, 0.89, 1], ease: "linear" }}>
        <Lamp x={280} y={320} color={DANGER} />
        <Lbl x={280} y={412} size={12} fill={DANGER}>{L.condLamp}</Lbl>
      </motion.g>

      {/* the body box */}
      <rect x={430} y={288} width={200} height={64} rx={12} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
      <Lbl x={530} y={314} size={12.5} weight={700} fill={VIOLET}>
        {L.bodyRuns}
      </Lbl>
      <Lbl x={530} y={336} size={12} fill={INK2}>
        print(count) · count -= 1
      </Lbl>

      {/* the flow: lamp → body, and the return arc that draws itself */}
      <path d="M 310 320 L 424 320" stroke={GREEN} strokeWidth={2.2} />
      <path d="M 436 320 L 422 313 L 422 327 Z" fill={GREEN} />
      <DrawPath d="M 530 356 C 530 404 280 404 280 356" color={AMBER} width={2} dash="6 5" delay={1.2} dur={0.8} />

      {/* the execution dot: three laps lamp↔body on one clock */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 1, 1, 1, 1, 0], x: [280, 500, 280, 500, 280, 500, 280, 280] }}
        transition={{ delay: 0.9, duration: 3.0, times: [0, 0.06, 0.16, 0.27, 0.38, 0.49, 0.6, 1], ease: "linear", opacity: { delay: 0.9, duration: 3.0, times: [0, 0.03, 0.6, 0.97, 1] } }}>
        <Dot color={VIOLET} />
      </motion.g>
      {/* body flash per arrival */}
      {[0.35, 1.2, 2.05].map((d, i) => (
        <motion.rect key={i} x={430} y={288} width={200} height={64} rx={12} fill={VIOLET}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0] }} transition={{ delay: d, duration: 0.45, times: [0, 0.35, 1] }} />
      ))}
      {/* return ghosts riding the arc between laps */}
      {[0.55, 1.4, 2.25].map((d, i) => (
        <motion.g key={`ret-${i}`} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [490, 460, 360, 280], y: [352, 394, 394, 352] }}
          transition={{ delay: d, duration: 0.8, times: [0, 0.3, 0.7, 1], ease: "linear", opacity: { delay: d, duration: 0.8, times: [0, 0.15, 0.85, 1] } }}>
          <circle r={5} fill={AMBER} opacity={0.8} />
        </motion.g>
      ))}

      {/* the counter card: 3 → 2 → 1 → 0 on one clock */}
      <CounterCard x={710} y={270} dur={4} />

      {/* the exit beat */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [280, 360, 470, 470], y: [320, 390, 450, 450] }}
        transition={{ delay: 3.7, duration: 0.9, times: [0, 0.3, 0.85, 1], ease: "linear", opacity: { delay: 3.7, duration: 0.9, times: [0, 0.1, 0.8, 1] } }}>
        <Dot color={DANGER} />
      </motion.g>
      <FooterChip x={480} y={472} label={L.exitLoop} color={DANGER} delay={4.1} fontSize={12} />
    </motion.g>
  );
}

/* ---------- Step 4: the two control levers ---------- */

function StepLevers({ labels: L }: { labels: PyLoopsLabels }) {
  const track = ["a", "b", "c", "d", "e"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>
        {L.s4Hint}
      </Lbl>

      <rect x={130} y={200} width={700} height={130} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      {/* the track runs between the stops, never through a letter */}
      {gapSegs(170, 790, track.map((_, i) => [200 + i * 130, 20])).map(([x1, x2]) => (
        <line key={`t${x1}`} x1={x1} y1={280} x2={x2} y2={280} stroke="var(--ink-3)" strokeWidth={3} opacity={0.5} />
      ))}
      {track.map((t, i) => (
        <TrackStop key={t} x={200 + i * 130} y={280} letter={t} kind={i === 2 ? "amber" : i === 4 ? "dim" : "plain"} />
      ))}

      {/* the continue leap arc draws over c */}
      <DrawPath d="M 330 258 C 395 196 525 196 590 258" color={AMBER} width={2.4} dash="6 4" delay={0.8} dur={0.7} />
      <FooterChip x={460} y={186} label={L.continueChip} color={AMBER} delay={1.0} fontSize={12} />

      {/* the break wall after d (shakes on impact) */}
      <FooterChip x={644} y={222} label={L.breakChip} color={DANGER} delay={0.8} fontSize={12} />
      <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, ...EASE }} style={{ transformOrigin: "644px 280px" }}>
        <motion.g initial={{ x: 0 }} animate={{ x: [0, 3, -3, 2, 0] }} transition={{ delay: 1.9, duration: 0.3, times: [0, 0.25, 0.5, 0.75, 1] }}>
          <BreakWall x={632} y={244} />
        </motion.g>
      </motion.g>

      {/* the runner: a→b, LEAPS c, slams the wall at d, stops */}
      <g transform="translate(0 280)">
        <motion.g initial={{ opacity: 0, x: 130 }} animate={{ opacity: [0, 1, 1, 1], x: [130, 200, 330, 460, 590, 616, 596], y: [0, 0, -34, 0, 0, 0, 0] }}
          transition={{ delay: 0.5, duration: 2.4, times: [0, 0.08, 0.3, 0.5, 0.68, 0.78, 1], ease: "linear", opacity: { delay: 0.5, duration: 0.25 } }}>
          <circle r={9} fill={VIOLET} className="dw-glow-python" />
          <circle r={16} fill="none" stroke={VIOLET} strokeWidth={1.4} opacity={0.5} />
        </motion.g>
      </g>

      {/* the output lane: kept / skipped / break / never reached */}
      <PanelCard x={280} y={384} w={400} h={104} />
      <StatusRow y={420} lx={310} rx={660} letter="a" status={L.kept} statusFill={GREEN} delay={0.9} />
      <StatusRow y={440} lx={310} rx={660} letter="c" status={L.skipped} statusFill={AMBER} delay={1.5} />
      <StatusRow y={460} lx={310} rx={660} letter="d" status={L.breakChip} statusFill={DANGER} delay={2.3} />
      <StatusRow y={480} lx={310} rx={660} letter="e" status={L.neverReached} statusFill="var(--ink-3)" dim delay={2.7} />

      {/* D15 §8: the two levers as code; the break line runs (python3:
          prints a, b; c skipped; ch stops at "d") */}
      <PyCodePanel x={20} y={360} w={250} size={13} active={2} lines={[
        [["for ", AMBER], ["ch", VIOLET], [" in ", AMBER], ['"abcde"', GREEN], [":", INK2]],
        [["    if ", AMBER], ["ch", VIOLET], [' == "c": ', INK2], ["continue", AMBER]],
        [["    if ", AMBER], ["ch", VIOLET], [' == "d": ', INK2], ["break", DANGER]],
        [["    print", CYAN], ["(ch)", INK2]],
      ]} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.35 }}>
        <PyVarsTable x={700} y={384} w={150} title={L.varsTitle} rows={[{ name: "ch", value: '"d"', fresh: true }]} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the safe-failure branch ---------- */

function StepElse({ labels: L }: { labels: PyLoopsLabels }) {
  const items = PY_LOOPS_SCENE_T1;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill={INK2}>
        {L.s5Hint}
      </Lbl>

      {/* the code — the D15 shared panel; the else print line rides
          its Q3.5 CodeTspan island as a ReactNode row, and the bar
          lands on line 2 only while the else branch glows (the
          hunt ended without break) */}
      <PyCodePanel
        x={260}
        y={128}
        w={440}
        active={1}
        lines={[
          [["for ", AMBER], ["item", VIOLET], [" in ", AMBER], ["box", CYAN], [" …", VIOLET]],
          <text key="else-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={AMBER}>else</tspan>
            <tspan fill={INK2}>: </tspan>
            <tspan fill={CYAN}>print(</tspan>
            <tspan fill={GREEN}>
              <CodeTspan text={PY_LOOPS_SCENE_X2} />
            </tspan>
            <tspan fill={CYAN}>)</tspan>
          </text>,
        ]}
      />
      {/* the else line glows when the hunt ends without break —
          aligned to the shared panel's line 2 (y 128 + 24 title skip
          + 1×26 row pitch) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.5 }}>
        <GlowBox x={260} y={178} w={440} h={26} color={GREEN} tint={0.12} />
        {/* D15 §8: item keeps the last inspected value (python3: no
            break → else runs, item = "سكر") */}
        <PyVarsTable x={720} y={128} w={200} title={L.varsTitle} rows={[{ name: L.loopVar, value: `\u2066"${items[3]}"\u2069`, fresh: true }]} />
      </motion.g>

      {/* the inspected items — each gets its Cross stamp in sequence */}
      {items.map((it, i) => (
        <Stamp key={it} x={250 + i * 150} y={320} delay={0.4 + i * 0.15}>
          <ItemCell x={210 + i * 150} y={290} w={80} h={60} word={it} />
        </Stamp>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <motion.g key={`x-${i}`} data-motion-map="miss-cross:search-miss" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 + i * 0.38, duration: 0.3, ...EASE }} style={{ transformOrigin: `${272 + i * 150}px 302px` }}>
          <Cross x={272 + i * 150} y={302} size={13} />
        </motion.g>
      ))}

      {/* the magnifier hunts along the lane below the cells */}
      <motion.g data-motion-map="magnifier:magnifier-scan" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [250, 400, 550, 700], y: [384, 384, 384, 384] }}
        transition={{ delay: 0.7, duration: 1.7, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 0.7, duration: 1.7, times: [0, 0.1, 0.9, 1] } }}>
        <Magnifier />
      </motion.g>

      {/* the verdict: noBreak → else runs */}
      <FooterChip x={350} y={452} label={L.noBreak} color={AMBER} delay={3.2} fontSize={11.5} />
      <motion.path d="M 438 452 L 494 452" stroke={GREEN} strokeWidth={2} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 3.45, duration: 0.3, ease: "linear" }} />
      <path d="M 506 452 L 492 445 L 492 459 Z" fill={GREEN} />
      <FooterChip x={600} y={452} label={L.elseRuns} color={GREEN} delay={3.6} fontSize={11.5} />
      <motion.g data-motion-map="else-check:else-verdict" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.9, duration: 0.3, ...EASE }} style={{ transformOrigin: "700px 452px" }}>
        <Check x={700} y={452} size={17} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}
