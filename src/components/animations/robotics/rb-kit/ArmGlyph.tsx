"use client";

/* ============================================================
   RB-KIT ArmGlyph — the ONE arm for FK, IK, frames, actuators,
   safety and see-think-act (Director §4.2).
   API is driven by JOINT ANGLES ONLY: <ArmGlyph q links ... />.
   A scene picks the view (scale + origin) and nothing else —
   no scene may hand-place joint coordinates again.

   Visual law (§4.2): capsule links (width ≈ 14 % of the link,
   darker outline + light inner highlight stripe), revolute
   joints as circle + hub + rotation tick with the joint NUMBER
   in a badge NEXT TO the joint, a trapezoid pedestal on a
   hatched ground line, a two-finger parallel gripper with one
   open/close param, and optional ghost layers: the dashed
   reachable-workspace annulus, per-joint angle arcs labelled
   in ° (drawn from the PREVIOUS link's direction), and x,y
   triads at the base and at the tool.

   Screen conversion: y flips at makeView (R4). A world angle θ
   (CCW, y-up) is -θ° in SVG terms; every polar point goes
   through pol() so the flip lives in ONE helper.
   ============================================================ */

import React from "react";
import { clampQ1, fk, reachAnnulus } from "./fk";
import { fmtAngle, makeView, q2, arDigits, type View } from "./units";

export interface ArmGlyphProps {
  /** relative joint angles, rad (R4) */
  q: readonly number[];
  /** link lengths, metres */
  links: readonly number[];
  gripper?: "open" | "closed";
  show?: { arcs?: boolean; workspace?: boolean; frames?: boolean; axisLabels?: boolean };
  /** joint number badges (fixed 10.5 u type). Off for the phone
     compositions: at the 0.352 mobile scale 10.5 u renders 3.7 px —
     an invisible smudge and a textsize violation. */
  badges?: boolean;
  /** screen-space scene strokes the badges must also keep clear of (e.g.
   *  a reach-ring polyline drawn by the host scene); half-ink 1 u each. */
  avoid?: ReadonlyArray<{ a: { x: number; y: number }; b: { x: number; y: number } }>;
  view?: View;
  /** L6 (Director 14:05): REQUIRED, no default — a silently-"ar" default
   *  rendered Arabic-Indic digits on EN pages. tsc now catches every caller. */
  lang: "ar" | "en";
}

const INK = "var(--ink)";
const BODY = "var(--mod-robotics)";
const BODY_SOFT = "var(--mod-robotics-text)";
const CARD = "var(--card)";
const HAIR = "var(--hairline)";
const PANEL = "var(--panel)";

/** polar point around (cx,cy) — the y-flip lives here only */
function pol(cx: number, cy: number, r: number, aWorld: number) {
  return { x: q2(cx + r * Math.cos(aWorld)), y: q2(cy - r * Math.sin(aWorld)) };
}

/** SVG arc path from world angle a0 to a1 (CCW positive) */
function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const p0 = pol(cx, cy, r, a0);
  const p1 = pol(cx, cy, r, a1);
  const sweep = a1 > a0 ? 0 : 1; /* screen sweep inverts with y */
  return `M ${p0.x} ${p0.y} A ${r} ${r} 0 0 ${sweep} ${p1.x} ${p1.y}`;
}

/* LABELX: the joint digit must not sit on a stroke. The digit rides a
   RECTANGLE (half-w 6, half-h 9.5 at 16 u) — a diagonal link passes at
   the CORNER, so the model is exact segment-vs-rect distance (Liang-
   Barsky overlap, else endpoints + corners), not a circle approx.
   Clearance = distance − the stroke's half ink; the probe flags at
   half-ink − 0.75 (BAND_GRACE), so keeping needs ≥ 1.75. */
