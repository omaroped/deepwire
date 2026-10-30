"use client";

/* ============================================================
   Py-functions guided scene (960×540) — DWG PY-06 · FUNCTIONS
   The through-line: def builds a named machine; a call runs it
   inside a fresh frame; return throws the result out and stops.
   1. def — the chassis draws itself, the name plate stamps,
      and the machine sits IDLE (dust, not electricity)
   2. the call — the argument chip flies into the input funnel,
      the call arrow draws itself, the machine flashes, and a
      fresh stack-frame card pops open behind the name
   3. return — the result ribbon flies OUT of the slot along a
      3-waypoint route to the call-site dock (stepT-driven);
      the body line after return dims to 0.35, Check at the dock
   4. default & scope — the missing-argument slot glows, the
      cups = 3 chip slides in from the def line, a local total
      lives inside the frame and ghosts away at frame close
   5. docstring — the doc line glows, the help() lens slides in,
      and the magnified text card pops with the docstring inside
   Phone (D14-py): below 640 px this 960×540 stage is swapped for
   py-functions-scene-mobile — the same 5 steps re-stacked at
   390×680, every label ≥ 16 u (SSR-safe useNarrowViewport flip).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { GuidedSceneProps } from "../registry";
import type { PyFunctionsLabels } from "./py-functions-labels";
import { PY_FUNCTIONS_SCENE_X1, PY_FUNCTIONS_SCENE_T2, PY_FUNCTIONS_SCENE_X4, PY_FUNCTIONS_SCENE_X5, PY_FUNCTIONS_SCENE_X6, PY_FUNCTIONS_SCENE_X7 } from "./py-functions-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, Fade, Pop, Machine, CodeText, Gear, NamePlate, funnelD, routeAt, arrowHead, clamp01 } from "./py-functions-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyFunctionsMobileScene } from "./py-functions-scene-mobile";

/* trimmed views of the verbatim Arabic code constants (rendering hygiene) */
const RESULT = PY_FUNCTIONS_SCENE_X5.trim();
const DOC = PY_FUNCTIONS_SCENE_X6.trim();

export function PyFunctionsScene({ step, stepT = 0, labels }: GuidedSceneProps<PyFunctionsLabels>) {
  const L = labels;
  /* D14-py phone (390): below 640 px the 960×540 stage scaled the
     labels to ~4.6 px (the P1 reject); switch to the authored-at-phone
     layout of py-functions-scene-mobile (390×680, nothing under 16 u).
     SSR-safe like the accepted py-variables pattern (D4l): the server
     render and the first client render are desktop, then matchMedia
     flips — never the home page. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyFunctionsMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-06 · FUNCTIONS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepDef labels={L} /> : null}
      {step === 1 ? <StepCall labels={L} /> : null}
      {step === 2 ? <StepReturn labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepScope labels={L} /> : null}
      {step === 4 ? <StepDoc labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: def builds the machine, nothing runs ---------- */

function StepDef({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      <Fade delay={0.2}>
        {/* the D15 shared panel — the def line is the running line */}
        <PyCodePanel
          x={270}
          y={153}
          w={420}
          active={0}
          lines={[[["def ", AMBER], ["greet", CYAN], ["(", "var(--ink-2)"], ["name", VIOLET], ["):", "var(--ink-2)"]]]}
        />
      </Fade>
      <Pop x={770} y={167} delay={0.55}>
        <Chip x={770} y={167} label={L.defBadge} color={AMBER} fontSize={12} h={26} />
      </Pop>

      {/* the chassis draws itself, piece by piece */}
      <motion.rect x={310} y={230} width={340} height={200} rx={18} fill="var(--card)" stroke={ACC} strokeWidth={2.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.85, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 1.35, duration: 0.35 } }} />
      <motion.path d={funnelD(480, 330, 340)} fill="var(--panel)" stroke={ACC} strokeWidth={1.8}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.55, duration: 0.45, ease: "linear" }, fillOpacity: { delay: 1.8, duration: 0.3 } }} />
      <motion.rect x={646} y={316} width={12} height={28} rx={3} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 1.8, duration: 0.35, ease: "linear" }, fillOpacity: { delay: 2.0, duration: 0.25 } }} />
      <Fade delay={2.05}><Gear x={400} y={330} /></Fade>

      {/* the name plate stamps */}
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 2.3, ...EASE }} style={{ transformOrigin: "480px 230px" }}>
        <NamePlate x={480} y={230} label={L.machineName} />
      </motion.g>
      <Pop x={460} y={330} delay={2.6}>
        <Chip x={460} y={330} label={L.param} color={VIOLET} fontSize={12} h={26} />
      </Pop>

      {/* IDLE — only a dust shimmer crosses the machine */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.9, 0], x: [416, 470, 524, 560], y: [346, 334, 350, 340] }}
        transition={{ delay: 2.9, duration: 1.5, times: [0, 0.35, 0.7, 1], ease: "linear" }}>
        <circle r={2.6} fill="var(--ink-3)" />
        <circle cx={10} cy={-7} r={1.8} fill="var(--ink-3)" opacity={0.7} />
      </motion.g>
      <Fade delay={3.2} y={8}>
        <Lbl x={480} y={466} size={12.5} fill="var(--ink-2)" opacity={0.85}>{L.idleCaption}</Lbl>
      </Fade>
    </motion.g>
  );
}

