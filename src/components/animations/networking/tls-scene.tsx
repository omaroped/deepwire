"use client";

/* ============================================================
   TLS 1.3 guided scene (960×540)
   Protocol truth per RFC 8446:
   1. ClientHello — real TLS 1.3 suite names + ECDHE key_share
   2. ServerHello + chosen suite, then Certificate; the browser
      traces the chain of trust (site ← intermediate ← root in the trust store)
   3. ECDHE panel: A = g^a and B = g^b cross the wire; the
      shared key g^ab forms at both ends; the tap sees nothing
   4. the encrypted session — AES-GCM symmetric, scrambled in
      flight, unlocked on arrival
   5. two Finished messages cross (causal), integrity seal,
      padlock + https, the whole thing in 1-RTT
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { TlsLabels } from "./tls-labels";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import {
  MTlsStage, MStepHello, MStepCert, MStepKeys, MStepSession, MStepFinished,
} from "./tls-scene-mobile";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-networking)";

/* deterministic scrambled blocks (shared pattern) */
const BYTES: Array<[number, number, number]> = [
  [0, 0, 16], [18, 0, 9], [29, 0, 22], [53, 0, 13],
  [0, 13, 24], [26, 13, 11], [39, 13, 19],
  [0, 26, 12], [14, 26, 21], [37, 26, 14],
];

export function TlsScene({ step, labels }: GuidedSceneProps<TlsLabels>) {
  const L = labels;
  /* ORDERS 13:25 (the HELD tls to the ACCEPTED bar): the authored
     stacked phone composition renders below 640 px (its own vertical
     layout, ≥ 40 u in-svg text, HTML teaching panel). */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MTlsStage labels={L}>
        {step === 0 ? <MStepHello labels={L} /> : null}
        {step === 1 ? <MStepCert labels={L} /> : null}
        {step === 2 ? <MStepKeys labels={L} /> : null}
        {step === 3 ? <MStepSession labels={L} /> : null}
        {step === 4 ? <MStepFinished labels={L} /> : null}
      </MTlsStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-13 · TLS 1.3" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepHello labels={L} /> : null}
      {step === 1 ? <StepCert labels={L} /> : null}
      {step === 2 ? <StepKeys labels={L} /> : null}
      {step === 3 ? <StepSession labels={L} /> : null}
      {step === 4 ? <StepFinished labels={L} /> : null}
    </Scene>
  );
}

/* ---------- shared endpoint pair ---------- */

function Pair({ labels, y = 150 }: { labels: TlsLabels; y?: number }) {
  return (
    <g>
      <Device x={170} y={y} kind="laptop" label={labels.client} color={CYAN} scale={1.25} />
      <Device x={790} y={y} kind="server" label={labels.server} color={GREEN} scale={1.25} />
      {/* FL1 s5 addendum: lifelines start BELOW the device labels (the
          scale-1.25 label's Arabic descender box reaches ≈ y+61; the old
          y+44 start ran straight through the label box — the tcp-udp
          lifeline class). Bottom stays y2=470. */}
      <line x1={170} y1={y + 66} x2={170} y2={470} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 6" opacity={0.6} />
      <line x1={790} y1={y + 66} x2={790} y2={470} stroke="var(--ink-3)" strokeWidth={1.3} strokeDasharray="4 6" opacity={0.6} />
    </g>
  );
}

/* ---------- Step 1: ClientHello ---------- */

