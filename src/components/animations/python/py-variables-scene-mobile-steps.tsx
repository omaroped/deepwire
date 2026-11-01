/* ============================================================
   Py-variables scene — MOBILE STEPS — FL52-w7c REDRAW (Director
   IM 22:00: "redraw each composition to fit one phone screen at
   390/360, AR+EN, with no shrink below the 12px/44px floors").

   The D14-py phone lane authored this composition at 390×680 —
   correct for text scale (≥ 16 u), but the 680 u canvas renders
   ≈ 540 px tall inside a bounded stage frame of ≈ 184 px @360 /
   240 px @390, so the drawing scrolled INSIDE the frame (the
   d18-fit law's debtTallComp rows — 140 across the catalog).
   REDRAWN AT 390×230 (rendered ≈ 182 px @360 / 200 px @390 —
   fits WHOLE, no internal scroll, no shrink): the in-svg title
   row and the 190 u note card are gone (the overlay chrome
   titles the lesson; the narration card below the stage carries
   the teaching text; the DWG plate stays at the bottom via
   BlueprintFrame), the hint lane is ≤ 2 lines, and every step's
   geometry lives in y 28..182 above the plate. EVERY Lbl size
   and Chip fontSize stays ≥ 16 u (≈ 13.5 px @360 — the ≥12 px
   floor at BOTH widths) and every stepper circle stays r=24
   (48 u ≈ 44 px — the target floor). Labels still ride through
   by reference (the typed PyVariablesLabels) — zero copied
   data (TEAM §12). File budget ≤ 400 lines (W6-P6.1) holds.
   ============================================================ */

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Aura } from "../shared";
import type { PyVariablesLabels } from "./py-variables-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
export const ACC = "var(--mod-python)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const INK2 = "var(--ink-2)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* greedy wrap at 40 chars — ≤ 2 lines above the geometry band */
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
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [32, 54] : [42];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* a code row band: full width, LTR island under data-dw-code */
function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={64} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* a named box: tag above, value slot below (pop-in at valueAt);
   FL52 redraw: tag 24 u + slot 44 u — fits the 230 u canvas */
function NamedBox({ x, y, name, value, w = 150, valueAt }: {
  x: number; y: number; name: string; value: string; w?: number; valueAt?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height={24} rx={8} fill="var(--panel)" stroke={ACC} strokeWidth={1.4} />
      <Lbl x={x} y={y + 16} size={16} weight={700} fill={ACC}>{name}</Lbl>
      <rect x={x - w / 2} y={y + 26} width={w} height={44} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      {valueAt === undefined ? (
        <Lbl x={x} y={y + 52} size={20} weight={700} fill="var(--stage-ink)">{value}</Lbl>
      ) : (
        <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: valueAt, duration: 0.3 }} style={{ transformOrigin: `${x}px ${y + 52}px` }}>
          <Lbl x={x} y={y + 52} size={20} weight={700} fill="var(--stage-ink)">{value}</Lbl>
        </motion.g>
      )}
      <line x1={x} y1={y + 24} x2={x} y2={y + 26} stroke={ACC} strokeWidth={1.4} />
    </g>
  );
}

