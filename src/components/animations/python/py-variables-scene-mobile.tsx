"use client";

/* ============================================================
   Py-variables scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject. Authored AT the phone
   width (viewBox 390×680, rendered ≈ 358 px): title, a ≤3-line
   hint lane, the step's geometry in the y 110..430 band, and a
   full-width readout/note card at y 446..636. Nothing under
   16 u (≈ 14.7 px @390 / 13.5 px @360 — the ≥12 px law at BOTH
   widths). Same truth, zero copied data (TEAM §12): the desktop
   steps re-stacked, the SAME typed labels ride through
   (PyVariablesLabels), code lines stay LTR islands under
   data-dw-code (Q3.5), step 5 keeps the interactive sandbox —
   steppers r=24 (48 u ≈ 44 px touch, the D18 law). One
   importer: py-variables-scene.tsx (useNarrowViewport(640),
   the SSR-safe D4l pattern — server and first client render
   stay desktop).
   ============================================================ */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { PyVariablesLabels } from "./py-variables-scene-texts";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = cand;
    }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

function MNote({ title, text }: { title: string; text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  return (
    <>
      <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{title}</Lbl>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* a code row band: full width, LTR island under data-dw-code */
function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* a named box: tag above, value slot below (pop-in at valueAt) */
function NamedBox({ x, y, name, value, w = 150, valueAt }: {
  x: number; y: number; name: string; value: string; w?: number; valueAt?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={34} rx={8} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
      <Lbl x={x} y={y + 17} size={16} weight={700} fill={ACC}>{name}</Lbl>
      <rect x={x - w / 2} y={y + 38} width={w} height={64} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      {valueAt === undefined ? (
        <Lbl x={x} y={y + 70} size={20} weight={700} fill="var(--stage-ink)">{value}</Lbl>
      ) : (
        <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: valueAt, duration: 0.3 }} style={{ transformOrigin: `${x}px ${y + 70}px` }}>
          <Lbl x={x} y={y + 70} size={20} weight={700} fill="var(--stage-ink)">{value}</Lbl>
        </motion.g>
      )}
      <line x1={x} y1={y + 34} x2={x} y2={y + 38} stroke={ACC} strokeWidth={1.4} />
    </g>
  );
}

/* green border flash when a value lands in the box */
function BorderFlash({ x, y, w = 150, delay }: { x: number; y: number; w?: number; delay: number }) {
  return (
    <motion.rect x={x - w / 2} y={y + 38} width={w} height={64} rx={10} fill="none" stroke={GREEN} strokeWidth={2.6}
      initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
  );
}

function ValueDot({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <circle r={15} fill="var(--card)" stroke={color} strokeWidth={2} className="dw-glow-amber" />
      <Lbl x={0} y={1} size={16} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

export function PyVariablesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyVariablesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-01 · VARIABLES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepBox labels={L} /> : null}
      {step === 1 ? <StepAssign labels={L} /> : null}
      {step === 2 ? <StepReassign labels={L} /> : null}
      {step === 3 ? <StepBind labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTry labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the box draws itself ---------- */

function StepBox({ labels: L }: { labels: PyVariablesLabels }) {
  const counts = ["2", "3", "4", "5"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.boxHint} />
      {/* the settled box breathes — painted FIRST (behind) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.25, duration: 0.7 }}>
        <Aura x={195} y={254} r={80} color={ACC} />
      </motion.g>
      {/* tag + slot draw themselves (pathLength, 0.6s each) */}
      <motion.rect x={105} y={200} width={180} height={34} rx={8} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.2, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.7, duration: 0.3 } }} />
      <motion.rect x={105} y={238} width={180} height={64} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.45, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.95, duration: 0.3 } }} />
      <line x1={195} y1={234} x2={195} y2={238} stroke={ACC} strokeWidth={1.4} />
      {/* the name tag drops from above */}
      <motion.g initial={{ opacity: 0, y: -20 }} animate={{ opacity: [0, 1, 1], y: [-20, 3, 0] }}
        transition={{ delay: 0.9, duration: 0.55, times: [0, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={195} y={217} size={17} weight={700} fill={ACC}>x</Lbl>
      </motion.g>
      {/* the value counts 0 → 5 in four discrete opacity swaps; 5 stays */}
      {counts.map((v, i) => (
        <motion.g key={v} initial={{ opacity: 0 }}
          animate={i === counts.length - 1 ? { opacity: [0, 1, 1, 1] } : { opacity: [0, 1, 1, 0] }}
          transition={{ delay: 1.3 + i * 0.24, duration: 0.26, times: [0, 0.2, 0.8, 1] }}>
          <Lbl x={195} y={270} size={20} weight={700} fill="var(--stage-ink)">{v}</Lbl>
        </motion.g>
      ))}
      <MCard>
        <MNote title={L.boxNote} text={L.boxNoteText} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: assignment — the value flies into its box ---------- */

const FLY_5: Array<[number, number]> = [[135, 142], [120, 200], [105, 245], [105, 270]];
const FLY_STR: Array<[number, number]> = [[305, 142], [315, 205], [290, 250], [290, 270]];

function StepAssign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.assignHint} />
      <MCode>
        <Lbl x={75} y={146} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <Lbl x={105} y={146} size={16} fill={INK2}>=</Lbl>
        <Lbl x={135} y={146} size={16} weight={800} fill={AMBER}>5</Lbl>
        <Lbl x={163} y={146} size={16} fill="var(--ink-3)">·</Lbl>
        <Lbl x={197} y={146} size={16} weight={700} fill={VIOLET}>name</Lbl>
        <Lbl x={250} y={146} size={16} fill={INK2}>=</Lbl>
        <Lbl x={308} y={146} size={16} weight={600} fill={GREEN}>{'"DeepWire"'}</Lbl>
      </MCode>
      {/* the two boxes stand empty until their values land */}
      <NamedBox x={105} y={200} name="x" value="5" valueAt={1.95} />
      <NamedBox x={290} y={200} name="name" value={'"DeepWire"'} w={166} valueAt={2.35} />
      {/* the amber 5 leaves the code line and lands in x */}
      <motion.g initial={{ opacity: 0, x: 135, y: 142 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_5.map((p) => p[0]), y: FLY_5.map((p) => p[1]) }}
        transition={{ delay: 0.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 0.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="5" color={AMBER} />
      </motion.g>
      {/* the string value follows 0.4s later, riding as a chip */}
      <motion.g initial={{ opacity: 0, x: 305, y: 142 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_STR.map((p) => p[0]), y: FLY_STR.map((p) => p[1]) }}
        transition={{ delay: 1.3, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <Chip x={0} y={0} label={'"DeepWire"'} color={GREEN} fontSize={16} h={28} glow />
      </motion.g>
      {/* landings: border flashes, Checks stamp above each box */}
      <BorderFlash x={105} y={200} delay={2.0} />
      <BorderFlash x={290} y={200} w={166} delay={2.4} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.15, duration: 0.25 }} style={{ transformOrigin: "105px 190px" }}>
        <Check x={105} y={190} size={17} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.55, duration: 0.25 }} style={{ transformOrigin: "290px 190px" }}>
        <Check x={290} y={190} size={17} color={GREEN} />
      </motion.g>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>x = 5</Lbl>
        <Lbl x={195} y={508} size={16} weight={700} fill={GREEN}>{'name = "DeepWire"'}</Lbl>
        <Lbl x={195} y={542} size={16} fill={INK2}>{L.consoleLabel}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: reassignment — replace, never modify ---------- */

const FLY_7: Array<[number, number]> = [[300, 142], [262, 205], [195, 255], [195, 282]];

function StepReassign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.reassignHint} />
      <MCode>
        <Lbl x={90} y={146} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <Lbl x={122} y={146} size={16} fill={INK2}>=</Lbl>
        {/* the old 5 dims in the code line the moment it is replaced */}
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0.3] }} transition={{ delay: 2.9, duration: 0.5 }}>
          <Lbl x={154} y={146} size={16} weight={800} fill={AMBER}>5</Lbl>
        </motion.g>
        <Lbl x={188} y={146} size={16} fill="var(--ink-3)">→</Lbl>
        <Lbl x={220} y={146} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <Lbl x={252} y={146} size={16} fill={INK2}>=</Lbl>
        <Lbl x={284} y={146} size={16} weight={800} fill={AMBER}>7</Lbl>
      </MCode>
      {/* the box: the name tag above never moves — only the slot swaps */}
      <NamedBox x={195} y={214} name="x" value="" w={170} />
      {/* the old 5 holds the slot, then sinks away and is forgotten */}
      <motion.g initial={{ opacity: 1, x: 0, y: 0 }}
        animate={{ opacity: [1, 1, 0.8, 0], x: [0, 0, -26, -58], y: [0, 0, 26, 62] }}
        transition={{ delay: 0.9, duration: 1.7, times: [0, 0.22, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={195} y={284} size={19} weight={700} fill={INK2}>5</Lbl>
      </motion.g>
      {/* the new 7 flies in from the code line */}
      <motion.g initial={{ opacity: 0, x: 300, y: 142 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_7.map((p) => p[0]), y: FLY_7.map((p) => p[1]) }}
        transition={{ delay: 1.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="7" color={AMBER} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.95, duration: 0.3 }} style={{ transformOrigin: "195px 284px" }}>
        <Lbl x={195} y={284} size={20} weight={700} fill="var(--stage-ink)">7</Lbl>
      </motion.g>
      <BorderFlash x={195} y={214} w={170} delay={3.05} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.3, duration: 0.25 }} style={{ transformOrigin: "195px 204px" }}>
        <Check x={195} y={204} size={17} color={GREEN} />
      </motion.g>
      <MCard>
        <MNote title={L.reassignNote} text={L.reassignNoteText} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: names bind — the arrows draw on stepT ---------- */

const BIND_A: Array<[number, number]> = [[108, 224], [150, 248], [178, 268]];
const BIND_B: Array<[number, number]> = [[282, 224], [240, 248], [212, 268]];

function StepBind({ labels: L, stepT }: { labels: PyVariablesLabels; stepT: number }) {
  const uA = clamp01((stepT - 0.04) / 0.36);
  const uB = clamp01((stepT - 0.44) / 0.36);
  const ride = (() => {
    const t = clamp01(uB) * (BIND_B.length - 1);
    const i = Math.min(BIND_B.length - 2, Math.floor(t));
    const f = t - i;
    return [BIND_B[i][0] + f * (BIND_B[i + 1][0] - BIND_B[i][0]), BIND_B[i][1] + f * (BIND_B[i + 1][1] - BIND_B[i][1])];
  })();
  const rideOp = Math.min(clamp01((uB - 0.06) * 12), clamp01((0.94 - uB) * 12));
  const pathD = (pts: Array<[number, number]>) =>
    `M ${pts[0][0]} ${pts[0][1]} ` + pts.slice(1).map((p) => `L ${p[0]} ${p[1]}`).join(" ");
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.bindHint} />
      <MCode>
        <Lbl x={130} y={146} size={16} weight={700} fill={VIOLET}>a</Lbl>
        <Lbl x={164} y={146} size={16} fill={INK2}>=</Lbl>
        <Lbl x={198} y={146} size={16} weight={800} fill={AMBER}>100</Lbl>
        <Lbl x={232} y={146} size={16} fill="var(--ink-3)">·</Lbl>
        <Lbl x={262} y={146} size={16} weight={700} fill={CYAN}>b</Lbl>
        <Lbl x={296} y={146} size={16} fill={INK2}>=</Lbl>
        <Lbl x={330} y={146} size={16} weight={700} fill={VIOLET}>a</Lbl>
      </MCode>
      {/* the object both names bind to — it glows once both arrows land */}
      <g opacity={clamp01((stepT - 0.8) / 0.15)}>
        <Aura x={195} y={288} r={56} color={AMBER} pulse={false} />
      </g>
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, ...EASE }} style={{ transformOrigin: "195px 288px" }}>
        <rect x={120} y={250} width={150} height={64} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={195} y={284} size={20} weight={700} fill={AMBER}>100</Lbl>
        <Lbl x={195} y={340} size={16} fill={INK2}>{L.objectLabel}</Lbl>
      </motion.g>
      {/* the two name tags (staggered pops) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <rect x={38} y={200} width={70} height={34} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={73} y={217} size={16} weight={700} fill={VIOLET}>a</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }}>
        <rect x={282} y={200} width={70} height={34} rx={9} fill="var(--panel)" stroke={CYAN} strokeWidth={1.4} />
        <Lbl x={317} y={217} size={16} weight={700} fill={CYAN}>b</Lbl>
      </motion.g>
      {/* both tag→object arrows DRAW themselves on stepT (staggered) */}
      <motion.path d={pathD(BIND_A)} fill="none" stroke={VIOLET} strokeWidth={2} pathLength={uA} opacity={uA > 0 ? 1 : 0} />
      <g opacity={clamp01((uA - 0.92) / 0.08)}>
        <polygon points="178 268 169 261 172 272" fill={VIOLET} />
      </g>
      <motion.path d={pathD(BIND_B)} fill="none" stroke={CYAN} strokeWidth={2} pathLength={uB} opacity={uB > 0 ? 1 : 0} />
      <g opacity={clamp01((uB - 0.92) / 0.08)}>
        <polygon points="212 268 221 261 218 272" fill={CYAN} />
      </g>
      {/* the "b = a" alias chip rides the second arrow as it draws */}
      <g transform={`translate(${ride[0]} ${ride[1]})`} opacity={rideOp}>
        <Chip x={0} y={0} label="b = a" color={CYAN} fontSize={16} h={28} />
      </g>
      {/* both arrows landed — the alias verdict stamps */}
      {stepT >= 0.96 ? (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} style={{ transformOrigin: "195px 232px" }}>
          <Check x={195} y={232} size={18} color={GREEN} />
        </motion.g>
      ) : null}

      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>b = a</Lbl>
        <Lbl x={195} y={512} size={16} fill={INK2}>{L.objectLabel}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: the interactive sandbox ---------- */
