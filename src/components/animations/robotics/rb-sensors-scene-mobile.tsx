"use client";

/* ============================================================
   Rb-sensors scene — MOBILE composition (D10, < 640 px).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width
   (≈ 366 px at 390 → scale ≈ 0.381), and the teaching panel is
   a real HTML card stacked UNDER the stage (the accepted D7
   rb-slam phone pattern).

   The hero is the corridor + rover (line art). ONE corridor
   view for every step: fitView over the module's CORRIDOR
   segments into the left box 640×396 at offset (16,120) — the
   top lane (y ≤ 120) belongs to the family chip(s) on every
   step. The right lane (672..944) is the contract's stage-side
   ZOOM card, phone-scale, one subject per step: the encoder
   wheel inset (s0/s1 — a 0.06 m wheel is ≈ 18 u on the
   corridor), the body-vs-world IMU triads (s2 — the 0.10 m
   arms are ≈ 30 u ≈ 11 px there, under the 12 px law), the
   camera/ultrasonic fields with the numbered beacon (s3 — the
   kit Landmark numeral is ≈ 9.5 u ≈ 3.6 px here, also under
   the law), and the seeded 20-shot noise scatter (s4). The
   zoom card is the sanctioned "wheel inset" pattern applied to
   every subject that is sub-legal at corridor scale; nothing
   else is drawn twice.

   Text law: in-SVG labels are ≥ 36 u (13.7 px rendered at the
   366 px stage of a 390 viewport, 12.6 px at 360, and exactly
   the 12 px floor at a 334 px stage); all prose lives in the
   HTML panel at 12–16 CSS px (hint 13, row labels 12 / values
   14, titles 16 — the rb-ik/rb-slam mobile pattern). Sensor
   NAMES ride panel swatches, not the corridor (the D7 move:
   at phone scale a 36 u name cannot fit a corridor lane).
   The steps are READ-ONLY (the stepper is app chrome): no
   interactive targets, so the 44 px tap law has no surface.

   Deterministic from stepT only. Every number comes from the
   pure sensors module (src/lib/sensors/sensors.ts) through
   fmtLen / fmtAngle / arDigits / numIn — U+2212 for any minus,
   Arabic-Indic digits in AR, never hand-typed digits; every
   trig-derived coordinate passes q2 (the hydration law).
   Module t-convention (w2 at merge, against the real module):
   poseAlong / encoderAt / imuAt ALL take SECONDS of the drive —
   T_STOP = (WALL_X − STOP_GAP − START.x)/V = 4 s imported from
   the parts' derived constants; the step clock's 0..1 fraction
   maps to tSec = frac · T_STOP everywhere.
   One importer: rb-sensors-scene.tsx (useNarrowViewport(640)):

     <MSensorsStage labels={L}>
       {step === 0 ? <MStepInsideOut labels={L} /> : null}
       {step === 1 ? <MStepEncoder labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepImu labels={L} stepT={stepT} /> : null}
       {step === 3 ? <MStepCamera labels={L} stepT={stepT} /> : null}
       {step === 4 ? <MStepLidar labels={L} stepT={stepT} /> : null}
     </MSensorsStage>
   ============================================================ */

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Aura, Chip, Check, Lbl, clamp01m, modTextSafe } from "../shared";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";
import {
  MobileRobotGlyph,
  Room,
  arDigits,
  fitView,
  fmtAngle,
  fmtLen,
  q2,
  type Bounds,
  type MobileRobotPose,
  type Segment,
  type WorldPt,
} from "./rb-kit";
import {
  CORRIDOR,
  OMEGA,
  START,
  TICKS,
  V,
  WALL_X,
  camSees,
  encoderAt,
  imuAt,
  lidarAt,
  noiseSamples,
  noiseStats,
  poseAlong,
  ultraAt,
} from "@/lib/sensors/sensors";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

/* ---------- palette (kit tokens only) ---------- */

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const INK3 = "var(--ink-3)";

/* ---------- the display boundary (R6 + U+2212) ----------
   Digits Arabic-Indic in AR, Latin in EN, any minus mapped to
   U+2212 (never an ASCII hyphen before a digit). */

