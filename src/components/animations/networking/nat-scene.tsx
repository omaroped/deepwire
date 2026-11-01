"use client";

/* ============================================================
   NAT guided scene (960×540) — D16 rebuild (DIRECTOR §8
   networking truth): the crossed-out stacked IP chips are GONE.
   The lesson is the REAL translation table (nat-table.ts): the
   private host's packet gets its source REWRITTEN at the gateway,
   one public IP serves many private hosts because the PORTS
   disambiguate (PAT — NAT without ports is incomplete).

   Five EXCLUSIVE step blocks (structure kept from NET-06):
   0. the home — three devices, ONE public address card at the
      gateway (203.0.113.7 = RFC 5737 documentation range)
   1. the private inside — devices carry their REAL priv ip:port
      tokens; at the gateway alone packets speak with the one
      public address (no strikethrough — the queue IS the story)
   2. the translation moment — the table fills ROW BY ROW over
      stepT while each packet crosses (the chip flips priv→pub
      exactly at the gateway centre); the before/after cards show
      the real header fields (src/dst, BOTH ports)  → nat-scene-steps
   3. the reply finds its owner — the gateway reads the table
      BACKWARDS: dst :40001 → 192.168.1.10:51034 (the inverse
      lookup card, active row highlighted)            → nat-scene-steps
   4. the wall — unsolicited packet, no table entry, bounced

   W6-P6.1: StepTranslate/StepReturn live in nat-scene-steps.tsx
   (they carry the table/lookup geometry); every address on stage
   comes from the pure module — zero hand-typed IPs here.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Note, Cross } from "../shared";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import type { GuidedSceneProps } from "../registry";
import type { NatLabels } from "./nat-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { FLOW_KEYS, PUB_IP, STRAY_PORT, rowFor } from "./nat-table";
import {
  ACC, FLOW_COLORS, CLOUD, DEVICES, GATE, House, HomeDevice, houseWireD, Trunk,
  StepReturn, StepTranslate,
} from "./nat-scene-steps";
import {
  MStack, MStepInside, MStepOne, MStepReturn, MStepTranslate, MStepWalls,
} from "./nat-scene-mobile";

export function NatScene({ step, stepT = 0, labels }: GuidedSceneProps<NatLabels>) {
  const L = labels;

  /* ---------- D16 Wave 3 phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage scaled the table to ~4-5 px —
     unreadable (the Director's 08:48 Law 2 reject). Switch to the
     phone-shaped layout of nat-scene-mobile: LAN → router → ISP
     stacked on the top band, the table its own full-width card
     below. SSR-safe like the accepted D5/D8 pattern: server and
     first client render stay desktop, then matchMedia flips. The
     SAME step plan + stepT clock feed both compositions. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    const mStep = (s: number) => {
      switch (s) {
        case 0: return <MStepOne labels={L} />;
        case 1: return <MStepInside labels={L} />;
        case 2: return <MStepTranslate labels={L} stepT={stepT} />;
        case 3: return <MStepReturn labels={L} stepT={stepT} />;
        case 4: return <MStepWalls labels={L} />;
        default: return null;
      }
    };
    return (
      <Scene title={L.title} dwg="DWG NET-06 · NAT" accentVar={ACC} w={390} h={680}>
        <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
        <MStack labels={L} />
        {mStep(step)}
      </Scene>
    );
  }

  return (
    <Scene title={L.title} dwg="DWG NET-06 · NAT" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepOne labels={L} /> : null}
      {step === 1 ? <StepInside labels={L} /> : null}
      {step === 2 ? <StepTranslate labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepReturn labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepWalls labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1 (idx 0): one public address ---------- */

function StepOne({ labels: L }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.oneOnlyHint}
      </Lbl>

      <House labels={L} />

      {DEVICES.map((d, i) => (
        <motion.g key={d.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.15, ...EASE }}>
          <HomeDevice d={d} label={L[d.key]} />
        </motion.g>
      ))}

      {DEVICES.map((_, i) => (
        <Wire key={i} d={houseWireD(i)} color="var(--ink-3)" width={1.4} opacity={0.7} />
      ))}

      <Device x={GATE.x} y={GATE.y} kind="router" color={ACC} scale={1.3} />
      <Device x={CLOUD.x} y={CLOUD.y} kind="cloud" label={L.isp} color="var(--ink-2)" scale={1.2} />
      <Trunk />

      {/* the single public address card */}
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={GATE.x - 110} y={138} width={220} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <Lbl x={GATE.x} y={162} size={11.5} fill="var(--ink-2)">
          {L.publicCard}
        </Lbl>
        <Lbl x={GATE.x} y={192} size={19} weight={700} anchor="middle" fill={ACC}>
          {PUB_IP}
        </Lbl>
        <line x1={GATE.x} y1={214} x2={GATE.x} y2={258} stroke={ACC} strokeWidth={1.4} strokeDasharray="3 5" />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2 (idx 1): the private inside ----------
   The devices carry their REAL priv ip:port tokens (the exact src
   fields the table will record). At the gateway alone, packets
   speak with the one public address — the old struck-through chip
   pileup is replaced by this clean queue-and-handoff story. */

