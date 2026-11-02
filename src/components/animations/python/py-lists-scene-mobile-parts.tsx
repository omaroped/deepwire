"use client";
/* Py-lists MOBILE scene — PARTS module (the ≤400-line split, ORDERS 12:07).
   Steps 4–5 (the slice window, the comprehension conveyor) plus the three
   shared mobile primitives (ShelfCell, GhostBox, Bead) live here; the
   mobile scene file imports them. Same 390×680 truth, same clocks, zero
   copied data. One importer: py-lists-scene-mobile.tsx.

   D15-line (FINISH-LINE 20, w1i round 8): s4 runs the slice read (bar on
   `part = fruits[1:3]`) with the part table riding the card; s5 runs the
   comprehension line (bar on it) + the squares table. The fake MCode
   bands retire and the s5 sweep glow retires with them — the running
   state is the bar now (disclosed, never a shrink). */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross } from "../shared";
import { Pop, Fade, Rotor, ACC, CYAN, GREEN, AMBER, VIOLET, DANGER, clamp01 } from "./py-lists-kit";
import type { PyListsLabels } from "./py-lists-labels";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import { PY_LISTS_SCENE_T6, PY_LISTS_SCENE_T9, PY_LISTS_SCENE_T10 } from "./py-lists-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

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

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return (<>
    {lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}
  </>);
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
  return (<>
    <Lbl x={195} y={478} size={16} weight={700} fill={color}>{title}</Lbl>
    {lines.map((ln, i) => (<Lbl key={i} x={195} y={508 + i * 24} size={16} fill={INK2}>{ln}</Lbl>))}
  </>);
}

/* Python's repr quotes str items with single quotes (the desktop q/iso
   pair): the part table value carries one isolate per Arabic item so the
   code order stays LTR in both locales (UAX#9 N1) */
const q = (v: string) => `'${v.slice(1, -1)}'`;
const iso = (v: string) => `\u2066${v}\u2069`;

/* the three shared mobile primitives — also used by the mobile file's
   steps 1–3 (imported back from here) */

export function ShelfCell({ x, y, label, hot = false, w = 86, h = 56 }: { x: number; y: number; label?: string; hot?: boolean; w?: number; h?: number }) {
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={hot ? 2.4 : 1.8} />
    {label ? <Lbl x={x + w / 2} y={y + h / 2 + 1} size={16} weight={hot ? 800 : 600} fill={hot ? ACC : "var(--ink-2)"}>{label}</Lbl> : null}
  </g>);
}

/* dashed copy cell — the slice ghost (16 u label) */
export function GhostBox({ x, y, label, w = 76, h = 40 }: { x: number; y: number; label: string; w?: number; h?: number }) {
  return (<g>
    <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" opacity={0.9} />
    <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={GREEN} strokeWidth={1.8} strokeDasharray="5 4" />
    <Lbl x={x + w / 2} y={y + h / 2 + 1} size={16} weight={600} fill="var(--ink-2)">{label}</Lbl>
  </g>);
}

/* conveyor bead (16 u digit) */
export function Bead({ x, y, n, color }: { x: number; y: number; n: number; color: string }) {
  return (<g>
    <circle cx={x} cy={y} r={17} fill="var(--card)" stroke={color} strokeWidth={1.8} />
    <Lbl x={x} y={y + 0.5} size={16} weight={700} fill={color}>{n}</Lbl>
  </g>);
}

/* ---------- step 4: a slice with an excluded bound (stepT-driven) ----------
   ORDERS 23:03: the highlight is the slice range from ENTRY — the
   window sits on indexes 1 and 2 for the whole step; it never glides
   in from index 0. */

/* pure functions of stepT — every frame a deterministic scrub */
const sliceWin = (u: number) => ({ x: 135, w: 168 });

