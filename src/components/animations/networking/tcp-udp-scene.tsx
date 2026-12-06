"use client";

/* ============================================================
   TCP vs UDP guided scene (960×540)
   Shared-clock causal truth: a response departs exactly when
   its request arrives; a timeout is a visible silence gap
   before any retransmission.
   ============================================================ */

import React from "react";
export { TCP_UDP_SCENE_LABELS } from "./tcp-udp-labels";
import { motion } from "framer-motion";
import { Scene, Device, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import { TCP_UDP_SCENE_LABELS, type TcpUdpLabels } from "./tcp-udp-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  MTcpUdpStage, MStepProtocols, MStepHandshake, MStepReliability, MStepSpeed, MStepUseCases,
} from "./tcp-udp-scene-mobile";

export function TcpUdpScene({ step, labels }: GuidedSceneProps<TcpUdpLabels>) {
  /* ORDERS 13:25 (tcp-udp to the ports bar): the authored stacked phone
     composition renders below 640 px (its own vertical layout, ≥ 38 u
     in-svg text, HTML teaching panel). */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MTcpUdpStage labels={labels}>
        {step === 0 ? <MStepProtocols labels={labels} /> : null}
        {step === 1 ? <MStepHandshake labels={labels} /> : null}
        {step === 2 ? <MStepReliability labels={labels} /> : null}
        {step === 3 ? <MStepSpeed labels={labels} /> : null}
        {step === 4 ? <MStepUseCases labels={labels} /> : null}
      </MTcpUdpStage>
    );
  }
  return (
    <Scene title={labels.title} dwg="DWG NET-11 · TCP/UDP" accentVar="var(--mod-networking)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>
      {step === 0 ? <StepTwoProtocols labels={labels} /> : null}
      {step === 1 ? <StepHandshake labels={labels} /> : null}
      {step === 2 ? <StepReliability labels={labels} /> : null}
      {step === 3 ? <StepSpeed labels={labels} /> : null}
      {step === 4 ? <StepUseCases labels={labels} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: two transport protocols ---------- */

function StepTwoProtocols({ labels }: { labels: TcpUdpLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* TCP lane */}
      <rect x={110} y={140} width={360} height={330} rx={16} fill="var(--card)" stroke="var(--net-green)" strokeWidth={1.8} />
      <Lbl x={290} y={186} size={24} weight={700} anchor="middle" fill="var(--net-green)">
        TCP
      
            </Lbl>
      <Lbl x={290} y={222} size={14} fill="var(--ink-2)">
        {labels.tcpTraits}
      </Lbl>
      <Lbl x={290} y={252} size={15} weight={700} anchor="middle" fill="var(--net-green)">
        {labels.tcpHeader}
      </Lbl>
      {/* UDP lane */}
      <rect x={490} y={140} width={360} height={330} rx={16} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.8} />
      <Lbl x={670} y={186} size={24} weight={700} anchor="middle" fill="var(--net-amber)">
        UDP
      
            </Lbl>
      <Lbl x={670} y={222} size={14} fill="var(--ink-2)">
        {labels.udpTraits}
      </Lbl>
      <Lbl x={670} y={252} size={15} weight={700} anchor="middle" fill="var(--net-amber)">
        {labels.udpHeader}
      </Lbl>
      {/* TCP icon: connected chain */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={168 + i * 40} y={300} width={30} height={30} rx={5} fill="none" stroke="var(--net-green)" strokeWidth={1.8} />
        ))}
        {[0, 1, 2].map((i) => (
          <line key={i} x1={198 + i * 40} y1={315} x2={208 + i * 40} y2={315} stroke="var(--net-green)" strokeWidth={1.8} />
        ))}
        <Lbl x={245} y={368} size={14} fill="var(--ink-2)">
          {labels.ordered}
        </Lbl>
        <Check x={400} y={430} size={20} color="var(--net-green)" />
      </motion.g>
      {/* UDP icon: free dots */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.4 }}>
        {[
          [540, 292],
          [580, 312],
          [620, 288],
          [660, 316],
          [700, 296],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={11} fill="none" stroke="var(--net-amber)" strokeWidth={1.8} />
        ))}
        <Lbl x={630} y={368} size={14} fill="var(--ink-2)">
          {labels.unordered}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: three-way handshake ---------- */