/* green border flash when a value lands in the box */
function BorderFlash({ x, y, w = 150, delay }: { x: number; y: number; w?: number; delay: number }) {
  return (
    <motion.rect x={x - w / 2} y={y + 26} width={w} height={44} rx={10} fill="none" stroke={GREEN} strokeWidth={2.6}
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

/* ---------- step 1: the box draws itself ---------- */

export function StepBox({ labels: L }: { labels: PyVariablesLabels }) {
  const counts = ["2", "3", "4", "5"];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.boxHint} />
      {/* the settled box breathes — painted FIRST (behind) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.25, duration: 0.7 }}>
        <Aura x={195} y={144} r={44} color={ACC} />
      </motion.g>
      {/* tag + slot draw themselves (pathLength, 0.6s each) */}
      <motion.rect x={105} y={114} width={180} height={24} rx={8} fill="var(--panel)" stroke={ACC} strokeWidth={1.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.2, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.7, duration: 0.3 } }} />
      <motion.rect x={105} y={140} width={180} height={44} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.45, duration: 0.6, ease: "linear" }, fillOpacity: { delay: 0.95, duration: 0.3 } }} />
      <line x1={195} y1={138} x2={195} y2={140} stroke={ACC} strokeWidth={1.4} />
      {/* the name tag drops from above */}
      <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: [0, 1, 1], y: [-14, 3, 0] }}
        transition={{ delay: 0.9, duration: 0.55, times: [0, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={195} y={130} size={16} weight={700} fill={ACC}>x</Lbl>
      </motion.g>
      {/* the value counts 0 → 5 in four discrete opacity swaps; 5 stays */}
      {counts.map((v, i) => (
        <motion.g key={v} initial={{ opacity: 0 }}
          animate={i === counts.length - 1 ? { opacity: [0, 1, 1, 1] } : { opacity: [0, 1, 1, 0] }}
          transition={{ delay: 1.3 + i * 0.24, duration: 0.26, times: [0, 0.2, 0.8, 1] }}>
          <Lbl x={195} y={165} size={20} weight={700} fill="var(--stage-ink)">{v}</Lbl>
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- step 2: assignment — the value flies into its box ---------- */

const FLY_5: Array<[number, number]> = [[135, 88], [120, 116], [105, 138], [105, 162]];
const FLY_STR: Array<[number, number]> = [[305, 88], [315, 120], [290, 142], [290, 162]];

export function StepAssign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.assignHint} />
      <MCode>
        <Lbl x={75} y={92} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <Lbl x={105} y={92} size={16} fill={INK2}>=</Lbl>
        <Lbl x={135} y={92} size={16} weight={800} fill={AMBER}>5</Lbl>
        <Lbl x={163} y={92} size={16} fill="var(--ink-3)">·</Lbl>
        <Lbl x={197} y={92} size={16} weight={700} fill={VIOLET}>name</Lbl>
        <Lbl x={250} y={92} size={16} fill={INK2}>=</Lbl>
        <Lbl x={308} y={92} size={16} weight={600} fill={GREEN}>{'"DeepWire"'}</Lbl>
      </MCode>
      {/* the two boxes stand empty until their values land */}
      <NamedBox x={105} y={114} name="x" value="5" valueAt={1.95} />
      <NamedBox x={290} y={114} name="name" value={'"DeepWire"'} w={166} valueAt={2.35} />
      {/* the amber 5 leaves the code line and lands in x */}
      <motion.g initial={{ opacity: 0, x: 135, y: 88 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_5.map((p) => p[0]), y: FLY_5.map((p) => p[1]) }}
        transition={{ delay: 0.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 0.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="5" color={AMBER} />
      </motion.g>
      {/* the string value follows 0.4s later, riding as a chip */}
      <motion.g initial={{ opacity: 0, x: 305, y: 88 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_STR.map((p) => p[0]), y: FLY_STR.map((p) => p[1]) }}
        transition={{ delay: 1.3, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.3, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <Chip x={0} y={0} label={'"DeepWire"'} color={GREEN} fontSize={16} h={28} glow />
      </motion.g>
      {/* landings: border flashes, Checks stamp above each box */}
      <BorderFlash x={105} y={114} delay={2.0} />
      <BorderFlash x={290} y={114} w={166} delay={2.4} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.15, duration: 0.25 }} style={{ transformOrigin: "105px 110px" }}>
        <Check x={105} y={108} size={17} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.55, duration: 0.25 }} style={{ transformOrigin: "290px 110px" }}>
        <Check x={290} y={108} size={17} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 3: reassignment — replace, never modify ---------- */

const FLY_7: Array<[number, number]> = [[284, 88], [240, 118], [195, 140], [195, 162]];

export function StepReassign({ labels: L }: { labels: PyVariablesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.reassignHint} />
      <MCode>
        <Lbl x={90} y={92} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <Lbl x={122} y={92} size={16} fill={INK2}>=</Lbl>
        {/* the old 5 dims in the code line the moment it is replaced */}
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0.3] }} transition={{ delay: 2.9, duration: 0.5 }}>
          <Lbl x={154} y={92} size={16} weight={800} fill={AMBER}>5</Lbl>
        </motion.g>
        <Lbl x={188} y={92} size={16} fill="var(--ink-3)">→</Lbl>
        <Lbl x={220} y={92} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <Lbl x={252} y={92} size={16} fill={INK2}>=</Lbl>
        <Lbl x={284} y={92} size={16} weight={800} fill={AMBER}>7</Lbl>
      </MCode>
      {/* the box: the name tag above never moves — only the slot swaps */}
      <NamedBox x={195} y={114} name="x" value="" w={170} />
      {/* the old 5 holds the slot, then sinks away and is forgotten */}
      <motion.g initial={{ opacity: 1, x: 0, y: 0 }}
        animate={{ opacity: [1, 1, 0.8, 0], x: [0, 0, -26, -58], y: [0, 0, 20, 44] }}
        transition={{ delay: 0.9, duration: 1.7, times: [0, 0.22, 0.6, 1], ease: "easeOut" }}>
        <Lbl x={195} y={164} size={19} weight={700} fill={INK2}>5</Lbl>
      </motion.g>
      {/* the new 7 flies in from the code line */}
      <motion.g initial={{ opacity: 0, x: 284, y: 88 }}
        animate={{ opacity: [0, 1, 1, 1, 0], x: FLY_7.map((p) => p[0]), y: FLY_7.map((p) => p[1]) }}
        transition={{ delay: 1.9, duration: 1.0, times: [0, 0.33, 0.66, 1], ease: "linear", opacity: { delay: 1.9, duration: 1.0, times: [0, 0.07, 0.82, 0.92, 1] } }}>
        <ValueDot label="7" color={AMBER} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.95, duration: 0.3 }} style={{ transformOrigin: "195px 164px" }}>
        <Lbl x={195} y={164} size={20} weight={700} fill="var(--stage-ink)">7</Lbl>
      </motion.g>
      <BorderFlash x={195} y={114} w={170} delay={3.05} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.3, duration: 0.25 }} style={{ transformOrigin: "195px 110px" }}>
        <Check x={195} y={108} size={17} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 4: names bind — the arrows draw on stepT ---------- */