type BadgeSeg = { a: { x: number; y: number }; b: { x: number; y: number }; hw: number };
type BadgeCirc = { c: { x: number; y: number }; r: number };
function ptSegDist(px: number, py: number, s: BadgeSeg): number {
  const dx = s.b.x - s.a.x;
  const dy = s.b.y - s.a.y;
  const len2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - s.a.x) * dx + (py - s.a.y) * dy) / len2));
  return Math.hypot(px - (s.a.x + dx * t), py - (s.a.y + dy * t));
}
function ptRectDist(px: number, py: number, x0: number, y0: number, x1: number, y1: number): number {
  const dx = Math.max(x0 - px, 0, px - x1);
  const dy = Math.max(y0 - py, 0, py - y1);
  return Math.hypot(dx, dy);
}
function badgeClearance(
  bp: { x: number; y: number },
  segs: BadgeSeg[],
  circles: BadgeCirc[],
  placedBadges: Array<{ x: number; y: number }> = [],
): number {
  /* generous rect: the rendered em box measures wider than the nominal
     glyph (the fallback-font metrics) — half-w 10, half-h 11 */
  const x0 = bp.x - 10, x1 = bp.x + 10, y0 = bp.y - 11, y1 = bp.y + 11;
  let min = Infinity;
  for (const s of segs) {
    const ax = s.a.x, ay = s.a.y, bx = s.b.x, by = s.b.y;
    /* Liang-Barsky: does the segment cross the rect? */
    const d = { x: bx - ax, y: by - ay };
    let t0 = 0, t1 = 1;
    let clip = true;
    for (let i = 0; i < 4; i++) {
      const p = i === 0 ? -d.x : i === 1 ? d.x : i === 2 ? -d.y : d.y;
      const q = i === 0 ? ax - x0 : i === 1 ? x1 - ax : i === 2 ? ay - y0 : y1 - ay;
      if (p === 0) { if (q < 0) { clip = false; break; } }
      else { const r = q / p; if (p < 0) { if (r > t1) { clip = false; break; } if (r > t0) t0 = r; } else { if (r < t0) { clip = false; break; } if (r < t1) t1 = r; } }
    }
    const dist = clip ? 0 : Math.min(
      ptRectDist(ax, ay, x0, y0, x1, y1),
      ptRectDist(bx, by, x0, y0, x1, y1),
      ptSegDist(x0, y0, s), ptSegDist(x1, y0, s), ptSegDist(x1, y1, s), ptSegDist(x0, y1, s),
    );
    min = Math.min(min, dist - s.hw);
  }
  for (const c of circles) {
    const d = Math.hypot(bp.x - c.c.x, bp.y - c.c.y) - (14 + c.r + 1);
    min = Math.min(min, d);
  }
  for (const pb of placedBadges) {
    const d = Math.hypot(bp.x - pb.x, bp.y - pb.y) - 29;
    min = Math.min(min, d);
  }
  return min;
}