function StepHandshake({ labels }: { labels: TcpUdpLabels }) {
  /* client left, server right, timeline vertical */
  const cx = 240;
  const sx = 720;
  const t0 = 178; // SYN departs (FL1: below the device label — the old y=150 start grazed «العميل»'s box)
  const t1 = 250; // SYN arrives / SYN-ACK departs
  const t2 = 350; // SYN-ACK arrives / ACK departs
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* lifelines — FL1: start BELOW the device labels (the label at
          y+44 spans ≈ 155..173; the old y=160 start ran through it) */}
      <Device x={cx} y={120} kind="laptop" label={labels.client} color="var(--net-green)" />
      <Device x={sx} y={120} kind="server" label={labels.server} color="var(--net-green)" />
      <line x1={cx} y1={178} x2={cx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      <line x1={sx} y1={178} x2={sx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />

      {/* SYN: seq=1000 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.3 }}>
        <line x1={cx} y1={t0} x2={sx} y2={t1} stroke="var(--net-green)" strokeWidth={2} />
        <path d={`M ${sx - 12} ${t1 - 6} L ${sx} ${t1} L ${sx - 12} ${t1 + 6}`} fill="none" stroke="var(--net-green)" strokeWidth={2} />
        <Chip x={480} y={t0 - 26} label="SYN seq=1000" color="var(--net-green)" fontSize={14} w={150} glow />
      </motion.g>

      {/* SYN-ACK: seq=2000 ack=1001 — departs exactly at arrival.
          FL1 (§1 box 2): the wire BROKE behind the pill (dns-s4 class) —
          authored w so the break gap is pinned, two segments stop 8 u
          short of the pill box (360..600 at y 271..301) on each side. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.3 }}>
        <path d="M 720 250 L 608 273" stroke="var(--net-cyan)" strokeWidth={2} fill="none" />
        <path d="M 352 327 L 240 350" stroke="var(--net-cyan)" strokeWidth={2} fill="none" />
        <path d={`M ${cx + 12} ${t2 - 6} L ${cx} ${t2} L ${cx + 12} ${t2 + 6}`} fill="none" stroke="var(--net-cyan)" strokeWidth={2} />
        <Chip x={480} y={(t1 + t2) / 2 - 14} label="SYN-ACK seq=2000 ack=1001" color="var(--net-cyan)" fontSize={14} w={240} glow />
      </motion.g>

      {/* ACK — FL1: same break behind the authored-w pill (405..555 at
          y 361..391); segments stop 8 u short on each side */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.3 }}>
        <path d="M 240 350 L 397 376" stroke="var(--net-violet)" strokeWidth={2} fill="none" />
        <path d="M 563 404 L 720 430" stroke="var(--net-violet)" strokeWidth={2} fill="none" />
        <path d={`M ${sx - 12} 424 L ${sx} 430 L ${sx - 12} 436`} fill="none" stroke="var(--net-violet)" strokeWidth={2} />
        <Chip x={480} y={(t2 + 430) / 2 - 14} label="ACK ack=2001" color="var(--net-violet)" fontSize={14} w={150} glow />
      </motion.g>

      {/* established badge — state-sync rulebook */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.7, ...EASE }} style={{ transformOrigin: "480px 490px" }}>
        <rect x={368} y={466} width={224} height={36} rx={18} fill="var(--net-green)" opacity={0.14} />
        <Lbl x={480} y={484} size={15} fill="var(--net-green)" weight={700}>
          {labels.established}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: TCP reliability (loss → silence → retransmit) ---------- */

function StepReliability({ labels }: { labels: TcpUdpLabels }) {
  const cx = 200;
  const sx = 740;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={cx} y={110} kind="laptop" label={labels.client} color="var(--net-green)" />
      <Device x={sx} y={110} kind="server" label={labels.server} color="var(--net-green)" />
      {/* FL1: lifelines start below the device labels (label ≈ y 145..163) */}
      <line x1={cx} y1={168} x2={cx} y2={480} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      <line x1={sx} y1={168} x2={sx} y2={480} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />

      {/* packet 1 delivered */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.3 }}>
        <line x1={cx} y1={190} x2={sx} y2={240} stroke="var(--net-green)" strokeWidth={2} />
        <Chip x={480} y={192} label="seq=1000 ✓" color="var(--net-green)" fontSize={13} w={130} />
        <Check x={sx} y={240} size={18} color="var(--net-green)" />
      </motion.g>

      {/* packet 2 lost mid-flight */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.3 }}>
        <line x1={cx} y1={280} x2={430} y2={305} stroke="var(--danger)" strokeWidth={2} strokeDasharray="5 5" />
        <Chip x={340} y={266} label="seq=2000 ✗" color="var(--danger)" fontSize={13} />
        <Cross x={452} y={310} size={18} color="var(--danger)" />
      </motion.g>

      {/* the timeout: a visible SILENCE GAP before any retransmit */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.35 }}>
        <rect x={430} y={330} width={280} height={44} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={570} y={352} size={14} fill="var(--ink-2)">
          {labels.timeoutSilence}
        </Lbl>
        <Lbl x={570} y={398} size={13} fill="var(--ink-2)">
          {labels.timeoutHint}
        </Lbl>
      </motion.g>

      {/* retransmission after the gap — FL1: the wire breaks behind the
          authored-w pill (410..550 at y 425..455); segments stop 8 u short */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.3 }}>
        <path d="M 200 418 L 402 434" stroke="var(--net-amber)" strokeWidth={2} fill="none" />
        <path d="M 558 447 L 740 462" stroke="var(--net-amber)" strokeWidth={2} fill="none" />
        <Chip x={480} y={440} label="seq=2000 ⟳" color="var(--net-amber)" fontSize={13} w={140} glow />
        <Check x={sx} y={462} size={18} color="var(--net-green)" />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: UDP speed ---------- */