function StepTry({ labels: L }: { labels: PyVariablesLabels }) {
  const [val, setVal] = useState(3);
  const [other, setOther] = useState(100);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.tryHint} />
      <NamedBox x={100} y={230} name="x" value={String(val)} />
      <NamedBox x={290} y={230} name="y" value={String(other)} />
      {/* stepper buttons with whileTap press feedback (r=24 → 48 u ≈ 44 px) */}
      {[
        { x: 70, d: -1, label: "−" },
        { x: 165, d: 1, label: "+" },
        { x: 225, d: -5, label: "−5" },
        { x: 320, d: 5, label: "+5" },
      ].map((b) => (
        <motion.g key={b.x} style={{ cursor: "pointer", transformOrigin: `${b.x}px 374px` }} whileTap={{ scale: 0.85 }}
          role="button" aria-label={b.label} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.x < 195 ? setVal((v) => v + b.d) : setOther((v) => v + b.d); } }}
          onClick={() => (b.x < 195 ? setVal((v) => v + b.d) : setOther((v) => v + b.d))}>
          <circle cx={b.x} cy={374} r={24} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
          <Lbl x={b.x} y={375} size={16} weight={700} fill="var(--mod-python-text)">{b.label}</Lbl>
        </motion.g>
      ))}
      {/* live output console — the result pulses green on every change */}
      <MCard>
        <Lbl x={195} y={478} size={16} fill={INK2}>{L.consoleLabel}</Lbl>
        <motion.g key={`${val}-${other}`} initial={{ scale: 1.35, opacity: 0.3 }} animate={{ scale: 1, opacity: 1 }} transition={EASE} style={{ transformOrigin: "195px 520px" }}>
          <Lbl x={195} y={520} size={18} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>x + y</tspan>
            <tspan fill={INK2}> → </tspan>
            <tspan fill={GREEN}>{val + other}</tspan>
          </Lbl>
        </motion.g>
        <Check x={330} y={514} size={20} color={GREEN} />
      </MCard>
    </motion.g>
  );
}
