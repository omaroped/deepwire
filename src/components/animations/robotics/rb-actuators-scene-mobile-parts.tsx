"use client";

/* ============================================================
   Rb-actuators MOBILE PARTS (FL63-r9, w5c) — the shared furniture
   and the compact cutaways of the phone composition, RE-AUTHORED
   at the accepted rb-fsm / rb-see-think-act phone pattern: the
   stage keeps the desktop 960×540 viewBox rendered full-width
   (≈ 358 css px at 390 → scale ≈ 0.373; ≈ 310 at 360 → 0.323), so
   every in-svg text is authored ≥ 40 u — ≥ 12.9 px rendered at
   360 / 14.9 px at 390, the 12 px floor held with margin (L13:
   authored AT the stage, never a scaled desktop drawing). The
   teaching prose (hint, name row, readout, scope + magnifier
   captions, sync notes) is HTML in the shared MPanel (docks into
   the narration card — on the first view, never inside the stage
   band); the DWG tag rides the panel head (MCapHead — the
   accepted FCapHead pattern). Angles still come from the signals
   module via the scene's clock math; coordinates pass pol/q2.
   One importer: rb-actuators-scene-mobile.tsx.
   ============================================================ */

import type { ReactNode } from "react";
import { Lbl } from "../shared";
import { q2 } from "./rb-kit";
import { ACC, AMBER, CYAN, GREEN, INK3, VIOLET, pol } from "./rb-actuators-scene-math";
import { Leader } from "./rb-actuators-scene-parts";

/* the phone stage's in-svg text floor: 40 u at the 960×540
   full-width render (0.323 scale @360) = 12.9 px — never lower */
export const MFONT = 40;

/* ---------- the teaching panel's head row ----------
   Title + DWG tag (15 px / 12 px): the caption-card chrome the
   stage band no longer carries — the svg owns the band, the
   panel owns the head (the accepted rb-fsm FCapHead pattern). */
export function MCapHead({ title }: { title: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-05 · MOTORS</span>
    </div>
  );
}

/* one muted teaching line: optional bold title + 12.5 px body */
export function MNote({ title, body, color }: { title?: string; body: string | string[]; color?: string }) {
  const lines = Array.isArray(body) ? body : [body];
  return (
    <div className="mt-1 border-t border-[var(--hairline)] pt-1.5">
      {title ? (
        <span dir="auto" className="me-2 text-[12.5px] font-bold" style={{ color: color ?? "var(--ink)" }}>
          {title}
        </span>
      ) : null}
      {lines.map((l, i) => (
        <span key={i} dir="auto" className="text-[12.5px] leading-relaxed text-[var(--ink-2)]">
          {l}{" "}
        </span>
      ))}
    </div>
  );
}

/* ---------- the full-width signal scope (pure vector) ----------
   The desktop ScopeTrace's title Lbl is authored 14 u (4.5 px
   rendered here) — under the phone floor, so the MOBILE scope
   carries NO in-svg text: the trace title is an MSwatch in the
   teaching panel (colour-keyed, 12.5 px). Same box grammar:
   binary waveform polyline inside a hairline card, optional
   clock cursor, optional honest highlight band. */
export const MSCOPE = { x: 430, y: 420, w: 500, h: 75, pad: 12 };

export function MScopeM({ samples, color, cursor, bandW }: {
  samples: ReadonlyArray<number>; color: string; cursor?: number; bandW?: number;
}) {
  const { x, y, w, h, pad } = MSCOPE;
  const x0 = x + pad;
  const span = w - 2 * pad;
  const yHi = q2(y + 13);
  const yLo = q2(y + h - 13);
  const yMid = q2((yHi + yLo) / 2);
  const pts = samples
    .map((v, i) => `${q2(x0 + (i / (samples.length - 1)) * span)},${v ? yHi : yLo}`)
    .join(" ");
  return (
    <g>
      {bandW !== undefined && (
        <rect x={x0} y={yHi - 8} width={q2(bandW)} height={q2(yLo - yHi + 16)} rx={3} fill={AMBER} opacity={0.16} />
      )}
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
      <line x1={q2(x0)} y1={yMid} x2={q2(x0 + span)} y2={yMid} stroke={INK3} strokeWidth={1} strokeDasharray="3 5" opacity={0.55} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" opacity={0.95} />
      {cursor !== undefined && (
        <line
          x1={q2(x0 + cursor * span)} y1={y + 5} x2={q2(x0 + cursor * span)} y2={y + h - 5}
          stroke={ACC} strokeWidth={1.6} strokeDasharray="4 3"
        />
      )}
    </g>
  );
}

