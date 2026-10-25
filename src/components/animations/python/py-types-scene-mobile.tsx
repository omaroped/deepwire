"use client";

/* ============================================================
   Py-types scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   labels to ~4.6 px — the P1 reject; authored AT the phone
   width instead: Scene 390×680 (rendered ≈ 358 px) = title, a
   ≤3-line hint lane (wrap 40 chars), the step's geometry in
   y 110..430, a full-width note/readout card y 446..636, and
   nothing under 16 u (≈ 14.7 px @390 / 13.5 px @360 — the
   ≥12 px law at BOTH widths). Same truth, zero copied data:
   desktop steps re-stacked; the SAME typed labels ride through
   (PyTypesLabels) + the Arabic value strings by reference from
   py-types-scene-texts (T1/T2/X4/T5); code lines stay LTR
   islands under data-dw-code (Q3.5); the float tail still
   reveals on stepT; the str tile still BOUNCES off the sealed
   strip; the int chip still doubles across the six pads; no
   interactive step on desktop → no touch targets here. One
   importer: py-types-scene.tsx (useNarrowViewport(640),
   SSR-safe D4l — server + first client render stay desktop).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura, MotionTrail } from "../shared";
import { TypedValue, SealMark } from "./py-types-kit";
import type { PyTypesLabels } from "./py-types-labels";
import { PY_TYPES_SCENE_T1, PY_TYPES_SCENE_T2, PY_TYPES_SCENE_X4, PY_TYPES_SCENE_T5 } from "./py-types-scene-texts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, STAGGER } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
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

function MNote({ title, text, color = ACC }: { title: string; text: string; color?: string }) {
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

function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* type badge pill (16 u text) · digit-count badge · glow dot · digit cell */
function PBadge({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (<g><rect x={x - 32} y={y - 14} width={64} height={28} rx={8} fill={color} />
    <Lbl x={x} y={y + 0.5} size={16} weight={800} fill="var(--card)">{label}</Lbl></g>);
}

function PCount({ x, y, n, color }: { x: number; y: number; n: string; color: string }) {
  return (<g><circle cx={x} cy={y} r={15} fill="var(--card)" stroke={color} strokeWidth={1.6} />
    <Lbl x={x} y={y + 0.5} size={16} weight={700} fill={color}>{n}</Lbl></g>);
}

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

export function PyTypesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyTypesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-02 · TYPES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepBadge labels={L} /> : null}
      {step === 1 ? <StepInt labels={L} /> : null}
      {step === 2 ? <StepFloat labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepStr labels={L} /> : null}
      {step === 4 ? <StepDynamic labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the badge belongs to the value ---------- */

function StepBadge({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      {/* name tags (names carry no type) + their drop lines */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.5 }}>
        <rect x={72} y={148} width={56} height={30} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={100} y={163} size={16} weight={700} fill={VIOLET}>n</Lbl>
        <line x1={100} y1={178} x2={100} y2={214} stroke={VIOLET} strokeWidth={1.6} />
        <rect x={262} y={148} width={56} height={30} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
        <Lbl x={290} y={163} size={16} weight={700} fill={VIOLET}>s</Lbl>
        <line x1={290} y1={178} x2={290} y2={214} stroke={VIOLET} strokeWidth={1.6} />
      </motion.g>
      {/* two value cards stand */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <TypedValue x={100} y={244} value="5" color={CYAN} w={110} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <TypedValue x={290} y={244} value={PY_TYPES_SCENE_T1} color={GREEN} w={140} />
      </motion.g>
      {/* leaders draw card→badge (pathLength), badges STAMP in (scale+rotate) */}
      <motion.line x1={100} y1={272} x2={100} y2={298} stroke={CYAN} strokeWidth={1.6} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.25, duration: 0.35, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.95, duration: 0.32, ...EASE }} style={{ transformOrigin: "100px 314px" }}>
        <PBadge x={100} y={314} label="int" color={CYAN} />
      </motion.g>
      <motion.line x1={290} y1={272} x2={290} y2={298} stroke={GREEN} strokeWidth={1.6} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.75, duration: 0.35, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 1.45, duration: 0.32, ...EASE }} style={{ transformOrigin: "290px 314px" }}>
        <PBadge x={290} y={314} label="str" color={GREEN} />
      </motion.g>
      <Lbl x={100} y={352} size={16} fill={INK2}>{L.intValue}</Lbl>
      <Lbl x={290} y={352} size={16} fill={INK2}>{L.strValue}</Lbl>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.badgePart}</Lbl>
        {/* the readout IS code (Q3.5): Arabic literals = rtl islands in LTR */}
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)"><tspan fill={VIOLET}>n</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>5</tspan></Lbl>
          <Lbl x={195} y={546} size={16} fill="var(--stage-ink)"><tspan fill={VIOLET}>s</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_TYPES_SCENE_T1}</tspan></Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: int has no ceiling — the doubling cascade ---------- */

