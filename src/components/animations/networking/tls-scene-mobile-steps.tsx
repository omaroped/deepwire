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
      {/* FL1 s5 addendum: lifelines start BELOW the device labels (the
          size-40 Arabic label's descender box reaches ≈ y+100; the old
          y+96 start touched it — the tcp-udp lifeline class). Bottom
          stays y2=518. */}
      <line x1={140} y1={y + 108} x2={140} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
      <line x1={820} y1={y + 108} x2={820} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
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
        {/* ORDERS 15:10 fix 1 (redo 15:37): the drift bar is the row's
            UNDERLINE — top 482 is 8 u below the label's ink box
            (measured bbox bottom = baseline 452 + 22) and 480 wide so it
            underlines the whole EN string (measured 426 u) */}
        <rect x={140} y={482} width={480} height={8} rx={4} fill={VIOLET} opacity={0.8} />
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
        {/* the trust store: label and root cert share ONE row — the chip
            is 300 wide and ends 30 u inside the band's right edge
            (880 − 850), clearing the label's ink by ≥ 41 u (ORDERS
            15:37 redo; the AR label centres on its own x) */}
        <rect x={80} y={466} width={800} height={72} rx={14} fill="var(--accent-tint)" stroke={ACC} strokeWidth={2.2} strokeDasharray="8 6" />
        <Lbl x={300} y={502} size={40} fill="var(--accent-deep)">
          {L.trustStore}
        </Lbl>
        <Chip x={700} y={502} label={L.rootCert} color={GREEN} fontSize={38} h={48} w={300} />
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
        {keyCard(64, L.clientPrivate, CYAN, `${L.sendsLabel}: ${L.aWire}`)}
        {keyCard(224, L.serverPrivate, GREEN, `${L.sendsLabel}: ${L.bWire}`)}
        {/* what crosses the wire — A and B, never g^ab. The wire shows in
            the 60 u gap between the chips (450–510) */}
        <line x1={140} y1={416} x2={820} y2={416} stroke="var(--ink-3)" strokeWidth={2.6} />
        <Chip x={300} y={416} label={`A = ${L.aWire.split("= ").pop()}`} color={CYAN} fontSize={40} h={66} w={300} />
        <Chip x={660} y={416} label={`B = ${L.bWire.split("= ").pop()}`} color={GREEN} fontSize={40} h={66} w={300} />
        {/* ORDERS 16:33 must-fix 1: the leader STOPS at chipTop − 4
            (466) and is painted BEFORE the box — no dash ever touches
            the label. The tap's scrambled-bytes strip is gone: at 390
            the 6 u bars read as strike-through under the glyphs. */}
        <line x1={480} y1={466} x2={480} y2={419} stroke={DANGER} strokeWidth={2.4} strokeDasharray="5 5" />
        <rect x={384} y={470} width={192} height={62} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2.4} />
        <Lbl x={480} y={501} size={40} fill={DANGER} weight={700}>
          {L.tapLabel}
        </Lbl>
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
        {L.recordRows.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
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
        {/* ORDERS 15:10 fix 4 (redo 15:37): pills sized from their text
            (documented model + ≥ 32 u headroom: 400/400/380/490) and the
            connectors END 8 u short of the pill edges — never through the
            text. Server Finished first; the client's answers on arrival
            (causal order kept, arrows leave the senders). */}
        <line x1={814} y1={196} x2={688} y2={196} stroke={GREEN} strokeWidth={3.2} />
        <path d="M 706 186 L 688 196 L 706 206" fill="none" stroke={GREEN} strokeWidth={3.2} strokeLinecap="round" />
        <Chip x={480} y={196} label={`${L.finishedMsg} · ${L.server}`} color={GREEN} fontSize={38} h={64} w={400} />
        <line x1={146} y1={280} x2={272} y2={280} stroke={CYAN} strokeWidth={3.2} />
        <path d="M 254 270 L 272 280 L 254 290" fill="none" stroke={CYAN} strokeWidth={3.2} strokeLinecap="round" />
        <Chip x={480} y={280} label={`${L.finishedMsg} · ${L.client}`} color={CYAN} fontSize={38} h={64} w={400} />
        <Chip x={480} y={364} label={L.integritySeal} color={AMBER} fontSize={38} h={64} w={380} />
        {/* the padlock + https */}
        <g>
          <rect x={200} y={424} width={44} height={38} rx={7} fill={GREEN} />
          <path d="M 210 424 L 210 414 a 12 12 0 0 1 24 0 L 234 414 L 234 424" fill="none" stroke={GREEN} strokeWidth={4} />
          <Lbl x={330} y={435} size={48} weight={700} fill={GREEN}>
            {L.padlockHttps}
          </Lbl>
          <Chip x={480} y={500} label={L.oneRtt} color={AMBER} fontSize={38} h={56} w={490} />
        </g>
      </MStage>
      <MPanel>
        <MRow label={L.macRow[0]} value={L.macRow[1]} color={GREEN} />
        <MHint text={L.finishedHint} />
      </MPanel>
    </motion.div>
  );
}
