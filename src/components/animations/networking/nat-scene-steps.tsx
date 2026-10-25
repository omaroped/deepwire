"use client";

/* ============================================================
   NAT scene STEP SUBTREES (desktop) — D16 rebuild. The W6-P6.1
   barrel split (the rb-pid pattern): StepTranslate and StepReturn
   live HERE (they carry the table/lookup geometry); StepOne,
   StepInside and StepWalls stay in nat-scene.tsx. One importer:
   nat-scene.tsx.

   EVERY number on stage is computed from nat-table.ts — the REAL
   translation rows (192.168.1.x:port → 203.0.113.7:4000x), the
   real header field pairs (headerLines), and the stepT clock
   (flowAt/flowPhase). Zero hand-typed addresses remain, and the
   struck-through chip metaphor is GONE: the table IS the lesson.

   D16 LANE LAW (the rb-ik S5 pattern): the table box, its title
   lane, the header cards and the packet lane are exported from
   the pure module and must never intersect (the packet crosses
   only the gateway box — through the machine, on purpose).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, Check } from "../shared";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { NatLabels } from "./nat-labels";
import {
  boxAttrs, FLOW_KEYS, clamp01, flowAt, flowPhase, headerLines, packetX, rowFor,
  S3_AFTER_BOX, S3_BEFORE_BOX, S3_CAPTION_Y, S3_GATEWAY_BOX,
  S3_ROW_RECTS, S3_TABLE_BOX, S3_TITLE_LANE, S4_LOOKUP_BOX, S4_LOOKUP_ROWS,
} from "./nat-table";

/* ---------- tokens (shared with the scene file) ---------- */

export const ACC = "var(--mod-networking)";
export const CYAN = "var(--net-cyan)";
export const GREEN = "var(--net-green)";
export const VIOLET = "var(--net-violet)";
export const AMBER = "var(--net-amber)";

/** per-flow colors — order = NAT_FLOWS order */
export const FLOW_COLORS = [CYAN, GREEN, VIOLET] as const;

/* ---------- the shared house layout (steps 0/1/3 reuse it) ---------- */

export interface HomeDeviceData {
  key: "laptop" | "phone" | "console";
  x: number;
  y: number;
  kind: "laptop" | "phone" | "pc";
  color: string;
}

/** order = NAT_FLOWS order (laptop, phone, console) — x/y spread so
 *  the priv ip:port chips (≈150 px) never touch each other or the walls */
export const DEVICES: readonly HomeDeviceData[] = [
  { key: "laptop", x: 150, y: 215, kind: "laptop", color: CYAN },
  { key: "phone", x: 315, y: 215, kind: "phone", color: GREEN },
  { key: "console", x: 232, y: 330, kind: "pc", color: VIOLET },
];

export const HOUSE_D = "M 60 445 L 60 200 L 235 140 L 410 200 L 410 445 Z";
export const GATE = { x: 560, y: 300 };
export const CLOUD = { x: 820, y: 300 };

/** device → gateway wire, per flow index */
export const houseWireD = (i: number): string => {
  const d = DEVICES[i];
  return `M ${d.x + 30} ${d.y} C 430 ${d.y} 480 ${GATE.y - 50 + i * 24} 528 ${GATE.y - 18 + i * 16}`;
};
/** gateway → device, the SAME lane walked backwards (the reply) */
export const replyBranchD = (i: number): string => {
  const d = DEVICES[i];
  return `M 528 ${GATE.y - 18 + i * 16} C 480 ${GATE.y - 50 + i * 24} 430 ${d.y} ${d.x + 34} ${d.y}`;
};

export function House({ labels }: { labels: NatLabels }) {
  return (
    <g>
      <path d={HOUSE_D} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      <Lbl x={235} y={172} size={12.5} fill="var(--ink-2)">
        {labels.home}
      </Lbl>
    </g>
  );
}

export function HomeDevice({ d, label, chip }: { d: HomeDeviceData; label: string; chip?: string }) {
  return (
    <g>
      <Device x={d.x} y={d.y} kind={d.kind} label={label} color={d.color} scale={1.05} />
      {chip ? <Chip x={d.x} y={d.y + 72} label={chip} color={d.color} fontSize={11} h={22} /> : null}
    </g>
  );
}

/** the trunk beyond the gateway — the only wire that leaves the house */
export function Trunk({ pub }: { pub?: string }) {
  return (
    <g>
      <Wire d={`M 600 ${GATE.y} L 760 ${CLOUD.y}`} color="var(--ink-3)" width={2} flow flowSpeed={4} glowClass="dw-glow-networking" />
      {pub ? <Chip x={690} y={GATE.y - 52} label={pub} color={ACC} fontSize={12.5} h={24} glow /> : null}
    </g>
  );
}

/* AR prose numerals (R6): Arabic-Indic digits for AR, Latin for EN.
   Built from code points (no Arabic literal in a .tsx — the
   no-arabic-literals law). IP:port tokens NEVER pass through here —
   one digit system per token. */