const BIND_A: Array<[number, number]> = [[108, 132], [150, 148], [178, 158]];
const BIND_B: Array<[number, number]> = [[282, 132], [240, 148], [212, 158]];

export function StepBind({ labels: L, stepT }: { labels: PyVariablesLabels; stepT: number }) {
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
        <Lbl x={130} y={92} size={16} weight={700} fill={VIOLET}>a</Lbl>
        <Lbl x={164} y={92} size={16} fill={INK2}>=</Lbl>
        <Lbl x={198} y={92} size={16} weight={800} fill={AMBER}>100</Lbl>
        <Lbl x={232} y={92} size={16} fill="var(--ink-3)">·</Lbl>
        <Lbl x={262} y={92} size={16} weight={700} fill={CYAN}>b</Lbl>
        <Lbl x={296} y={92} size={16} fill={INK2}>=</Lbl>
        <Lbl x={330} y={92} size={16} weight={700} fill={VIOLET}>a</Lbl>
      </MCode>
      {/* the object both names bind to — it glows once both arrows land */}
      <g opacity={clamp01((stepT - 0.8) / 0.15)}>
        <Aura x={195} y={158} r={40} color={AMBER} pulse={false} />
      </g>
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35, ...EASE }} style={{ transformOrigin: "195px 158px" }}>
        <rect x={120} y={132} width={150} height={50} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={195} y={160} size={20} weight={700} fill={AMBER}>100</Lbl>
      </motion.g>
      {/* the two name tags (staggered pops) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        <rect x={28} y={118} width={70} height={24} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={63} y={134} size={16} weight={700} fill={VIOLET}>a</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }}>
        <rect x={292} y={118} width={70} height={24} rx={9} fill="var(--panel)" stroke={CYAN} strokeWidth={1.4} />
        <Lbl x={327} y={134} size={16} weight={700} fill={CYAN}>b</Lbl>
      </motion.g>
      {/* both tag→object arrows DRAW themselves on stepT (staggered) */}
      <motion.path d={pathD(BIND_A)} fill="none" stroke={VIOLET} strokeWidth={2} pathLength={uA} opacity={uA > 0 ? 1 : 0} />
      <g opacity={clamp01((uA - 0.92) / 0.08)}>
        <polygon points="178 158 169 151 172 162" fill={VIOLET} />
      </g>
      <motion.path d={pathD(BIND_B)} fill="none" stroke={CYAN} strokeWidth={2} pathLength={uB} opacity={uB > 0 ? 1 : 0} />
      <g opacity={clamp01((uB - 0.92) / 0.08)}>
        <polygon points="212 158 221 151 218 162" fill={CYAN} />
      </g>
      {/* the "b = a" alias chip rides the second arrow as it draws */}
      <g transform={`translate(${ride[0]} ${ride[1]})`} opacity={rideOp}>
        <Chip x={0} y={0} label="b = a" color={CYAN} fontSize={16} h={28} />
      </g>
      {/* both arrows landed — the alias verdict stamps */}
      {stepT >= 0.96 ? (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25 }} style={{ transformOrigin: "195px 110px" }}>
          <Check x={195} y={112} size={18} color={GREEN} />
        </motion.g>
      ) : null}
    </motion.g>
  );
}