export function ArmGlyph({
  q,
  links,
  gripper = "open",
  show = {},
  badges = true,
  avoid = [],
  view = makeView({ x: 70, y: 250 }, 150),
  lang,
}: ArmGlyphProps) {
  /* the joint-1 mount limit lives here (D2b): a floor-mounted arm
     cannot send link 1 below the ground plane — clamp, then draw AND
     label the clamped angles so the readout matches the drawing */
  const qq = clampQ1(q);
  const { joints, abs, toolTh } = fk(qq, links);
  const px = view.pxPerM;
  const base = view.toScreen(joints[0]);
  const tip = view.toScreen(joints[joints.length - 1]);
  const widths = links.map((l) => Math.max(7, 0.14 * l * px));

  return (
    <g>
      {/* ---- ghost: reachable workspace annulus (dashed) ---- */}
      {show.workspace &&
        (() => {
          const { inner, outer } = reachAnnulus(links);
          return (
            <g fill="none" stroke={HAIR} strokeDasharray="5 5">
              <circle cx={base.x} cy={base.y} r={q2(outer * px)} />
              {inner > 0 && <circle cx={base.x} cy={base.y} r={q2(inner * px)} />}
            </g>
          );
        })()}

      {/* ---- pedestal + hatched ground ---- */}
      <path
        d={`M ${base.x - 30} ${base.y} L ${base.x + 30} ${base.y} L ${base.x + 20} ${base.y + 24} L ${base.x - 20} ${base.y + 24} Z`}
        fill={PANEL}
        stroke={INK}
        strokeWidth={1.4}
      />
      <line x1={base.x - 62} y1={base.y + 24} x2={base.x + 62} y2={base.y + 24} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 9 }, (_, i) => {
        const hx = base.x - 56 + i * 14;
        return <line key={`h${i}`} x1={hx} y1={base.y + 24} x2={hx - 7} y2={base.y + 33} stroke={HAIR} strokeWidth={1.6} />;
      })}

      {/* ---- links: capsules (outline + body + highlight stripe) ---- */}
      {links.map((_, i) => {
        const a = view.toScreen(joints[i]);
        const b = view.toScreen(joints[i + 1]);
        const w = widths[i];
        /* perpendicular unit (screen) for the highlight offset */
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        return (
          <g key={`link${i}`}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={INK} strokeWidth={w + 3.5} strokeLinecap="round" opacity={0.75} />
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={BODY} strokeWidth={w} strokeLinecap="round" opacity={0.92} />
            <line
              x1={q2(a.x + nx * w * 0.2)}
              y1={q2(a.y + ny * w * 0.2)}
              x2={q2(b.x + nx * w * 0.2)}
              y2={q2(b.y + ny * w * 0.2)}
              stroke={CARD}
              strokeWidth={Math.max(2, w * 0.3)}
              strokeLinecap="round"
              opacity={0.65}
            />
          </g>
        );
      })}

      {/* ---- revolute joints: circle + hub + rotation tick + number badge ---- */}
      {(() => {
        const placedBadges: Array<{ x: number; y: number }> = [];
        return joints.slice(0, -1).map((_, i) => {
        const j = view.toScreen(joints[i]);
        const r = Math.max(6.5, widths[Math.min(i, widths.length - 1)] * 0.62);
        const tickA0 = (i === 0 ? 0 : abs[i - 1]) + 0.5;
        /* FL1-w8 (rb-label-crossing): the base joint's badge at world −π/2
           lands INSIDE the pedestal cone (the y-flip sends world-down to
           screen-down) — the pedestal edge (sw 1.4), the ground line
           (sw 2.0) and the hatching (sw 1.6) all crossed the digit's bbox
           (the rb-see-think-act trio birth rows). The badge now rides the
           UP-half perpendicular to link 1: world up stays screen up (the
           pedestal lives strictly in the world-down half), and ±90° off
           the link's world angle keeps the badge circle (r 14, dist r+18)
           clear of the link ray and of the joint's rotation arc. */
        /* LABELX: keep the tuned FL1-w8 spot when it clears every stroke
           (clean scenes stay pixel-identical); when the folded pose puts
           a link / arc under the digit, try the elbow's outer bisector
           and the opposite perpendicular, then push the distance out —
           the least-cleared candidate wins, fail-closed to the original. */
        const segs: BadgeSeg[] = [
          ...links.map((_, k) => ({
            a: view.toScreen(joints[k]),
            b: view.toScreen(joints[k + 1]),
            /* the rendered capsule is the outline stroke w + 3.5 wide */
            hw: widths[Math.min(k, widths.length - 1)] / 2 + 1.75,
          })),
          /* the pedestal path draws its top edge too (the Z closure) */
          { a: { x: base.x - 30, y: base.y }, b: { x: base.x + 30, y: base.y }, hw: 0.7 },
          { a: { x: base.x - 30, y: base.y }, b: { x: base.x - 20, y: base.y + 24 }, hw: 0.7 },
          { a: { x: base.x + 30, y: base.y }, b: { x: base.x + 20, y: base.y + 24 }, hw: 0.7 },
          { a: { x: base.x - 62, y: base.y + 24 }, b: { x: base.x + 62, y: base.y + 24 }, hw: 1 },
          ...avoid.map((v) => ({ a: v.a, b: v.b, hw: 1 })),
        ];
        const circles: BadgeCirc[] = joints.map((_, k) => ({
          c: view.toScreen(joints[k]),
          r: Math.max(6.5, widths[Math.min(k, widths.length - 1)] * 0.62) + 4.5,
        }));
        const phi0 = i === 0
          ? (abs[0] < Math.PI / 2 ? abs[0] + Math.PI / 2 : abs[0] - Math.PI / 2)
          : abs[Math.max(0, i - 1)] + Math.PI / 2;
        const cands: Array<[number, number]> = i === 0
          ? [[phi0, r + 18], [phi0, r + 26], [phi0, r + 34]]
          : [[phi0, r + 18], [phi0 + Math.PI, r + 18]];
        if (i > 0) {
          /* WORLD-space dirs — pol() owns the y-flip, the bisector must
             be a world angle or it lands mirrored */
          const uin = { x: Math.cos(abs[i - 1]), y: Math.sin(abs[i - 1]) };
          const uout = { x: Math.cos(abs[i]), y: Math.sin(abs[i]) };
          const bx = uout.x - uin.x;
          const by = uout.y - uin.y;
          if (Math.hypot(bx, by) > 1e-6) {
            const bis = Math.atan2(by, bx);
            cands.push([bis, r + 18], [bis + Math.PI, r + 18]);
          }
          for (let step = 0; step < 8; step++) {
            const ang = (step * Math.PI) / 4;
            cands.push([ang, r + 18], [ang, r + 26], [ang, r + 34]);
          }
        }
        const phi0Cl = badgeClearance(pol(j.x, j.y, r + 18, phi0), segs, circles, placedBadges);
        let best = { dir: phi0, dist: r + 18, cl: phi0Cl };
        for (const [dir, dist] of cands.slice(1)) {
          const cl = badgeClearance(pol(j.x, j.y, dist, dir), segs, circles, placedBadges);
          if (cl > best.cl) best = { dir, dist, cl };
        }
        /* keep the tuned spot unless a candidate beats it by > 1 u */
        if (best.dir !== phi0 && best.cl < phi0Cl + 1 && phi0Cl >= 2) best = { dir: phi0, dist: r + 18, cl: phi0Cl };
        if (best.cl < 2) {
          for (const dist of [r + 26, r + 34]) {
            const cl = badgeClearance(pol(j.x, j.y, dist, best.dir), segs, circles, placedBadges);
            if (cl > best.cl) best = { ...best, dist, cl };
          }
        }
        const bp = pol(j.x, j.y, best.dist, best.dir);
        placedBadges.push(bp);
        return (
          <g key={`j${i}`}>
            <circle cx={j.x} cy={j.y} r={r} fill={CARD} stroke={INK} strokeWidth={1.6} />
            <circle cx={j.x} cy={j.y} r={r * 0.42} fill={INK} opacity={0.82} />
            <path d={arcPath(j.x, j.y, r + 4.5, tickA0, tickA0 + 1.1)} fill="none" stroke={BODY_SOFT} strokeWidth={2} />
            {/* the number badge sits NEXT TO the joint, never on top.
                D18 (13:25 order, lead): 10.5 u measured 3.7 px at 390
                (textsize findings) and the mono-only stack sent Arabic-Indic
                digits to a fallback font. 16 u renders 12.7 px+ on the phone
                card; --font-arabic carries \u0660-\u0669 in Plex Sans Arabic.
                The D13 phone compositions pass badges={false}: at the 0.352
                stage scale even 16 u renders 5.6 px — a textsize finding. */}
            {badges ? (
              <>
                <circle cx={bp.x} cy={bp.y} r={14} fill={CARD} stroke={HAIR} strokeWidth={1.2} />
                <text
                  x={bp.x}
                  y={bp.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={16}
                  fontWeight={700}
                  fill={INK}
                  fontFamily="var(--font-mono-latin), var(--font-arabic), monospace"
                  /* Q2.6 bidi law (D18 vt rerun): the node carries
                     Arabic-Indic digits on AR, so it declares rtl + isolate
                     — the MixedLbl Q3.7 pattern. A lone digit has no order
                     to flip: zero visual delta. */
                  style={{ direction: "rtl", unicodeBidi: "isolate" }}
                >
                  {arDigits(String(i + 1), lang)}
                </text>
              </>
            ) : null}
          </g>
        );
      });
      })()}

      {/* ---- two-finger parallel gripper at the tool ---- */}
      <g data-kind="gripper" transform={`translate(${tip.x} ${tip.y}) rotate(${q2(-toolTh * (180 / Math.PI))})`}>
        <rect x={-3} y={-7} width={7} height={14} rx={2} fill={INK} opacity={0.85} />
        {[-1, 1].map((s) => (
          <g key={`f${s}`}>
            <rect
              x={3}
              y={s * (gripper === "open" ? 11 : 4.5) - 2.4}
              width={13}
              height={4.8}
              rx={2}
              fill={BODY}
              stroke={INK}
              strokeWidth={1}
              opacity={0.95}
            />
          </g>
        ))}
      </g>

      {/* ---- ghost: per-joint angle arcs from the PREVIOUS link's direction ---- */}
      {show.arcs &&
        abs.map((a1, i) => {
          const a0 = i === 0 ? 0 : abs[i - 1];
          if (Math.abs(a1 - a0) < 0.04) return null;
          const j = view.toScreen(joints[i]);
          const r = Math.max(6.5, widths[Math.min(i, widths.length - 1)] * 0.62) + 8;
          const label = pol(j.x, j.y, r + 13, (a0 + a1) / 2);
          return (
            <g key={`arc${i}`}>
              <path d={arcPath(j.x, j.y, r, a0, a1)} fill="none" stroke={BODY_SOFT} strokeWidth={1.8} />
              <text
                x={label.x}
                y={label.y}
                textAnchor="middle"
                dominantBaseline="central"
                /* D18 (14:05 evidence rerun): 11 u rendered 11 px on the
                   desktop stage and 8.8 px on the 0.8-scaled phone card —
                   below the 12 px law. 16 u renders 16 / 12.8 px. */
                fontSize={16}
                fontWeight={700}
                fill={BODY_SOFT}
                fontFamily="var(--font-mono-latin), var(--font-arabic), monospace"
                /* Q2.6 bidi law: Arabic-Indic digits + ° declare rtl +
                   isolate (MixedLbl Q3.7 pattern) — native RTL rendering. */
                style={{ direction: "rtl", unicodeBidi: "isolate" }}
              >
                {fmtAngle(qq[i], lang)}
              </text>
            </g>
          );
        })}

      {/* ---- ghost: x,y triads at the base and at the tool ---- */}
      {show.frames &&
        [base, tip].map((o, k) => (
          <g key={`tri${k}`}>
            <line x1={o.x} y1={o.y} x2={o.x + 22} y2={o.y} stroke="var(--danger)" strokeWidth={1.8} />
            <polygon points={`${o.x + 26},${o.y} ${o.x + 20},${o.y - 3} ${o.x + 20},${o.y + 3}`} fill="var(--danger)" />
            <line x1={o.x} y1={o.y} x2={o.x} y2={o.y - 22} stroke="var(--net-green)" strokeWidth={1.8} />
            <polygon points={`${o.x},${o.y - 26} ${o.x - 3},${o.y - 20} ${o.x + 3},${o.y - 20}`} fill="var(--net-green)" />
            {/* D18 (14:05 evidence rerun): 9 u rendered 7.2 px on the phone
                card — textsize findings. The triad labels ride nested
                scaled groups on the phone branch where NO authored u can
                clear the 12 px law, so the phone composition hides them
                (the badges={false} pattern); desktop keeps 16 u. */}
            {show.axisLabels !== false ? (
              <>
                {/* LABELX: the letters ride past their arms' arrowheads and
                    off the joint arcs — the tuned offsets grazed the x
                    arrow tip and the y arm's own line (the census class) */}
                <text x={o.x + 34} y={o.y} fontSize={16} fill={INK} fontFamily="var(--font-mono-latin), monospace">x</text>
                <text x={o.x + 12} y={o.y - 34} fontSize={16} fill={INK} fontFamily="var(--font-mono-latin), monospace">y</text>
              </>
            ) : null}
          </g>
        ))}
    </g>
  );
}

/** The authored specimen poses (also the unit-test fixture: the test
 *  recomputes fk() for every pose independently and compares, and
 *  asserts every q1 sits inside the mount limit [0, π] — D2b: the two
 *  below-floor poses (q1 = −1.36 / −2.09) are re-authored above ground. */
export const SPECIMEN_ARM_POSES: ReadonlyArray<{ q: [number, number, number]; links: [number, number, number] }> = [
  { q: [1.15, 0.62, 0.55], links: [0.5, 0.4, 0.28] },
  { q: [0.32, 0.88, -0.35], links: [0.5, 0.4, 0.28] },
  { q: [1.85, -1.25, 0.95], links: [0.5, 0.4, 0.28] },
  { q: [0.62, 1.35, -0.62], links: [0.5, 0.4, 0.28] },
  { q: [0.95, 0.95, 0.95], links: [0.5, 0.4, 0.28] },
  { q: [2.45, 1.1, -0.8], links: [0.5, 0.4, 0.28] },
];