/* ---------- Step 2: the call & the argument ---------- */

function StepCall({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      <Fade delay={0.2}>
        {/* the D15 shared panel — the call row rides its Q3.5
            CodeTspan island as a ReactNode row */}
        <PyCodePanel
          x={270}
          y={153}
          w={420}
          active={0}
          lines={[
            <text key="call-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
              <tspan fill={CYAN}>greet</tspan><tspan fill="var(--ink-2)">(</tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X1} /></tspan><tspan fill="var(--ink-2)">)</tspan>
            </text>,
          ]}
        />
      </Fade>
      <Pop x={770} y={167} delay={0.45}>
        <Chip x={770} y={167} label={L.callNow} color={ACC} fontSize={12} h={26} />
      </Pop>

      <Fade delay={0.4} y={14}><Machine x={480} y={330} label={L.machineName} /></Fade>

      {/* the argument chip rides into the funnel (linear + times) */}
      <motion.g initial={{ opacity: 0, x: 365, y: 190 }}
        animate={{ opacity: [0, 1, 1, 0], x: [365, 340, 306, 272], y: [190, 252, 300, 330] }}
        transition={{ delay: 0.75, duration: 1.15, times: [0, 0.4, 0.75, 1], ease: "linear", opacity: { delay: 0.75, duration: 1.15, times: [0, 0.06, 0.9, 1] } }}>
        <Chip x={0} y={0} label={PY_FUNCTIONS_SCENE_T2} color={GREEN} fontSize={12} h={26} lift />
      </motion.g>

      {/* the call arrow draws itself into the funnel */}
      <motion.path d="M 365 198 C 345 240 320 272 302 296" fill="none" stroke={GREEN} strokeWidth={2} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.55, ease: "linear" }} />
      <Pop x={300} y={300} delay={1.72}>{arrowHead(300, 300, 127, GREEN)}</Pop>

      {/* the machine flashes as the call lands */}
      <motion.rect x={310} y={230} width={340} height={200} rx={18} fill={ACC}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.15, 0] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.4, 1] }} />

      {/* a fresh stack frame pops open behind the name */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <Aura x={535} y={330} r={60} color={VIOLET} pulse={false} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.1, ...EASE }} style={{ transformOrigin: "535px 330px" }}>
        {/* the §8 variables table — the frame IS a variables table:
            name carries the argument the call just bound (fresh) */}
        <PyVarsTable
          x={455}
          y={296}
          w={160}
          title={L.frame}
          rows={[{ name: "name", value: PY_FUNCTIONS_SCENE_X1, fresh: true }]}
        />
      </motion.g>

      <Fade delay={2.5} y={10}><Note x={700} y={236} w={200} title={L.frame} lines={[L.frameOpens]} color={VIOLET} /></Fade>
      <Pop x={770} y={204} delay={2.9}><Check x={770} y={204} size={16} color={GREEN} /></Pop>

      <Lbl x={480} y={468} size={12} fill="var(--ink-2)">{L.argument} → {L.param}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: return ends execution (stepT drives the ribbon) ---------- */

const RIBBON_ROUTE: Array<[number, number]> = [[560, 350], [656, 318], [730, 258], [775, 204]];

