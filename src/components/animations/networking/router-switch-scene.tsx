"use client";

/* ============================================================
   Router vs Switch guided scene (960×540)
   1. the LAN star — frame to a destination MAC, correct port
      lights at delivery
   2. learning — the MAC table fills entry by entry
   3. the flood — broadcast leaves every port; the fence starts
      only at the router
   4. the gateway — direct path crossed out; packet handed to
      the default gateway, routing table picks the next hop
   5. one box, two roles — the home router anatomy
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RouterSwitchLabels } from "./router-switch-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MRouterSwitchStage, MStepLan, MStepLearn, MStepFlood, MStepGateway, MStepTeam } from "./router-switch-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

export function RouterSwitchScene({ step, labels }: GuidedSceneProps<RouterSwitchLabels>) {
  const L = labels;
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MRouterSwitchStage labels={L}>
        {step === 0 ? <MStepLan labels={L} /> : null}
        {step === 1 ? <MStepLearn labels={L} /> : null}
        {step === 2 ? <MStepFlood labels={L} /> : null}
        {step === 3 ? <MStepGateway labels={L} /> : null}
        {step === 4 ? <MStepTeam labels={L} /> : null}
      </MRouterSwitchStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-10 · ROUTER/SWITCH" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepLan labels={L} /> : null}
      {step === 1 ? <StepLearn labels={L} /> : null}
      {step === 2 ? <StepFlood labels={L} /> : null}
      {step === 3 ? <StepGateway labels={L} /> : null}
      {step === 4 ? <StepTeam labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the LAN star ---------- */

function StepLan({ labels }: { labels: RouterSwitchLabels }) {
  /* switch center; 5 devices around; frame laptop → phone */
  const SW = { x: 480, y: 300 };
  const devs = [
    { x: 180, y: 200, kind: "laptop" as const, color: CYAN },
    { x: 180, y: 400, kind: "pc" as const, color: VIOLET },
    { x: 780, y: 200, kind: "phone" as const, color: GREEN },
    { x: 780, y: 400, kind: "server" as const, color: AMBER },
    { x: 480, y: 480, kind: "laptop" as const, color: "var(--ink-2)" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.lanHint}
      </Lbl>

      {devs.map((d, i) => (
        <g key={i}>
          <Wire d={`M ${d.x} ${d.y} L ${SW.x} ${SW.y}`} color="var(--ink-3)" width={1.4} opacity={0.55} />
          <Device x={d.x} y={d.y} kind={d.kind} color={d.color} scale={0.95} />
        </g>
      ))}
      <Device x={SW.x} y={SW.y} kind="switch" label={labels.switchLabel} color={ACC} scale={1.5} labelBelow={false} />

      {/* the frame: laptop → switch → phone */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }}>
        <Chip x={300} y={148} label={labels.frameDstChip} color={CYAN} fontSize={11.5} h={26} />
      </motion.g>
      <Wire d="M 210 212 C 300 250 380 270 452 292" color={CYAN} width={2.4} flow flowSpeed={2.6} glowClass="dw-glow-networking" />
      <Wire d="M 508 292 C 580 270 660 250 750 212" color={GREEN} width={2.4} flow flowSpeed={2.6} glowClass="dw-glow-green" />

      {/* the correct port lights at delivery */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.0, ...EASE }} style={{ transformOrigin: "522px 284px" }}>
        <circle cx={522} cy={284} r={8} fill={GREEN} opacity={0.9} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.35 }}>
        <Check x={780} y={146} size={18} color={GREEN} />
        <Lbl x={640} y={140} size={12} fill={GREEN}>
          {labels.portLit}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the learning table ---------- */

const MAC_ROWS = [
  { mac: "3C:5A:B4", port: 1, color: CYAN },
  { mac: "A4:E9:1C", port: 2, color: VIOLET },
  { mac: "9F:22:0D", port: 3, color: GREEN },
  { mac: "68:11:7B", port: 4, color: AMBER },
  { mac: "E2:8F:44", port: 5, color: "var(--ink-2)" },
];