function StepInside({ labels: L }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.insideHint}
      </Lbl>

      <House labels={L} />

      {DEVICES.map((d, i) => (
        <motion.g key={d.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.14, ...EASE }}>
          <HomeDevice d={d} label={L[d.key]} chip={rowFor(FLOW_KEYS[i]).priv} />
        </motion.g>
      ))}

      {DEVICES.map((_, i) => (
        <Wire key={i} d={houseWireD(i)} color={FLOW_COLORS[i]} width={1.4} opacity={0.65} />
      ))}

      <Device x={GATE.x} y={GATE.y} kind="router" color={ACC} scale={1.3} />
      <Device x={CLOUD.x} y={CLOUD.y} kind="cloud" color="var(--ink-2)" scale={1.2} />
      <Trunk pub={PUB_IP} />

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.4 }}>
        <Lbl x={690} y={224} size={11.5} fill="var(--ink-2)">
          {L.gatewaySpeaks}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5 (idx 4): the wall ----------
   An unsolicited packet arrives for :51400 — inverseFor() finds NO
   row, so the gateway bounces it. The same protection that routes
   replies is the barrier that stops strangers. */

function StepWalls({ labels: L }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the cloud drops below the packet card (the scene-overlap-desktop
          finding, owner w3b): at y=240 the glyph's hhTop·1.2 box poked
          14.8 u into the «unsolicited» label riding the card; y=296
          y-disjoints it from both locales' label boxes */}
      <Device x={820} y={296} kind="cloud" color="var(--ink-2)" scale={1.2} />
      <Device x={560} y={240} kind="router" color={ACC} scale={1.3} />

      {/* the unsolicited packet */}
      <motion.g initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={680} y={196} width={210} height={44} rx={10} fill="var(--card)" stroke="var(--danger)" strokeWidth={1.8} />
        <Lbl x={785} y={218} size={12} fill="var(--danger)">
          {`${L.unsolicited} · :${STRAY_PORT}`}
        </Lbl>
        <path d="M 676 218 L 616 226" stroke="var(--danger)" strokeWidth={2.2} strokeLinecap="round" />
        <path d="M 624 216 L 612 227 L 626 232" fill="none" stroke="var(--danger)" strokeWidth={2.2} strokeLinecap="round" />
      </motion.g>

      {/* bounce + reject */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.35 }}>
        <Cross x={586} y={196} size={18} color="var(--danger)" />
        <path d="M 560 226 C 570 150 660 130 740 148" fill="none" stroke="var(--danger)" strokeWidth={2} strokeDasharray="6 6" />
        <path d="M 730 138 L 744 150 L 728 156" fill="none" stroke="var(--danger)" strokeWidth={2} strokeLinecap="round" />
        <Lbl x={640} y={120} size={11.5} fill="var(--danger)">
          {L.bounced}
        </Lbl>
      </motion.g>

      {/* the table WITHOUT a matching row for :51400 */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={380} y={300} width={320} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={540} y={324} size={12.5} weight={700} fill="var(--ink)">
          {L.natTable}
        </Lbl>
        {FLOW_KEYS.map((key, i) => {
          const r = rowFor(key);
          return (
            <Lbl key={key} x={404} y={350 + i * 24} size={12} anchor="start" fill="var(--ink-2)">
              {`${r.pubPort} → ${r.priv}`}
            </Lbl>
          );
        })}
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
        <Lbl x={540} y={418} size={12} weight={700} fill="var(--danger)">
          {`${STRAY_PORT} · ${L.noEntry}`}
        </Lbl>
      </motion.g>

      <Note x={64} y={170} w={280} title={L.dualNatureTitle} lines={L.dualNatureLines} color={ACC} lineH={19} />
    </motion.g>
  );
}
