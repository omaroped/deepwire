"use client";

/* ============================================================
   Firewall guided scene (960×540)
   1. the single gate — all paths funnel through the wall
   2. the rules list — top-down matching, first match decides
      (packet :443 skips DENY :23, matches ALLOW :443)
   3. stateless — the reply, unremembered, is stopped
   4. stateful — connection-table ledger; the matching reply
      passes, the fake reply is stopped at the threshold
   5. deny by default — whitelist passes, the rest falls into
      the deny bin
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { FirewallLabels } from "./firewall-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MFirewallStage, MStepWall, MStepRules, MStepStateless, MStepStateful, MStepDefault } from "./firewall-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* the brick wall glyph */
function Wall({ x, y, w = 84, h = 170 }: { x: number; y: number; w?: number; h?: number }) {
  const rows = 6;
  const rh = h / rows;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="var(--card)" stroke={DANGER} strokeWidth={2.2} />
      {Array.from({ length: rows }).map((_, r) => {
        const yy = y + r * rh;
        const offset = r % 2 ? 0 : w / 2;
        return (
          <g key={r}>
            <line x1={x} y1={yy} x2={x + w} y2={yy} stroke={DANGER} strokeWidth={1} opacity={0.5} />
            <line x1={x + offset} y1={yy} x2={x + offset} y2={yy + rh} stroke={DANGER} strokeWidth={1} opacity={0.5} />
            <line x1={x + (offset + w / 2) % w} y1={yy} x2={x + (offset + w / 2) % w} y2={yy + rh} stroke={DANGER} strokeWidth={1} opacity={0.5} />
          </g>
        );
      })}
      {/* the gate arch */}
      <path d={`M ${x + w / 2 - 14} ${y + h} L ${x + w / 2 - 14} ${y + h - 34} a 14 14 0 0 1 28 0 L ${x + w / 2 + 14} ${y + h}`} fill="var(--bg)" stroke={DANGER} strokeWidth={1.6} />
    </g>
  );
}

export function FirewallScene({ step, labels }: GuidedSceneProps<FirewallLabels>) {
  const L = labels;
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MFirewallStage labels={L}>
        {step === 0 ? <MStepWall labels={L} /> : null}
        {step === 1 ? <MStepRules labels={L} /> : null}
        {step === 2 ? <MStepStateless labels={L} /> : null}
        {step === 3 ? <MStepStateful labels={L} /> : null}
        {step === 4 ? <MStepDefault labels={L} /> : null}
      </MFirewallStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-14 · FIREWALL" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepWall labels={L} /> : null}
      {step === 1 ? <StepRules labels={L} /> : null}
      {step === 2 ? <StepStateless labels={L} /> : null}
      {step === 3 ? <StepStateful labels={L} /> : null}
      {step === 4 ? <StepDefault labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the single gate ---------- */

function StepWall({ labels }: { labels: FirewallLabels }) {
  const devs = [
    { x: 150, y: 230, kind: "pc" as const },
    { x: 150, y: 330, kind: "laptop" as const },
    { x: 280, y: 400, kind: "phone" as const },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.wallHint}
      </Lbl>

      {/* internal network */}
      <rect x={70} y={180} width={300} height={260} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
      <Lbl x={220} y={206} size={12.5} fill="var(--ink-2)">
        {labels.internalNet}
      </Lbl>
      {devs.map((d, i) => (
        <motion.g key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + i * 0.15, ...EASE }} style={{ transformOrigin: `${d.x}px ${d.y}px` }}>
          <Device x={d.x} y={d.y} kind={d.kind} color={CYAN} scale={1.05} />
          {/* every path funnels to the gate */}
          <Wire d={`M ${d.x + 30} ${d.y} C 360 ${d.y} 390 ${295 - i * 18} 434 ${300 - i * 12}`} color="var(--ink-3)" width={1.5} opacity={0.65} />
        </motion.g>
      ))}

      {/* the wall */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: "480px 300px" }}>
        <Wall x={438} y={215} />
        <Lbl x={480} y={412} size={12.5} weight={700} fill={DANGER}>
          {labels.firewall}
        </Lbl>
        <Chip x={480} y={186} label={labels.singleGate} color={DANGER} fontSize={11.5} h={25} />
      </motion.g>

      {/* to the internet */}
      <Wire d="M 526 300 L 762 300" color="var(--ink-3)" width={2} flow flowSpeed={3} glowClass="dw-glow-networking" />
      <Device x={824} y={300} kind="cloud" label={labels.internet} color="var(--ink-2)" scale={1.3} />
    </motion.g>
  );
}

/* ---------- Step 2: the rules list ---------- */

