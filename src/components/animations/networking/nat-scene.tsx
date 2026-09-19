"use client";

/* ============================================================
   M36 — NAT guided scene (960×540)
   Five EXCLUSIVE step blocks:
   1. the home — many devices, ONE public address card at the
      gateway (203.0.113.7 = RFC 5737 documentation range)
   2. the private inside — 192.168 chips struck through at the
      gateway; only the router's identity crosses
   3. the translation moment — before/after packet cards, the
      rewrite 192.168.1.10:51723 → 203.0.113.7:40001, table row
      recorded in the same instant
   4. the reply finds its owner — 4 simultaneous conversations,
      each reply routed by its table row
   5. the wall — unsolicited packet, no table entry, bounced
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { NatLabels } from "./nat-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-networking)";
const PUB = "203.0.113.7";

/* the four private devices — stable positions across steps */
const DEVICES = [
  { key: "pc", x: 165, y: 230, ip: "192.168.1.10", color: CYAN },
  { key: "phone", x: 285, y: 230, ip: "192.168.1.11", color: GREEN },
  { key: "tv", x: 165, y: 360, ip: "192.168.1.12", color: VIOLET },
  { key: "laptop", x: 285, y: 360, ip: "192.168.1.13", color: AMBER },
] as const;

const HOUSE_D = "M 70 435 L 70 205 L 230 148 L 390 205 L 390 435 Z";
const GATE = { x: 560, y: 300 };
const CLOUD = { x: 820, y: 300 };

export function NatScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as NatLabels;
  return (
    <Scene title={L.title} dwg="DWG NET-06 · NAT" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepOne labels={L} /> : null}
      {step === 1 ? <StepInside labels={L} /> : null}
      {step === 2 ? <StepTranslate labels={L} /> : null}
      {step === 3 ? <StepReturn labels={L} /> : null}
      {step === 4 ? <StepWalls labels={L} /> : null}
    </Scene>
  );
}

/* ---------- shared pieces ---------- */

function TvGlyph({ x, y, label, color }: { x: number; y: number; label?: string; color: string }) {
  return (
    <g>
      <g transform={`translate(${x} ${y})`} style={{ color }}>
        <rect x={-24} y={-18} width={48} height={30} rx={4} fill="var(--card)" stroke="currentColor" strokeWidth={2} />
        <line x1={0} y1={12} x2={0} y2={20} stroke="currentColor" strokeWidth={2} />
        <line x1={-14} y1={20} x2={14} y2={20} stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
      </g>
      {label ? (
        <text x={x} y={y + 44} className="svg-lbl" fontSize={14} fontWeight={500} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          {label}
        </text>
      ) : null}
    </g>
  );
}

function HomeDevice({ d, label, showIp }: { d: (typeof DEVICES)[number]; label: string; showIp?: boolean }) {
  if (d.key === "tv") {
    return (
      <g>
        <TvGlyph x={d.x} y={d.y} label={label} color={d.color} />
        {showIp ? <Chip x={d.x} y={d.y + 72} label={d.ip} color={d.color} fontSize={11} h={22} /> : null}
      </g>
    );
  }
  const kind = d.key === "pc" ? "pc" : d.key === "phone" ? "phone" : "laptop";
  return (
    <g>
      <Device x={d.x} y={d.y} kind={kind} label={label} color={d.color} scale={1.05} />
      {showIp ? <Chip x={d.x} y={d.y + 72} label={d.ip} color={d.color} fontSize={11} h={22} /> : null}
    </g>
  );
}

/* ---------- Step 1: one public address ---------- */

function StepOne({ labels }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.oneOnlyHint}
      </Lbl>

      <path d={HOUSE_D} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      <Lbl x={230} y={180} size={12.5} fill="var(--ink-2)">
        {labels.home}
      </Lbl>

      {DEVICES.slice(0, 3).map((d, i) => (
        <motion.g key={d.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.15, ...EASE }}>
          <HomeDevice d={d} label={labels[d.key as "pc" | "phone" | "tv"]} />
        </motion.g>
      ))}

      {DEVICES.slice(0, 3).map((d, i) => (
        <Wire key={d.key} d={`M ${d.x + 30} ${d.y} C 430 ${d.y} 480 ${GATE.y - 40 + i * 20} 528 ${GATE.y - 14 + i * 14}`} color="var(--ink-3)" width={1.4} opacity={0.7} />
      ))}

      <Device x={GATE.x} y={GATE.y} kind="router" color={ACC} scale={1.3} />
      <Device x={CLOUD.x} y={CLOUD.y} kind="cloud" label={labels.isp} color="var(--ink-2)" scale={1.2} />
      <Wire d={`M 600 ${GATE.y} L 760 ${CLOUD.y}`} color="var(--ink-3)" width={2} flow flowSpeed={4} glowClass="dw-glow-net" />

      {/* the single public address card */}
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={GATE.x - 110} y={138} width={220} height={76} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        <Lbl x={GATE.x} y={162} size={11.5} fill="var(--ink-2)">
          {labels.publicCard}
        </Lbl>
        <text x={GATE.x} y={192} className="svg-lbl" fontSize={19} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
          {PUB}
        </text>
        <line x1={GATE.x} y1={214} x2={GATE.x} y2={258} stroke={ACC} strokeWidth={1.4} strokeDasharray="3 5" />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: the private inside ---------- */