const MINUS = "\u2212";
const numIn = (lang: "ar" | "en", s: string): string => {
  const v = s.replace("-", MINUS);
  return lang === "ar" ? arDigits(v) : v;
};

/* ---------- the one corridor view ---------- */

const STAGE_W = 960;
const STAGE_H = 540;

/* corridor bounds derived from the module's own segments (single source) */
function boundsOf(walls: ReadonlyArray<Segment>): Bounds {
  const xs = walls.flatMap((w) => [w.a.x, w.b.x]);
  const ys = walls.flatMap((w) => [w.a.y, w.b.y]);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

/* fitted into the left box below the family-chip lane (y ≤ 120);
   the right lane 672..944 is the zoom card — no hand-placed origin */
const BOX = { x: 16, y: 120 };
const VIEW = fitView(boundsOf(CORRIDOR), 640, 396, 20);

function MCorridor({ children }: { children: ReactNode }) {
  return <g transform={`translate(${BOX.x} ${BOX.y})`}>{children}</g>;
}

/* ---------- design constants the contract pins but the module
   need not export (reported to w2 at merge) ---------- */

const LANDMARK: WorldPt = { x: 1.85, y: 0.95 }; /* the camera's landmark */
const LANDMARK_ID = 1;
const ULTRA_MAX = 0.6; /* the cone's 0.60 m max reach (metres) */
const TRIAD_ARM = 0.1; /* the IMU triad arrows (metres) */
const CAM_FOV_DEG = 60; /* the camera wedge — the glyph's fov option */
const ULTRA_FOV_DEG = 20; /* the ultrasonic cone */
/* presentational draw-fan for the glyph's rays option (the desktop
   draws 17 rays over 240°; phone scale reads better tight) — the d
   readout is the module's lidarAt, NEVER these */
const LIDAR_FAN = { count: 11, fov: 70, range: 2.2 };
/* step 4's clock: the approach fills the first 45 % of the step, the
   rover holds the 0.40 m gap while the scatter dots pop (the parts
   module's APPROACH_END — one convention with the desktop) */
const APPROACH_END = 0.45;

/* ---------- the module's own truth (pure + seeded, once) ---------- */

const T_STOP_S = q2((WALL_X - 0.4 - START.x) / V); /* the module's T_STOP: 4 s */
const STOP_POSE = poseAlong(T_STOP_S); /* the 0.40 m-gap hold */
const D_TRUE = q2(WALL_X - STOP_POSE.x); /* the true gap (m) */
const GAP_M = lidarAt(STOP_POSE);
const SAMPLES = noiseSamples();
const STATS = noiseStats(SAMPLES);
/* the wander amplitude (deg), scanned off imuAt over one period —
   the module's own number, never hand-typed */
const IMU_AMP_DEG = (() => {
  let m = 0;
  for (let k = 0; k <= 40; k++) m = Math.max(m, Math.abs(imuAt(k / 40)));
  return q2((m * 180) / Math.PI);
})();

/* q2 every trig-derived world coordinate before the view (hydration law) */
const qw = (p: WorldPt): WorldPt => ({ x: q2(p.x), y: q2(p.y) });

/* ---------- mobile chrome (the rb-slam stacked pattern) ---------- */

/** animated steps read the 0–1 step clock; s0 is static */
interface MStepProps {
  labels: RbSensorsLabels;
  stepT?: number;
}

/** the stage SVG: desktop viewBox, phone render (≈ 0.381 at 390) */
function MStage({ ariaLabel, children }: { ariaLabel: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} className="block h-auto w-full" role="img" aria-label={ariaLabel}>
      {children}
    </svg>
  );
}

/** the stage backdrop: blank sheet + hairline frame */
function StageBg() {
  return (
    <g>
      <rect x={0} y={0} width={STAGE_W} height={STAGE_H} fill="var(--panel)" />
      <rect x={1.5} y={1.5} width={STAGE_W - 3} height={STAGE_H - 3} fill="none" stroke="var(--hairline)" strokeWidth={1.5} />
    </g>
  );
}

