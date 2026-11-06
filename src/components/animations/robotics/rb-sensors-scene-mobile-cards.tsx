"use client";

/* split from rb-sensors-scene-mobile.tsx (file-size ratchet) — verbatim move, no behavior change */

import { Aura, Check, Lbl } from "../shared";
import { useSvgWrap } from "../scene-text";
import type { ReactNode } from "react";
import { fmtAngle, fmtLen, q2, ZoomWheel } from "./rb-kit";
import { TICKS } from "@/lib/sensors/sensors";
import {
  ACC,
  AMBER,
  CYAN,
  GREEN,
  GAP_M,
  LANDMARK_ID,
  CAM_FOV_DEG,
  SAMPLES,
  STATS,
  ULTRA_FOV_DEG,
  VIOLET,
  numIn,
} from "./rb-sensors-scene-mobile-chrome";
import { head } from "./rb-sensors-scene-mobile-corridor";

/* ---------- the right-lane zoom card (one lane, four subjects) ---------- */

const CARD = { x: 672, y: 120, w: 272, h: 396 };
const CARD_CX = CARD.x + CARD.w / 2;

function MCard({ children }: { children: ReactNode }) {
  return (
    <g data-dw-mcard>
      <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </g>
  );
}

/* the card title, WORD-WRAPPED into the card by the shared text system
   (ORDERS 22:28 item 1: «the encoder wheel» stuck out both sides and the
   svg edge cut the trailing l — layout, never a font shrink: the 38 u
   size stays, it is the 12.2 css px floor holder at 360). 16 u side pad
   = >= 4 css px air at the 0.32–0.375 render scale; every title's box
   clears the card top by >= 4 css px too (the AR marks of «المُشفِّر»
   rode the edge at the old y). One line at y; wrapped titles at
   yWrap[0]/yWrap[1] (the wheel card's zoom wheel moved down to cy=310
   so the second line keeps ink air to the rim). */
const TITLE_SIZE = 38;
const TITLE_BUDGET = CARD.w - 32;

function MCardTitle({
  title,
  y,
  yWrap = [y, y + 44],
  fill,
  weight = 700,
}: {
  title: string;
  y: number;
  yWrap?: [number, number];
  fill?: string;
  weight?: number;
}) {
  const { rows, measureEl } = useSvgWrap(title, TITLE_BUDGET, TITLE_SIZE, weight, "wrap");
  const two = rows != null && rows.length > 1;
  return (
    <g data-dw-mcard-title>
      {measureEl}
      {two ? (
        <>
          <Lbl x={CARD_CX} y={yWrap[0]} size={TITLE_SIZE} weight={weight} fill={fill}>
            {rows![0]}
          </Lbl>
          <Lbl x={CARD_CX} y={yWrap[1]} size={TITLE_SIZE} weight={weight} fill={fill}>
            {rows!.slice(1).join(" ")}
          </Lbl>
        </>
      ) : (
        <Lbl x={CARD_CX} y={y} size={TITLE_SIZE} weight={weight} fill={fill}>
          {title}
        </Lbl>
      )}
    </g>
  );
}

/* s0/s1 — the wheel inset: a 0.06 m wheel is ≈ 18 u on the corridor,
   so the ZOOM is the only lawful wheel; ticks rotate by the module's
   own revs (revs · 360° = ω·t) and the register is the module's count */
export function MWheelCard({ lang, revs, ticks, title, unit }: { lang: "ar" | "en"; revs: number; ticks: number; title: string; unit: string }) {
  const cx = CARD_CX;
  /* cy 310 -> 322 + r 80 -> 76: the ticks' painted tips (round caps,
     the sw=6 index tick worst at cy-77.1) must clear the wrapped
     title's second line below (box bottom 235.3) AND the rim/ticks
     must clear the tick count's box above (top 404.1) — 322/76 is the
     only seat that satisfies both (the born-RED «wheel»/tick rows) */
  const cy = 322;
  return (
    <MCard>
      {/* the wrap pitch 40 -> 52 (yWrap [162,214]): the two 38 u lines'
          em boxes overlapped 11 u at pitch 40 (the born-RED
          «the encoder»/«wheel» rows) — 52 u seats line 2 clear; the
          wheel rim moves 310 -> 318 so the rim + spokes keep >= 2.7 u
          off line 2's box */}
      <MCardTitle title={title} y={180} yWrap={[162, 214]} />
      {/* the wheel drawing itself is kit-owned per LAW §8 (was inline ticks) */}
      <ZoomWheel cx={cx} cy={cy} r={76} angleDeg={revs * 360} />
      <Lbl x={cx} y={438} size={44} weight={800} fill={ACC}>
        {numIn(lang, String(Math.max(0, Math.floor(ticks))))}
      </Lbl>
      {/* the unit drops 478 -> 492: at pitch 40 the count's 56.8 u box
          and the unit's 51 u box overlapped 12.9 u (the born-RED
          «0»/«ticks» + «٠»/«نقرة» rows); 492 seats them disjoint */}
      <Lbl x={cx} y={492} size={38} fill="var(--ink-2)">
        {unit}
      </Lbl>
    </MCard>
  );
}