export function StepSlice({ labels: L, stepT }: { labels: PyListsLabels; stepT: number }) {
  const u = clamp01(stepT);
  const win = sliceWin(u);
  const gateL = clamp01((u - 0.5) / 0.15);
  const gateR = clamp01((u - 0.72) / 0.12);
  const ghosts = clamp01((u - 0.58) / 0.16);
  const connectors = clamp01((u - 0.62) / 0.2);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line: the slice read runs (the bar ON the panel row) — the
          fake MCode band retires (disclosed, never a shrink). ORDERS
          01:16 item 3: the phone line is a slice READ like the desktop
          — fruits[1:3] = [...] would be slice ASSIGNMENT, a different
          Python operation; the line names its result */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[
          <text key="slice-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>part</tspan>
            <tspan fill={INK2}> = </tspan>
            <tspan fill={VIOLET}>fruits</tspan>
            <tspan fill={CYAN}>[1:3]</tspan>
          </text>,
        ]} />
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.25 }}
        style={{ transformOrigin: "345px 126px" }}>
        <Check x={345} y={126} size={18} color={GREEN} />
      </motion.g>
      {/* ghost copies rise to the newborn shelf */}
      <g opacity={ghosts}>
        <GhostBox x={139} y={182} label={PY_LISTS_SCENE_T9} />
        <GhostBox x={223} y={182} label={PY_LISTS_SCENE_T10} />
      </g>
      <Lbl x={177} y={242} size={16} weight={700} fill={GREEN} opacity={clamp01((u - 0.82) / 0.1)}>0</Lbl>
      <Lbl x={261} y={242} size={16} weight={700} fill={GREEN} opacity={clamp01((u - 0.9) / 0.1)}>1</Lbl>
      <motion.path d="M 170 262 C 152 246 158 234 176 224" fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      <motion.path d="M 260 262 C 278 246 272 234 262 224" fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="5 4"
        initial={{ pathLength: 0 }} animate={{ pathLength: connectors }} transition={{ duration: 0 }} />
      {/* the shelf — the kept cells stay hot under the window (the
          slice range, no time gate: the highlight must survive rest) */}
      {PY_LISTS_SCENE_T6.map((it, i) => {
        const a = 51 + i * 84;
        const hot = win.x < a + 76 && win.x + win.w > a;
        return <ShelfCell key={it} x={a} y={264} w={76} h={48} label={it} hot={hot} />;
      })}
      {/* the selection window — static, on the slice range */}
      <rect x={win.x} y={258} width={win.w} height={60} rx={10} fill={GREEN} opacity={0.12} />
      <rect x={win.x} y={258} width={win.w} height={60} rx={10} fill="none" stroke={GREEN} strokeWidth={2.2} opacity={0.9} />
      {/* index badges — the kept ones go green */}
      {PY_LISTS_SCENE_T6.map((_, i) => (
        <Pop key={`t${i}`} x={89 + i * 84} y={344} delay={0.35 + i * 0.15}>
          <Lbl x={89 + i * 84} y={344} size={16} weight={700} fill={i === 1 || i === 2 ? GREEN : INK3}>{i}</Lbl></Pop>
      ))}
      {/* the included left gate draws itself; the right gate stays EXCLUDED */}
      <motion.path d="M 131 246 V 330" fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: gateL }} transition={{ duration: 0 }} />
      <g opacity={gateR}>
        <line x1={299} y1={246} x2={299} y2={330} stroke={DANGER} strokeWidth={2.4} strokeDasharray="5 4" />
        {/* ORDERS 01:16: the exclusion label lives ABOVE the dashed line,
            clear of cell 3 — it used to overprint the سكر box text */}
        <Cross x={341} y={214} size={18} />
        <Lbl x={341} y={236} size={16} fill={DANGER}>{L.excluded}</Lbl>
      </g>
      <Lbl x={131} y={384} size={16} fill={GREEN} opacity={gateL}>{L.gateIn}</Lbl>
      <Lbl x={299} y={384} size={16} fill={DANGER} opacity={gateR}>{L.gateOut}</Lbl>
      <Fade delay={0.4}><Chip x={195} y={416} label={L.sliceSyntax} color={GREEN} fontSize={16} h={28} /></Fade>
      <MCard>
        {/* ORDERS 23:50: the card must SAY the fact, not only tag it —
            the bare «مستثنى» read as «the slice is excluded». Title keeps
            the subject [1:3]; the line carries the full predicate.
            D15-line: the part table rides the card — the shelf area keeps
            the slice window + ghost copies; the settled table sits here */}
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.sliceSyntax}</Lbl>
        <PyVarsTable x={24} y={492} w={342} rowH={24} size={16} titleSize={16} title={L.varsTitle} rows={[{
          name: "part", value: `\u2066[${iso(q(PY_LISTS_SCENE_T9))}, ${iso(q(PY_LISTS_SCENE_T10))}]\u2069`, fresh: u >= 0.82,
        }]} />
        <Lbl x={195} y={580} size={15} fill={INK2}>{L.s4CardLine}</Lbl>
        <Lbl x={195} y={608} size={16} fill={DANGER}>{L.excluded}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: a list born in one line ---------- */