/* a cutaway callout: 40 u label with a dashed leader into the
   glyph at (tx, ty) — the label stays in its open lane, the
   leader may enter the drawing (label bboxes never cross) */
export function MCutLabelM({ x, y, color, label, tx, ty }: {
  x: number; y: number; color: string; label: string; tx: number; ty: number;
}) {
  /* the leader leaves 44 u beyond the label centre — the 40 u Arabic
     bbox (diacritics included) reaches ~35 u, so the stroke never
     enters its own label's box (the rb-label-crossing law's class A) */
  return (
    <g>
      <Leader x1={x} y1={q2(y + (ty > y ? 44 : -44))} x2={tx} y2={ty} />
      <Lbl x={x} y={y} size={MFONT} weight={700} fill={color}>{label}</Lbl>
    </g>
  );
}

/** an opaque backing chip under an on-drawing mark: strokes pass under
 *  it, the 40 u mark reads crisply (the BlueprintFrame title-block trick;
 *  the rb-label-crossing law's occlusion truth honours it) */
function MarkPlate({ cx, cy, w = 40, h = 52 }: { cx: number; cy: number; w?: number; h?: number }) {
  return <rect x={q2(cx - w / 2)} y={q2(cy - h / 2)} width={w} height={h} rx={6} fill="var(--card)" />;
}

/* ---------- compact cutaways — the desktop icons' anatomy
   (case · stator · rotor · shaft) re-authored AT the 960×540
   stage with 40 u N/S marks; the gears suggest teeth with
   dashed strokes. Same anatomy as the desktop parts, phone
   scale — no scaled desktop drawing (L13). ---------- */

export function MCutDc({ deg, nMark, sMark }: { deg: number; nMark: string; sMark: string }) {
  const cx = 210, cy = 290, r = 120, rb = q2(r * 0.82);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      {[180, 0].map((a) => {
        const [x0, y0] = pol(cx, cy, rb, a - 38);
        const [x1, y1] = pol(cx, cy, rb, a + 38);
        return (
          <path key={a} d={`M ${x0} ${y0} A ${rb} ${rb} 0 0 0 ${x1} ${y1}`}
            fill="none" stroke={VIOLET} strokeWidth={22} opacity={0.4} strokeLinecap="round" />
        );
      })}
      {/* the N/S marks name the STATIC stator bands — floated OUTSIDE the
          case at 182 u, ±30° elevation, angularly aligned with their
          bands: the 22 u band stroke's corridor reaches ~29 u around
          every sample at phone scale (the law's strokeWidth-half grace
          is screen-px), so the marks live where NO sample's grace box
          can reach them (measured: ≥ 3 px clear at 360) */}
      <Lbl x={pol(cx, cy, 182, 150)[0]} y={pol(cx, cy, 182, 150)[1] + 0.5} size={MFONT} weight={800} fill="var(--ink)">
        {nMark}
      </Lbl>
      <Lbl x={pol(cx, cy, 182, 30)[0]} y={pol(cx, cy, 182, 30)[1] + 0.5} size={MFONT} weight={800} fill="var(--ink)">
        {sMark}
      </Lbl>
      <circle cx={cx} cy={cy} r={42} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <g transform={`rotate(18 ${cx} ${cy})`}>
          <rect x={cx - 33} y={cy - 23} width={66} height={46} rx={9} fill="var(--panel)" stroke={CYAN} strokeWidth={2} />
          {[-21, -12.6, -4.2, 4.2, 12.6, 21].map((dx) => (
            <line key={dx} x1={q2(cx + dx)} y1={cy - 15} x2={q2(cx + dx)} y2={cy + 15}
              stroke={CYAN} strokeWidth={1.6} opacity={0.75} />
          ))}
        </g>
      </g>
      <rect x={cx - 13} y={cy - 98} width={26} height={12} rx={3} fill="var(--ink-2)" />
      <rect x={cx - 13} y={cy + 86} width={26} height={12} rx={3} fill="var(--ink-2)" />
      <line x1={cx} y1={cy - 98} x2={cx} y2={cy - r - 3} stroke={INK3} strokeWidth={1.5} />
      <line x1={cx} y1={cy + 98} x2={cx} y2={cy + r + 3} stroke={INK3} strokeWidth={1.5} />
      <circle cx={cx} cy={cy - r - 3} r={3} fill={AMBER} /><circle cx={cx} cy={cy + r + 3} r={3} fill={AMBER} />
      <circle cx={cx} cy={cy} r={16} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} stroke="var(--ink-3)" strokeWidth={1.5} />
      <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 8} stroke="var(--ink-3)" strokeWidth={1.5} />
    </g>
  );
}

