/* ============================================================
   Py-types scene — MOBILE STEPS — FL52-w7c REDRAW (Director IM
   04:40 "portrait concept 2/26 (py-types)" + 05:58 slice order).

   The D14-py phone lane authored this composition at 390×680 —
   correct for text scale (≥ 16 u), but the 680 u canvas rendered
   ≈ 540 px inside a bounded stage frame of ≈ 184 px @360 / 240 px
   @390, so the drawing scrolled INSIDE the frame (the d18-fit
   law's debtTallComp rows). REDRAWN AT 390×230 (rendered ≈ 182 px
   @360 / 200 px @390 — fits WHOLE, no internal scroll, no
   shrink): the in-svg title row and the 190 u note cards are
   gone (the overlay chrome titles the lesson; the narration card
   below the stage carries the teaching text; the DWG plate stays
   at the bottom via BlueprintFrame at y 186..212), the hint lane
   is ≤ 2 lines, the Q3.5 code readouts live in the code row band
   y 64..112 under data-dw-code, and every step's geometry stays
   inside y 28..182. EVERY Lbl size and Chip fontSize is ≥ 16 u
   (≈ 13.5 px @360 — the ≥ 12 px floor at BOTH widths); no touch
   target on any step (py-types has no interactive step — the
   desktop parity holds). Labels ride through by reference (the
   typed PyTypesLabels + the PY_TYPES_SCENE texts) — zero copied
   data (TEAM §12). Same truths as the desktop: the badge belongs
   to the value; int has no ceiling (the doubling cascade); 0.1 +
   0.2 shows the 64-bit tail on stepT; str is sealed (the tile
   bounces off); the name never moves (dynamic typing).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, Cross, Aura, MotionTrail } from "../shared";
import { TypedValue, SealMark } from "./py-types-kit";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";
import type { PyTypesLabels } from "./py-types-labels";
import { PY_TYPES_SCENE_T1, PY_TYPES_SCENE_T2, PY_TYPES_SCENE_X4, PY_TYPES_SCENE_T5 } from "./py-types-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, STAGGER } from "../motion";

export const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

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
  /* ORDERS 20:58 title-card air: the lane lifts so line 2 clears the
     code band (y 64) by >= 4 px — was [32, 54] */
  const ys = lines.length >= 2 ? [24, 46] : [36];
  return (
    <>
      {lines.map((ln, i) => (
        <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>
      ))}
    </>
  );
}

/* a code row band: full width, LTR island under data-dw-code —
   the Q3.5 readouts re-homed here from the old 190 u note card */
