"use client";

/* ============================================================
   Py-types MOBILE parts (W6-P6.1 barrel) — the shared phone
   primitives (Hint lane, MCard, MNote, the D15 §8 `asg` token
   builder) + the phone-only glyphs (PDot, PCell) + step 3
   (the 0.1 + 0.2 float tail). One importer:
   py-types-scene-mobile.tsx. D15-line (FINISH-LINE 20): the
   phone steps run the SHARED PyCodePanel (bar on the running
   statement) and the bindings ride the SHARED PyVarsTable —
   both inside the at-rest stage window (the measured ~270 u
   crop at 390), the accepted py-operators phone pattern.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Aura } from "../shared";
import { PyCodePanel, PyVarsTable, type PyCodeTok } from "./py-code-panel";
import type { PyTypesLabels } from "./py-types-labels";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const VIOLET = "var(--net-violet)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const wrapLines = (s: string): string[] => {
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

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

export function MNote({ title, text, color = ACC }: { title: string; text: string; color?: string }) {
  const lines = wrapLines(text).slice(0, 3);
  return (
    <>
      <Lbl x={195} y={478} size={16} weight={700} fill={color}>{title}</Lbl>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* D15 §8: one code line per statement — name VIOLET, operator
   AMBER, literal CYAN (the desktop scene's own helper). */
export const asg = (name: string, ...rest: Array<[string, "op" | "lit" | "var"]>): PyCodeTok[] => [
  [name, VIOLET],
  [" = ", INK2],
  ...rest.map(([t, k]): PyCodeTok => [t, k === "op" ? AMBER : k === "var" ? VIOLET : CYAN]),
];

/* glow operand dot · one digit cell of the sum strip (step 3) */
function PDot({ label, color }: { label: string; color: string }) {
  return (<g><circle r={20} fill="var(--card)" stroke={color} strokeWidth={2.4} className="dw-glow-python" />
    <Lbl x={0} y={1} size={16} weight={700} fill="var(--stage-ink)">{label}</Lbl></g>);
}

function PCell({ x, y, ch, tail }: { x: number; y: number; ch: string; tail: boolean }) {
  return (<g><rect x={x} y={y} width={16} height={24} rx={5} opacity={tail ? 0.8 : 1}
    fill={tail ? "color-mix(in srgb, var(--danger) 9%, var(--card))" : "var(--panel)"}
    stroke={tail ? "var(--danger)" : "var(--hairline)"} strokeWidth={tail ? 1.2 : 1} />
    <Lbl x={x + 8} y={y + 12.5} size={16} weight={700} fill={tail ? DANGER : "var(--stage-ink)"}>{ch}</Lbl></g>);
}

/* ---------- step 3: the 64-bit decimal — 0.1 + 0.2 ---------- */

const SUM = "0.30000000000000004"; /* the literal digit truth */
const SUM_X0 = 25;
const PITCH = 18;
const TAIL0 = 3; /* "0.3" head, then the dangerous tail */

export function StepFloat({ labels: L, stepT }: { labels: PyTypesLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* stepT owns the tail: digit i fades in over its window; the write head rides the frontier */
  const tailOp = (i: number) => clamp01((t - (0.22 + i * 0.042)) * 13);
  const frac = clamp01((t - 0.22) / 0.71);
  const caretX = SUM_X0 + TAIL0 * PITCH + frac * 16 * PITCH;
  const caretOn = clamp01(t * 40) * clamp01((0.97 - t) * 12);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line: the running line `r = 0.1 + 0.2` + the 19-digit truth
          in a FULL-width table below the panel (the value outruns a
          128 u side table; panel 1 row keeps the at-rest crop) */}
      <PyCodePanel x={16} y={110} w={218} lineNumbers={false} size={16} active={0}
        lines={[asg("r", ["0.1", "lit"], [" + ", "op"], ["0.2", "lit"])]} />
      <PyVarsTable x={16} y={150} w={358} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "r", value: SUM, fresh: true }]} />
      {/* 0.1 and 0.2 roll together and merge */}
      {[{ label: "0.1", y0: 246, delay: 0.5 }, { label: "0.2", y0: 360, delay: 0.65 }].map((d) => (
        <motion.g key={d.label} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.7, delay: d.delay, times: [0, 0.08, 0.85, 1] }}>
          <motion.g initial={{ x: 48, y: d.y0 }} animate={{ x: 110, y: 306 }} transition={{ duration: 1.0, delay: d.delay, ease: "easeInOut" }}>
            <PDot label={d.label} color={AMBER} />
          </motion.g>
        </motion.g>
      ))}
      {/* merge glow, then the connector draws toward the sum card */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55] }} transition={{ duration: 0.8, delay: 1.55, times: [0, 0.4, 1] }}>
        <Aura x={110} y={306} r={24} color={AMBER} pulse={false} />
      </motion.g>
      <motion.path d="M 110 314 C 106 324 100 330 94 340" fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="4 5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.95, duration: 0.45, ease: "linear" }} />
      {/* the sum card pops; head digits stamp, the tail follows stepT */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, ...EASE }} style={{ transformOrigin: "195px 372px" }}>
        <rect x={16} y={340} width={358} height={64} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        {[0, 1, 2].map((i) => (
          <motion.g key={`h${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.55 + i * 0.07, duration: 0.2 }}>
            <PCell x={SUM_X0 + i * PITCH} y={360} ch={SUM[i]} tail={false} />
          </motion.g>
        ))}
        {SUM.slice(TAIL0).split("").map((ch, i) => (
          <g key={`t${i}`} opacity={tailOp(i)}>
            <PCell x={SUM_X0 + (TAIL0 + i) * PITCH} y={360} ch={ch} tail={true} />
          </g>
        ))}
        <g opacity={caretOn}>
          <polygon points={`${caretX - 5},346 ${caretX + 5},346 ${caretX},356`} fill={DANGER} />
        </g>
      </motion.g>
      <motion.g key="tail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.4 }}><Lbl x={195} y={428} size={16} weight={700} fill={DANGER}>{L.unexpectedTail}</Lbl></motion.g>
      <MCard><MNote title={L.bits64} text={L.floatMachine} color={AMBER} /></MCard>
    </motion.g>
  );
}