function StepReturn({ labels: L, stepT }: { labels: PyFunctionsLabels; stepT: number }) {
  const s = clamp01(stepT);
  const u = clamp01((s - 0.08) / 0.26);
  const pos = routeAt(RIBBON_ROUTE, u);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* the body: return — then a line that is never reached (the
          D15 shared panel: the bar marks the return line, the line
          after it dims to 0.35 as return stops execution) */}
      <Fade delay={0.2}>
        <PyCodePanel
          x={180}
          y={142}
          w={330}
          active={0}
          lines={[
            [["return ", AMBER], ["greeting", CYAN]],
            <g key="dead" opacity={1 - 0.65 * clamp01((s - 0.32) / 0.04)}>
              <text className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--ink-2)"><CodeTspan text={PY_FUNCTIONS_SCENE_X4} /></text>
            </g>,
          ]}
        />
      </Fade>

      {/* the call-site dock, waiting for the result */}
      <Fade delay={0.35}>
        <rect x={700} y={178} width={160} height={52} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 4" opacity={0.7} />
        <Lbl x={780} y={158} size={12} fill="var(--ink-2)">{L.callNow}</Lbl>
      </Fade>

      <Fade delay={0.5} y={14}><Machine x={420} y={350} w={300} h={160} label={L.machineName} /></Fade>
      {/* return shuts the machine down on the spot */}
      <motion.rect x={270} y={270} width={300} height={160} rx={18} fill={AMBER}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.14, 0] }} transition={{ delay: 0.9, duration: 0.5, times: [0, 0.4, 1] }} />

      {/* the result ribbon flies OUT to the dock (pure function of stepT) */}
      <g transform={`translate(${pos[0]} ${pos[1]})`} opacity={clamp01(u / 0.05)}>
        <rect x={-75} y={-22} width={150} height={44} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-glow-green" />
        <text x={0} y={1} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN} data-dw-code="true"><CodeTspan text={RESULT} /></text>
      </g>
      <g opacity={clamp01((s - 0.36) / 0.06)}>
        <Lbl x={780} y={252} size={12} fill={GREEN}>{L.result}</Lbl>
        <Check x={874} y={204} size={16} color={GREEN} />
      </g>

      <g opacity={clamp01((s - 0.44) / 0.06)}><Chip x={300} y={472} label={L.returnEnds} color={AMBER} fontSize={12} h={26} /></g>
      <g opacity={clamp01((s - 0.5) / 0.06)}><Chip x={620} y={472} label={L.linesAfter} color={DANGER} fontSize={12} h={26} /></g>
    </motion.g>
  );
}

/* ---------- Step 4: a default & the local scope ---------- */

function StepScope({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the D15 shared panels — the def line sits idle (the default lives there), the call line runs; active={-1} explicit (audit L7) */}
      <Fade delay={0.2}>
        <PyCodePanel
          x={240}
          y={153}
          w={480} active={-1}
          lines={[[["def ", AMBER], ["tea", CYAN], ["(", "var(--ink-2)"], ["count", VIOLET], [", ", "var(--ink-2)"], ["cups", VIOLET], [" = ", "var(--ink-2)"], ["3", CYAN], ["):", "var(--ink-2)"]]]}
        />
      </Fade>
      <Fade delay={0.45}>
        <PyCodePanel
          x={240}
          y={216}
          w={480}
          active={0}
          lines={[[["tea", CYAN], ["(", "var(--ink-2)"], ["2", CYAN], [")", "var(--ink-2)"], ["   # cups = 3", GREEN]]]}
        />
      </Fade>
      <Fade delay={0.65} y={-6}>
        <Lbl x={480} y={270} size={12} fill={AMBER}>{L.gapEmpty}</Lbl>
      </Fade>

      <Fade delay={0.7} y={12}>
        {/* global scope — no trace of the inner names */}
        <rect x={140} y={286} width={280} height={170} rx={14} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
        <Lbl x={280} y={312} size={12.5} fill="var(--ink-2)">{L.globalScope}</Lbl>
        {/* local scope — the frame where the call lives */}
        <rect x={560} y={286} width={280} height={170} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} />
        <Lbl x={700} y={312} size={12.5} fill={VIOLET}>{L.localScope}</Lbl>
        <line x1={490} y1={286} x2={490} y2={456} stroke="var(--hairline)" strokeWidth={2} strokeDasharray="6 6" />
      </Fade>

      <Pop x={280} y={356} delay={0.95}>
        <Chip x={280} y={356} label="tea" color={ACC} fontSize={12.5} h={28} />
      </Pop>
      <Fade delay={1.1}>
        <rect x={160} y={384} width={240} height={34} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" opacity={0.7} />
        <CodeText x={270} y={401} size={12.5} anchor="middle" fill="var(--ink-2)">count = 2</CodeText>
        <Cross x={352} y={401} size={16} />
      </Fade>

      <Fade delay={0.85}>
        <rect x={584} y={330} width={232} height={32} rx={8} fill="var(--panel)" />
        <CodeText x={700} y={346} size={12.5} anchor="middle">
          <tspan fill={VIOLET}>count</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={CYAN}>2</tspan>
        </CodeText>
      </Fade>

      {/* the missing-argument gap glows */}
      <motion.rect x={584} y={370} width={232} height={32} rx={8} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ opacity: 0.25 }} animate={{ opacity: [0.25, 0.7, 0.25] }} transition={{ delay: 1.0, duration: 1.2, repeat: Infinity, ease: "linear" }} />
      {/* the default cup slides in from the def line and fills the gap —
          the route swings RIGHT of the local count row (x ≥ 762 until below
          y 360) so the chip never grazes `count = 2` mid-flight */}
      <motion.g initial={{ opacity: 0, x: 745, y: 167 }} animate={{ opacity: [0, 1, 1, 1], x: [745, 772, 762, 700], y: [167, 300, 360, 386] }}
        transition={{ delay: 1.7, duration: 0.9, times: [0, 0.45, 0.75, 1], ease: "linear", opacity: { delay: 1.7, duration: 0.2 } }}>
        <Chip x={0} y={0} label="cups = 3" color={GREEN} fontSize={12} h={26} lift />
      </motion.g>
      <motion.rect x={584} y={370} width={232} height={32} rx={8} fill="none" stroke={GREEN} strokeWidth={2}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.75, duration: 0.3 }} />
      <Pop x={860} y={386} delay={2.85}><Check x={860} y={386} size={16} color={GREEN} /></Pop>

      {/* a local total is born inside the frame… and ghosts away at close */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0.45] }} transition={{ delay: 2.9, duration: 1.0, times: [0, 0.3, 0.65, 1] }}>
        <rect x={584} y={410} width={232} height={32} rx={8} fill="var(--panel)" />
        <rect x={584} y={410} width={232} height={32} rx={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 4" opacity={0.55} />
        <CodeText x={700} y={426} size={12.5} anchor="middle">
          <tspan fill={GREEN}>total</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={GREEN}>5</tspan>
        </CodeText>
      </motion.g>

      <Pop x={700} y={478} delay={3.0}>
        <Chip x={700} y={478} label={L.defaultValue} color={GREEN} fontSize={12} h={26} />
      </Pop>
      <Pop x={240} y={478} delay={3.7}>
        <Chip x={240} y={478} label={L.diesWithFrame} color={VIOLET} fontSize={12} h={26} />
      </Pop>
    </motion.g>
  );
}