export function MCutServo({ wiperDeg }: { wiperDeg: number }) {
  const cx = 220, cy = 273, potX = 100, potY = 335;
  const wiper = pol(potX, potY, 23, wiperDeg);
  return (
    <g>
      <rect x={80} y={185} width={280} height={176} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      <rect x={96} y={228} width={58} height={60} rx={6} fill="var(--panel)" stroke={INK3} strokeWidth={1.5} />
      <line x1={103} y1={252} x2={147} y2={252} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      <line x1={103} y1={266} x2={147} y2={266} stroke={INK3} strokeWidth={1.2} opacity={0.7} />
      {[[cx - 80, cy, 11], [cx - 45, cy, 27], [cx + 2, cy, 15]].map(([gx, gy, gr], i) => (
        <g key={i}>
          <circle cx={gx} cy={gy} r={gr} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.7} strokeDasharray="2.4 2.4" />
          <circle cx={gx} cy={gy} r={3} fill={VIOLET} />
        </g>
      ))}
      <path d={`M ${potX + 23} ${potY} A 23 23 0 0 0 ${potX - 23} ${potY}`} fill="none" stroke={INK3} strokeWidth={1.5} />
      <line x1={potX} y1={potY} x2={wiper[0]} y2={wiper[1]} stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={potX} cy={potY} r={3} fill={VIOLET} />
      <line x1={cx + 80} y1={cy} x2={cx + 170} y2={cy} stroke="var(--ink-2)" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
}

export function MCutStepper({ deg, nMark, sMark }: { deg: number; nMark: string; sMark: string }) {
  const cx = 210, cy = 290;
  const toothArc = (base: number) => (
    <path
      d={`M ${pol(cx, cy, 100, base - 34)[0]} ${pol(cx, cy, 100, base - 34)[1]} ` +
        `A 100 100 0 0 0 ${pol(cx, cy, 100, base + 34)[0]} ${pol(cx, cy, 100, base + 34)[1]}`}
      fill="none" stroke={GREEN} strokeWidth={18} strokeDasharray="3 3" opacity={0.5} strokeLinecap="round"
    />
  );
  return (
    <g>
      <circle cx={cx} cy={cy} r={125} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
      {toothArc(90)}
      {toothArc(270)}
      <circle cx={cx} cy={cy} r={86} fill="none" stroke={INK3} strokeWidth={1} strokeDasharray="4 6" opacity={0.5} />
      <g transform={`rotate(${q2(-deg)} ${cx} ${cy})`}>
        <path d={`M ${cx} ${q2(cy - 74)} A 74 74 0 0 0 ${cx} ${q2(cy + 74)}`} fill={VIOLET} opacity={0.4} />
        <path d={`M ${cx} ${q2(cy + 74)} A 74 74 0 0 0 ${cx} ${q2(cy - 74)}`} fill={CYAN} opacity={0.4} />
        <circle cx={cx} cy={cy} r={74} fill="none" stroke="var(--ink-2)" strokeWidth={1.6} />
        <MarkPlate cx={pol(cx, cy, 44, 180)[0]} cy={pol(cx, cy, 44, 180)[1]} />
        <Lbl x={pol(cx, cy, 44, 180)[0]} y={pol(cx, cy, 44, 180)[1] + 0.5} size={MFONT} weight={800} fill="var(--ink)">
          {nMark}
        </Lbl>
        <MarkPlate cx={pol(cx, cy, 44, 0)[0]} cy={pol(cx, cy, 44, 0)[1]} />
        <Lbl x={pol(cx, cy, 44, 0)[0]} y={pol(cx, cy, 44, 0)[1] + 0.5} size={MFONT} weight={800} fill="var(--ink)">
          {sMark}
        </Lbl>
      </g>
      <circle cx={cx} cy={cy} r={15} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.8} />
      <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} stroke="var(--ink-3)" strokeWidth={1.3} />
      <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} stroke="var(--ink-3)" strokeWidth={1.3} />
    </g>
  );
}