export function StepComprehension({ labels: L }: { labels: PyListsLabels }) {
  const SRC = [75, 195, 315];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line: the comprehension line runs (the bar ON it) + the
          squares table — the fake MCode band AND its sweep glow retire
          (the running state is the bar now; disclosed, never a shrink) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0}
        lines={[[["squares", VIOLET], [" = [", INK2], ["n**2", CYAN], [" for", AMBER], [" n", VIOLET], [" in", AMBER], [" (1, 2, 3)", CYAN], ["]", INK2]]]} />
      <PyVarsTable x={16} y={150} w={358} rowH={24} size={16} titleSize={16} title={L.varsTitle}
        rows={[{ name: "squares", value: "[1, 4, 9]", fresh: true }]} />
      {/* source beads — each fades OUT the moment its ride copy takes over (discrete) */}
      {SRC.map((sx, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ delay: 0.5 + i * 0.2, duration: 0.65 + i * 0.3, times: [0, 0.15, 0.75, 1] }}>
          <Bead x={sx} y={240} n={i + 1} color={CYAN} />
        </motion.g>
      ))}
      {/* the machine + its spinning rotor */}
      <Fade delay={0.9}>
        <rect x={155} y={292} width={80} height={64} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <motion.g animate={{ rotate: [0, 360] }} transition={{ delay: 1.2, duration: 2, ease: "linear", repeat: Infinity }}
          style={{ transformOrigin: "195px 314px" }}>
          <Rotor x={195} y={314} spin={0} r={8} />
        </motion.g>
        <Lbl x={195} y={344} size={16} weight={800} fill={ACC}>n**2</Lbl>
      </Fade>
      {/* the ride-in: each bead travels into the machine mouth */}
      {[0, 1, 2].map((i) => (
        <motion.g key={`ride-${i}`} initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0], x: [SRC[i], (SRC[i] + 195) / 2, 195, 195], y: [240, 264, 288, 302] }}
          transition={{ delay: 1.15 + i * 0.5, duration: 0.85, times: [0, 0.15, 0.85, 1], ease: "linear" }}>
          <circle cx={0} cy={0} r={17} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
          <Lbl x={0} y={0.5} size={16} weight={700} fill={CYAN}>{i + 1}</Lbl>
        </motion.g>
      ))}
      {/* machine flash per arrival */}
      {[0, 1, 2].map((i) => (
        <motion.rect key={`flash-${i}`} x={155} y={292} width={80} height={64} rx={12} fill={ACC}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.18, 0] }} transition={{ delay: 1.9 + i * 0.5, duration: 0.5, times: [0, 0.35, 1] }} />
      ))}
      {/* flow + the result shelf */}
      <path d="M 195 360 L 195 376" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" opacity={0.6} />
      {["1", "4", "9"].map((v, i) => (
        <g key={v}>
          <rect x={91 + i * 72} y={382} width={64} height={40} rx={10} fill="none" stroke="var(--ink-3)" strokeWidth={1.8} />
          <Pop x={123 + i * 72} y={402} delay={2.0 + i * 0.5}><Lbl x={123 + i * 72} y={402} size={16} weight={800} fill={GREEN}>{v}</Lbl></Pop>
        </g>
      ))}
      <MCard>
        <MNote title={L.comprehension} text={L.bornInOneLine} />
        <g data-dw-code="true">
          <Lbl x={195} y={548} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>squares</tspan><tspan fill={INK2}> → </tspan><tspan fill={GREEN}>[1, 4, 9]</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}