function StepSpeed({ labels }: { labels: TcpUdpLabels }) {
  const cx = 200;
  const sx = 740;
  const rows = [190, 230, 270, 310, 350, 390, 430];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={cx} y={110} kind="laptop" label={labels.client} color="var(--net-amber)" />
      <Device x={sx} y={110} kind="server" label={labels.server} color="var(--net-amber)" />
      {/* FL1: lifelines start below the device labels */}
      <line x1={cx} y1={168} x2={cx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      <line x1={sx} y1={168} x2={sx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      {/* continuous stream, no acks, one lost without ceremony.
          FL1: the datagram captions sit 22 u BELOW their wire (was y+8 —
          the wire's y+5.5 at the caption's x ran through the glyphs). */}
      {rows.map((y, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 + i * 0.12, duration: 0.3 }}
        >
          <line
            x1={cx}
            y1={y}
            x2={i === 3 ? 430 : sx}
            y2={i === 3 ? y + 10 : y + 8}
            stroke={i === 3 ? "var(--danger)" : "var(--net-amber)"}
            strokeWidth={2}
            strokeDasharray={i === 3 ? "5 5" : undefined}
          />
          {i === 3 ? (
            <>
              <Cross x={452} y={y + 12} size={16} color="var(--danger)" />
              <Lbl x={570} y={y + 12} size={13} fill="var(--danger)">
                {labels.lostNoRetry}
              </Lbl>
            </>
          ) : (
            <Lbl x={570} y={y + 22} size={12.5} fill="var(--ink-2)">
              {`${labels.datagramTag} ${i + 1} · ${labels.datagramHdr}`}
            </Lbl>
          )}
        </motion.g>
      ))}
      {/* FL1 (ORDERS 08:18 side note / 09:18 polish note): the hint is
          middle-anchored at x=480 and wide enough (EN 61 chars ≈ 415 u)
          to reach into the DWG title plate's x-range (14..350) — at y=494
          its descenders crossed the plate's top edge (496), live-measured
          403 u² EN / 106 u² AR (scripts/w2c3-plate-probe.mjs). Lifted to
          478: ~11 u clear of the plate, ~10 u clear of datagram 7's
          caption above — both locales, no copy change. Pinned by the
          tcp-udp-scene law's FL1 check. */}
      <Lbl x={480} y={478} size={14} fill="var(--ink-2)">
        {labels.udpHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: when to use which ---------- */

function StepUseCases({ labels }: { labels: TcpUdpLabels }) {
  const cases = [
    /* per-locale names (the AR desktop page showed "Video Stream" etc. in English) */
    { x: 250, label: labels.useHttp, use: "TCP", color: "var(--net-green)" },
    { x: 250, label: labels.useSsh, use: "TCP", color: "var(--net-green)" },
    { x: 250, label: labels.useMail, use: "TCP", color: "var(--net-green)" },
    { x: 710, label: labels.useVideo, use: "UDP", color: "var(--net-amber)" },
    { x: 710, label: labels.useVoip, use: "UDP", color: "var(--net-amber)" },
    { x: 710, label: labels.useGame, use: "UDP", color: "var(--net-amber)" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {cases.map((c, i) => (
        <motion.g
          key={c.label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.1, ...EASE }}
        >
          <rect x={c.x - 130} y={160 + i * 62} width={260} height={46} rx={12} fill="var(--card)" stroke={c.color} strokeWidth={1.6} />
          <Lbl x={c.x - 100} y={183 + i * 62} size={15} weight={600} anchor="start" fill="var(--stage-ink)">
            {c.label}
          </Lbl>
          <rect x={c.x + 30} y={167 + i * 62} width={96} height={32} rx={16} fill={c.color} opacity={0.16} />
          <Lbl x={c.x + 78} y={183 + i * 62} size={14} fill={c.color} weight={700}>
            {labels.portTags[i]}
          </Lbl>
        </motion.g>
      ))}
      <Lbl x={480} y={120} size={15} fill="var(--ink-2)">
        {labels.useCaseHint}
      </Lbl>
    </motion.g>
  );
}