/* s2 — the triads zoom: world-fixed faint above, body-fixed below,
   rotated by the module's θ; the big readout is the same fmtAngle
   the panel row carries */
export function MTriadCard({ lang, th, title }: { lang: "ar" | "en"; th: number; title: string }) {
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
      <MCardTitle title={title} y={166} fill={VIOLET} />
      {/* both triads drop 12 u (248/368 -> 260/380, the 120 u pitch
          kept): the faint triad's up-arm tip reached y=184, 3.3 u into
          the title's box (the born-RED s3 «IMU» rows) — at 260 the
          tip is 196, ~5 u clear; the readout at 466 keeps its air */}
      {zoom(260, 0, true)}
      {zoom(380, th, false)}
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
export function MCamCard({ lang, seen, title }: { lang: "ar" | "en"; seen: boolean; title: string }) {
  const sector = (cx: number, half: number, color: string) => {
    const r = 46;
    const cy = 244;
    const p1 = { x: q2(cx + r * Math.cos(-half)), y: q2(cy - r * Math.sin(-half)) };
    const p2 = { x: q2(cx + r * Math.cos(half)), y: q2(cy - r * Math.sin(half)) };
    return <polygon points={`${cx},${cy} ${p1.x},${p1.y} ${p2.x},${p2.y}`} fill={color} opacity={0.22} stroke={color} strokeOpacity={0.6} strokeWidth={1.5} />;
  };
  return (
    <MCard>
      <MCardTitle title={title} y={166} fill={AMBER} />
      {sector(752, ((CAM_FOV_DEG / 2) * Math.PI) / 180, AMBER)}
      {sector(872, ((ULTRA_FOV_DEG / 2) * Math.PI) / 180, GREEN)}
      <Lbl x={752} y={322} size={44} fill="var(--ink-2)">
        {numIn(lang, `${CAM_FOV_DEG}°`)}
      </Lbl>
      <Lbl x={872} y={322} size={44} fill="var(--ink-2)">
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
      {/* the seen-badge rides the card's top-right corner — the old
          spot (CARD_CX+74, 330) sat ON the ٦٠° FOV label (the Director's
          08:03 defect 1: only a stray ° showed beside the check) */}
      {seen ? <Check x={CARD_CX + 112} y={158} size={34} color={GREEN} /> : null}
    </MCard>
  );
}

/* s4 — the noise scatter: the SAME stop distance measured 20× by the
   module (seeded), dots popping with the step clock over the true-gap
   line (dashed green) and the mean line (amber, once dots exist);
   the legend values ride fmtLen — never hand-typed. The words for
   these two lines live in the panel (36 u words cannot fit a 272 u
   card lane) — the colours key the two views together. */
export function MScatterCard({ lang, dots, title }: { lang: "ar" | "en"; dots: number; title: string }) {
  const trueV = GAP_M ?? STATS.mean;
  const lo = Math.min(...SAMPLES, trueV) - 0.008;
  const hi = Math.max(...SAMPLES, trueV) + 0.008;
  const X0 = 700;
  const X1 = 916;
  const Y0 = 200;
  const Y1 = 380; /* P1: was 400 — the 3-row legend block needs the card's
     lower band; the plot gives back 20 u so the two legend rows pitch
     56 u apart (36 u em boxes are ~51 u tall: the old 428/462/496 rows
     overlapped pairwise — the vt a=«١ .. ٢٠ محاولة» b=«٤٠ سم» 22 % find) */
  const yOf = (v: number) => q2(Y1 - ((v - lo) / (hi - lo)) * (Y1 - Y0));
  const xOf = (k: number) => q2(X0 + (k / (SAMPLES.length - 1)) * (X1 - X0));
  return (
    <MCard>
      <MCardTitle title={title} y={166} fill={CYAN} />
      <rect x={X0 - 8} y={Y0 - 8} width={X1 - X0 + 16} height={Y1 - Y0 + 16} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <line x1={X0} y1={yOf(trueV)} x2={X1} y2={yOf(trueV)} stroke={GREEN} strokeWidth={3} strokeDasharray="9 7" />
      {dots > 0 ? <line x1={X0} y1={yOf(STATS.mean)} x2={X1} y2={yOf(STATS.mean)} stroke={AMBER} strokeWidth={3} /> : null}
      {Array.from({ length: dots }, (_, k) => (
        <circle key={k} cx={xOf(k)} cy={yOf(SAMPLES[k])} r={7} fill={CYAN} opacity={0.9} />
      ))}
      {/* the trials summary moved to the panel (an MRow below) — the two
          legend rows pitch 56 u: every text bbox disjoint (the P1 fix) */}
      <line x1={700} y1={423} x2={736} y2={423} stroke={GREEN} strokeWidth={3} strokeDasharray="9 7" />
      <Lbl x={830} y={424} size={44} fill={GREEN}>
        {fmtLen(trueV, lang)}
      </Lbl>
      {dots > 0 ? (
        <g>
          <line x1={700} y1={479} x2={736} y2={479} stroke={AMBER} strokeWidth={3} />
          <Lbl x={830} y={480} size={44} fill={AMBER}>
            {fmtLen(STATS.mean, lang)}
          </Lbl>
        </g>
      ) : null}
    </MCard>
  );
}
