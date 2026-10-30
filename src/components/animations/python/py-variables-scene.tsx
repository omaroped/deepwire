"use client";

/* ============================================================
   Py-variables guided scene (960×540) — DWG PY-01 · VARIABLES
   The through-line: a variable is a named box; assignment flies
   the value into it; reassignment replaces; names bind to objects.
   1. the box — both outlines draw themselves (pathLength), the name
      tag drops from above, the value counts up to 5, an Aura settles
   2. assignment — the amber 5 leaves the code line and flies a
      waypoint route into box x (linear + times); the string rides
      the same way 0.4s later; a Check stamps each landing
   3. reassign — the old 5 sinks away and is forgotten while the
      new 7 flies in from the code line; the name tag never moves
   4. bind — both tag→object arrows DRAW themselves on stepT, the
      "b = a" alias chip rides the second arrow, the object glows
   5. try — the interactive sandbox: whileTap buttons + a console
      whose result pulses green on every change
   ============================================================ */

import React, { useState } from "react";
export { PY_VARIABLES_SCENE_LABELS } from "./py-variables-scene-texts";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Aura, modTextSafe } from "../shared";
import type { GuidedSceneProps } from "../registry";
import { PY_VARIABLES_SCENE_LABELS, type PyVariablesLabels } from "./py-variables-scene-texts";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { PyVariablesMobileScene } from "./py-variables-scene-mobile";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const q2 = (v: number) => Math.round(v * 100) / 100;

/* point at fraction u along a waypoint route (deterministic) */
function routeAt(route: Array<[number, number]>, u: number): [number, number] {
  const t = clamp01(u) * (route.length - 1);
  const i = Math.min(route.length - 2, Math.floor(t));
  const f = t - i;
  return [route[i][0] + f * (route[i + 1][0] - route[i][0]), route[i][1] + f * (route[i + 1][1] - route[i][1])];
}

const pathD = (pts: Array<[number, number]>) =>
  `M ${pts[0][0]} ${pts[0][1]} ` + pts.slice(1).map((p) => `L ${p[0]} ${p[1]}`).join(" ");

/* arrow head at a path tip — trig-derived points pass through q2 */
function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const b1 = ((angleDeg - 152) * Math.PI) / 180;
  const b2 = ((angleDeg + 152) * Math.PI) / 180;
  const pts = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={pts} fill={color} />;
}

/* ---------- shared glyphs ---------- */

/* the traveling value — a glowing disc carrying its literal */
function ValueDot({ label, color, glow }: { label: string; color: string; glow: string }) {
  return (
    <g>
      <circle r={14} fill="var(--card)" stroke={color} strokeWidth={2} className={glow} />
      <Lbl x={0} y={1} size={13} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

/* a named box: tag above, value slot below (stamps when valueAt is set) */
function NamedBox({
  x, y, name, value, color = ACC, w = 150, valueAt,
}: {
  x: number; y: number; name: string; value: string; color?: string; w?: number; valueAt?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 52} width={w} height={32} rx={8} fill="var(--panel)" stroke={color} strokeWidth={1.4} />
      <Lbl x={x} y={y - 36} size={16} weight={700} fill={modTextSafe(color)}>{name}</Lbl>
      <rect x={x - w / 2} y={y - 16} width={w} height={56} rx={10} fill="var(--card)" stroke={color} strokeWidth={2} />
      {valueAt === undefined ? (
        <Lbl x={x} y={y + 14} size={22} weight={700} fill="var(--stage-ink)">{value}</Lbl>
      ) : (
        <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: valueAt, duration: 0.3 }} style={{ transformOrigin: `${x}px ${y + 14}px` }}>
          <Lbl x={x} y={y + 14} size={22} weight={700} fill="var(--stage-ink)">{value}</Lbl>
        </motion.g>
      )}
      <line x1={x} y1={y - 20} x2={x} y2={y - 16} stroke={color} strokeWidth={1.4} />
    </g>
  );
}

/* green border flash when a value lands in the box */
function BorderFlash({ x, y, w = 150, delay }: { x: number; y: number; w?: number; delay: number }) {
  return (
    <motion.rect x={x - w / 2} y={y - 16} width={w} height={56} rx={10} fill="none" stroke={GREEN} strokeWidth={2.6}
      initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
  );
}