function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={64} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* type badge pill (16 u text) — the value's own plate */
function PBadge({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (<g><rect x={x - 32} y={y - 14} width={64} height={28} rx={8} fill={color} />
    <Lbl x={x} y={y + 0.5} size={16} weight={800} fill="var(--card)">{label}</Lbl></g>);
}

/* digit-count cell inside a doubling pad */
function PCount({ x, y, n, color }: { x: number; y: number; n: string; color: string }) {
  return (<g><circle cx={x} cy={y} r={13} fill="var(--card)" stroke={color} strokeWidth={1.4} />
    <Lbl x={x} y={y + 0.5} size={16} weight={700} fill={color}>{n}</Lbl></g>);
}

/* rolling operand dot (r=20 fits the 48 u code band) */
function PDot({ label, color }: { label: string; color: string }) {
  return (<g><circle r={20} fill="var(--card)" stroke={color} strokeWidth={2.4} className="dw-glow-python" />
    <Lbl x={0} y={1} size={16} weight={700} fill="var(--stage-ink)">{label}</Lbl></g>);
}

/* one digit cell of the 0.30000000000000004 readout */
function PCell({ x, y, ch, tail }: { x: number; y: number; ch: string; tail: boolean }) {
  return (<g><rect x={x} y={y} width={16} height={24} rx={5} opacity={tail ? 0.8 : 1}
    fill={tail ? "color-mix(in srgb, var(--danger) 9%, var(--card))" : "var(--panel)"}
    stroke={tail ? "var(--danger)" : "var(--hairline)"} strokeWidth={tail ? 1.2 : 1} />
    <Lbl x={x + 8} y={y + 12.5} size={16} weight={700} fill={tail ? DANGER : "var(--stage-ink)"}>{ch}</Lbl></g>);
}

/* ---------- step 1: the badge belongs to the value ---------- */

export function StepBadge({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* the readout IS code (Q3.5): one line, both births */}
      <MCode>
        <Lbl x={195} y={92} size={16} fill="var(--stage-ink)">
          <tspan fill={VIOLET}>n</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>5</tspan>
          <tspan fill={INK3}> · </tspan>
          <tspan fill={VIOLET}>s</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_TYPES_SCENE_T1}</tspan>
        </Lbl>
      </MCode>
      {/* two name tags (names carry no type) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.5 }}>
        <rect x={72} y={110} width={56} height={24} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={100} y={124} size={16} weight={700} fill={VIOLET}>n</Lbl>
        <rect x={257} y={110} width={56} height={24} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={285} y={124} size={16} weight={700} fill={VIOLET}>s</Lbl>
      </motion.g>
      {/* two value cards stand; badges STAMP on their shoulders */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <TypedValue x={100} y={158} value="5" color={CYAN} w={110} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <TypedValue x={285} y={158} value={PY_TYPES_SCENE_T1} color={GREEN} w={150} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.95, duration: 0.32, ...EASE }} style={{ transformOrigin: "150px 136px" }}>
        <PBadge x={150} y={136} label="int" color={CYAN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 1.45, duration: 0.32, ...EASE }} style={{ transformOrigin: "356px 136px" }}>
        <PBadge x={356} y={136} label="str" color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 2: int has no ceiling — the doubling cascade ---------- */

const PADS = [
  { x: 49, v: "1", n: "1" }, { x: 107, v: "2", n: "1" }, { x: 165, v: "4", n: "1" },
  { x: 223, v: "8", n: "1" }, { x: 281, v: "16", n: "2" }, { x: 339, v: "…", n: "…" },
];
const DUR1 = 2.6;
const HOP_TIMES = [0, 0.135, 0.27, 0.405, 0.54, 0.675, 0.81, 1];
const HOP_XS = [49, 49, 107, 165, 223, 281, 339, 339];
const landT = (i: number) => (i + 1) * 0.135;

