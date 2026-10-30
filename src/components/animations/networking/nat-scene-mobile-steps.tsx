"use client";

/* ============================================================
   NAT MOBILE STEP PANELS (D16 Wave 3) — the five MStep* bodies
   so nat-scene-mobile.tsx stays under the 400-line budget (the
   W6-P6.1 barrel pattern, rb-frames-mobile-panels twin). They
   render over the persistent MStack (LAN → router → ISP) and
   the full-width card below; EVERY token comes from nat-table.ts
   (rowFor/headerLines/PUB_IP/STRAY_PORT — zero hand-typed
   addresses) and every box/row from the M_* constants the CI
   law recomputes. Nothing authored under 14.5 u (≥ 12 px rendered
   at 390 AND 360 — the P1 bar; the 10.5 px bounced label is gone).
   ONE importer: nat-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Check, Chip, Cross, Lbl } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { NatLabels } from "./nat-labels";
import {
  M_CAPTION_Y, M_COLHEAD_Y, M_GATE, M_GATE_BOX, M_LAN_XS,
  M_LAN_Y, M_PACKET_X, M_PACKET_Y, M_PACKET_Y1, M_PUB_CHIP_Y, M_ROW_RECTS,
  M_TABLE_TITLE_Y, STRAY_PORT, boxAttrs, clamp01, flowAt, flowPhase,
  headerLines, rowFor, FLOW_KEYS, PUB_IP, CHIP_W_PUB, CHIP_W_PACKET,
  CHIP_W_STRAY,
} from "./nat-table";
import { ACC, AMBER, CYAN, FLOW_COLORS, GREEN, VIOLET } from "./nat-scene-steps";
import { MCard, MHint, MNoteLines, mWrapLines } from "./nat-scene-mobile";

const tint = (c: string): string => `color-mix(in srgb, ${c} 12%, var(--card))`;

/** the shared row baseline inside a row rect (14.5 u text) */
const ROW_BASE = (r: { y: number }): number => r.y + 19;

/* the LAN device keys/colours in M_LAN_XS order (= FLOW_KEYS order) */
const DEV_KEYS = ["laptop", "phone", "console"] as const;
const DEV_COLORS = [CYAN, GREEN, VIOLET] as const;

/* ---------- step 1 (idx 0): one public address ----------
   The stack speaks for itself; the card holds THE address. */

export function MStepOne({ labels: L }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.oneOnlyHint} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <Chip x={M_PACKET_X} y={M_PUB_CHIP_Y} label={PUB_IP} w={CHIP_W_PUB} color={ACC} fontSize={14.5} h={26} glow />
      </motion.g>
      <MCard>
        <Lbl x={195} y={M_TABLE_TITLE_Y} size={14.5} weight={700} fill="var(--ink-2)">{L.publicCard}</Lbl>
        <Lbl x={195} y={530} size={19} weight={700} fill={ACC}>{PUB_IP}</Lbl>
        <MNoteLines text={L.gatewaySpeaks} y={M_CAPTION_Y} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2 (idx 1): the private inside ----------
   The devices own the private addresses; the card lists the REAL
   src fields the table will record. The world never sees them. */

export function MStepInside({ labels: L }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.insideHint} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <Chip x={M_PACKET_X} y={M_PUB_CHIP_Y} label={PUB_IP} w={CHIP_W_PUB} color={ACC} fontSize={14.5} h={26} glow />
      </motion.g>
      <MCard>
        {mWrapLines(L.gatewaySpeaks).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={459 + i * 21} size={14.5} weight={700} fill="var(--ink-2)">{ln}</Lbl>
        ))}
        {M_ROW_RECTS.map((r, i) => {
          const row = rowFor(FLOW_KEYS[i]);
          return (
            <g key={FLOW_KEYS[i]}>
              <rect {...boxAttrs(r)} rx={8} fill="var(--panel)" stroke={DEV_COLORS[i]} strokeWidth={1.4} />
              <Lbl x={28} y={ROW_BASE(r)} size={14.5} anchor="start" fill="var(--ink-2)">
                {L[DEV_KEYS[i]]}
              </Lbl>
              <Lbl x={360} y={ROW_BASE(r)} size={14.5} weight={700} anchor="end" fill={DEV_COLORS[i]}>
                {row.priv}
              </Lbl>
            </g>
          );
        })}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3 (idx 2): the translation moment ----------
   The packet rides the VERTICAL lane (house → gateway → ISP),
   its token flipping priv→pub exactly at the gateway box centre;
   the full-width table writes the row in the same instant. */

