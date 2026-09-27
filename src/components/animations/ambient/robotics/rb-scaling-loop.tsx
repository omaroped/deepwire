"use client";

/* ============================================================
   M59 — rb-scaling ambient loop (480×270, pure SMIL, 12s)
   The mesh tangle: dots appear one by one (windowed opacity,
   exact index phases), each new dot linking to all previous —
   the link count chip climbs 0, 1, 3, 6, 10, 15 (exact N(N−1)/2)
   until the mesh chokes (densifies red). Then a hub node lands
   in the middle: all links re-route through it — the calm star.
   ============================================================ */

import React from "react";
import { Amb, ALbl, pulseAnim, cl01, sanitizeKeyTimes } from "../shared";
import type { AmbientSceneProps } from "../../registry";
import { t } from "@/lib/i18n/catalog";

/** discrete hold: fully visible exactly inside [at, until], fast fades at both edges */
function holdAnim(at: number, until: number): { values: string; keyTimes: string } {
  const a = cl01(at);
  const u = Math.max(a + 0.04, cl01(until));
  const kts = sanitizeKeyTimes([0, a, Math.min(a + 0.02, u), Math.max(u - 0.02, a + 0.02), u, 1]);
  const vals = kts.map((kt) => (kt <= a || kt >= u ? 0 : 1));
  return { values: vals.join(";"), keyTimes: kts.join(";") };
}

const DUR = 12;
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

/* six robots appearing in order */
const DOTS = [
  { x: 90, y: 90 },
  { x: 240, y: 60 },
  { x: 390, y: 100 },
  { x: 110, y: 200 },
  { x: 260, y: 216 },
  { x: 400, y: 205 },
];
/* each dot i appears at phase 0.04 + i * 0.04 — the mesh is
   fully built by τ=0.26 (t≈3.1s) so ambient cards are never
   left staring at a near-empty stage */
const appear = (i: number) => cl01(0.04 + i * 0.04);
const HUB = { x: 240, y: 138 };
/* the hub lands at 0.72 */
const HUB_AT = 0.72;

/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror; nodeStats/hubLinks
   carry {placeholder} interpolation via the catalog t() (D2). */
type LoopTexts = {
  nodeStats: string;
  hubLinks: string;
  meshChokes: string;
  starBreathes: string;
};

export const RB_SCALING_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    nodeStats: "عقد: {n} · وصلات: {links}",
    hubLinks: "المركز: {n} وصلات",
    meshChokes: "الشبكة الكاملة تختنق",
    starBreathes: "النجمة تتنفس",
  },
  en: {
    nodeStats: "{n} nodes · {links} links",
    hubLinks: "hub: {n} links",
    meshChokes: "full mesh chokes",
    starBreathes: "the star breathes",
  },
};

export function RbScalingLoop({ lang }: AmbientSceneProps) {
  const L = RB_SCALING_LOOP_TEXTS[lang ?? "ar"];
  const links: Array<[number, number]> = [];
  for (let a = 0; a < DOTS.length; a++) for (let b = a + 1; b < DOTS.length; b++) links.push([a, b]);
  const linkCount = (i: number) => (i * (i - 1)) / 2; /* exact N(N−1)/2 */

  /* mesh phase ends just before the hub lands */
  const meshEnd = HUB_AT - 0.04;
  const stayLit = (at: number, until: number) => holdAnim(at, until);
  return (
    <Amb title="The mesh densifying link by link until it chokes — then a hub tames it into a star">
      {/* full-mesh links — each appears once BOTH endpoints exist */}
      {links.map(([a, b], idx) => {
        const at = Math.max(appear(a), appear(b)) + 0.02;
        const p = stayLit(at, meshEnd);
        return (
          <line key={`l${idx}`} x1={DOTS[a].x} y1={DOTS[a].y} x2={DOTS[b].x} y2={DOTS[b].y} stroke={DANGER} strokeWidth={0.9} opacity={0}>
            <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <animate attributeName="stroke" values={`${DANGER};${DANGER}`} keyTimes="0;1" dur={`${DUR}s`} repeatCount="indefinite" />
          </line>
        );
      })}

      {/* the dots — appearing one by one */}
      {DOTS.map((d, i) => {
        const p = stayLit(appear(i), 1);
        return (
          <g key={`d${i}`}>
            <circle cx={d.x} cy={d.y} r={6} fill={CYAN} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </circle>
          </g>
        );
      })}

      {/* the link-count chip — climbs through exact values */}
      {[1, 2, 3, 4, 5, 6].map((n) => {
        const at = appear(n - 1);
        const p = stayLit(Math.min(at, meshEnd), n === 6 ? meshEnd : appear(n));
        return (
          <g key={`c${n}`} opacity={0}>
            <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            <ALbl x={58} y={252} size={12} fill={n >= 5 ? DANGER : "var(--ink-2)"}>
              {t(L.nodeStats, { n, links: linkCount(n) })}
            </ALbl>
          </g>
        );
      })}

      {/* the hub lands and the star takes over */}
      <g>
        <circle cx={HUB.x} cy={HUB.y} r={9} fill={GREEN} opacity={0}>
          <animate attributeName="opacity" values={`0;0;1;1;0`} keyTimes={`0;${HUB_AT};${(HUB_AT + 0.03).toFixed(4)};0.96;1`} dur={`${DUR}s`} repeatCount="indefinite" />
        </circle>
        {DOTS.map((d, i) => {
          const p = pulseAnim(HUB_AT + 0.02 + i * 0.015, 0.02, Math.max(0.03, 0.97 - HUB_AT - i * 0.015), 1);
          return (
            <line key={`h${i}`} x1={HUB.x} y1={HUB.y} x2={d.x} y2={d.y} stroke={GREEN} strokeWidth={1.2} opacity={0}>
              <animate attributeName="opacity" values={p.values} keyTimes={p.keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
            </line>
          );
        })}
        <g opacity={0}>
          <animate attributeName="opacity" values={`0;0;1;1;0`} keyTimes={`0;${HUB_AT};${(HUB_AT + 0.04).toFixed(4)};0.96;1`} dur={`${DUR}s`} repeatCount="indefinite" />
          <ALbl x={410} y={252} size={12} fill={GREEN}>
            {t(L.hubLinks, { n: 6 })}
          </ALbl>
        </g>
      </g>

      {/* phase captions */}
      <g opacity={0}>
        <animate attributeName="opacity" values={pulseAnim(0.3, 0.02, 0.2, 1).values} keyTimes={pulseAnim(0.3, 0.02, 0.2, 1).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={30} size={12} fill={DANGER}>
          {L.meshChokes}
        </ALbl>
      </g>
      <g opacity={0}>
        <animate attributeName="opacity" values={pulseAnim(0.86, 0.02, 0.1, 1).values} keyTimes={pulseAnim(0.86, 0.02, 0.1, 1).keyTimes} dur={`${DUR}s`} repeatCount="indefinite" />
        <ALbl x={240} y={30} size={12} fill={GREEN}>
          {L.starBreathes}
        </ALbl>
      </g>
    </Amb>
  );
}

export const RB_SCALING_LOOP_LABELS = {
  ar: "شبكة متشابكة تمتلئ روابطَ حتى تختنق — ثم تهبط عقدة محور فتعيد الجميع نجمةً هادئة",
  en: "A mesh fills with links until it chokes — then a hub lands and turns everyone into a calm star",
};
