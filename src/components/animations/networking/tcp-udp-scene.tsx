"use client";

/* ============================================================
   M41 — TCP vs UDP guided scene (960×540)
   Shared-clock causal truth: a response departs exactly when
   its request arrives; a timeout is a visible silence gap
   before any retransmission.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

export function TcpUdpScene({ step, labels }: GuidedSceneProps) {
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

function StepTwoProtocols({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* TCP lane */}
      <rect x={110} y={140} width={360} height={330} rx={16} fill="var(--card)" stroke="var(--net-green)" strokeWidth={1.8} />
      <text x={290} y={186} className="svg-lbl" fontSize={24} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--net-green)">
        TCP
      </text>
      <Lbl x={290} y={222} size={14} fill="var(--ink-2)">
        {labels.tcpTraits}
      </Lbl>
      {/* UDP lane */}
      <rect x={490} y={140} width={360} height={330} rx={16} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={1.8} />
      <text x={670} y={186} className="svg-lbl" fontSize={24} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--net-amber)">
        UDP
      </text>
      <Lbl x={670} y={222} size={14} fill="var(--ink-2)">
        {labels.udpTraits}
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

function StepHandshake({ labels }: { labels: Record<string, string> }) {
  /* client left, server right, timeline vertical */
  const cx = 240;
  const sx = 720;
  const t0 = 150; // SYN departs
  const t1 = 250; // SYN arrives / SYN-ACK departs
  const t2 = 350; // SYN-ACK arrives / ACK departs
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* lifelines */}
      <Device x={cx} y={120} kind="laptop" label={labels.client} color="var(--net-green)" />
      <Device x={sx} y={120} kind="server" label={labels.server} color="var(--net-green)" />
      <line x1={cx} y1={160} x2={cx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      <line x1={sx} y1={160} x2={sx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />

      {/* SYN: seq=1000 */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.3 }}>
        <line x1={cx} y1={t0} x2={sx} y2={t1} stroke="var(--net-green)" strokeWidth={2} />
        <path d={`M ${sx - 12} ${t1 - 6} L ${sx} ${t1} L ${sx - 12} ${t1 + 6}`} fill="none" stroke="var(--net-green)" strokeWidth={2} />
        <Chip x={480} y={t0 - 26} label="SYN seq=1000" color="var(--net-green)" fontSize={14} glow />
      </motion.g>

      {/* SYN-ACK: seq=2000 ack=1001 — departs exactly at arrival */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.3 }}>
        <line x1={sx} y1={t1} x2={cx} y2={t2} stroke="var(--net-cyan)" strokeWidth={2} />
        <path d={`M ${cx + 12} ${t2 - 6} L ${cx} ${t2} L ${cx + 12} ${t2 + 6}`} fill="none" stroke="var(--net-cyan)" strokeWidth={2} />
        <Chip x={480} y={(t1 + t2) / 2 - 14} label="SYN-ACK seq=2000 ack=1001" color="var(--net-cyan)" fontSize={14} glow />
      </motion.g>

      {/* ACK */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.3 }}>
        <line x1={cx} y1={t2} x2={sx} y2={430} stroke="var(--net-violet)" strokeWidth={2} />
        <path d={`M ${sx - 12} 424 L ${sx} 430 L ${sx - 12} 436`} fill="none" stroke="var(--net-violet)" strokeWidth={2} />
        <Chip x={480} y={(t2 + 430) / 2 - 14} label="ACK ack=2001" color="var(--net-violet)" fontSize={14} glow />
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

function StepReliability({ labels }: { labels: Record<string, string> }) {
  const cx = 200;
  const sx = 740;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={cx} y={110} kind="laptop" label={labels.client} color="var(--net-green)" />
      <Device x={sx} y={110} kind="server" label={labels.server} color="var(--net-green)" />
      <line x1={cx} y1={150} x2={cx} y2={480} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      <line x1={sx} y1={150} x2={sx} y2={480} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />

      {/* packet 1 delivered */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.3 }}>
        <line x1={cx} y1={190} x2={sx} y2={240} stroke="var(--net-green)" strokeWidth={2} />
        <Chip x={480} y={196} label="seq=1000 ✓" color="var(--net-green)" fontSize={13} />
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

      {/* retransmission after the gap */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.3 }}>
        <line x1={cx} y1={418} x2={sx} y2={462} stroke="var(--net-amber)" strokeWidth={2} />
        <Chip x={480} y={440} label="seq=2000 ⟳" color="var(--net-amber)" fontSize={13} glow />
        <Check x={sx} y={462} size={18} color="var(--net-green)" />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: UDP speed ---------- */