export function PyVariablesScene({ step, stepT = 0, labels }: GuidedSceneProps<PyVariablesLabels>) {
  const L = labels;
  /* ---------- D14-py phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage scaled the labels to ~4.6 px
     (the P1 reject); switch to the authored-at-phone layout of
     py-variables-scene-mobile (390×680, nothing under 16 u).
     SSR-safe like the accepted rb-pid/rb-vision pattern (D4l):
     the server render and the first client render are desktop,
     then matchMedia flips — never the home page. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <PyVariablesMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG PY-01 · VARIABLES" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepBox labels={L} /> : null}
      {step === 1 ? <StepAssign labels={L} /> : null}
      {step === 2 ? <StepReassign labels={L} /> : null}
      {step === 3 ? <StepBind labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTry labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the box draws itself ---------- */

function StepBox({ labels: L }: { labels: PyVariablesLabels }) {
  const counts = ["2", "3", "4", "5"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.boxHint}</Lbl>

      {/* the settled box breathes — sanctioned Aura pulse, painted FIRST (behind) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.25, duration: 0.7 }}>
        <Aura x={480} y={276} r={96} color={ACC} />
      </motion.g>

      {/* both outlines draw themselves (pathLength, 0.6s each) */}
      <motion.rect x={395} y={220} width={170} height={32} rx={8} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.2, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.7, duration: 0.3 } }} />
      <motion.rect x={395} y={256} width={170} height={56} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.45, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.95, duration: 0.3 } }} />
      <line x1={480} y1={252} x2={480} y2={256} stroke={ACC} strokeWidth={1.4} />

      {/* the name tag drops from above (y keyframes with a settle bounce) */}
      <motion.g initial={{ opacity: 0, y: -22 }} animate={{ opacity: [0, 1, 1], y: [-22, 3, 0] }}
        transition={{ delay: 0.9, duration: 0.55, times: [0, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={480} y={236} size={17} weight={700} fill={modTextSafe(ACC)}>x</Lbl>
      </motion.g>

      {/* the value counts 0 → 5 in four discrete opacity swaps; 5 stays */}
      {counts.map((v, i) => (
        <motion.g key={v} initial={{ opacity: 0 }}
          animate={i === counts.length - 1 ? { opacity: [0, 1, 1, 1] } : { opacity: [0, 1, 1, 0] }}
          transition={{ delay: 1.3 + i * 0.24, duration: 0.26, times: [0, 0.2, 0.8, 1] }}>
          <Lbl x={480} y={286} size={23} weight={700} fill="var(--stage-ink)">{v}</Lbl>
        </motion.g>
      ))}

      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, ...EASE }}>
        <Note x={330} y={378} w={300} title={L.boxNote} lines={[L.boxNoteText]} color={ACC} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: assignment — the value flies into its box ---------- */

const FLY_5: Array<[number, number]> = [[416, 218], [350, 262], [310, 306], [330, 340]];
const FLY_STR: Array<[number, number]> = [[604, 218], [676, 258], [700, 308], [630, 336]];

function StepAssign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.assignHint}</Lbl>

      {/* the code line — Q3.5 data-dw-code: Python source reads LTR */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
        {/* the D15 shared panel — the assignment line runs (the row
            keeps the authored weights in one ReactNode) */}
        <PyCodePanel x={290} y={160} w={380} active={0} size={18} lines={[
          <text key="assign-row" className="svg-lbl" fontSize={18} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET} fontWeight={700}>x</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={AMBER} fontWeight={800}>5</tspan><tspan fill="var(--ink-3)"> · </tspan><tspan fill={VIOLET} fontWeight={700}>name</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={GREEN} fontWeight={600}>&quot;DeepWire&quot;</tspan>
          </text>,
        ]} />
        {/* the §8 variables table — the two births side-on */}
        <PyVarsTable x={60} y={336} w={170} title={L.varsTitle} rows={[
          { name: "x", value: "5", fresh: true },
          { name: "name", value: '"DeepWire"' },
        ]} />
      </motion.g>

      {/* the two boxes stand empty until their values land */}
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <NamedBox x={330} y={336} name="x" value="5" valueAt={1.95} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <NamedBox x={630} y={336} name="name" value={'"DeepWire"'} w={190} valueAt={2.35} />
      </motion.g>

      {/* the amber 5 leaves the code line, flies the route (linear + times), lands in x */}
      <motion.g initial={{ opacity: 0, x: 416, y: 218 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_5.map((p) => p[0]), y: FLY_5.map((p) => p[1]) }}
        transition={{ delay: 0.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 0.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="5" color={AMBER} glow="dw-glow-amber" />
      </motion.g>
      {/* the string value follows 0.4s later, riding as a chip */}
      <motion.g initial={{ opacity: 0, x: 604, y: 218 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_STR.map((p) => p[0]), y: FLY_STR.map((p) => p[1]) }}
        transition={{ delay: 1.3, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <Chip x={0} y={0} label={'"DeepWire"'} color={GREEN} fontSize={12} h={26} glow />
      </motion.g>

      {/* landings: the border flashes green, a Check stamps above each box */}
      <BorderFlash x={330} y={336} delay={2.0} />
      <BorderFlash x={630} y={336} w={190} delay={2.4} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.15, duration: 0.25 }} style={{ transformOrigin: "330px 246px" }}>
        <Check x={330} y={246} size={17} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.55, duration: 0.25 }} style={{ transformOrigin: "630px 246px" }}>
        <Check x={630} y={246} size={17} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: reassignment — replace, never modify ---------- */