function StepHello({ labels }: { labels: TlsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.helloHint}
      </Lbl>
      <Pair labels={labels} />

      {/* ClientHello message */}
      <motion.g initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <path d="M 220 208 L 740 208" stroke={CYAN} strokeWidth={2.6} />
        <path d="M 728 200 L 742 208 L 728 216" fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />
        <Chip x={480} y={182} label={labels.clientHello} color={CYAN} fontSize={15} h={32} w={190} glow />

        {/* message contents */}
        <rect x={330} y={252} width={300} height={110} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={352} y={284} size={11} anchor="start" fill="var(--ink-2)">
          {labels.suitesRow}
        
            </Lbl>
        <Lbl x={352} y={302} size={12} weight={700} anchor="start" fill="var(--ink)">
          {labels.suitesValue}
        
            </Lbl>
        <Lbl x={352} y={330} size={11} anchor="start" fill="var(--ink-2)">
          {labels.keyShareRow}
        
            </Lbl>
        <rect x={352} y={340} width={110} height={6} rx={3} fill={VIOLET} opacity={0.8} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: ServerHello + the chain of trust ---------- */

function CertCard({ x, y, title, color, w = 200, h = 66 }: { x: number; y: number; title: string; color: string; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <rect x={x + w - 26} y={y + h / 2 - 11} width={22} height={22} rx={4} fill={`color-mix(in srgb, ${color} 22%, var(--card))`} stroke={color} strokeWidth={1.2} />
      <path d={`M ${x + w - 22} ${y + h / 2 - 5} l 7 7 l 9 -12`} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <Lbl x={x + 16} y={y + h / 2 + 1} size={13} weight={700} anchor="start" fill="var(--ink)">
        {title}
      
            </Lbl>
    </g>
  );
}

function StepCert({ labels }: { labels: TlsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.certHint}
      </Lbl>
      <Pair labels={labels} />

      {/* ServerHello flight */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.35 }}>
        <path d="M 740 200 L 220 200" stroke={GREEN} strokeWidth={2.6} />
        <path d="M 232 192 L 218 200 L 232 208" fill="none" stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" />
        <Chip x={330} y={174} label={labels.serverHello} color={GREEN} fontSize={13} h={28} w={170} />
        <Chip x={620} y={174} label={labels.certificate} color={VIOLET} fontSize={13} h={28} w={160} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.35 }}>
        <Chip x={480} y={238} label={labels.chosenSuite} color={GREEN} fontSize={12} h={27} w={330} />
      </motion.g>

      {/* the chain of trust — browser side */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, ...EASE }}>
        <Lbl x={480} y={296} size={13} weight={700} fill="var(--ink)">
          {labels.chainTitle}
        </Lbl>
        {/* site ← intermediate ← root */}
        <CertCard x={120} y={322} title={labels.siteCert} color={VIOLET} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.3 }}>
          <path d="M 326 355 L 386 355" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 4" />
          <path d="M 378 348 L 390 355 L 378 362" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />
          <CertCard x={392} y={322} title={labels.intermediateCert} color={AMBER} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.45, duration: 0.3 }}>
          <path d="M 598 355 L 658 355" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 4" />
          <path d="M 650 348 L 662 355 L 650 362" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />
          {/* the root sits inside the trust store box */}
          <rect x={640} y={308} width={280} height={94} rx={14} fill="var(--accent-tint)" stroke={ACC} strokeWidth={1.6} strokeDasharray="7 5" />
          <Lbl x={780} y={326} size={12} fill="var(--accent-deep)">
            {labels.trustStore}
          </Lbl>
          <CertCard x={660} y={336} title={labels.rootCert} color={GREEN} w={240} h={54} />
        </motion.g>
        <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.8, ...EASE }} style={{ transformOrigin: "480px 436px" }}>
          <Check x={445} y={436} size={18} color={GREEN} />
          {/* the caption rides clear RIGHT of the check (the scene-overlap-desktop
              finding, owner w4): at x=510 the EN box («identity confirmed»,
              half-width ≈ 58.5) poked 6u past the Check@445,436 box
              (r = 11·18/18 + 1.5 = 12.5 → right edge 457.5); x=530 puts the
              EN left edge at 471.5 — 14u clear — and the AR string
              («الهوية مؤكدة», narrower) clears further; both right edges
              stay < 640 (the trust-store box, y-disjoint anyway). Never an
              ALLOWED entry. */}
          <Lbl x={530} y={436} size={13.5} weight={700} fill={GREEN}>
            {labels.identityConfirmed}
          </Lbl>
        </motion.g>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: the key that never traveled ---------- */