function StepRules({ labels }: { labels: FirewallLabels }) {
  const rules = [
    { y: 220, text: labels.ruleDeny23, color: DANGER },
    { y: 268, text: labels.ruleAllow443, color: GREEN },
    { y: 316, text: labels.ruleMore, color: "var(--ink-3)" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.rulesHint}
      </Lbl>

      {/* the arriving packet */}
      <motion.g initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <Chip x={750} y={140} label={labels.packet443} color={CYAN} fontSize={13} h={30} w={150} />
        <path d="M 700 150 C 620 160 600 200 592 232" fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="5 5" />
      </motion.g>

      {/* rules card — top-down scan */}
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={280} y={172} width={300} height={186} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {rules.map((r, i) => (
          <motion.g key={r.y} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
            <rect x={300} y={r.y - 22} width={260} height={38} rx={9} fill={i === 1 ? `color-mix(in srgb, ${GREEN} 14%, var(--card))` : "var(--panel)"} stroke={i === 1 ? GREEN : "transparent"} strokeWidth={1.6} />
            <Lbl x={316} y={r.y - 3} size={13.5} weight={700} anchor="start" fill={r.color}>
              {r.text}
            </Lbl>
          </motion.g>
        ))}
        {/* the evaluation arrow walking down */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 64, 64] }} transition={{ delay: 0.7, duration: 1.0, times: [0, 0.5, 1], ease: "linear" }}>
          <path d="M 262 204 L 262 222" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M 255 210 L 262 220 L 269 210" fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
        </motion.g>
      </motion.g>

      {/* rule 1 checked — no match; rule 2 matches → passes */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.3 }}>
        <Lbl x={206} y={218} size={12} fill="var(--ink-2)" anchor="end">
          {labels.noMatch}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4, ...EASE }} style={{ transformOrigin: "750px 268px" }}>
        {/* the verdict check rides the verdict column right of the caption
            (the chip column x=750), aligned with the matched row's line —
            the mobile law 7b fix's desktop twin (firewall-scene Law 9) */}
        <Check x={750} y={268} size={17} color={GREEN} />
        <Lbl x={660} y={268} size={12} fill={GREEN}>
          {labels.firstMatch}
        </Lbl>
      </motion.g>

      {/* the packet continues through the gate */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.4 }}>
        <Wire d="M 280 380 C 220 400 170 400 140 396" color={GREEN} width={2.2} flow flowSpeed={2.6} glowClass="dw-glow-green" />
        <Chip x={330} y={410} label={labels.passes} color={GREEN} fontSize={12} h={26} />
        <Device x={100} y={440} kind="pc" color={CYAN} scale={0.9} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: the forgetful guard ---------- */

function StepStateless({ labels }: { labels: FirewallLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.statelessHint}
      </Lbl>

      <Device x={130} y={300} kind="laptop" color={CYAN} scale={1.3} keyGlyph />
      <Wall x={438} y={215} />
      <Device x={824} y={300} kind="cloud" color="var(--ink-2)" scale={1.25} />

      {/* the request goes out (passes) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }}>
        <Wire d="M 176 262 C 300 240 660 240 776 268" color={GREEN} width={2.2} flow flowSpeed={3.4} glowClass="dw-glow-green" />
        <Chip x={300} y={218} label={labels.requestOut} color={GREEN} fontSize={11.5} h={25} />
        <Lbl x={300} y={192} size={12} weight={600} fill={GREEN}>{labels.reqFields}</Lbl>
      </motion.g>

      {/* the reply returns — stopped at the wall */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.35 }}>
        <path d="M 776 356 C 660 384 560 384 526 366" fill="none" stroke={DANGER} strokeWidth={2.4} strokeDasharray="7 6" />
        <Chip x={680} y={396} label={labels.replyBlocked} color={DANGER} fontSize={11.5} h={25} />
        <Lbl x={680} y={430} size={12} weight={600} fill={DANGER}>{labels.replyFields}</Lbl>
        <Cross x={540} y={356} size={19} color={DANGER} />
      </motion.g>

    </motion.g>
  );
}

/* ---------- Step 4: the guard who remembers ---------- */