export function StepInt({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <Chip x={195} y={86} label={L.noCeiling} color={CYAN} fontSize={16} h={28} />
      </motion.g>
      {/* the track: value + its digit count INSIDE one 44 u pad;
          ×2 beats above each hop */}
      {PADS.map((p, i) => (
        <g key={p.x}>
          <rect x={p.x - 25} y={118} width={50} height={44} rx={10} fill="var(--card)" stroke={i === 5 ? GREEN : "var(--hairline)"}
            strokeWidth={i === 5 ? 1.8 : 1.4} strokeDasharray={i === 5 ? "5 5" : undefined} />
          <Lbl x={p.x} y={136} size={16} weight={700} fill="var(--stage-ink)">{p.v}</Lbl>
          {i > 0 ? (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: DUR1, times: [0, i * 0.135 - 0.02, i * 0.135, 1] }}>
              <Lbl x={p.x - 29} y={110} size={16} weight={700} fill={AMBER}>×2</Lbl>
            </motion.g>
          ) : null}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: i === 0 ? [0, 1, 1] : [0, 0, 1, 1] }}
            transition={{ duration: DUR1, times: i === 0 ? [0, 0.08, 1] : [0, landT(i) - 0.046, landT(i), 1] }}>
            <PCount x={p.x} y={152} n={p.n} color={i === 5 ? GREEN : ACC} />
          </motion.g>
        </g>
      ))}
      {/* the chip doubles in flight: value swaps at every landing */}
      <motion.g initial={{ opacity: 0, x: 49, y: 128 }} animate={{ opacity: 1, x: HOP_XS, y: 128 }}
        transition={{ duration: DUR1, times: HOP_TIMES, ease: "linear", opacity: { duration: 0.2 } }}>
        <MotionTrail x={0} y={0} dir="right" len={16} color={ACC} width={4} />
        {/* origin-centered chip — the translate is a LOCAL frame offset, not a stage coordinate */}
        <rect width={64} height={40} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-glow-python" transform="translate(-32 -20)" />
        {PADS.map((p, i) => {
          const op = i === 0 ? [0, 1, 1, 0] : i === PADS.length - 1 ? [0, 0, 1, 1] : [0, 0, 1, 1, 0];
          const times = i === 0 ? [0, 0.02, landT(1) - 0.02, landT(1)]
            : i === PADS.length - 1 ? [0, landT(i) - 0.02, landT(i), 1]
              : [0, landT(i) - 0.02, landT(i), landT(i + 1) - 0.02, landT(i + 1)];
          return (
            <motion.g key={p.v} initial={{ opacity: 0 }} animate={{ opacity: op }} transition={{ duration: DUR1, times }}>
              <Lbl x={0} y={1} size={17} weight={700} fill="var(--stage-ink)">{p.v}</Lbl>
            </motion.g>
          );
        })}
      </motion.g>
    </motion.g>
  );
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
      {/* the expression runs as code; 0.1 and 0.2 roll together inside the band and merge */}
      <MCode>
        <Lbl x={195} y={92} size={16} fill="var(--stage-ink)">
          <tspan fill={AMBER}>0.1</tspan><tspan fill={INK2}> + </tspan><tspan fill={AMBER}>0.2</tspan>
        </Lbl>
      </MCode>
      {[{ label: "0.1", x0: 90, x1: 176, delay: 0.5 }, { label: "0.2", x0: 300, x1: 214, delay: 0.65 }].map((d) => (
        <motion.g key={d.label} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.7, delay: d.delay, times: [0, 0.08, 0.85, 1] }}>
          <motion.g initial={{ x: d.x0, y: 88 }} animate={{ x: d.x1, y: 88 }} transition={{ duration: 1.0, delay: d.delay, ease: "easeInOut" }}>
            <PDot label={d.label} color={AMBER} />
          </motion.g>
        </motion.g>
      ))}
      {/* merge glow, then the sum card stamps below the band */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55] }} transition={{ duration: 0.8, delay: 1.55, times: [0, 0.4, 1] }}>
        <Aura x={195} y={88} r={24} color={AMBER} pulse={false} />
      </motion.g>
      <motion.path d="M 195 108 C 195 112 195 114 195 116" fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="4 5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.95, duration: 0.45, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, ...EASE }} style={{ transformOrigin: "195px 142px" }}>
        <rect x={16} y={116} width={358} height={52} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        {[0, 1, 2].map((i) => (
          <motion.g key={`h${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.55 + i * 0.07, duration: 0.2 }}>
            <PCell x={SUM_X0 + i * PITCH} y={126} ch={SUM[i]} tail={false} />
          </motion.g>
        ))}
        {SUM.slice(TAIL0).split("").map((ch, i) => (
          <g key={`t${i}`} opacity={tailOp(i)}>
            <PCell x={SUM_X0 + (TAIL0 + i) * PITCH} y={126} ch={ch} tail={true} />
          </g>
        ))}
        <g opacity={caretOn}>
          <polygon points={`${caretX - 5},118 ${caretX + 5},118 ${caretX},126`} fill={DANGER} />
        </g>
      </motion.g>
      <motion.g key="tail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.4 }}><Lbl x={195} y={176} size={16} weight={700} fill={DANGER}>{L.unexpectedTail}</Lbl></motion.g>
    </motion.g>
  );
}

/* ---------- step 4: str is sealed — mutation bounces off ---------- */

const RULER_XS = [56, 116, 176, 236, 296];

export function StepStr({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the sealed strip: connected word (never isolated glyphs) + seal mark */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <motion.rect x={12} y={60} width={328} height={56} rx={18} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.3, 0] }} transition={{ delay: 2.65, duration: 0.9 }} />
        <motion.g initial={{ x: 0 }} animate={{ x: [0, -3, 3, -2, 1, 0] }} transition={{ delay: 1.94, duration: 0.45, times: [0, 0.25, 0.5, 0.7, 0.85, 1] }}>
          <rect x={16} y={64} width={320} height={48} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
          <SealMark x={34} y={80} color={GREEN} />
          <Lbl x={176} y={92} size={20} weight={700} fill="var(--stage-ink)">{PY_TYPES_SCENE_T1}</Lbl>
        </motion.g>
        {/* codepoint ruler: the word's five units, one line under the strip */}
        {PY_TYPES_SCENE_T2.map((c, i) => (
          <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.8 + i * STAGGER, duration: 0.3 }}>
            <line x1={RULER_XS[i]} y1={118} x2={RULER_XS[i]} y2={124} stroke="var(--ink-3)" strokeWidth={1.2} />
            <Lbl x={RULER_XS[i]} y={140} size={16} fill={INK2}>{`U+0${c.charCodeAt(0).toString(16).toUpperCase()}`}</Lbl>
          </motion.g>
        ))}
      </motion.g>
      {/* the replacement tile flies in and BOUNCES off the strip (x reversal) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.15, delay: 1.5, times: [0, 0.08, 0.85, 1] }}>
        <motion.g initial={{ x: 376, y: 88 }} animate={{ x: [376, 349, 360, 350, 376], y: 88 }}
          transition={{ duration: 1.15, delay: 1.5, times: [0, 0.4, 0.5, 0.58, 0.95], ease: "easeInOut" }}>
          {/* origin-centered tile — local frame offset, not a stage coordinate */}
          <rect width={26} height={26} rx={6} fill="var(--card)" stroke={GREEN} strokeWidth={2} transform="translate(-13 -13)" />
          <Lbl x={0} y={0.5} size={16} weight={700} fill={GREEN}>z</Lbl>
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, duration: 0.25, ...EASE }} style={{ transformOrigin: "356px 122px" }}>
        <Cross x={356} y={122} size={20} color={DANGER} />
      </motion.g>
      {/* the attempt, rejected — the Q3.5 readout row */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={16} y={148} width={358} height={34} rx={10} fill="var(--panel)" />
        <g data-dw-code="true">
          <Lbl x={36} y={170} size={16} anchor="start" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>s</tspan><tspan fill={INK2}>[0] = </tspan><tspan fill={GREEN}>&quot;z&quot;</tspan>
          </Lbl>
        </g>
        <motion.g key="rej" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.35, duration: 0.2 }}><Lbl x={170} y={170} size={16} weight={700} anchor="start" fill={DANGER}>{L.rejection}</Lbl></motion.g>
      </motion.g>
    </motion.g>
  );
}

/* ---------- step 5: dynamic typing — the name never moves ---------- */

export function StepDynamic({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* the code line — both assignments share the one name */}
      <MCode>
        <Lbl x={195} y={92} size={16} fill="var(--stage-ink)">
          <tspan fill={VIOLET}>x</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>5</tspan>
          <tspan fill={INK3}> … </tspan>
          <tspan fill={VIOLET}>x</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_TYPES_SCENE_X4}</tspan>
        </Lbl>
      </MCode>
      {/* the name tag x — FIXED, never moves */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <rect x={163} y={116} width={64} height={24} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        <Lbl x={195} y={130} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <line x1={195} y1={140} x2={195} y2={148} stroke={VIOLET} strokeWidth={1.6} />
      </motion.g>
      {/* the old int value: attached at rest, then exits left */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 0, -40] }}
        transition={{ duration: 2.4, delay: 0.35, times: [0, 0.15, 0.4, 0.7], ease: "easeIn" }}>
        <Lbl x={150} y={168} size={18} weight={700} fill={CYAN}>5</Lbl>
      </motion.g>
      {/* the new str value enters from the right; its badge stamps on */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.05, ...EASE }}>
        <Lbl x={225} y={168} size={18} weight={700} fill={GREEN}>{PY_TYPES_SCENE_T5}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.6, duration: 0.32, ...EASE }} style={{ transformOrigin: "300px 168px" }}>
        <PBadge x={300} y={168} label="str" color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.1, duration: 0.25, ...EASE }} style={{ transformOrigin: "120px 168px" }}>
        <Check x={120} y={168} size={20} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}