function StepSpeed({ labels }: { labels: Record<string, string> }) {
  const cx = 200;
  const sx = 740;
  const rows = [190, 230, 270, 310, 350, 390, 430];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Device x={cx} y={110} kind="laptop" label={labels.client} color="var(--net-amber)" />
      <Device x={sx} y={110} kind="server" label={labels.server} color="var(--net-amber)" />
      <line x1={cx} y1={150} x2={cx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      <line x1={sx} y1={150} x2={sx} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 6" />
      {/* continuous stream, no acks, one lost without ceremony */}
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
            <Lbl x={570} y={y + 8} size={12.5} fill="var(--ink-2)">
              {`datagram ${i + 1}`}
            </Lbl>
          )}
        </motion.g>
      ))}
      <Lbl x={480} y={494} size={14} fill="var(--ink-2)">
        {labels.udpHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: when to use which ---------- */

function StepUseCases({ labels }: { labels: Record<string, string> }) {
  const cases = [
    { x: 250, label: "HTTP/HTTPS", use: "TCP", color: "var(--net-green)" },
    { x: 250, label: "SSH", use: "TCP", color: "var(--net-green)" },
    { x: 250, label: "Email SMTP", use: "TCP", color: "var(--net-green)" },
    { x: 710, label: "Video Stream", use: "UDP", color: "var(--net-amber)" },
    { x: 710, label: "VoIP Calls", use: "UDP", color: "var(--net-amber)" },
    { x: 710, label: "Online Gaming", use: "UDP", color: "var(--net-amber)" },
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
          <text x={c.x - 100} y={183 + i * 62} className="svg-lbl" fontSize={15} fontWeight={600} dominantBaseline="middle" fill="var(--stage-ink)">
            {c.label}
          </text>
          <rect x={c.x + 62} y={167 + i * 62} width={74} height={32} rx={16} fill={c.color} opacity={0.16} />
          <Lbl x={c.x + 99} y={183 + i * 62} size={14} fill={c.color} weight={700}>
            {c.use}
          </Lbl>
        </motion.g>
      ))}
      <Lbl x={480} y={120} size={15} fill="var(--ink-2)">
        {labels.useCaseHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- labels ---------- */

export interface TcpUdpLabels {
  title: string;
  tcpTraits: string;
  udpTraits: string;
  ordered: string;
  unordered: string;
  client: string;
  server: string;
  established: string;
  timeoutSilence: string;
  timeoutHint: string;
  lostNoRetry: string;
  udpHint: string;
  useCaseHint: string;
}

export const TCP_UDP_SCENE_LABELS: Record<"ar" | "en", TcpUdpLabels> = {
  ar: {
    title: "TCP مقابل UDP",
    tcpTraits: "موثوق · مرتَّب · بطيء نسبيًا",
    udpTraits: "سريع · بلا اتصال · بلا ضمان",
    ordered: "الحزم تصل مرتَّبة ومضمونة",
    unordered: "الحزم مستقلة، قد تضيع",
    client: "العميل",
    server: "الخادم",
    established: "الاتصال ESTABLISHED ✓",
    timeoutSilence: "… صمت … لا إعادة إرسال قبل انتهاء المهلة",
    timeoutHint: "المهلة (Timeout) هي ثمن الموثوقية: انتظار قبل التكرار",
    lostNoRetry: "ضاعت — ولا إعادة إرسال",
    udpHint: "UDP يرسل باستمرار دون انتظار إشعارات الاستلام (ACK)",
    useCaseHint: "القاعدة: الكمال يختار TCP، والآنية تختار UDP",
  },
  en: {
    title: "TCP vs UDP",
    tcpTraits: "Reliable · ordered · slower",
    udpTraits: "Fast · connectionless · no guarantees",
    ordered: "Packets arrive ordered and guaranteed",
    unordered: "Datagrams are independent; may be lost",
    client: "Client",
    server: "Server",
    established: "Connection ESTABLISHED ✓",
    timeoutSilence: "… silence … no retransmit until the timeout expires",
    timeoutHint: "The timeout is the price of reliability: wait, then repeat",
    lostNoRetry: "Lost — and never retried",
    udpHint: "UDP streams continuously without waiting for acknowledgments",
    useCaseHint: "The rule: completeness chooses TCP, liveness chooses UDP",
  },
};