function StepLearn({ labels }: { labels: RouterSwitchLabels }) {
  const SW = { x: 300, y: 300 };
  const devs = [
    { x: 120, y: 190, kind: "laptop" as const, color: CYAN },
    { x: 120, y: 410, kind: "pc" as const, color: VIOLET },
    { x: 300, y: 480, kind: "phone" as const, color: GREEN },
    { x: 480, y: 190, kind: "server" as const, color: AMBER },
    { x: 480, y: 410, kind: "laptop" as const, color: "var(--ink-2)" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.learnHint}
      </Lbl>

      {devs.map((d, i) => (
        <g key={i}>
          <Wire d={`M ${d.x} ${d.y} L ${SW.x} ${SW.y}`} color="var(--ink-3)" width={1.3} opacity={0.5} />
          <Device x={d.x} y={d.y} kind={d.kind} color={d.color} scale={0.95} />
        </g>
      ))}
      {/* FL1-box2: the label rides ABOVE the switch — the phone at (300,480)
          drops its wire vertically through the below-label band (the law's
          birth row «Switch» × M 300 480 L 300 300); above is the clear band
          (nearest ink: the 120/480,190 glyphs top ≈ 214 vs label ink 240+). */}
      <Device x={SW.x} y={SW.y} kind="switch" label={labels.switchLabel} color={ACC} scale={1.35} labelBelow={false} />

      {/* the MAC table filling entry by entry */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={610} y={150} width={300} height={240} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={760} y={180} size={13.5} weight={700} fill="var(--ink)">
          {labels.macTable}
        </Lbl>
        <Lbl x={632} y={210} size={11} anchor="start" fill="var(--ink-2)">
          {labels.tableHeader}
          </Lbl>
        {MAC_ROWS.map((r, i) => (
          <motion.g key={r.mac} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.3, ...EASE }}>
            <rect x={632} y={224 + i * 30} width={256} height={26} rx={7} fill="var(--panel)" />
            <Lbl x={646} y={237 + i * 30} size={12.5} weight={700} anchor="start" fill={r.color}>
              {r.mac}
            </Lbl>
            <Lbl x={790} y={237 + i * 30} size={12} anchor="start" fill="var(--ink-2)">
              {`→ ${r.port}`}
            </Lbl>
          </motion.g>
        ))}
      </motion.g>

      <Lbl x={480} y={492} size={12.5} fill="var(--ink-2)">
        {labels.startedEmpty}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: the flood and the fence ---------- */

function StepFlood({ labels }: { labels: RouterSwitchLabels }) {
  const SW = { x: 350, y: 300 };
  const devs = [
    { x: 150, y: 190, kind: "laptop" as const },
    { x: 150, y: 410, kind: "pc" as const },
    { x: 350, y: 140, kind: "phone" as const },
    { x: 550, y: 190, kind: "server" as const },
    { x: 550, y: 410, kind: "laptop" as const },
  ];
  const ROUTER = { x: 760, y: 300 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={96} size={14} fill="var(--ink-2)">
        {labels.floodHint}
      </Lbl>

      {devs.map((d, i) => (
        <g key={i}>
          <Wire d={`M ${d.x} ${d.y} L ${SW.x} ${SW.y}`} color="var(--ink-3)" width={1.3} opacity={0.5} />
          <Device x={d.x} y={d.y} kind={d.kind} color="var(--ink-2)" scale={0.95} />
        </g>
      ))}
      <Device x={SW.x} y={SW.y} kind="switch" label={labels.switchLabel} color={ACC} scale={1.35} />
      {/* FL1-box2: the pill leaves the spoke junction — every flood spoke
          converges at the switch through (350,228); (350,390) is the clear
          band under the switch label (bottom spokes pass y=390 at x=186/514,
          the pill spans 294..406; switch glyph bottom 341 vs pill top 378). */}
      <Chip x={350} y={390} label={labels.broadcastMsg} color={DANGER} fontSize={11.5} h={25} />
      {/* D16 (d16a): the real broadcast destination MAC, the line the narration names */}
      <Chip x={350} y={430} label={labels.bcastDstChip} color={DANGER} fontSize={11.5} h={25} />

      {/* flood: arrows out of EVERY port at once */}
      {devs.map((d, i) => (
        <motion.g key={`f-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
          <path d={`M ${SW.x} ${SW.y} L ${d.x} ${d.y}`} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="6 6" />
          <motion.circle
            cx={d.x}
            cy={d.y}
            r={30}
            fill="none"
            stroke={DANGER}
            strokeWidth={2}
            initial={{ opacity: 0 }}
            /* one-shot entrance pulse → hold (motion law: guided quiescence) */
            animate={{ opacity: [0, 0.8, 0.3] }}
            transition={{ duration: 1.4, times: [0, 0.5, 1] }}
          />
        </motion.g>
      ))}

      {/* the fence at the router */}
      <line x1={640} y1={150} x2={640} y2={460} stroke={AMBER} strokeWidth={2.6} strokeDasharray="10 7" />
      <Device x={ROUTER.x} y={ROUTER.y} kind="router" color={AMBER} scale={1.25} />
      <Chip x={790} y={216} label={labels.fenceLabel} color={AMBER} fontSize={11} h={24} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.35 }}>
        <Cross x={640} y={190} size={16} color={DANGER} />
        <Lbl x={640} y={124} size={11} fill={DANGER}>
          {labels.fenceStops}
        </Lbl>
      </motion.g>
      <Device x={880} y={300} kind="cloud" color="var(--ink-2)" scale={1} />
    </motion.g>
  );
}

/* ---------- Step 4: the default gateway ---------- */

function StepGateway({ labels }: { labels: RouterSwitchLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.gatewayHint}
      </Lbl>

      <Device x={140} y={280} kind="laptop" color={CYAN} scale={1.3} />
      <Device x={480} y={280} kind="router" label={labels.gatewayChip} color={AMBER} scale={1.4} />
      <Device x={840} y={280} kind="server" color={GREEN} scale={1.3} />

      {/* the blocked direct path */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }}>
        <path d="M 180 262 C 380 190 600 190 800 262" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 7" />
        <Cross x={490} y={205} size={16} color={DANGER} />
        <Lbl x={610} y={186} size={11} fill="var(--ink-2)">
          {labels.directBlocked}
        </Lbl>
      </motion.g>

      {/* the actual path: device → gateway → server */}
      <Wire d="M 182 296 C 280 300 360 300 440 300" color={CYAN} width={2.4} flow flowSpeed={2.6} glowClass="dw-glow-networking" />
      <Wire d="M 522 300 C 620 300 720 300 796 296" color={GREEN} width={2.4} flow flowSpeed={2.6} glowClass="dw-glow-green" />

      {/* the routing table */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={330} y={360} width={300} height={130} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={480} y={386} size={13} weight={700} fill="var(--ink)">
          {labels.routingTable}
        </Lbl>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.3 }}>
          <rect x={350} y={402} width={260} height={30} rx={8} fill="var(--panel)" />
          <Lbl x={480} y={417} size={12} anchor="middle" fill="var(--ink-2)">
            {labels.routeRow1}
            </Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.3 }}>
          <rect x={350} y={438} width={260} height={30} rx={8} fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`} stroke={GREEN} strokeWidth={1.6} />
          <Lbl x={480} y={453} size={12} weight={700} anchor="middle" fill={GREEN}>
            {labels.routeRow2}
            </Lbl>
        </motion.g>
      </motion.g>

      <Chip x={760} y={350} label={labels.nextHopChip} color={GREEN} fontSize={11.5} h={25} />
    </motion.g>
  );
}

/* ---------- Step 5: one box, two roles ---------- */

function StepTeam({ labels }: { labels: RouterSwitchLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.teamHint}
      </Lbl>

      {/* the home router box */}
      <motion.g initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, ...EASE }} style={{ transformOrigin: "480px 300px" }}>
        <rect x={230} y={190} width={500} height={220} rx={20} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <Lbl x={480} y={222} size={13.5} weight={700} fill={ACC}>
          {labels.homeRouter}
        </Lbl>

        {/* internal switch */}
        <Device x={370} y={320} kind="switch" color={CYAN} scale={1.15} />
        <Lbl x={370} y={382} size={11.5} fill={CYAN}>
          {labels.insideSwitch}
        </Lbl>
        {/* router role */}
        <Device x={600} y={320} kind="router" color={AMBER} scale={1.15} />
        <Lbl x={600} y={382} size={11.5} fill={AMBER}>
          {labels.insideRouter}
        </Lbl>
        {/* internal bridge */}
        <Wire d="M 400 320 L 566 320" color={ACC} width={2} flow flowSpeed={3} glowClass="dw-glow-accent" />
      </motion.g>

      {/* home devices on the left */}
      {[
        { y: 240, kind: "laptop" as const },
        { y: 320, kind: "pc" as const },
        { y: 400, kind: "phone" as const },
      ].map((d, i) => (
        <motion.g key={d.y} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15, ...EASE }}>
          <Device x={110} y={d.y} kind={d.kind} color="var(--ink-2)" scale={1} />
          <Wire d={`M 142 ${d.y} C 190 ${d.y} 220 ${320 - 40 + i * 40} 330 ${320 - 20 + i * 20}`} color="var(--ink-3)" width={1.4} opacity={0.6} />
        </motion.g>
      ))}

      {/* to the internet */}
      <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <Device x={866} y={320} kind="cloud" label={labels.toInternet} color="var(--ink-2)" scale={1.15} />
        <Wire d="M 634 320 L 826 320" color={AMBER} width={2.2} flow flowSpeed={3} glowClass="dw-glow-amber" />
      </motion.g>
    </motion.g>
  );
}