const FLY_7: Array<[number, number]> = [[572, 218], [636, 258], [600, 300], [496, 328]];

function StepReassign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.reassignHint}</Lbl>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
        <rect x={290} y={148} width={380} height={48} rx={10} fill="var(--panel)" />
        <g data-dw-code="true">
          <Lbl x={340} y={173} size={18} weight={700} fill={VIOLET}>x</Lbl>
          <Lbl x={378} y={173} size={18} fill="var(--ink-2)">=</Lbl>
          {/* the old 5 dims in the code line the moment it is replaced */}
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0.3] }} transition={{ delay: 2.9, duration: 0.5 }}>
            <Lbl x={416} y={173} size={18} weight={800} fill={AMBER}>5</Lbl>
          </motion.g>
          <Lbl x={452} y={173} size={18} fill="var(--ink-3)">→</Lbl>
          <Lbl x={496} y={173} size={18} weight={700} fill={VIOLET}>x</Lbl>
          <Lbl x={534} y={173} size={18} fill="var(--ink-2)">=</Lbl>
          <Lbl x={572} y={173} size={18} weight={800} fill={AMBER}>7</Lbl>
        </g>
      </motion.g>

      {/* the box: the name tag above never moves — only the slot swaps */}
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <NamedBox x={480} y={316} name="x" value="" />
      </motion.g>

      {/* the old 5 holds the slot, then sinks away and is forgotten */}
      <motion.g initial={{ opacity: 1, x: 0, y: 0 }}
        animate={{ opacity: [1, 1, 0.8, 0], x: [0, 0, -26, -58], y: [0, 0, 26, 62] }}
        transition={{ delay: 0.9, duration: 1.7, times: [0, 0.22, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={480} y={330} size={21} weight={700} fill="var(--ink-2)">5</Lbl>
      </motion.g>

      {/* the new 7 flies in from the code line (mirror of step 2) */}
      <motion.g initial={{ opacity: 0, x: 572, y: 218 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_7.map((p) => p[0]), y: FLY_7.map((p) => p[1]) }}
        transition={{ delay: 1.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="7" color={AMBER} glow="dw-glow-amber" />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.95, duration: 0.3 }} style={{ transformOrigin: "480px 330px" }}>
        <Lbl x={480} y={330} size={22} weight={700} fill="var(--stage-ink)">7</Lbl>
      </motion.g>
      <BorderFlash x={480} y={316} delay={3.05} />

      {/* verdict + the note that names the law */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.3, duration: 0.25 }} style={{ transformOrigin: "480px 234px" }}>
        <Check x={480} y={234} size={17} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.4, ...EASE }}>
        <Note x={600} y={356} w={290} title={L.reassignNote} lines={[L.reassignNoteText]} color={AMBER} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: names bind — the arrows draw on stepT ---------- */

const BIND_A: Array<[number, number]> = [[292, 244], [352, 264], [406, 286]];
const BIND_B: Array<[number, number]> = [[668, 244], [608, 264], [554, 286]];