/** the teaching panel card, stacked under the stage (HTML, 12–16 px) */
function MPanel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, ...EASE }}
      className="px-3 pb-3"
    >
      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4">{children}</div>
    </motion.div>
  );
}

/** the step hint — body text at 13 px (Law 2 at phone width) */
function MHint({ text }: { text: string }) {
  return (
    <p dir="auto" className="mb-3 text-[13px] leading-relaxed text-[var(--ink-2)]">
      {text}
    </p>
  );
}

/** one readout row: 12 px label / 14 px value */
function MRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-[var(--hairline)] py-1.5 last:border-b-0">
      <span dir="auto" className="shrink-0 text-[12px] text-[var(--ink-3)]">
        {label}
      </span>
      <span dir="auto" className="font-mono text-[14px] font-bold" style={{ color: color ?? "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

/** a colour-keyed legend swatch (sensor names live in the panel lane) */
function MSwatch({ color, label }: { color: string; label: string }) {
  return (
    <span dir="auto" className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--ink-2)]">
      <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

/** a token pill in HTML (the Chip, for the panel lane) */
function MPill({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-3 py-1.5 text-[12.5px] font-medium"
      style={{ borderColor: color, color: modTextSafe(color) }}
    >
      {label}
    </span>
  );
}

/* ---------- shared corridor drawing ---------- */

/* a filled triangle at the tip of a screen-space direction (q2'd) */
function head(x: number, y: number, ang: number, color: string, s: number) {
  const b1 = ang - 2.65;
  const b2 = ang + 2.65;
  const p = `${q2(x)} ${q2(y)} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

/* the driven path so far: poseAlong samples — the drawn path IS the
   driven path (the s2 wander's curve comes from the module) */
function pathPts(frac: number): string {
  return Array.from({ length: 25 }, (_, i) => VIEW.toScreen(poseAlong((frac * i * T_STOP_S) / 24)))
    .map((s) => `${s.x},${s.y}`)
    .join(" ");
}

/* a body-axis triad on the corridor: 0.10 m arrows, x forward amber,
   y left green (the contract's colours). Body triad: solid arms +
   violet hub. World triad (faint): dashed arms, pinned at the start. */
function Triad({ pose, faint }: { pose: MobileRobotPose; faint?: boolean }) {
  const c = VIEW.toScreen({ x: pose.x, y: pose.y });
  const tx = VIEW.toScreen(qw({ x: pose.x + TRIAD_ARM * Math.cos(pose.th), y: pose.y + TRIAD_ARM * Math.sin(pose.th) }));
  const ty = VIEW.toScreen(
    qw({ x: pose.x + TRIAD_ARM * Math.cos(pose.th + Math.PI / 2), y: pose.y + TRIAD_ARM * Math.sin(pose.th + Math.PI / 2) })
  );
  return (
    <g opacity={faint ? 0.38 : 1}>
      <line x1={c.x} y1={c.y} x2={tx.x} y2={tx.y} stroke={AMBER} strokeWidth={3.5} strokeDasharray={faint ? "6 5" : undefined} strokeLinecap="round" />
      <line x1={c.x} y1={c.y} x2={ty.x} y2={ty.y} stroke={GREEN} strokeWidth={3.5} strokeDasharray={faint ? "6 5" : undefined} strokeLinecap="round" />
      {head(tx.x, tx.y, Math.atan2(tx.y - c.y, tx.x - c.x), AMBER, 11)}
      {head(ty.x, ty.y, Math.atan2(ty.y - c.y, ty.x - c.x), GREEN, 11)}
      {faint ? null : <circle cx={c.x} cy={c.y} r={4} fill={VIOLET} />}
    </g>
  );
}

/* the ultrasonic cone: ULTRA_FOV_DEG wide, filled green @ 0.14, drawn
   to the module's echo distance clamped at the 0.60 m max; the dashed
   rim shows the max reach only while a reading is live */
function Cone({ pose, d }: { pose: MobileRobotPose; d: number | null }) {
  const half = ((ULTRA_FOV_DEG / 2) * Math.PI) / 180;
  const r = Math.min(d ?? ULTRA_MAX, ULTRA_MAX);
  const apex = VIEW.toScreen({ x: pose.x, y: pose.y });
  const arc = Array.from({ length: 5 }, (_, i) => {
    const a = pose.th - half + (2 * half * i) / 4;
    return VIEW.toScreen(qw({ x: pose.x + r * Math.cos(a), y: pose.y + r * Math.sin(a) }));
  });
  const pts = [apex, ...arc].map((s) => `${s.x},${s.y}`).join(" ");
  const rim = Array.from({ length: 5 }, (_, i) => {
    const a = pose.th - half + (2 * half * i) / 4;
    return VIEW.toScreen(qw({ x: pose.x + ULTRA_MAX * Math.cos(a), y: pose.y + ULTRA_MAX * Math.sin(a) }));
  })
    .map((s) => `${s.x},${s.y}`)
    .join(" ");
  return (
    <g>
      <polygon points={pts} fill={GREEN} fillOpacity={0.14} stroke={GREEN} strokeOpacity={0.55} strokeWidth={1.5} />
      {d != null ? <polyline points={rim} fill="none" stroke={GREEN} strokeWidth={1.5} strokeDasharray="6 6" opacity={0.7} /> : null}
    </g>
  );
}

/* the phone-scale landmark beacon (the kit Landmark numeral is ≈ 9.5 u
   ≈ 3.6 px here — under the text law, so the corridor draws its own) */
function Beacon({ label }: { label: string }) {
  const s = VIEW.toScreen(LANDMARK);
  return (
    <g>
      <circle cx={s.x} cy={s.y} r={22} fill={AMBER} opacity={0.28} stroke={AMBER} strokeWidth={2.5} />
      <Lbl x={s.x} y={s.y + 0.5} size={36} weight={800} fill="var(--ink)">
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- the right-lane zoom card (one lane, four subjects) ---------- */

const CARD = { x: 672, y: 120, w: 272, h: 396 };
const CARD_CX = CARD.x + CARD.w / 2;

function MCard({ children }: { children: ReactNode }) {
  return (
    <g>
      <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </g>
  );
}

/* s0/s1 — the wheel inset: a 0.06 m wheel is ≈ 18 u on the corridor,
   so the ZOOM is the only lawful wheel; ticks rotate by the module's
   own revs (revs · 360° = ω·t) and the register is the module's count */
function MWheelCard({ lang, revs, ticks, title, unit }: { lang: "ar" | "en"; revs: number; ticks: number; title: string; unit: string }) {
  const cx = CARD_CX;
  const cy = 296;
  return (
    <MCard>
      <Lbl x={cx} y={158} size={36} weight={700}>
        {title}
      </Lbl>
      <circle cx={cx} cy={cy} r={80} fill="var(--panel)" stroke={ACC} strokeWidth={3} />
      <g transform={`rotate(${q2(revs * 360)} ${cx} ${cy})`}>
        {Array.from({ length: TICKS }, (_, k) => {
          const a = (2 * Math.PI * k) / TICKS;
          return (
            <line
              key={k}
              x1={q2(cx + 62 * Math.cos(a))}
              y1={q2(cy + 62 * Math.sin(a))}
              x2={q2(cx + 78 * Math.cos(a))}
              y2={q2(cy + 78 * Math.sin(a))}
              stroke={k === 0 ? AMBER : ACC}
              strokeWidth={k === 0 ? 6 : 4}
              strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle cx={cx} cy={cy} r={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={2} />
      <Lbl x={cx} y={438} size={44} weight={800} fill={ACC}>
        {numIn(lang, String(Math.max(0, Math.floor(ticks))))}
      </Lbl>
      <Lbl x={cx} y={478} size={36} fill="var(--ink-2)">
        {unit}
      </Lbl>
    </MCard>
  );
}

/* s2 — the triads zoom: world-fixed faint above, body-fixed below,
   rotated by the module's θ; the big readout is the same fmtAngle
   the panel row carries */
function MTriadCard({ lang, th, title }: { lang: "ar" | "en"; th: number; title: string }) {
  const arm = 64;
  const zoom = (cy: number, a: number, faint: boolean) => {
    const tx = { x: q2(CARD_CX + arm * Math.cos(a)), y: q2(cy - arm * Math.sin(a)) };
    const ty = { x: q2(CARD_CX + arm * Math.cos(a + Math.PI / 2)), y: q2(cy - arm * Math.sin(a + Math.PI / 2)) };
    return (
      <g opacity={faint ? 0.38 : 1}>
        <line x1={CARD_CX} y1={cy} x2={tx.x} y2={tx.y} stroke={AMBER} strokeWidth={4} strokeDasharray={faint ? "7 6" : undefined} strokeLinecap="round" />
        <line x1={CARD_CX} y1={cy} x2={ty.x} y2={ty.y} stroke={GREEN} strokeWidth={4} strokeDasharray={faint ? "7 6" : undefined} strokeLinecap="round" />
        {head(tx.x, tx.y, Math.atan2(tx.y - cy, tx.x - CARD_CX), AMBER, 13)}
        {head(ty.x, ty.y, Math.atan2(ty.y - cy, ty.x - CARD_CX), GREEN, 13)}
        {faint ? null : <circle cx={CARD_CX} cy={cy} r={5} fill={VIOLET} />}
      </g>
    );
  };
  return (
    <MCard>
      <Lbl x={CARD_CX} y={156} size={36} weight={700} fill={VIOLET}>
        {title}
      </Lbl>
      {zoom(248, 0, true)}
      {zoom(368, th, false)}
      <Lbl x={CARD_CX} y={466} size={40} weight={800} fill={VIOLET}>
        {fmtAngle(th, lang)}
      </Lbl>
    </MCard>
  );
}

/* s3 — the two "wide/cheap" fields at card scale: the 60° camera
   wedge and the 20° ultrasonic cone as mini sectors, the numbered
   beacon, and the detection box that arms while the module's
   camSees holds true */
function MCamCard({ lang, seen, title }: { lang: "ar" | "en"; seen: boolean; title: string }) {
  const sector = (cx: number, half: number, color: string) => {
    const r = 46;
    const cy = 244;
    const p1 = { x: q2(cx + r * Math.cos(-half)), y: q2(cy - r * Math.sin(-half)) };
    const p2 = { x: q2(cx + r * Math.cos(half)), y: q2(cy - r * Math.sin(half)) };
    return <polygon points={`${cx},${cy} ${p1.x},${p1.y} ${p2.x},${p2.y}`} fill={color} opacity={0.22} stroke={color} strokeOpacity={0.6} strokeWidth={1.5} />;
  };
  return (
    <MCard>
      <Lbl x={CARD_CX} y={158} size={36} weight={700} fill={AMBER}>
        {title}
      </Lbl>
      {sector(752, ((CAM_FOV_DEG / 2) * Math.PI) / 180, AMBER)}
      {sector(872, ((ULTRA_FOV_DEG / 2) * Math.PI) / 180, GREEN)}
      <Lbl x={752} y={322} size={36} fill="var(--ink-2)">
        {numIn(lang, `${CAM_FOV_DEG}°`)}
      </Lbl>
      <Lbl x={872} y={322} size={36} fill="var(--ink-2)">
        {numIn(lang, `${ULTRA_FOV_DEG}°`)}
      </Lbl>
      {seen ? <Aura x={CARD_CX} y={404} r={52} color={AMBER} pulse peak={0.55} /> : null}
      <rect
        x={CARD_CX - 58}
        y={346}
        width={116}
        height={116}
        rx={10}
        fill="none"
        stroke={seen ? AMBER : "var(--hairline)"}
        strokeWidth={3.5}
        strokeDasharray={seen ? "10 8" : "6 7"}
      />
      <circle cx={CARD_CX} cy={404} r={30} fill={AMBER} opacity={0.28} stroke={AMBER} strokeWidth={3} />
      <Lbl x={CARD_CX} y={404.5} size={40} weight={800} fill="var(--ink)">
        {numIn(lang, String(LANDMARK_ID))}
      </Lbl>
      {seen ? <Check x={CARD_CX + 74} y={330} size={34} color={GREEN} /> : null}
    </MCard>
  );
}

/* s4 — the noise scatter: the SAME stop distance measured 20× by the
   module (seeded), dots popping with the step clock over the true-gap
   line (dashed green) and the mean line (amber, once dots exist);
   the legend values ride fmtLen — never hand-typed. The words for
   these two lines live in the panel (36 u words cannot fit a 272 u
   card lane) — the colours key the two views together. */
function MScatterCard({ lang, dots, title, trials }: { lang: "ar" | "en"; dots: number; title: string; trials: string }) {
  const trueV = GAP_M ?? STATS.mean;
  const lo = Math.min(...SAMPLES, trueV) - 0.008;
  const hi = Math.max(...SAMPLES, trueV) + 0.008;
  const X0 = 700;
  const X1 = 916;
  const Y0 = 200;
  const Y1 = 400;
  const yOf = (v: number) => q2(Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0));
  const xOf = (k: number) => q2(X0 + (k / (SAMPLES.length - 1)) * (X1 - X0));
  return (
    <MCard>
      <Lbl x={CARD_CX} y={158} size={36} weight={700} fill={CYAN}>
        {title}
      </Lbl>
      <rect x={X0 - 8} y={Y0 - 8} width={X1 - X0 + 16} height={Y1 - Y0 + 16} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <line x1={X0} y1={yOf(trueV)} x2={X1} y2={yOf(trueV)} stroke={GREEN} strokeWidth={3} strokeDasharray="9 7" />
      {dots > 0 ? <line x1={X0} y1={yOf(STATS.mean)} x2={X1} y2={yOf(STATS.mean)} stroke={AMBER} strokeWidth={3} /> : null}
      {Array.from({ length: dots }, (_, k) => (
        <circle key={k} cx={xOf(k)} cy={yOf(SAMPLES[k])} r={7} fill={CYAN} opacity={0.9} />
      ))}
      <Lbl x={CARD_CX} y={428} size={36} fill="var(--ink-2)">
        {[numIn(lang, "1"), " .. ", numIn(lang, String(SAMPLES.length)), " ", trials]}
      </Lbl>
      <line x1={700} y1={462} x2={736} y2={462} stroke={GREEN} strokeWidth={3} strokeDasharray="9 7" />
      <Lbl x={830} y={463} size={36} fill={GREEN}>
        {fmtLen(trueV, lang)}
      </Lbl>
      {dots > 0 ? (
        <g>
          <line x1={700} y1={496} x2={736} y2={496} stroke={AMBER} strokeWidth={3} />
          <Lbl x={830} y={497} size={36} fill={AMBER}>
            {fmtLen(STATS.mean, lang)}
          </Lbl>
        </g>
      ) : null}
    </MCard>
  );
}

/* ---------- s0 — inside out: all five fields, two families ---------- */

export function MStepInsideOut({ labels: L }: { labels: RbSensorsLabels }) {
  const lang = L.lang;
  const pose = START;
  const rover = VIEW.toScreen({ x: pose.x, y: pose.y });
  const enc0 = encoderAt(0);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the two family chips own the top lane */}
        <Chip x={240} y={60} label={L.chipIn} color={ACC} fontSize={36} h={52} />
        <Chip x={720} y={60} label={L.chipOut} color={ACC} fontSize={36} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          {/* the four world/body fields at once, each colour-keyed to
              the panel legend (names live in the panel at phone scale) */}
          <Cone pose={pose} d={ultraAt(pose)} />
          <Triad pose={pose} faint />
          <MobileRobotGlyph pose={pose} view={VIEW} rays={{ walls: CORRIDOR, ...LIDAR_FAN }} fov={CAM_FOV_DEG} />
          <Triad pose={pose} />
          <Beacon label={numIn(lang, String(LANDMARK_ID))} />
          <Chip x={rover.x + 56} y={rover.y + 112} label={L.nameRover} color={ACC} fontSize={36} h={52} />
        </MCorridor>
        <MWheelCard lang={lang} revs={enc0.revs} ticks={enc0.ticks} title={L.wheelTitle} unit={L.ticksWord} />
      </MStage>
      <MPanel>
        <MHint text={L.s1Hint} />
        <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
          <MSwatch color={ACC} label={L.nameEnc} />
          <MSwatch color={VIOLET} label={L.nameImu} />
          <MSwatch color={CYAN} label={L.nameLidar} />
          <MSwatch color={GREEN} label={L.nameUltra} />
          <MSwatch color={AMBER} label={L.nameCam} />
        </div>
        <p dir="auto" className="mb-2 text-[12px] text-[var(--ink-3)]">
          {L.inNote}
        </p>
        <MPill label={L.chipAllFive} color={ACC} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- s1 — the encoder counts the drive ---------- */

export function MStepEncoder({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const tSec = t * T_STOP_S;
  const pose = poseAlong(tSec);
  const enc = encoderAt(tSec);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipIn} color={ACC} fontSize={36} h={52} />
        <MCorridor>
          {/* the wall ahead stays faint context (the desktop's 0.45) —
              the wheel is the subject */}
          <g opacity={0.45}>
            <Room walls={CORRIDOR} view={VIEW} />
          </g>
          <polyline points={pathPts(t)} fill="none" stroke={ACC} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" opacity={0.35} />
          <MobileRobotGlyph pose={pose} view={VIEW} />
        </MCorridor>
        <MWheelCard lang={lang} revs={enc.revs} ticks={enc.ticks} title={L.wheelTitle} unit={L.ticksWord} />
      </MStage>
      <MPanel>
        <MHint text={L.s2Hint} />
        <p dir="ltr" className="mb-1 font-mono text-[12.5px] tracking-tight text-[var(--ink-3)]">
          {`${L.encFormula} · v = ${numIn(lang, V.toFixed(2))} m/s · ω = ${numIn(lang, OMEGA.toFixed(2))} rad/s`}
        </p>
        <MRow label={L.encSWord} value={fmtLen(enc.s, lang)} color={ACC} />
        <MRow label={L.ticksWord} value={numIn(lang, String(Math.max(0, Math.floor(enc.ticks))))} color={ACC} />
        <MRow label={L.revsWord} value={numIn(lang, enc.revs.toFixed(2))} color={ACC} />
        <MRow label={L.encVWord} value={numIn(lang, V.toFixed(2))} color={ACC} />
        <div className="mt-2">
          <MPill label={L.encNote} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s2 — the IMU and the gentle wander ---------- */

export function MStepImu({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const tSec = t * T_STOP_S;
  const pose = poseAlong(tSec);
  const th = imuAt(tSec);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipIn} color={ACC} fontSize={36} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          {/* the drawn path IS the slight curve the wander produces — a
              straight line with a rotating triad would be false geometry */}
          <polyline points={pathPts(t)} fill="none" stroke="var(--ink-3)" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" opacity={0.7} />
          {/* the world triad stays fixed at the start; the body triad rides */}
          <Triad pose={START} faint />
          <MobileRobotGlyph pose={pose} view={VIEW} />
          <Triad pose={pose} />
        </MCorridor>
        <MTriadCard lang={lang} th={th} title={L.nameImu} />
      </MStage>
      <MPanel>
        <MHint text={L.s3Hint} />
        <div className="mb-1 flex flex-wrap gap-x-4 gap-y-1">
          <MSwatch color={VIOLET} label={L.frameBody} />
          <MSwatch color={INK3} label={L.frameWorld} />
        </div>
        <MRow label={L.thetaWord} value={fmtAngle(th, lang)} color={VIOLET} />
        <MRow label={L.thetaRange} value={`± ${numIn(lang, IMU_AMP_DEG.toFixed(0))}°`} color={VIOLET} />
        <div className="mt-2">
          <MPill label={L.imuNote} color={VIOLET} />
        </div>
      </MPanel>
    </motion.div>
  );
}

/* ---------- s3 — the wide cheap pair: camera + ultrasonic ---------- */

export function MStepCamera({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const pose = poseAlong(Math.min(t * T_STOP_S, T_STOP_S));
  const seen = camSees(pose);
  const ultra = ultraAt(pose);
  const lm = VIEW.toScreen(LANDMARK);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipOut} color={ACC} fontSize={36} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          <Cone pose={pose} d={ultra} />
          <MobileRobotGlyph pose={pose} view={VIEW} fov={CAM_FOV_DEG} />
          {seen ? <Aura x={lm.x} y={lm.y} r={40} color={AMBER} pulse peak={0.5} /> : null}
          <Beacon label={numIn(lang, String(LANDMARK_ID))} />
        </MCorridor>
        <MCamCard lang={lang} seen={seen} title={L.nameCam} />
      </MStage>
      <MPanel>
        <MHint text={L.s4Hint} />
        <div className="mb-1 flex flex-wrap gap-x-4 gap-y-1">
          <MSwatch color={AMBER} label={L.nameCam} />
          <MSwatch color={GREEN} label={L.nameUltra} />
        </div>
        <MRow label={L.camCount} value={numIn(lang, seen ? "1" : "0")} color={AMBER} />
        <MRow label={L.ultraRead} value={ultra != null ? fmtLen(ultra, lang) : L.noEcho} color={GREEN} />
        <p dir="auto" className="mb-2 text-[12px] text-[var(--ink-3)]">
          {`${L.ultraCoarse} · ${L.camFov} ${numIn(lang, `${CAM_FOV_DEG}°`)}`}
        </p>
        <MPill label={L.camNote} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- s4 — lidar stops at the wall, then the noise ---------- */

export function MStepLidar({ labels: L, stepT }: MStepProps) {
  const lang = L.lang;
  const t = clamp01m(stepT ?? 0);
  const approach = clamp01m(t / APPROACH_END);
  const scatter = clamp01m((t - APPROACH_END) / (1 - APPROACH_END));
  const pose = poseAlong(Math.min(approach * T_STOP_S, T_STOP_S));
  const d = lidarAt(pose);
  const dots = Math.ceil(scatter * SAMPLES.length);
  const stopped = approach >= 1;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Chip x={480} y={60} label={L.chipOut} color={ACC} fontSize={36} h={52} />
        <MCorridor>
          <Room walls={CORRIDOR} view={VIEW} />
          <MobileRobotGlyph pose={pose} view={VIEW} rays={{ walls: CORRIDOR, ...LIDAR_FAN }} />
        </MCorridor>
        <MScatterCard lang={lang} dots={dots} title={L.nameLidar} trials={L.trialWord} />
      </MStage>
      <MPanel>
        <MHint text={L.s5Hint} />
        <MRow label={L.dWord} value={d != null ? `${numIn(lang, d.toFixed(2))} ${L.mUnit}` : "—"} color={CYAN} />
        <MRow label={L.trueLine} value={fmtLen(D_TRUE, lang)} color={GREEN} />
        <MRow label={L.meanLine} value={dots > 0 ? fmtLen(STATS.mean, lang) : "—"} color={AMBER} />
        <MRow
          label={L.noiseMean}
          value={dots > 0 ? `${fmtLen(STATS.mean, lang)} ± ${fmtLen(STATS.std, lang)}` : "—"}
          color={AMBER}
        />
        {stopped ? (
          <div className="mt-2">
            <MPill label={`${L.stopWord} ${fmtLen(D_TRUE, lang)}`} color={AMBER} />
          </div>
        ) : null}
        <div className="mt-2">
          <MPill label={L.oneReadChip} color={ACC} />
        </div>
        <p dir="auto" className="mt-2 text-[12px] text-[var(--ink-3)]">
          {L.noiseNote}
        </p>
      </MPanel>
    </motion.div>
  );
}

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-sensors scene: 16 px title header + DWG tag,
 *  then the active M-step (stage SVG over teaching panel). */
export function MSensorsStage({ labels: L, children }: { labels: RbSensorsLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-06 · SENSOR SUITE</span>
      </header>
      {children}
    </section>
  );
}