export function MStepTranslate({ labels: L, stepT }: { labels: NatLabels; stepT: number }) {
  const t = clamp01(stepT);
  const active = flowAt(t);
  const p = flowPhase(t, active);
  const act = FLOW_KEYS[active];
  const r = rowFor(act);
  const flowColor = FLOW_COLORS[active];
  const flight = clamp01(p / 0.7);
  const py = M_PACKET_Y(flight);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.translateHint} />

      {/* the crossing packet: priv going in, pub coming out — the
          flip happens AT the machine (M_PACKET_Y(0.5) == M_GATE.y) */}
      {p > 0 ? (
        <Chip
          x={M_PACKET_X}
          y={py}
          w={CHIP_W_PACKET}
          label={flight < 0.5 ? r.priv : r.pub}
          color={flight < 0.5 ? flowColor : AMBER}
          fontSize={14.5}
          h={26}
          lift
          layer="fg"
        />
      ) : null}

      <MCard>
        <Lbl x={20} y={M_TABLE_TITLE_Y} size={14.5} weight={700} anchor="start" fill="var(--ink-2)">
          {L.natTable}
        </Lbl>
        <Lbl x={28} y={M_COLHEAD_Y} size={14.5} anchor="start" fill="var(--ink-3)">{L.colPriv}</Lbl>
        <Lbl x={360} y={M_COLHEAD_Y} size={14.5} anchor="end" fill="var(--ink-3)">{L.colPub}</Lbl>
        {M_ROW_RECTS.map((rr, i) => {
          const row = rowFor(FLOW_KEYS[i]);
          const pi = flowPhase(t, i);
          const w = clamp01((pi - 0.55) / 0.35);
          const isActive = pi > 0 && pi < 1;
          return (
            <g key={FLOW_KEYS[i]}>
              <rect {...boxAttrs(rr)} rx={8}
                fill={isActive ? tint(FLOW_COLORS[i]) : "var(--panel)"}
                stroke={isActive ? FLOW_COLORS[i] : "var(--hairline)"}
                strokeWidth={isActive ? 1.8 : 1.2} />
              <g opacity={w} transform={`translate(0 ${(1 - w) * 6})`}>
                <Lbl x={26} y={ROW_BASE(rr)} size={14.5} weight={700} anchor="start" fill={FLOW_COLORS[i]}>
                  {row.priv}
                </Lbl>
                <Lbl x={197} y={ROW_BASE(rr)} size={14.5} fill="var(--ink-3)">→</Lbl>
                <Lbl x={360} y={ROW_BASE(rr)} size={14.5} weight={700} anchor="end" fill={AMBER}>
                  {row.pub}
                </Lbl>
              </g>
            </g>
          );
        })}
        <MNoteLines text={L.sameInstant} y={M_CAPTION_Y} />
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4 (idx 3): the reply walks the INVERSE row ----------
   The reply rides UP the lane to the gateway; the resolved private
   destination shows on the trunk, the check lands on the owner,
   and the card reads the table BACKWARDS with the active row lit. */