const PADS = [
  { x: 49, v: "1", n: "1" }, { x: 107, v: "2", n: "1" }, { x: 165, v: "4", n: "1" },
  { x: 223, v: "8", n: "1" }, { x: 281, v: "16", n: "2" }, { x: 339, v: "…", n: "…" },
];
const DUR1 = 2.6;
const HOP_TIMES = [0, 0.135, 0.27, 0.405, 0.54, 0.675, 0.81, 1]; /* dwell + five 0.35s hops */
const HOP_XS = [49, 49, 107, 165, 223, 281, 339, 339];
const landT = (i: number) => (i + 1) * 0.135;

function StepInt({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <Chip x={195} y={140} label={L.noCeiling} color={CYAN} fontSize={16} h={30} />
      </motion.g>
      {/* the track: dashed last pad; ×2 beats at each hop start; count ticks */}
      {PADS.map((p, i) => (
        <g key={p.x}>
          <rect x={p.x - 25} y={196} width={50} height={44} rx={10} fill="var(--card)" stroke={i === 5 ? GREEN : "var(--hairline)"}
            strokeWidth={i === 5 ? 1.8 : 1.4} strokeDasharray={i === 5 ? "5 5" : undefined} />
          {i > 0 ? (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: DUR1, times: [0, i * 0.135 - 0.02, i * 0.135, 1] }}>
              <Lbl x={p.x - 29} y={182} size={16} weight={700} fill={AMBER}>×2</Lbl>
            </motion.g>
          ) : null}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: i === 0 ? [0, 1, 1] : [0, 0, 1, 1] }}
            transition={{ duration: DUR1, times: i === 0 ? [0, 0.08, 1] : [0, landT(i) - 0.046, landT(i), 1] }}>
            <PCount x={p.x} y={306} n={p.n} color={i === 5 ? GREEN : ACC} />
          </motion.g>
        </g>
      ))}
      <Lbl x={195} y={272} size={16} fill={INK2}>{L.digitsCount}</Lbl>
      {/* the chip doubles in flight: value swaps at every landing */}
      <motion.g initial={{ opacity: 0, x: 49, y: 218 }} animate={{ opacity: 1, x: HOP_XS, y: 218 }}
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
      <MCard><MNote title={L.noOverflow} text={L.doubling} color={GREEN} /></MCard>
    </motion.g>
  );
}

/* ---------- step 3: the 64-bit decimal — 0.1 + 0.2 ---------- */

const SUM = "0.30000000000000004"; /* the literal digit truth */
const SUM_X0 = 25;
const PITCH = 18;
const TAIL0 = 3; /* "0.3" head, then the dangerous tail */

