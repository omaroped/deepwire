"use client";

/* ============================================================
   TLS scene — MOBILE step views (L13; see tls-scene-mobile.tsx for
   the contract). Five authored vertical compositions in the desktop
   960×540 viewBox: every in-SVG label ≥ 40 u (≥ 12.9 px rendered at
   390 AND 360); the teaching panel is HTML at 12–16 CSS px.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Lbl, Chip, Check, Wire } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { TlsLabels } from "./tls-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-networking)";
const DANGER = "var(--danger)";

/* deterministic scrambled blocks (the desktop's shared pattern) */
const BYTES: Array<[number, number, number]> = [
  [0, 0, 34], [40, 0, 22], [72, 0, 48],
  [0, 30, 52], [62, 30, 26], [98, 30, 42],
  [0, 60, 28], [38, 60, 46], [94, 60, 32],
];

function Endpoints({ labels: L, y }: { labels: TlsLabels; y: number }) {
  return (
    <g>
      <Device x={140} y={y} kind="laptop" color={CYAN} scale={1.5} />
      <Device x={820} y={y} kind="server" color={GREEN} scale={1.5} />
      <Lbl x={140} y={y + 78} size={40} weight={700} fill="var(--ink)">
        {L.client}
      </Lbl>
      <Lbl x={820} y={y + 78} size={40} weight={700} fill="var(--ink)">
        {L.server}
      </Lbl>
      <line x1={140} y1={y + 96} x2={140} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
      <line x1={820} y1={y + 96} x2={820} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
    </g>
  );
}

/* ---------- Step 1: ClientHello (real suites + key_share) ---------- */