/* ---------- Step 5: the docstring ---------- */

function StepDoc({ labels: L }: { labels: PyFunctionsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      <Fade delay={0.2}>
        <rect x={210} y={150} width={420} height={190} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      </Fade>
      <Fade delay={0.35}>
        {/* the D15 shared panel — 4 rows, the docstring line is the
            running line (row 2 carries the bar) */}
        <PyCodePanel
          x={238}
          y={166}
          w={364}
          active={1}
          lines={[
            [["def ", AMBER], ["greet", CYAN], ["(", "var(--ink-2)"], ["name", VIOLET], ["):", "var(--ink-2)"]],
            <text key="doc-row" className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill={GREEN}><CodeTspan text={DOC} /></text>,
            <text key="msg-row" className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)">
              <tspan fill={VIOLET}>msg</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={GREEN}><CodeTspan text={PY_FUNCTIONS_SCENE_X7} /></tspan><tspan fill="var(--ink-2)"> + </tspan><tspan fill={VIOLET}>name</tspan>
            </text>,
            [["return ", AMBER], ["msg", VIOLET]],
          ]}
        />
      </Fade>

      {/* the docstring line glows — re-aligned to the shared panel's
          row 2 (bar band y 195–215, glow 193–217 centred on it) */}
      <motion.rect x={224} y={193} width={392} height={24} rx={8} fill={GREEN}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.13, 0.13] }} transition={{ delay: 0.9, duration: 1.2, times: [0, 0.4, 1] }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <Aura x={320} y={206} r={38} color={GREEN} />
      </motion.g>

      {/* the help() lens slides in along the doc line — re-targeted to
          the shared panel's row 2 (center y 206) */}
      <motion.g initial={{ opacity: 0, x: 700, y: 160 }} animate={{ opacity: [0, 1, 1], x: [700, 560, 460], y: [160, 195, 206] }}
        transition={{ delay: 1.4, duration: 0.9, times: [0, 0.55, 1], ease: "linear", opacity: { delay: 1.4, duration: 0.25 } }}>
        <circle r={24} fill="none" stroke={GREEN} strokeWidth={2.5} />
        <line x1={-17} y1={17} x2={-31} y2={31} stroke={GREEN} strokeWidth={3} strokeLinecap="round" />
      </motion.g>

      {/* the magnified text card pops */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.5, duration: 0.5, ease: CURVE.standard }} style={{ transformOrigin: "760px 280px" }}>
        <rect x={640} y={210} width={240} height={140} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} className="dw-elev" />
        <text x={760} y={240} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN} data-dw-code="true">help(greet)</text>
        <Lbl x={760} y={266} size={12} fill="var(--ink-2)">{L.helpReads}</Lbl>
        <text x={760} y={298} className="svg-lbl" fontSize={12.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)" data-dw-code="true"><CodeTspan text={DOC} /></text>
        <Check x={760} y={330} size={16} color={GREEN} />
      </motion.g>

      <Pop x={420} y={372} delay={0.5}>
        <Chip x={420} y={372} label={L.docstring} color={GREEN} fontSize={12} h={26} />
      </Pop>
      <Fade delay={2.9} y={8}>
        <Lbl x={760} y={372} size={12} fill="var(--ink-2)">{L.docFace}</Lbl>
      </Fade>
    </motion.g>
  );
}