function StepFloat({ labels: L, stepT }: { labels: PyTypesLabels; stepT: number }) {
  const t = clamp01(stepT);
  /* stepT owns the tail: digit i fades in over its window; the write head rides the frontier */
  const tailOp = (i: number) => clamp01((t - (0.22 + i * 0.042)) * 13);
  const frac = clamp01((t - 0.22) / 0.71);
  const caretX = SUM_X0 + TAIL0 * PITCH + frac * 16 * PITCH;
  const caretOn = clamp01(t * 40) * clamp01((0.97 - t) * 12);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* 0.1 and 0.2 roll together and merge */}
      {[{ label: "0.1", y0: 166, delay: 0.5 }, { label: "0.2", y0: 334, delay: 0.65 }].map((d) => (
        <motion.g key={d.label} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.7, delay: d.delay, times: [0, 0.08, 0.85, 1] }}>
          <motion.g initial={{ x: 48, y: d.y0 }} animate={{ x: 110, y: 250 }} transition={{ duration: 1.0, delay: d.delay, ease: "easeInOut" }}>
            <PDot label={d.label} color={AMBER} />
          </motion.g>
        </motion.g>
      ))}
      {/* merge glow, then the connector draws toward the sum card */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55] }} transition={{ duration: 0.8, delay: 1.55, times: [0, 0.4, 1] }}>
        <Aura x={110} y={250} r={24} color={AMBER} pulse={false} />
      </motion.g>
      <motion.path d="M 110 258 C 106 274 100 290 94 306" fill="none" stroke={INK3} strokeWidth={1.6} strokeDasharray="4 5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.95, duration: 0.45, ease: "linear" }} />
      {/* the sum card pops; head digits stamp, the tail follows stepT */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, ...EASE }} style={{ transformOrigin: "195px 340px" }}>
        <rect x={16} y={308} width={358} height={64} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={1.8} />
        {[0, 1, 2].map((i) => (
          <motion.g key={`h${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.55 + i * 0.07, duration: 0.2 }}>
            <PCell x={SUM_X0 + i * PITCH} y={328} ch={SUM[i]} tail={false} />
          </motion.g>
        ))}
        {SUM.slice(TAIL0).split("").map((ch, i) => (
          <g key={`t${i}`} opacity={tailOp(i)}>
            <PCell x={SUM_X0 + (TAIL0 + i) * PITCH} y={328} ch={ch} tail={true} />
          </g>
        ))}
        <g opacity={caretOn}>
          <polygon points={`${caretX - 5},314 ${caretX + 5},314 ${caretX},324`} fill={DANGER} />
        </g>
      </motion.g>
      <motion.g key="tail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.4 }}><Lbl x={195} y={396} size={16} weight={700} fill={DANGER}>{L.unexpectedTail}</Lbl></motion.g>
      <MCard><MNote title={L.bits64} text={L.floatMachine} color={AMBER} /></MCard>
    </motion.g>
  );
}

/* ---------- step 4: str is sealed — mutation bounces off ---------- */

const RULER_XS = [56, 116, 176, 236, 296];

function StepStr({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the sealed strip: connected word (never isolated glyphs) + codepoint ruler */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <motion.rect x={12} y={146} width={328} height={118} rx={18} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.3, 0] }} transition={{ delay: 2.65, duration: 0.9 }} />
        <motion.g initial={{ x: 0 }} animate={{ x: [0, -3, 3, -2, 1, 0] }} transition={{ delay: 1.94, duration: 0.45, times: [0, 0.25, 0.5, 0.7, 0.85, 1] }}>
          <rect x={16} y={150} width={320} height={110} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2.4} />
          <SealMark x={34} y={168} color={GREEN} />
          <Lbl x={176} y={200} size={24} weight={700} fill="var(--stage-ink)">{PY_TYPES_SCENE_T1}</Lbl>
          {PY_TYPES_SCENE_T2.map((c, i) => (
            <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.8 + i * STAGGER, duration: 0.3 }}>
              <line x1={RULER_XS[i]} y1={222} x2={RULER_XS[i]} y2={230} stroke="var(--ink-3)" strokeWidth={1.2} />
              <Lbl x={RULER_XS[i]} y={246} size={16} fill={INK2}>{`U+0${c.charCodeAt(0).toString(16).toUpperCase()}`}</Lbl>
            </motion.g>
          ))}
        </motion.g>
        <motion.g key="sealed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, ...EASE }}><Chip x={176} y={288} label={L.sealed} color={GREEN} fontSize={16} h={28} /></motion.g>
      </motion.g>
      {/* the replacement tile flies in and BOUNCES off the strip (x reversal) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 1.15, delay: 1.5, times: [0, 0.08, 0.85, 1] }}>
        <motion.g initial={{ x: 376, y: 205 }} animate={{ x: [376, 349, 360, 350, 376], y: 205 }}
          transition={{ duration: 1.15, delay: 1.5, times: [0, 0.4, 0.5, 0.58, 0.95], ease: "easeInOut" }}>
          {/* origin-centered tile — local frame offset, not a stage coordinate */}
          <rect width={26} height={26} rx={6} fill="var(--card)" stroke={GREEN} strokeWidth={2} transform="translate(-13 -13)" />
          <Lbl x={0} y={0.5} size={16} weight={700} fill={GREEN}>z</Lbl>
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, duration: 0.25, ...EASE }} style={{ transformOrigin: "352px 172px" }}>
        <Cross x={352} y={172} size={20} color={DANGER} />
      </motion.g>
      {/* the attempt, rejected */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={16} y={318} width={358} height={48} rx={10} fill="var(--panel)" />
        <g data-dw-code="true">
          <Lbl x={36} y={346} size={16} anchor="start" fill="var(--stage-ink)">
            <tspan fill={VIOLET}>s</tspan><tspan fill={INK2}>[0] = </tspan><tspan fill={GREEN}>&quot;z&quot;</tspan>
          </Lbl>
        </g>
        <motion.g key="rej" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.35, duration: 0.2 }}><Lbl x={170} y={346} size={16} weight={700} anchor="start" fill={DANGER}>{L.rejection}</Lbl></motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.2, ...EASE }}>
        <Chip x={195} y={402} label={L.immutable} color={GREEN} fontSize={16} h={30} />
      </motion.g>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.sealed}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)"><tspan fill={VIOLET}>s</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_TYPES_SCENE_T1}</tspan></Lbl>
          <Lbl x={195} y={546} size={16} fill="var(--stage-ink)">
            <tspan fill={VIOLET}>s</tspan><tspan fill={INK2}>[0] = </tspan><tspan fill={GREEN}>&quot;z&quot;</tspan>
            <tspan fill={INK2}> → </tspan><tspan fill={DANGER}>{L.rejection}</tspan>
          </Lbl>
        </g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: dynamic typing — the name never moves ---------- */
function StepDynamic({ labels: L }: { labels: PyTypesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* the code line — both assignments share the one name */}
      <MCode>
        <Lbl x={36} y={146} size={16} anchor="start" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>x</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>5</tspan>
          <tspan fill={INK3}> … </tspan>
          <tspan fill={VIOLET}>x</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_TYPES_SCENE_X4}</tspan>
        </Lbl>
      </MCode>
      {/* the name tag x — FIXED, never moves */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <Lbl x={195} y={180} size={16} fill={VIOLET}>{L.nameFlips}</Lbl>
        <rect x={163} y={192} width={64} height={32} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
        <Lbl x={195} y={208} size={16} weight={700} fill={VIOLET}>x</Lbl>
        <line x1={195} y1={224} x2={195} y2={268} stroke={VIOLET} strokeWidth={1.6} />
      </motion.g>
      {/* the old int value: attached at rest, then exits left */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 0, -40] }}
        transition={{ duration: 2.4, delay: 0.35, times: [0, 0.15, 0.4, 0.7], ease: "easeIn" }}>
        <TypedValue x={195} y={300} value="5" color={CYAN} w={110} />
      </motion.g>
      {/* the new str value enters from the right; its badge stamps on */}
      <motion.g initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.05, ...EASE }}>
        <TypedValue x={195} y={300} value={PY_TYPES_SCENE_T5} color={GREEN} w={150} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 1.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.6, duration: 0.32, ...EASE }} style={{ transformOrigin: "258px 276px" }}>
        <PBadge x={258} y={276} label="str" color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.1, duration: 0.25, ...EASE }} style={{ transformOrigin: "195px 356px" }}>
        <Check x={195} y={356} size={20} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.35, ...EASE }}>
        <Chip x={195} y={398} label={L.typeFollowsValue} color={ACC} fontSize={16} h={30} />
      </motion.g>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.typeFollowsValue}</Lbl>
        <g data-dw-code="true">
          <Lbl x={195} y={512} size={16} fill="var(--stage-ink)"><tspan fill={VIOLET}>x</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN}>5</tspan></Lbl>
          <Lbl x={195} y={546} size={16} fill="var(--stage-ink)"><tspan fill={VIOLET}>x</tspan><tspan fill={INK2}> = </tspan><tspan fill={GREEN}>{PY_TYPES_SCENE_T5}</tspan></Lbl>
        </g>
        <Lbl x={195} y={580} size={16} fill={INK2}>{L.dynamicChip}</Lbl>
      </MCard>
    </motion.g>
  );
}