export const arNum = (n: number, lang: "ar" | "en"): string => {
  const s = String(n);
  if (lang !== "ar") return s;
  return s.replace(/[0-9]/g, (d) => String.fromCharCode(0x0660 + Number(d)));
};

const tint = (c: string): string => `color-mix(in srgb, ${c} 12%, var(--card))`;

/* ---------- Step 3 (idx 2): the translation moment — the REAL table ----------
   Three packets cross the gateway one by one over stepT. While a packet
   crosses, its chip shows the priv ip:port going in and the pub ip:port
   coming out (the flip happens exactly at the gateway box centre), the
   before/after cards show the REAL header fields, and the table writes
   the row in the same instant — highlighted while the packet crosses. */

export function StepTranslate({ labels: L, stepT }: { labels: NatLabels; stepT: number }) {
  const t = clamp01(stepT);
  const active = flowAt(t);
  const p = flowPhase(t, active);
  const act = FLOW_KEYS[active];
  const head = headerLines(act, "out");
  const r = rowFor(act);
  const flowColor = FLOW_COLORS[active];
  const flight = clamp01(p / 0.7);
  const write = clamp01((p - 0.55) / 0.35);
  const afterOp = clamp01((p - 0.45) / 0.25);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.translateHint}
      </Lbl>

      {/* BEFORE card — the private source, field by field */}
      <rect {...boxAttrs(S3_BEFORE_BOX)} rx={12} fill="var(--card)" stroke={flowColor} strokeWidth={2} />
      <Lbl x={155} y={166} size={12.5} weight={700} fill={flowColor}>
        {`${L.outboundPacket} · ${L.before}`}
      </Lbl>
      <Lbl x={48} y={200} size={11} anchor="start" fill="var(--ink-2)">
        {L.srcLabel}
      </Lbl>
      <Lbl x={126} y={200} size={13} weight={700} anchor="start" fill={flowColor}>
        {head.before.src}
      </Lbl>
      <Lbl x={48} y={228} size={11} anchor="start" fill="var(--ink-2)">
        {L.dstLabel}
      </Lbl>
      <Lbl x={126} y={228} size={13} weight={700} anchor="start" fill="var(--ink-2)">
        {head.before.dst}
      </Lbl>

      {/* the gateway machine + the wire stubs the packet rides */}
      <rect {...boxAttrs(S3_GATEWAY_BOX)} rx={14} fill="var(--accent-tint)" stroke={ACC} strokeWidth={2} />
      <Device x={480} y={176} kind="router" color={ACC} scale={1.05} />
      <path d="M 290 194 L 396 194" stroke={flowColor} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M 564 194 L 670 194" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />

      {/* the packet chip: priv token going in, pub token coming out */}
      <Chip
        x={packetX(flight)}
        y={194}
        label={flight < 0.5 ? r.priv : r.pub}
        color={flight < 0.5 ? flowColor : AMBER}
        fontSize={12}
        h={24}
        lift
        layer="fg"
      />

      {/* AFTER card — the public source, appears as the packet emerges */}
      <g opacity={afterOp}>
        <rect {...boxAttrs(S3_AFTER_BOX)} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={805} y={166} size={12.5} weight={700} fill={AMBER}>
          {`${L.translatedPacket} · ${L.after}`}
        </Lbl>
        <Lbl x={698} y={200} size={11} anchor="start" fill="var(--ink-2)">
          {L.srcLabel}
        </Lbl>
        <Lbl x={776} y={200} size={13} weight={700} anchor="start" fill={AMBER}>
          {head.after.src}
        </Lbl>
        <Lbl x={698} y={228} size={11} anchor="start" fill="var(--ink-2)">
          {L.dstLabel}
        </Lbl>
        <Lbl x={776} y={228} size={13} weight={700} anchor="start" fill="var(--ink-2)">
          {head.after.dst}
        </Lbl>
      </g>

      {/* the translation table — title lane, column heads, rows */}
      <Lbl x={S3_TITLE_LANE.x + 2} y={S3_TITLE_LANE.y + 11} size={12} weight={700} anchor="start" fill="var(--ink-2)">
        {L.natTable}
      </Lbl>
      <rect {...boxAttrs(S3_TABLE_BOX)} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
      <Lbl x={380} y={326} size={11.5} fill="var(--ink-2)">
        {L.colPriv}
      </Lbl>
      <Lbl x={590} y={326} size={11.5} fill="var(--ink-2)">
        {L.colPub}
      </Lbl>
      {FLOW_KEYS.map((key, i) => {
        const row = rowFor(key);
        const pi = flowPhase(t, i);
        const w = clamp01((pi - 0.55) / 0.35);
        const isActive = pi > 0 && pi < 1;
        return (
          <g key={key}>
            <rect
              {...boxAttrs(S3_ROW_RECTS[i])}
              rx={8}
              fill={isActive ? tint(FLOW_COLORS[i]) : "var(--panel)"}
              stroke={isActive ? FLOW_COLORS[i] : "var(--hairline)"}
              strokeWidth={isActive ? 1.8 : 1.2}
            />
            <g opacity={w} transform={`translate(0 ${(1 - w) * 8})`}>
              <Lbl x={282} y={S3_ROW_RECTS[i].y + 18} size={12} weight={700} fill="var(--ink-3)">
                {arNum(i + 1, L.lang)}
              </Lbl>
              <Lbl x={380} y={S3_ROW_RECTS[i].y + 18} size={13} weight={700} fill={FLOW_COLORS[i]}>
                {row.priv}
              </Lbl>
              <Lbl x={480} y={S3_ROW_RECTS[i].y + 18} size={13} fill="var(--ink-3)">
                →
              </Lbl>
              <Lbl x={590} y={S3_ROW_RECTS[i].y + 18} size={13} weight={700} fill={AMBER}>
                {row.pub}
              </Lbl>
            </g>
          </g>
        );
      })}

      <Lbl x={480} y={S3_CAPTION_Y} size={12.5} fill="var(--ink-2)">
        {L.sameInstant}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4 (idx 3): the reply walks the INVERSE row ----------
   The reply arrives at the ONE public address; the gateway reads the
   table BACKWARDS (dst :40001 → 192.168.1.10:51034) and hands the
   packet to its owner. The lookup card is the same table, read in
   the inverse direction, with the active row highlighted. */

