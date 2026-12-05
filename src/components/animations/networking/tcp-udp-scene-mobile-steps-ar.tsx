"use client";

/* ============================================================
   TCP-UDP scene — MOBILE step views, AR MIRROR (D18-rtl w0b;
   GAPS §5.4 L3 extension). The dhcp/ports precedent: AR renders
   a mirrored composition so the sequence's START side (the
   learner's device, «العميل») sits on the RTL start side — the
   RIGHT. Every coordinate is 960 − x of the EN file; arrowheads
   flip with the flow; the centered chips (SYN / SYN-ACK / ACK,
   seq pills) and the symmetric stacks (s1 protocol cards, s3
   silence card, s5 use-case rows) are shared with the EN file.
   Labels come from the same tcp-udp-labels keys — glyph sizes
   unchanged (38–40 u ≥ 12 px rendered). Measured defect: client
   cx 68 vs server 322 at 390 AR (law-red-rtl-tcp-udp.txt).
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Lbl, Chip, Check, Cross } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { TcpUdpLabels } from "./tcp-udp-labels";

const GREEN = "var(--net-green)";
const CYAN = "var(--net-cyan)";
const VIOLET = "var(--net-violet)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";

/* s1 (protocol cards) is a horizontal-symmetric stack — re-exported from
   the shared EN file. s5 is mirrored below: the AR names read from the
   right edge and the port badge sits on the left. */
export { MStepProtocols } from "./tcp-udp-scene-mobile-steps";

/* ---------- Step 2: the causal three-way handshake (mirrored) ---------- */

export function MStepHandshake({ labels: L }: { labels: TcpUdpLabels }) {
  const cx = 840;
  const sx = 120;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={cx} y={110} kind="laptop" color={GREEN} scale={1.6} />
        <Device x={sx} y={110} kind="server" color={GREEN} scale={1.6} />
        <Lbl x={cx} y={178} size={40} weight={700} fill="var(--ink)">
          {L.client}
        </Lbl>
        <Lbl x={sx} y={178} size={40} weight={700} fill="var(--ink)">
          {L.server}
        </Lbl>
        <line x1={cx} y1={206} x2={cx} y2={512} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        <line x1={sx} y1={206} x2={sx} y2={512} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        {/* SYN: seq=1000 — client (RIGHT) → server (LEFT); the head
            points LEFT at the arrival end */}
        <line x1={cx} y1={236} x2={sx} y2={300} stroke={GREEN} strokeWidth={3} />
        <path d={`M ${sx + 18} ${292} L ${sx} ${300} L ${sx + 18} ${308}`} fill="none" stroke={GREEN} strokeWidth={3} />
        <Chip x={480} y={244} label="SYN seq=1000" color={GREEN} fontSize={38} h={66} w={470} />
        {/* SYN-ACK: server → client; head points RIGHT at the client */}
        <line x1={sx} y1={300} x2={cx} y2={386} stroke={CYAN} strokeWidth={3} />
        <path d={`M ${cx - 18} ${378} L ${cx} ${386} L ${cx - 18} ${394}`} fill="none" stroke={CYAN} strokeWidth={3} />
        <Chip x={480} y={344} label="SYN-ACK seq=2000 ack=1001" color={CYAN} fontSize={38} h={66} w={680} />
        {/* ACK: client → server; head LEFT at the server */}
        <line x1={cx} y1={386} x2={sx} y2={452} stroke={VIOLET} strokeWidth={3} />
        <path d={`M ${sx + 18} ${444} L ${sx} ${452} L ${sx + 18} ${460}`} fill="none" stroke={VIOLET} strokeWidth={3} />
        <Chip x={480} y={430} label="ACK ack=2001" color={VIOLET} fontSize={38} h={66} w={440} />
        <Lbl x={480} y={506} size={40} weight={700} fill={GREEN}>
          {L.established}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.established} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: reliability (mirrored; the packet dies mid-flight) ---------- */