function StepBind({ labels: L, stepT }: { labels: PyVariablesLabels; stepT: number }) {
  const uA = clamp01((stepT - 0.04) / 0.36);
  const uB = clamp01((stepT - 0.44) / 0.36);
  const ride = routeAt(BIND_B, uB);
  const rideOp = Math.min(clamp01((uB - 0.06) * 12), clamp01((0.94 - uB) * 12));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.bindHint}</Lbl>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
        {/* the D15 shared panel — the aliasing line runs */}
        <PyCodePanel x={290} y={160} w={380} active={0} size={18} lines={[
          <text key="bind-row" className="svg-lbl" fontSize={18} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET} fontWeight={700}>a</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={AMBER} fontWeight={800}>100</tspan><tspan fill="var(--ink-3)"> · </tspan><tspan fill={CYAN} fontWeight={700}>b</tspan><tspan fill="var(--ink-2)"> = </tspan><tspan fill={VIOLET} fontWeight={700}>a</tspan>
          </text>,
        ]} />
        {/* the §8 variables table — both names, one object */}
        <PyVarsTable x={730} y={160} w={170} title={L.varsTitle} rows={[
          { name: "a", value: "100" },
          { name: "b", value: "100", fresh: true },
        ]} />
      </motion.g>

      {/* the object both names bind to — it glows once both arrows land */}
      <g opacity={clamp01((stepT - 0.8) / 0.15)}>
        <Aura x={480} y={310} r={72} color={AMBER} pulse={false} />
      </g>
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, ...EASE }} style={{ transformOrigin: "480px 310px" }}>
        <rect x={410} y={280} width={140} height={60} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={480} y={316} size={24} weight={700} fill={AMBER}>100</Lbl>
        <Lbl x={480} y={362} size={12.5} fill="var(--ink-2)">{L.objectLabel}</Lbl>
      </motion.g>

      {/* the two name tags (staggered pops) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <rect x={200} y={216} width={90} height={34} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={245} y={233} size={16} weight={700} fill={VIOLET}>a</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }}>
        <rect x={670} y={216} width={90} height={34} rx={9} fill="var(--panel)" stroke={CYAN} strokeWidth={1.4} />
        <Lbl x={715} y={233} size={16} weight={700} fill={CYAN}>b</Lbl>
      </motion.g>

      {/* both tag→object arrows DRAW themselves on stepT (staggered windows) */}
      <motion.path d={pathD(BIND_A)} fill="none" stroke={VIOLET} strokeWidth={2} pathLength={uA} opacity={uA > 0 ? 1 : 0} />
      <g opacity={clamp01((uA - 0.92) / 0.08)}>{arrowHead(406, 286, 22, VIOLET)}</g>
      <motion.path d={pathD(BIND_B)} fill="none" stroke={CYAN} strokeWidth={2} pathLength={uB} opacity={uB > 0 ? 1 : 0} />
      <g opacity={clamp01((uB - 0.92) / 0.08)}>{arrowHead(554, 286, 158, CYAN)}</g>

      {/* the "b = a" alias chip rides the second arrow as it draws */}
      <g transform={`translate(${ride[0]} ${ride[1]})`} opacity={rideOp}>
        <Chip x={0} y={0} label="b = a" color={CYAN} fontSize={12} h={26} />
      </g>

      {/* both arrows landed — the alias verdict stamps */}
      {stepT >= 0.96 ? (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} style={{ transformOrigin: "480px 250px" }}>
          <Check x={480} y={250} size={18} color={GREEN} />
        </motion.g>
      ) : null}
    </motion.g>
  );
}

/* ---------- Step 5: the interactive sandbox (kept + polished) ---------- */

function StepTry({ labels: L }: { labels: PyVariablesLabels }) {
  const [val, setVal] = useState(3);
  const [other, setOther] = useState(100);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.tryHint}</Lbl>
      <NamedBox x={300} y={250} name="x" value={String(val)} />
      <NamedBox x={660} y={250} name="y" value={String(other)} />
      {/* stepper buttons with whileTap press feedback */}
      {[
        { x: 220, d: -1, label: "−" },
        { x: 380, d: +1, label: "+" },
        { x: 580, d: -5, label: "−5" },
        { x: 740, d: +5, label: "+5" },
      ].map((b) => (
        <motion.g key={b.x} style={{ cursor: "pointer", transformOrigin: `${b.x}px 250px` }} whileTap={{ scale: 0.85 }}
          role="button" aria-label={b.label} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.x < 480 ? setVal((v) => v + b.d) : setOther((v) => v + b.d); } }}
          onClick={() => (b.x < 480 ? setVal((v) => v + b.d) : setOther((v) => v + b.d))}>
          <circle cx={b.x} cy={250} r={17} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
          <Lbl x={b.x} y={251} size={15} weight={700} fill="var(--mod-python-text)">{b.label}</Lbl>
        </motion.g>
      ))}
      {/* live output console — the result pulses green on every change */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={280} y={380} width={400} height={86} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={480} y={404} size={12.5} fill="var(--ink-2)">{L.consoleLabel}</Lbl>
        <motion.g key={`${val}-${other}`} initial={{ scale: 1.35, opacity: 0.3 }} animate={{ scale: 1, opacity: 1 }} transition={EASE} style={{ transformOrigin: "480px 436px" }}>
          <Lbl x={480} y={436} size={17} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>x + y</tspan>
            <tspan fill="var(--ink-2)"> → </tspan>
            <tspan fill={GREEN}>{val + other}</tspan>
          </Lbl>
        </motion.g>
      </motion.g>
      <Check x={716} y={423} size={20} color={GREEN} />
    </motion.g>
  );
}