export function StepReturn({ labels: L, stepT }: { labels: NatLabels; stepT: number }) {
  const t = clamp01(stepT);
  const active = flowAt(t);
  const p = flowPhase(t, active);
  const act = FLOW_KEYS[active];
  const head = headerLines(act, "in");
  const flowColor = FLOW_COLORS[active];
  const trunkF = clamp01(p / 0.45);
  const branchOp = clamp01((p - 0.5) / 0.2);
  const done = clamp01((p - 0.85) / 0.15);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.returnHint}
      </Lbl>

      <House labels={L} />
      {DEVICES.map((d, i) => (
        <HomeDevice key={d.key} d={d} label={L[d.key]} chip={rowFor(FLOW_KEYS[i]).priv} />
      ))}
      {DEVICES.map((_, i) => (
        <Wire key={i} d={houseWireD(i)} color={FLOW_COLORS[i]} width={1.4} opacity={0.65} />
      ))}

      <Device x={GATE.x} y={GATE.y} kind="router" color={ACC} scale={1.3} />
      <Device x={CLOUD.x} y={CLOUD.y} kind="cloud" label={L.isp} color="var(--ink-2)" scale={1.2} />
      <Wire d={`M 760 ${CLOUD.y} L 600 ${GATE.y}`} color="var(--ink-3)" width={2} />

      {/* the reply on the trunk: dst = the public ip:port pair */}
      {p > 0 ? (
        <g>
          <Chip
            x={700 - trunkF * 110}
            y={GATE.y - 52}
            label={head.before.dst}
            color={AMBER}
            fontSize={11.5}
            h={24}
            lift
            layer="fg"
          />
          <Lbl x={700 - trunkF * 110} y={GATE.y - 76} size={11} fill="var(--ink-3)">
            {L.replyTag}
          </Lbl>
        </g>
      ) : null}

      {/* the gateway hands the packet to its owner — the resolved
          PRIVATE destination rides the branch (the inverse payoff) */}
      {branchOp > 0 ? (
        <g opacity={branchOp}>
          <path d={replyBranchD(active)} fill="none" stroke={flowColor} strokeWidth={1.8} strokeDasharray="5 5" />
          <Chip x={450} y={DEVICES[active].y - 38} label={head.after.dst} color={flowColor} fontSize={11.5} h={22} lift />
          {done > 0 ? <Check x={DEVICES[active].x + 58} y={DEVICES[active].y - 22} size={15} color={flowColor} /> : null}
        </g>
      ) : null}

      {/* the inverse lookup card — the table read backwards */}
      <rect {...boxAttrs(S4_LOOKUP_BOX)} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
      <Lbl x={S4_LOOKUP_BOX.x + 20} y={S4_LOOKUP_BOX.y + 16} size={11.5} weight={700} anchor="start" fill="var(--ink-2)">
        {L.tableRowsTitle}
      </Lbl>
      {FLOW_KEYS.map((key, i) => {
        const row = rowFor(key);
        const isActive = i === active;
        const lane = S4_LOOKUP_ROWS[i];
        return (
          <g key={key}>
            <rect
              {...boxAttrs(lane)}
              rx={5}
              fill={isActive ? tint(flowColor) : "transparent"}
              stroke={isActive ? flowColor : "transparent"}
              strokeWidth={1.4}
            />
            <Lbl x={S4_LOOKUP_BOX.x + 20} y={lane.y + 9} size={12} weight={isActive ? 700 : 400} anchor="start" fill={isActive ? flowColor : "var(--ink-3)"}>
              {`${row.pubPort} → ${row.priv}`}
            </Lbl>
          </g>
        );
      })}

      <Lbl x={230} y={470} size={12.5} fill="var(--ink-2)">
        {L.repliesDone}
      </Lbl>
    </motion.g>
  );
}