export function MStepReturn({ labels: L, stepT }: { labels: NatLabels; stepT: number }) {
  const t = clamp01(stepT);
  const active = flowAt(t);
  const p = flowPhase(t, active);
  const head = headerLines(FLOW_KEYS[active], "in");
  const flowColor = FLOW_COLORS[active];
  const trunkF = clamp01(p / 0.45);
  const branchOp = clamp01((p - 0.5) / 0.2);
  const done = clamp01((p - 0.85) / 0.15);
  const devX = M_LAN_XS[active];
  const ry = M_PACKET_Y1 - trunkF * (M_PACKET_Y1 - M_GATE.y);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={L.returnHint} />

      {/* the reply on the lane: dst = the public ip:port pair */}
      {p > 0 ? (
        <g>
          <Chip x={M_PACKET_X} y={ry} w={CHIP_W_PACKET} label={head.before.dst} color={AMBER} fontSize={14.5} h={26} lift layer="fg" />
          <Lbl x={M_PACKET_X + 96} y={ry - 2} size={14.5} fill="var(--ink-3)">{L.replyTag}</Lbl>
        </g>
      ) : null}

      {/* the gateway hands the packet to its owner */}
      {branchOp > 0 ? (
        <g opacity={branchOp}>
          <path d={`M ${M_GATE.x} ${M_GATE_BOX.y} C ${M_GATE.x} 220 ${devX} 232 ${devX} ${M_LAN_Y + 34}`}
            fill="none" stroke={flowColor} strokeWidth={1.8} strokeDasharray="5 5" />
          <Chip x={M_GATE.x} y={252} w={CHIP_W_PACKET} label={head.after.dst} color={flowColor} fontSize={14.5} h={24} lift />
          {done > 0 ? <Check x={devX + 40} y={M_LAN_Y - 26} size={15} color={flowColor} /> : null}
        </g>
      ) : null}

      <MCard>
        <Lbl x={20} y={M_TABLE_TITLE_Y} size={14.5} weight={700} anchor="start" fill="var(--ink-2)">
          {L.tableRowsTitle}
        </Lbl>
        {M_ROW_RECTS.map((rr, i) => {
          const row = rowFor(FLOW_KEYS[i]);
          const isActive = i === active;
          return (
            <g key={FLOW_KEYS[i]}>
              <rect {...boxAttrs(rr)} rx={8}
                fill={isActive ? tint(flowColor) : "transparent"}
                stroke={isActive ? flowColor : "transparent"} strokeWidth={1.4} />
              <Lbl x={44} y={ROW_BASE(rr)} size={14.5} weight={isActive ? 700 : 400} anchor="start"
                fill={isActive ? flowColor : "var(--ink-3)"}>
                {`${row.pubPort} → ${row.priv}`}
              </Lbl>
            </g>
          );
        })}
        <Lbl x={195} y={M_CAPTION_Y} size={14.5} weight={700} fill={ACC}>{L.repliesDone}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5 (idx 4): the wall ----------
   An unsolicited packet knocks; no table row answers; the gateway
   bounces it. The card shows the table WITHOUT a matching row. */

export function MStepWalls({ labels: L }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MHint text={`${L.unsolicited} · ${STRAY_PORT}`} />

      {/* the stray packet knocks from the ISP side */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <Chip x={M_PACKET_X} y={M_PUB_CHIP_Y} label={`:${STRAY_PORT}`} w={CHIP_W_STRAY} color="var(--danger)" fontSize={14.5} h={26} />
        {/* ORDERS 04:45 pill∩line fix (w3): the knock strokes held their
            lowest points ON the stray pill's top edge (tick bottom 340 vs
            box top 339 — 1 u inside, arrow tips touching). Lifted 4 u so
            the knock reads clear of the packet; Law 12 samples both. */}
        <path d={`M ${M_PACKET_X - 4} 336 L ${M_PACKET_X - 4} 330`} stroke="var(--danger)" strokeWidth={2.2} strokeLinecap="round" />
        <path d={`M ${M_PACKET_X - 9} 335 L ${M_PACKET_X - 4} 329 L ${M_PACKET_X + 1} 335`} fill="none" stroke="var(--danger)" strokeWidth={2.2} strokeLinecap="round" />
      </motion.g>

      {/* bounce + reject at the box corner */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.35 }}>
        <Cross x={M_GATE_BOX.x + M_GATE_BOX.w - 6} y={M_GATE_BOX.y + 6} size={16} color="var(--danger)" />
        <Lbl x={306} y={415} size={14.5} weight={700} anchor="middle" fill="var(--danger)">{L.bounced}</Lbl>
      </motion.g>

      <MCard>
        <Lbl x={20} y={M_TABLE_TITLE_Y} size={14.5} weight={700} anchor="start" fill="var(--ink-2)">
          {L.natTable}
        </Lbl>
        {M_ROW_RECTS.map((rr, i) => {
          const row = rowFor(FLOW_KEYS[i]);
          return (
            <g key={FLOW_KEYS[i]}>
              <rect {...boxAttrs(rr)} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
              <Lbl x={44} y={ROW_BASE(rr)} size={14.5} anchor="start" fill="var(--ink-3)">
                {`${row.pubPort} → ${row.priv}`}
              </Lbl>
            </g>
          );
        })}
        <Lbl x={195} y={M_CAPTION_Y} size={14.5} weight={700} fill="var(--danger)">
          {`${STRAY_PORT} · ${L.noEntry}`}
        </Lbl>
      </MCard>
    </motion.g>
  );
}