export function MStepReliability({ labels: L }: { labels: TcpUdpLabels }) {
  const cx = 840;
  const sx = 120;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={cx} y={90} kind="laptop" color={GREEN} scale={1.5} />
        <Device x={sx} y={90} kind="server" color={GREEN} scale={1.5} />
        <Lbl x={cx} y={158} size={38} weight={700} fill="var(--ink)">
          {L.client}
        </Lbl>
        <Lbl x={sx} y={158} size={38} weight={700} fill="var(--ink)">
          {L.server}
        </Lbl>
        <line x1={cx} y1={186} x2={cx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        <line x1={sx} y1={186} x2={sx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        {/* delivered */}
        <line x1={cx} y1={216} x2={sx} y2={252} stroke={GREEN} strokeWidth={3} />
        <Chip x={480} y={214} label="seq=1000 ✓" color={GREEN} fontSize={38} h={62} w={400} />
        <Check x={sx} y={252} size={38} color={GREEN} />
        {/* lost — dies 310 u short of the server (mirrored 430 → 530);
            the pill and the death cross mirror with it (300 → 660,
            464 → 496 — the EN file's 7.8 u cross-to-pill clearance
            is symmetric and holds) */}
        <line x1={cx} y1={296} x2={530} y2={318} stroke={DANGER} strokeWidth={3} strokeDasharray="8 8" />
        <Chip x={660} y={282} label="seq=2000 ✗" color={DANGER} fontSize={38} h={62} w={240} />
        <Cross x={496} y={322} size={38} color={DANGER} />
        {/* the visible SILENCE GAP (symmetric card) */}
        <rect x={60} y={348} width={840} height={68} rx={12} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={2} />
        <Lbl x={480} y={382} size={38} fill="var(--ink-2)">
          {L.timeoutSilence}
        </Lbl>
        {/* retransmission after the gap */}
        <line x1={cx} y1={452} x2={sx} y2={492} stroke={AMBER} strokeWidth={3} />
        <Chip x={480} y={466} label="seq=2000 ⟳" color={AMBER} fontSize={38} h={62} w={400} />
        <Check x={sx} y={492} size={38} color={GREEN} />
      </MStage>
      <MPanel>
        <MHint text={L.timeoutSilence} />
        <MHint text={L.timeoutHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: UDP speed (mirrored; datagram 3 dies mid-flight) ---------- */

export function MStepSpeed({ labels: L }: { labels: TcpUdpLabels }) {
  const cx = 840;
  const sx = 120;
  const rows = [226, 290, 354, 418, 482];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={cx} y={104} kind="laptop" color={AMBER} scale={1.5} />
        <Device x={sx} y={104} kind="server" color={AMBER} scale={1.5} />
        <Lbl x={cx} y={172} size={38} weight={700} fill="var(--ink)">
          {L.client}
        </Lbl>
        <Lbl x={sx} y={172} size={38} weight={700} fill="var(--ink)">
          {L.server}
        </Lbl>
        <line x1={cx} y1={200} x2={cx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        <line x1={sx} y1={200} x2={sx} y2={354} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        {/* FL1 s1-s4 addendum (w2c5): the SERVER lifeline breaks around the
            lost caption band (the EN s4 comment is the spec: the wide lost
            label rides y 362..414 after the +34 drop; AR box spans x 30..430
            across the sx=120 lifeline) — segments end 354 / resume 422. */}
        <line x1={sx} y1={422} x2={sx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        {rows.map((y, i) => (
          <g key={i}>
            <line x1={cx} y1={y} x2={i === 2 ? 490 : sx} y2={y} stroke={i === 2 ? DANGER : AMBER} strokeWidth={3.2} strokeDasharray={i === 2 ? "8 8" : undefined} />
            {i === 2 ? (
              <>
                <Cross x={468} y={y} size={38} color={DANGER} />
                {/* the AR label reads RTL from its right edge (anchor
                    end, mirrored 530 → 430); the Latin datagram tags
                    mirror with an end anchor too (LTR token, leftward
                    extent) */}
                <Lbl x={430} y={y + 34} size={40} fill={DANGER} anchor="end">
                  {L.lostNoRetry}
                </Lbl>
              </>
            ) : (
              <Lbl x={430} y={y + 34} size={40} fill="var(--ink-2)" anchor="end">
                {`${L.datagramTag} ${i + 1}`}
              </Lbl>
            )}
          </g>
        ))}
      </MStage>
      <MPanel>
        <MRow label="UDP" value={L.udpHeader} color={AMBER} />
        <MHint text={L.udpHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: when to use which (mirrored rows, AR names) ---------- */

export function MStepUseCases({ labels: L }: { labels: TcpUdpLabels }) {
  const cases = [
    { label: L.useHttp, color: GREEN },
    { label: L.useSsh, color: GREEN },
    { label: L.useMail, color: GREEN },
    { label: L.useVideo, color: AMBER },
    { label: L.useVoip, color: AMBER },
    { label: L.useGame, color: AMBER },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {cases.map((c, i) => {
          const y = 76 + i * 76;
          return (
            <g key={c.label}>
              <rect x={60} y={y} width={840} height={60} rx={14} fill="var(--card)" stroke={c.color} strokeWidth={2.2} />
              {/* Lbl resolves rtl + the physical anchor for Arabic names (Q2.6 bidi) */}
              <Lbl x={860} y={y + 32} size={38} weight={600} anchor="end" fill="var(--stage-ink)">
                {c.label}
              </Lbl>
              <rect x={65} y={y + 2} width={255} height={56} rx={20} fill={c.color} opacity={0.18} />
              <text x={192} y={y + 30} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={c.color}>
                {L.portTags[i]}
              </text>
            </g>
          );
        })}
      </MStage>
      <MPanel>
        <MHint text={L.useCaseHint} />
      </MPanel>
    </motion.div>
  );
}