function StepInside({ labels }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.privateHint}
      </Lbl>

      <path d={HOUSE_D} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />

      {DEVICES.map((d, i) => (
        <motion.g key={d.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.14, ...EASE }}>
          <HomeDevice d={d} label={labels[d.key as "pc" | "phone" | "tv" | "laptop"]} showIp />
        </motion.g>
      ))}

      {DEVICES.map((d, i) => (
        <Wire key={d.key} d={`M ${d.x + 30} ${d.y} C 430 ${d.y} 480 ${GATE.y - 50 + i * 24} 528 ${GATE.y - 18 + i * 16}`} color={d.color} width={1.4} opacity={0.65} />
      ))}

      <Device x={GATE.x} y={GATE.y} kind="router" color={ACC} scale={1.3} />
      <Device x={CLOUD.x} y={CLOUD.y} kind="cloud" color="var(--ink-2)" scale={1.2} />
      <Wire d={`M 600 ${GATE.y} L 760 ${CLOUD.y}`} color="var(--ink-3)" width={2} flow flowSpeed={4} glowClass="dw-glow-net" />

      {/* private chips struck through at the gateway */}
      {DEVICES.map((d, i) => (
        <motion.g key={d.key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 + i * 0.12, duration: 0.35 }}>
          <g opacity={0.55}>
            <Chip x={470} y={GATE.y - 54 + i * 26} label={d.ip} color="var(--ink-3)" fontSize={10.5} h={20} />
            <line x1={418} y1={GATE.y - 54 + i * 26} x2={522} y2={GATE.y - 54 + i * 26} stroke="var(--danger)" strokeWidth={1.6} />
          </g>
        </motion.g>
      ))}
      <Lbl x={470} y={208} size={11.5} fill="var(--danger)">
        {labels.vanishTag}
      </Lbl>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.4 }}>
        <Chip x={690} y={GATE.y - 58} label={PUB} color={ACC} fontSize={13} h={26} glow />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: the translation moment ---------- */

function StepTranslate({ labels }: { labels: NatLabels }) {
  const before = { src: "192.168.1.10:51723", dst: "93.184.216.34:443" };
  const after = { src: "203.0.113.7:40001", dst: "93.184.216.34:443" };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* packet BEFORE */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={64} y={150} width={264} height={110} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <Lbl x={196} y={172} size={12.5} weight={700} fill={CYAN}>
          {`${labels.outboundPacket} · ${labels.before}`}
        </Lbl>
        <text x={86} y={208} className="svg-lbl" fontSize={11} dominantBaseline="middle" fill="var(--ink-2)">
          {labels.srcLabel}
        </text>
        <text x={168} y={208} className="svg-lbl" fontSize={13.5} fontWeight={700} dominantBaseline="middle" fill="var(--ink)">
          {before.src}
        </text>
        <text x={86} y={236} className="svg-lbl" fontSize={11} dominantBaseline="middle" fill="var(--ink-2)">
          {labels.dstLabel}
        </text>
        <text x={168} y={236} className="svg-lbl" fontSize={13.5} fontWeight={700} dominantBaseline="middle" fill="var(--ink-2)">
          {before.dst}
        </text>
      </motion.g>

      {/* the gateway transform */}
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: "480px 205px" }}>
        <rect x={400} y={150} width={160} height={110} rx={14} fill="var(--accent-tint)" stroke={ACC} strokeWidth={2} />
        <Device x={480} y={192} kind="router" color={ACC} scale={1.05} />
        <path d="M 336 205 L 396 205" stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M 388 197 L 398 205 L 388 213" fill="none" stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M 564 205 L 624 205" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M 616 197 L 626 205 L 616 213" fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
      </motion.g>

      {/* packet AFTER */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <rect x={630} y={150} width={266} height={110} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={763} y={172} size={12.5} weight={700} fill={AMBER}>
          {`${labels.translatedPacket} · ${labels.after}`}
        </Lbl>
        <text x={652} y={208} className="svg-lbl" fontSize={11} dominantBaseline="middle" fill="var(--ink-2)">
          {labels.srcLabel}
        </text>
        <text x={734} y={208} className="svg-lbl" fontSize={13.5} fontWeight={700} dominantBaseline="middle" fill={AMBER}>
          {after.src}
        </text>
        <text x={652} y={236} className="svg-lbl" fontSize={11} dominantBaseline="middle" fill="var(--ink-2)">
          {labels.dstLabel}
        </text>
        <text x={734} y={236} className="svg-lbl" fontSize={13.5} fontWeight={700} dominantBaseline="middle" fill="var(--ink-2)">
          {after.dst}
        </text>
      </motion.g>

      {/* the table records in the same instant */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, ...EASE }}>
        <rect x={330} y={300} width={300} height={104} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={480} y={326} size={12.5} weight={700} fill="var(--ink)">
          {labels.natTable}
        </Lbl>
        <rect x={350} y={344} width={260} height={32} rx={8} fill={`color-mix(in srgb, ${AMBER} 14%, var(--card))`} stroke={AMBER} strokeWidth={1.6} />
        <text x={480} y={361} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
          {labels.tableRowNew}
        </text>
      </motion.g>

      <Lbl x={480} y={452} size={13.5} fill="var(--ink-2)">
        {labels.sameInstant}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: the reply finds its owner ---------- */