function StepStateful({ labels }: { labels: FirewallLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.statefulHint}
      </Lbl>

      {/* the connection table above the gate */}
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={230} y={128} width={500} height={84} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={1.8} />
        <Lbl x={480} y={152} size={12.5} weight={700} fill="var(--ink)">
          {labels.connTable}
        </Lbl>
        <motion.rect
          x={248}
          y={166}
          width={464}
          height={32}
          rx={8}
          fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`}
          stroke={GREEN}
          strokeWidth={1.6}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.3 }}
        />
        <Lbl x={480} y={182} size={12} weight={700} anchor="middle" fill={GREEN}>
          {labels.connRow}
        </Lbl>
      </motion.g>

      <Device x={130} y={320} kind="laptop" color={CYAN} scale={1.25} />
      <Wall x={438} y={235} h={150} />
      <Device x={824} y={320} kind="cloud" color="var(--ink-2)" scale={1.2} />

      {/* request out — recorded */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.35 }}>
        <Wire d="M 176 288 C 300 270 660 270 776 292" color={VIOLET} width={2} flow flowSpeed={3.4} glowClass="dw-glow-violet" />
        <Chip x={290} y={248} label={labels.requestOut} color={VIOLET} fontSize={11} h={24} />
        <path d="M 480 216 L 480 232" stroke={VIOLET} strokeWidth={1.6} strokeDasharray="3 4" />
      </motion.g>

      {/* the matching reply passes */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.35 }}>
        <Wire d="M 776 352 C 660 372 560 372 526 358" color={GREEN} width={2.2} flow flowSpeed={3} glowClass="dw-glow-green" />
        <Check x={540} y={352} size={16} color={GREEN} />
        <Chip x={660} y={386} label={labels.connMatched} color={GREEN} fontSize={11} h={24} />
      </motion.g>

      {/* the fake reply — stopped at the threshold */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.35 }}>
        <path d="M 800 430 C 700 448 620 448 560 434" fill="none" stroke={AMBER} strokeWidth={2} strokeDasharray="5 6" />
        <Chip x={740} y={460} label={labels.fakeReply} color={AMBER} fontSize={11} h={24} />
        <Cross x={546} y={428} size={16} color={DANGER} />
        {/* the label rides clear LEFT of the threshold cross (the
            scene-overlap-desktop finding, owner w3b): EN box right edge
            must clear the Cross@546,428 box — anchor stays middle
            (direction-safe for the AR string) */}
        <Lbl x={452} y={428} size={12} fill={DANGER}>
          {labels.stoppedAtThreshold}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: deny by default ---------- */

function StepDefault({ labels }: { labels: FirewallLabels }) {
  const packets = [
    { port: ":443", y: 200, verdict: "pass", color: GREEN },
    { port: ":80", y: 260, verdict: "drop", color: DANGER },
    { port: ":23", y: 320, verdict: "drop", color: DANGER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.defaultHint}
      </Lbl>

      <Device x={110} y={290} kind="laptop" color={CYAN} scale={1.15} />
      <Wall x={438} y={190} h={200} />
      <Device x={836} y={290} kind="cloud" color="var(--ink-2)" scale={1.15} />

      {/* the whitelist above the gate */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Chip x={480} y={148} label={labels.whitelist} color={GREEN} fontSize={12.5} h={28} w={300} />
      </motion.g>

      {/* the packets and their verdicts */}
      {packets.map((p, i) => (
        <motion.g key={p.port} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.22, ...EASE }}>
          <Chip x={740} y={p.y} label={p.port} color={p.color} fontSize={12.5} h={26} w={80} />
          <path d={`M 696 ${p.y} L 528 ${p.y}`} fill="none" stroke={p.color} strokeWidth={2} strokeDasharray="6 5" />
          {p.verdict === "pass" ? (
            <g>
              <Wire d={`M 430 ${p.y} L 160 ${p.y + 18}`} color={GREEN} width={2} flow flowSpeed={2.6} glowClass="dw-glow-green" />
              <Check x={476} y={p.y - 24} size={15} color={GREEN} />
            </g>
          ) : (
            <g>
              {/* falls into the deny bin */}
              <path d={`M 480 ${p.y} C 470 ${p.y + 30} 452 ${p.y + 52} 444 ${p.y + 66}`} fill="none" stroke={DANGER} strokeWidth={2} strokeDasharray="4 5" />
              <Cross x={500} y={p.y - 20} size={15} color={DANGER} />
            </g>
          )}
        </motion.g>
      ))}

      {/* the deny bin */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <path d="M 396 430 L 410 500 L 478 500 L 492 430 Z" fill="var(--panel)" stroke={DANGER} strokeWidth={1.8} strokeDasharray="6 5" />
        <Lbl x={444} y={522} size={11.5} fill={DANGER}>
          {labels.denyBin}
        </Lbl>
        <Chip x={620} y={430} label={labels.denyDefault} color={DANGER} fontSize={12.5} h={28} w={210} />
        <Lbl x={620} y={470} size={11.5} fill="var(--ink-2)">
          {labels.onlyExceptions}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
