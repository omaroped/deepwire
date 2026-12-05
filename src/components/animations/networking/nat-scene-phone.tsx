"use client";

/* ============================================================
   NAT scene — COMPACT PHONE redraw (390×230, the py-dicts FL52
   bounded-fit pattern). On a 390×844 phone the stage frame is
   240 px tall and the svg renders ≈ 340 px wide, so a 390-wide
   viewBox must stay ≤ 270 u tall or the lower part is cut. The
   old 390×680 stacked canvas (nat-scene-mobile*.tsx) could never
   fit; this module replaces it on the phone path.

   One shared furniture per step, top to bottom:
     · the text band   (y 0..28)   — one short line (a heading / caption)
     · the lane        (y 34..92)  — home (3 devices) → gateway
       box (router + THE public address) → ISP cloud
     · the packet row  (y 94..118) — the crossing / reply / stray
       chip, flipping priv↔pub EXACTLY under the gateway centre
     · the table card  (y 124..228) — the lesson's subject

   Every address/port token comes from nat-table.ts (rowFor /
   headerLines / PUB_IP / STRAY_PORT — zero hand-typed IPs); every
   word from nat-labels.ts. Text is authored at 16 u (≥ 22 u for
   the one headline IP): 16 × 340/390 = 13.9 px at 390 and
   16 × 310/390 = 12.7 px at 360 — ≥ 12 px on both phones.
   Table rows are unboxed text lines (an active row is marked by a
   colour bar at the card's inner edge), so no row text sits closer
   than 4 px to a box edge.

   Retired to the narration panel (content nat.ts carries the same
   ideas): the four long step hints (oneOnlyHint, insideHint,
   translateHint, returnHint), sameInstant, s2's gatewaySpeaks
   repeat (s1 shows it), s4's «the reply» tag (the chip IS the
   reply) and s5's double-nature note (desktop only, as on the old
   phone canvas). A 390-wide canvas ≤ 230 u cannot hold them at
   ≥ 12 px rendered.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Check, Chip, Cross, Device, Lbl, Scene, Wire } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { NatLabels } from "./nat-labels";
import {
  FLOW_KEYS, PUB_IP, STRAY_PORT, clamp01, flowAt, flowPhase, headerLines, rowFor,
} from "./nat-table";
import { ACC, AMBER, CYAN, FLOW_COLORS, GREEN, VIOLET } from "./nat-scene-steps";

/* ---------- the compact geometry (one source for every step) ---------- */

export const P_W = 390;
export const P_H = 230;
export const P_FONT = 16;
const BAND_Y = 18; /* ONE line (≤ 41 chars ≈ 300 u, x 45..345 — inside the top brackets) */
const HOME = { x: 16, y: 34, w: 112, h: 58 } as const;
const GATE_BOX = { x: 140, y: 34, w: 110, h: 58 } as const;
const GATE_X = GATE_BOX.x + GATE_BOX.w / 2; /* 195 — the flip point */
const CLOUD = { x: 318, y: 58 } as const; /* scale 0.7: apex 35 clears the band (ink ≤ 27.5), base 65 clears the ISP label (ink ≥ 70.5) */
const WIRE_Y = 58;
const DEV_XS = [40, 72, 104] as const;
const DEV_Y = 76;
const ROW_Y = 106; /* the packet row's centre */
const CARD = { x: 16, y: 124, w: 358, h: 104 } as const;
/** the packet's x for flight phase f: f = 0.5 is EXACTLY the gateway centre */
const packetX = (f: number): number => 100 + clamp01(f) * 2 * (GATE_X - 100);
const CHIP_W = 178;
/* row text lives in x 44..346 — clear of the Scene's corner brackets
   (outer x 14..40 / 350..376, inner 20..32 / 358..370) at every y */
const ROW_X0 = 44;
const ROW_X1 = 346;
/* s3 arrow: in the gap between the private pair (ends ≈ 205) and the public port (starts ≈ 296) */
const ROW_ARROW_X = 250;
/* the card's closing caption: ink bottom ≈ 219.5 stays above the bottom
   brackets' horizontal strokes (y 210 inner / 216 outer only at x ≤ 40) */