export function MStepHello({ labels: L }: { labels: TlsLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Endpoints labels={L} y={84} />
        {/* ClientHello rides left → right */}
        <line x1={170} y1={260} x2={790} y2={260} stroke={CYAN} strokeWidth={3.2} />
        <path d="M 772 250 L 790 260 L 772 270" fill="none" stroke={CYAN} strokeWidth={3.2} strokeLinecap="round" />
        <Chip x={480} y={222} label={L.clientHello} color={CYAN} fontSize={40} h={70} w={430} />
        {/* the message card: real suites + the key share */}
        <rect x={100} y={306} width={760} height={190} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={2} />
        <Lbl x={140} y={352} size={40} fill="var(--ink-2)" anchor="start">
          {L.suitesRow}
        </Lbl>
        <Lbl x={140} y={404} size={40} weight={700} anchor="start" fill="var(--ink)">
          {L.suitesValue}
        </Lbl>
        <Lbl x={140} y={452} size={40} fill="var(--ink-2)" anchor="start">
          {L.keyShareRow}
        </Lbl>
        <rect x={560} y={440} width={240} height={12} rx={6} fill={VIOLET} opacity={0.8} />
      </MStage>
      <MPanel>
        <MHint text={L.helloHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: ServerHello + the chain of trust ---------- */

export function MStepCert({ labels: L }: { labels: TlsLabels }) {
  const certCard = (y: number, title: string, color: string) => (
    <g>
      <rect x={100} y={y} width={760} height={64} rx={12} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      <rect x={780} y={y + 10} width={44} height={44} rx={8} fill={`color-mix(in srgb, ${color} 22%, var(--card))`} stroke={color} strokeWidth={2} />
      <path d={`M 790 ${y + 34} l 12 12 l 16 -20`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <Lbl x={140} y={y + 32} size={40} weight={700} anchor="start" fill="var(--ink)">
        {title}
      </Lbl>
    </g>
  );
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* ServerHello + Certificate ride right → left */}
        <line x1={820} y1={96} x2={140} y2={96} stroke={GREEN} strokeWidth={3.2} />
        <path d="M 158 86 L 140 96 L 158 106" fill="none" stroke={GREEN} strokeWidth={3.2} strokeLinecap="round" />
        <Chip x={330} y={62} label={L.serverHello} color={GREEN} fontSize={38} h={64} w={380} />
        <Chip x={700} y={62} label={L.certificate} color={VIOLET} fontSize={38} h={64} w={280} />
        {/* ORDERS 15:10 fix 2: the chosen suite has its OWN row, clear of
            the ServerHello pill and its connector */}
        <Chip x={480} y={172} label={L.chosenSuite} color={GREEN} fontSize={38} h={66} w={700} />
        {/* the chain of trust — site ← intermediate ← root in the store */}
        <Lbl x={480} y={286} size={40} weight={700} fill="var(--ink)">
          {L.chainTitle}
        </Lbl>
        {certCard(316, L.siteCert, VIOLET)}
        <path d="M 480 380 L 480 390" stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="5 5" />
        {certCard(390, L.intermediateCert, AMBER)}
        {/* the trust store: label and root cert share ONE row, side by
            side with a 30 u gap — the AR label reads right-to-left from
            its own centre, so both bboxes stay apart (ORDERS 15:10) */}
        <rect x={80} y={466} width={800} height={72} rx={14} fill="var(--accent-tint)" stroke={ACC} strokeWidth={2.2} strokeDasharray="8 6" />
        <Lbl x={300} y={502} size={40} fill="var(--accent-deep)">
          {L.trustStore}
        </Lbl>
        <Chip x={740} y={502} label={L.rootCert} color={GREEN} fontSize={38} h={48} w={400} />
      </MStage>
      <MPanel>
        <MHint text={L.certHint} />
        <MRow label={L.identityConfirmed} value="✓" color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the key that never traveled ---------- */

export function MStepKeys({ labels: L }: { labels: TlsLabels }) {
  const keyCard = (y: number, title: string, color: string, sends: string) => (
    <g>
      <rect x={60} y={y} width={840} height={148} rx={18} fill="var(--card)" stroke={color} strokeWidth={2.4} />
      <Lbl x={140} y={y + 46} size={40} weight={700} anchor="start" fill={color}>
        {title}
      </Lbl>
      <Lbl x={140} y={y + 96} size={38} fill="var(--ink-2)" anchor="start">
        {sends}
      </Lbl>
    </g>
  );
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {keyCard(88, L.clientPrivate, CYAN, `${L.sendsLabel}: A = g^a`)}
        {keyCard(258, L.serverPrivate, GREEN, `${L.sendsLabel}: B = g^b`)}
        {/* what crosses the wire — A and B, never g^ab */}
        <Chip x={300} y={452} label="A = g^a" color={CYAN} fontSize={40} h={66} w={300} />
        <Chip x={660} y={452} label="B = g^b" color={GREEN} fontSize={40} h={66} w={300} />
        {/* the tap in the middle sees nothing */}
        <rect x={380} y={452} width={200} height={66} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2.4} />
        <Lbl x={480} y={478} size={40} fill={DANGER} weight={700}>
          {L.tapLabel}
        </Lbl>
        {BYTES.slice(0, 3).map(([bx, by, bw], i) => (
          <rect key={i} x={404 + bx * 0.9} y={496 + by * 0.3} width={bw * 0.7} height={8} rx={2} fill={i % 2 ? "var(--ink-3)" : DANGER} opacity={0.5} />
        ))}
      </MStage>
      <MPanel>
        <MHint text={L.keysHint} />
        <MRow label={L.tapLabel} value={L.keyNeverTraveled} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the encrypted session ---------- */

export function MStepSession({ labels: L }: { labels: TlsLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={140} y={210} kind="laptop" color={CYAN} scale={1.6} />
        <Device x={820} y={210} kind="server" color={GREEN} scale={1.6} />
        <Lbl x={140} y={288} size={40} weight={700} fill="var(--ink)">
          {L.client}
        </Lbl>
        <Lbl x={820} y={288} size={40} weight={700} fill="var(--ink)">
          {L.server}
        </Lbl>
        <Wire d="M 190 330 L 770 330" color="var(--ink-3)" width={2.6} />
        {/* the packet mid-flight — fully scrambled */}
        <rect x={330} y={244} width={300} height={172} rx={20} fill="var(--card)" stroke={VIOLET} strokeWidth={2.6} />
        {BYTES.map(([bx, by, bw], i) => (
          <rect key={i} x={356 + bx} y={272 + by} width={bw} height={12} rx={3} fill={i % 2 ? VIOLET : "var(--ink-3)"} opacity={0.6} />
        ))}
        <Chip x={480} y={448} label={L.scrambledPacket} color={VIOLET} fontSize={40} h={66} w={520} />
        <Check x={200} y={192} size={40} color={GREEN} />
        <Lbl x={408} y={194} size={40} fill={GREEN}>
          {L.unlocksOnArrival}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.sessionHint} />
        <MRow label={L.symmetricChip} value={L.client} color={CYAN} />
        <MRow label={L.symmetricChip} value={L.server} color={GREEN} />
        <MHint text={L.keyNeverTraveled} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: Finished ×2 (causal) + the padlock ---------- */

export function MStepFinished({ labels: L }: { labels: TlsLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Endpoints labels={L} y={64} />
        {/* server Finished rides right → left, client Finished answers on arrival */}
        <line x1={790} y1={236} x2={170} y2={296} stroke={GREEN} strokeWidth={3.2} />
        <Chip x={480} y={240} label={`${L.finishedMsg} · ${L.server}`} color={GREEN} fontSize={38} h={64} w={560} />
        <line x1={170} y1={296} x2={790} y2={356} stroke={CYAN} strokeWidth={3.2} />
        <Chip x={480} y={330} label={`${L.finishedMsg} · ${L.client}`} color={CYAN} fontSize={38} h={64} w={560} />
        <Chip x={480} y={404} label={L.integritySeal} color={AMBER} fontSize={38} h={64} w={520} />
        {/* the padlock + https */}
        <g>
          <rect x={200} y={462} width={44} height={38} rx={7} fill={GREEN} />
          <path d="M 210 462 L 210 452 a 12 12 0 0 1 24 0 L 234 452 L 234 462" fill="none" stroke={GREEN} strokeWidth={4} />
          <Lbl x={330} y={482} size={48} weight={700} fill={GREEN}>
            {L.padlockHttps}
          </Lbl>
          <Chip x={720} y={482} label={L.oneRtt} color={AMBER} fontSize={38} h={60} w={260} />
        </g>
      </MStage>
      <MPanel>
        <MHint text={L.finishedHint} />
      </MPanel>
    </motion.div>
  );
}