/* ---------- step 5: the interactive sandbox ---------- */
export function StepTry({ labels: L }: { labels: PyVariablesLabels }) {
  const [val, setVal] = useState(3);
  const [other, setOther] = useState(100);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.tryHint} />
      <NamedBox x={100} y={60} name="x" value={String(val)} />
      <NamedBox x={290} y={60} name="y" value={String(other)} />
      {/* steppers with whileTap press feedback (r=24 → 48 u ≈ 44 px) */}
      {[
        { x: 70, d: -1, label: "−" },
        { x: 165, d: 1, label: "+" },
        { x: 225, d: -5, label: "−5" },
        { x: 320, d: 5, label: "+5" },
      ].map((b) => (
        <motion.g key={b.x} style={{ cursor: "pointer", transformOrigin: `${b.x}px 158px` }} whileTap={{ scale: 0.85 }}
          role="button" aria-label={b.label} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.x < 195 ? setVal((v) => v + b.d) : setOther((v) => v + b.d); } }}
          onClick={() => (b.x < 195 ? setVal((v) => v + b.d) : setOther((v) => v + b.d))}>
          <circle cx={b.x} cy={158} r={24} fill="var(--card)" stroke={ACC} strokeWidth={1.6} />
          <Lbl x={b.x} y={163} size={16} weight={700} fill="var(--mod-python-text)">{b.label}</Lbl>
        </motion.g>
      ))}
      {/* live result between the stepper pairs — pulses green on change */}
      <motion.g key={`${val}-${other}`} initial={{ scale: 1.35, opacity: 0.3 }} animate={{ scale: 1, opacity: 1 }} transition={EASE} style={{ transformOrigin: "195px 158px" }}>
        <g data-dw-code="true"><Lbl x={195} y={163} size={18} fill="var(--stage-ink)">
          <tspan fill={VIOLET}>x+y</tspan>
          <tspan fill={INK2}> </tspan>
          <tspan fill={GREEN}>{val + other}</tspan>
        </Lbl></g>
      </motion.g>
      <Check x={360} y={54} size={20} color={GREEN} />
    </motion.g>
  );
}