/* staggered lanes so no reply line ever crosses another device */
const LANES = [
  { key: "pc" as const, x: 165, y: 215, ip: "192.168.1.10", port: "40001", color: CYAN },
  { key: "phone" as const, x: 285, y: 262, ip: "192.168.1.11", port: "40002", color: GREEN },
  { key: "tv" as const, x: 165, y: 330, ip: "192.168.1.12", port: "40003", color: VIOLET },
  { key: "laptop" as const, x: 285, y: 377, ip: "192.168.1.13", port: "40004", color: AMBER },
];

function StepReturn({ labels }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.returnHint}
      </Lbl>

      <path d={HOUSE_D} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />

      {LANES.map((d) => (
        <HomeDevice key={d.key} d={d as unknown as (typeof DEVICES)[number]} label={labels[d.key]} />
      ))}

      {/* replies: cloud → router, router → wall, wall → device per lane */}
      <Device x={520} y={250} kind="router" color={ACC} scale={1.25} />
      <Device x={800} y={250} kind="cloud" color="var(--ink-2)" scale={1.15} />
      <Chip x={690} y={190} label={labels.replyTo} color={ACC} fontSize={12} h={26} glow />
      <Wire d="M 756 250 L 560 250" color="var(--ink-3)" width={2} />

      {LANES.map((d, i) => (
        <motion.g key={d.port} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.22, duration: 0.4 }}>
          {/* router → wall entry at lane height */}
          <path
            d={`M 486 ${250 + (i - 1.5) * 12} C 452 ${d.y - 6} 428 ${d.y} 398 ${d.y}`}
            fill="none"
            stroke={d.color}
            strokeWidth={1.8}
            strokeDasharray="5 5"
          />
          {/* wall → device along the lane */}
          <line x1={396} y1={d.y} x2={d.x + 56} y2={d.y} stroke={d.color} strokeWidth={1.8} strokeDasharray="5 5" />
          <path d={`M ${d.x + 46} ${d.y - 7} L ${d.x + 58} ${d.y} L ${d.x + 46} ${d.y + 7}`} fill="none" stroke={d.color} strokeWidth={1.8} strokeLinecap="round" />
          <Chip x={445} y={d.y - 26} label={d.port} color={d.color} fontSize={11} h={21} />
          <Check x={d.x + 58} y={d.y - 22} size={14} color={d.color} />
        </motion.g>
      ))}

      {/* the table — four live rows, 2×2 */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={340} y={440} width={360} height={92} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={520} y={462} size={12} weight={700} fill="var(--ink)">
          {labels.natTable}
        </Lbl>
        {LANES.map((r, i) => (
          <text
            key={r.port}
            x={362 + (i % 2) * 168}
            y={486 + Math.floor(i / 2) * 22}
            className="svg-lbl"
            fontSize={11.5}
            fontWeight={600}
            dominantBaseline="middle"
            fill={r.color}
          >
            {`${r.port} · ${r.ip}`}
          </text>
        ))}
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the wall ---------- */

function StepWalls({ labels }: { labels: NatLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={820} y={240} kind="cloud" color="var(--ink-2)" scale={1.2} />
      <Device x={560} y={240} kind="router" color={ACC} scale={1.3} />

      {/* the unsolicited packet */}
      <motion.g initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={680} y={196} width={210} height={44} rx={10} fill="var(--card)" stroke="var(--danger)" strokeWidth={1.8} />
        <Lbl x={785} y={218} size={12} fill="var(--danger)">
          {`${labels.unsolicited} · :51400`}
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
          {labels.bounced}
        </Lbl>
      </motion.g>

      {/* the table WITHOUT a matching row */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <rect x={380} y={300} width={320} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={540} y={324} size={12.5} weight={700} fill="var(--ink)">
          {labels.natTable}
        </Lbl>
        {["40001 · 192.168.1.10", "40002 · 192.168.1.11", "40003 · 192.168.1.12"].map((row, i) => (
          <text key={row} x={404} y={350 + i * 24} className="svg-lbl" fontSize={12} dominantBaseline="middle" fill="var(--ink-2)">
            {row}
          </text>
        ))}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.4 }}>
          <Lbl x={540} y={418} size={12} fill="var(--danger)" weight={700}>
            {`51400 · ${labels.noEntry}`}
          </Lbl>
        </motion.g>
      </motion.g>

      <Note x={64} y={170} w={280} title={labels.dualNatureTitle} lines={labels.dualNatureLines} color={ACC} lineH={19} />
    </motion.g>
  );
}