function StepKeys({ labels }: { labels: TlsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.keysHint}
      </Lbl>

      {/* client side */}
      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={90} y={160} width={270} height={130} rx={14} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
        <Lbl x={225} y={188} size={13} weight={700} fill={CYAN}>
          {labels.clientPrivate}
        </Lbl>
        <Lbl x={225} y={222} size={13} fill="var(--ink-2)">
          {`${labels.sendsLabel}: ${labels.aWire}`}
        </Lbl>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
          <rect x={130} y={244} width={190} height={30} rx={8} fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`} stroke={GREEN} strokeWidth={1.6} />
          <Lbl x={225} y={259} size={12.5} weight={700} anchor="middle" fill={GREEN}>
            {labels.sharedSecret}
          
            </Lbl>
        </motion.g>
      </motion.g>

      {/* server side */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={600} y={160} width={270} height={130} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={735} y={188} size={13} weight={700} fill={GREEN}>
          {labels.serverPrivate}
        </Lbl>
        <Lbl x={735} y={222} size={13} fill="var(--ink-2)">
          {`${labels.sendsLabel}: ${labels.bWire}`}
        </Lbl>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
          <rect x={640} y={244} width={190} height={30} rx={8} fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`} stroke={GREEN} strokeWidth={1.6} />
          <Lbl x={735} y={259} size={12.5} weight={700} anchor="middle" fill={GREEN}>
            {labels.sharedSecret}
          
            </Lbl>
        </motion.g>
      </motion.g>

      {/* the wire + what crosses it */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.35 }}>
        <path d="M 366 190 C 430 176 530 176 594 190" fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="6 5" />
        <Chip x={430} y={158} label={labels.aWire} color={CYAN} fontSize={12.5} h={26} />
        <path d="M 594 220 C 530 234 430 234 366 220" fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="6 5" />
        <Chip x={530} y={240} label={labels.bWire} color={GREEN} fontSize={12.5} h={26} />
      </motion.g>

      {/* the tap in the middle sees nothing */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <rect x={392} y={300} width={176} height={84} rx={12} fill="var(--card)" stroke="var(--danger)" strokeWidth={1.8} />
        <Lbl x={480} y={324} size={12} fill="var(--danger)" weight={700}>
          {labels.tapLabel}
        </Lbl>
        {BYTES.map(([bx, by, bw], i) => (
          <rect key={i} x={414 + bx} y={338 + by * 0.6} width={bw} height={7} rx={2} fill={i % 2 ? "var(--ink-3)" : "var(--danger)"} opacity={0.5} />
        ))}
        <Lbl x={480} y={406} size={11} fill="var(--ink-2)">
          {labels.tapSees}
        </Lbl>
      </motion.g>

      <Lbl x={480} y={452} size={13.5} fill="var(--ink-2)">
        {labels.keyNeverTraveled}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: the encrypted session ---------- */

function StepSession({ labels }: { labels: TlsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.sessionHint}
      </Lbl>

      <Device x={170} y={300} kind="laptop" label={labels.client} color={CYAN} scale={1.35} />
      <Device x={790} y={300} kind="server" label={labels.server} color={GREEN} scale={1.35} />
      <Wire d="M 220 300 L 740 300" color="var(--ink-3)" width={2} />

      {/* the packet mid-flight — fully scrambled */}
      <motion.g initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, ...EASE }} style={{ transformOrigin: "480px 300px" }}>
        <rect x={400} y={252} width={160} height={96} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        {BYTES.map(([bx, by, bw], i) => (
          <rect key={i} x={420 + bx} y={272 + by} width={bw} height={8} rx={2} fill={i % 2 ? VIOLET : "var(--ink-3)"} opacity={0.6} />
        ))}
        <Chip x={480} y={372} label={labels.scrambledPacket} color={VIOLET} fontSize={11} h={24} glow />
        <Lbl x={480} y={404} size={12} weight={700} fill="var(--ink-2)">
          {labels.recordLine}
        </Lbl>
      </motion.g>

      {/* symmetric encryption chips at both ends */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.35 }}>
        <Chip x={170} y={400} label={labels.symmetricChip} color={CYAN} fontSize={11.5} h={26} />
        <Chip x={790} y={400} label={labels.symmetricChip} color={GREEN} fontSize={11.5} h={26} />
      </motion.g>

      {/* unlocks on arrival */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <Check x={880} y={222} size={18} color={GREEN} />
        <Lbl x={880} y={250} size={11} fill={GREEN}>
          {labels.unlocksOnArrival}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: Finished ×2 + the padlock ---------- */

function StepFinished({ labels }: { labels: TlsLabels }) {
  /* causal: server Finished departs t0=210, arrives t1=280;
     client Finished departs exactly at t1, arrives t2=350 */
  const t0 = 210;
  const t1 = 280;
  const t2 = 350;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.finishedHint}
      </Lbl>
      <Pair labels={labels} />

      {/* server Finished */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.3 }}>
        <line x1={740} y1={t0} x2={220} y2={t1} stroke={GREEN} strokeWidth={2.6} />
        <path d={`M 232 ${t1 - 7} L 220 ${t1} L 232 ${t1 + 7}`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" />
        <Chip x={480} y={t0 - 26} label={labels.finishedMac} color={GREEN} fontSize={13} h={28} w={200} glow />
      </motion.g>

      {/* client Finished — departs exactly on arrival */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.3 }}>
        <line x1={220} y1={t1} x2={740} y2={t2} stroke={CYAN} strokeWidth={2.6} />
        <path d={`M 728 ${t2 - 7} L 740 ${t2} L 728 ${t2 + 7}`} fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />
        <Chip x={480} y={(t1 + t2) / 2 - 26} label={labels.finishedMac} color={CYAN} fontSize={13} h={28} w={200} />
      </motion.g>

      {/* integrity seal */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, ...EASE }} style={{ transformOrigin: "480px 400px" }}>
        <rect x={350} y={376} width={260} height={48} rx={12} fill={`color-mix(in srgb, ${GREEN} 12%, var(--card))`} stroke={GREEN} strokeWidth={1.8} />
        <Check x={386} y={400} size={17} color={GREEN} />
        <Lbl x={496} y={400} size={13.5} weight={700} anchor="middle" fill={GREEN}>
          {labels.integritySeal}
        
            </Lbl>
      </motion.g>

      {/* padlock + https + 1-RTT */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <rect x={330} y={448} width={140} height={34} rx={17} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <rect x={344} y={462} width={12} height={10} rx={2.5} fill={GREEN} />
        <path d="M 346 462 L 346 458 a 4 4 0 0 1 8 0 L 354 458 L 354 462" fill="none" stroke={GREEN} strokeWidth={2} />
        <Lbl x={410} y={466} size={12.5} weight={700} anchor="middle" fill={GREEN}>
          {labels.padlockHttps}
        
            </Lbl>
        <Chip x={610} y={465} label={labels.oneRtt} color={AMBER} fontSize={12.5} h={30} w={190} />
      </motion.g>
    </motion.g>
  );
}