const CAPTION_Y = 210;

const DEV_KEYS = ["laptop", "phone", "console"] as const;
const DEV_COLORS = [CYAN, GREEN, VIOLET] as const;
const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* two-line word wrap: one line when it fits, otherwise the split
   point that keeps the LONGER line shortest (a balanced pair — the
   longest band sentence, 83 chars, splits 42/40 and never loses a word) */
const wrap = (s: string, lim = 41): string[] => {
  if (s.length <= lim) return [s];
  const words = s.split(" ");
  let best: string[] = [s];
  let bestMax = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const m = Math.max(a.length, b.length);
    if (m < bestMax) {
      bestMax = m;
      best = [a, b];
    }
  }
  return best;
};

function Band({ text, bold = false, color = INK2 }: { text: string; bold?: boolean; color?: string }) {
  return <Lbl x={195} y={BAND_Y} size={P_FONT} weight={bold ? 700 : 400} fill={color}>{text}</Lbl>;
}

/* a two-line sentence centred inside the card from y down */
function CardLines({ text, y, bold = false, color = INK2 }: { text: string; y: number; bold?: boolean; color?: string }) {
  return (
    <>
      {wrap(text, 42).map((ln, i) => (
        <Lbl key={i} x={195} y={y + i * 22} size={P_FONT} weight={bold ? 700 : 400} fill={color}>{ln}</Lbl>
      ))}
    </>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
      <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* the active-row marker: a bar at the card's inner left edge */
const RowBar = ({ y, color }: { y: number; color: string }) => (
  <rect x={CARD.x + 18} y={y - 9} width={4} height={18} rx={2} fill={color} />
);

/* ---------- the persistent lane: home → gateway (+ public IP) → ISP ---------- */

function Lane({ labels: L, done = -1 }: { labels: NatLabels; done?: number }) {
  return (
    <g>
      <rect x={HOME.x} y={HOME.y} width={HOME.w} height={HOME.h} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <Lbl x={HOME.x + HOME.w / 2} y={48} size={P_FONT} weight={700} fill={INK2}>{L.home}</Lbl>
      {DEV_XS.map((x, i) => (
        <Device key={i} x={x} y={DEV_Y} kind={i === 0 ? "laptop" : i === 1 ? "phone" : "pc"} color={DEV_COLORS[i]} scale={0.55} />
      ))}
      {done >= 0 ? <Check x={DEV_XS[done] + 10} y={66} size={12} color={DEV_COLORS[done]} /> : null}

      <Wire d={`M ${HOME.x + HOME.w} ${WIRE_Y} L ${GATE_BOX.x} ${WIRE_Y}`} color={INK3} width={2} />
      <Wire d={`M ${GATE_BOX.x + GATE_BOX.w} ${WIRE_Y} L 301 ${WIRE_Y}`} color={INK3} width={2} flow flowSpeed={4} glowClass="dw-glow-networking" />

      <rect x={GATE_BOX.x} y={GATE_BOX.y} width={GATE_BOX.w} height={GATE_BOX.h} rx={12} fill="var(--accent-tint)" stroke={ACC} strokeWidth={2} />
      <Device x={GATE_X} y={58} kind="router" color={ACC} scale={0.55} />
      <Lbl x={GATE_X} y={80} size={P_FONT} weight={700} fill={ACC}>{PUB_IP}</Lbl>

      <Device x={CLOUD.x} y={CLOUD.y} kind="cloud" color={INK2} scale={0.7} />
      <Lbl x={CLOUD.x} y={80} size={P_FONT} weight={700} fill={INK2}>{L.isp}</Lbl>
    </g>
  );
}

/* no DWG plate: on a 230 u canvas its 336×26 box (y h−44) would sit on the
   table card's last row (net-label-crossing caught «DWG NET-06 · NAT» ∩ row text) */
function Frame({ labels: L, done, children }: { labels: NatLabels; done?: number; children: React.ReactNode }) {
  return (
    <Scene title={L.title} accentVar={ACC} w={P_W} h={P_H}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Lane labels={L} done={done} />
        {children}
      </motion.g>
    </Scene>
  );
}

/* ---------- s1 (idx 0): one public address ---------- */

export function NatPhoneOne({ labels: L }: { labels: NatLabels }) {
  return (
    <Frame labels={L}>
      <Card>
        <Lbl x={195} y={140} size={P_FONT} weight={700} fill={INK2}>{L.publicCard}</Lbl>
        <Lbl x={195} y={166} size={22} weight={700} fill={ACC}>{PUB_IP}</Lbl>
        <CardLines text={L.gatewaySpeaks} y={194} />
      </Card>
    </Frame>
  );
}

/* ---------- s2 (idx 1): the private inside ---------- */

export function NatPhoneInside({ labels: L }: { labels: NatLabels }) {
  return (
    <Frame labels={L}>
      <Band text={L.colPriv} />
      <Card>
        {FLOW_KEYS.map((key, i) => {
          const y = 148 + i * 26;
          return (
            <g key={key}>
              <Lbl x={ROW_X0} y={y} size={P_FONT} anchor="start" fill={INK2}>{L[DEV_KEYS[i]]}</Lbl>
              <Lbl x={ROW_X1} y={y} size={P_FONT} weight={700} anchor="end" fill={DEV_COLORS[i]}>{rowFor(key).priv}</Lbl>
            </g>
          );
        })}
      </Card>
    </Frame>
  );
}

/* ---------- s3 (idx 2): the translation moment ----------
   The packet crosses the packet row under the gateway; its token
   flips priv→pub at f = 0.5 (x = the gateway centre) and the row
   writes itself in the same instant. */

export function NatPhoneTranslate({ labels: L, stepT }: { labels: NatLabels; stepT: number }) {
  const t = clamp01(stepT);
  const active = flowAt(t);
  const p = flowPhase(t, active);
  const r = rowFor(FLOW_KEYS[active]);
  const flight = clamp01(p / 0.7);
  return (
    <Frame labels={L}>
      <Band text={L.natTable} bold />
      {p > 0 ? (
        <Chip x={packetX(flight)} y={ROW_Y} w={CHIP_W} h={24} fontSize={P_FONT}
          label={flight < 0.5 ? r.priv : r.pub} color={flight < 0.5 ? FLOW_COLORS[active] : AMBER} lift layer="fg" />
      ) : null}
      <Card>
        <Lbl x={ROW_X0} y={142} size={P_FONT} anchor="start" fill={INK3}>{L.colPriv}</Lbl>
        <Lbl x={ROW_X1} y={142} size={P_FONT} anchor="end" fill={INK3}>{L.colPubPort}</Lbl>
        {FLOW_KEYS.map((key, i) => {
          const row = rowFor(key);
          const pi = flowPhase(t, i);
          const w = clamp01((pi - 0.55) / 0.35);
          const y = 166 + i * 22;
          return (
            <g key={key}>
              {pi > 0 && pi < 1 ? <RowBar y={y} color={FLOW_COLORS[i]} /> : null}
              <g opacity={w} data-dw-code="true">{/* LTR data island: priv → pub is the physical left→right layout */}
                {/* the public column carries the port only: two full 18-char pairs plus the arrow overran
                    the 302 u row at 390 (the arrow sat on both values); the one public IP is on the gateway
                    box right above and on the packet chip, and s4/s5 read the table the same way */}
                <Lbl x={ROW_X0} y={y} size={P_FONT} weight={700} anchor="start" fill={FLOW_COLORS[i]}>{row.priv}</Lbl>
                <Lbl x={ROW_ARROW_X} y={y} size={P_FONT} fill={INK3}>→</Lbl>
                <Lbl x={ROW_X1} y={y} size={P_FONT} weight={700} anchor="end" fill={AMBER}>{row.pubPort}</Lbl>
              </g>
            </g>
          );
        })}
      </Card>
    </Frame>
  );
}

/* ---------- s4 (idx 3): the reply walks the INVERSE row ----------
   The reply comes in from the ISP side carrying dst = the public
   pair; under the gateway it becomes the private pair and runs on
   to its owner, which gets the check. */

export function NatPhoneReturn({ labels: L, stepT }: { labels: NatLabels; stepT: number }) {
  const t = clamp01(stepT);
  const active = flowAt(t);
  const p = flowPhase(t, active);
  const head = headerLines(FLOW_KEYS[active], "in");
  const flight = clamp01(p / 0.8);
  const x = packetX(1 - flight);
  const done = p >= 0.85 ? active : -1;
  return (
    <Frame labels={L} done={done}>
      <Band text={L.repliesDone} color={ACC} />
      {p > 0 ? (
        <Chip x={x} y={ROW_Y} w={CHIP_W} h={24} fontSize={P_FONT}
          label={flight < 0.5 ? head.before.dst : head.after.dst}
          color={flight < 0.5 ? AMBER : FLOW_COLORS[active]} lift layer="fg" />
      ) : null}
      <Card>
        <Lbl x={195} y={142} size={P_FONT} weight={700} fill={INK2}>{L.lang === "ar" ? L.tableRowsTitle.replace("→", "←") : L.tableRowsTitle}</Lbl>{/* the arrow follows the reading direction */}
        {FLOW_KEYS.map((key, i) => {
          const row = rowFor(key);
          const on = i === active && p > 0;
          const y = 166 + i * 22;
          return (
            <g key={key}>
              {on ? <RowBar y={y} color={FLOW_COLORS[i]} /> : null}
              <g data-dw-code="true">
                <Lbl x={ROW_X0} y={y} size={P_FONT} weight={on ? 700 : 400} anchor="start" fill={on ? FLOW_COLORS[i] : INK3}>
                  {`${row.pubPort} → ${row.priv}`}
                </Lbl>
              </g>
            </g>
          );
        })}
      </Card>
    </Frame>
  );
}

/* ---------- s5 (idx 4): the wall ----------
   A stray packet for :51400 knocks from the ISP side; no row
   answers it, the gateway bounces it. */

export function NatPhoneWalls({ labels: L }: { labels: NatLabels }) {
  return (
    <Frame labels={L}>
      <Band text={`${L.unsolicited} · ${STRAY_PORT}`} color="var(--danger)" />
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <Chip x={CLOUD.x} y={ROW_Y} w={74} h={24} fontSize={P_FONT} label={`\u2066:${STRAY_PORT}\u2069`} /* LTR isolate: the colon stays before the port under an rtl page */ color="var(--danger)" />
        <path d="M 279 106 L 266 106" stroke="var(--danger)" strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 272 100 L 265 106 L 272 112" fill="none" stroke="var(--danger)" strokeWidth={2.2} strokeLinecap="round" />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.35 }}>
        <Cross x={GATE_BOX.x + GATE_BOX.w} y={ROW_Y} size={16} color="var(--danger)" />
        <Lbl x={140} y={ROW_Y} size={P_FONT} weight={700} fill="var(--danger)">{L.bounced}</Lbl>
      </motion.g>
      <Card>
        {FLOW_KEYS.map((key, i) => {
          const row = rowFor(key);
          return (
            <g key={key} data-dw-code="true"><Lbl x={ROW_X0} y={142 + i * 22} size={P_FONT} anchor="start" fill={INK3}>
              {`${row.pubPort} → ${row.priv}`}
            </Lbl></g>
          );
        })}
        <Lbl x={195} y={CAPTION_Y} size={P_FONT} weight={700} fill="var(--danger)">{`${STRAY_PORT} · ${L.noEntry}`}</Lbl>
      </Card>
    </Frame>
  );
}
