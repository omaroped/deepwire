"use client";

/* ============================================================
   TCP-UDP scene — MOBILE step views (L13; see
   tcp-udp-scene-mobile.tsx for the contract). Five authored
   vertical compositions in the desktop 960×540 viewBox: every
   in-SVG label ≥ 38 u (≥ 12.3 px rendered at 390 AND 360); the
   teaching panel is HTML at 12–16 CSS px.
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

/* ---------- Step 1: two transport protocols (stacked cards) ---------- */

export function MStepProtocols({ labels: L }: { labels: TcpUdpLabels }) {
  const card = (y: number, name: string, color: string, icon: React.ReactNode) => (
    <g>
      <rect x={60} y={y} width={840} height={196} rx={20} fill="var(--card)" stroke={color} strokeWidth={2.6} />
      {/* start-anchored inside the card: centred at x 110 the name's left half sat on the card edge (x 60) */}
      <Lbl x={100} y={y + 62} size={52} weight={700} fill={color} anchor="start">
        {name}
      </Lbl>
      {icon}
    </g>
  );
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {card(70, "TCP", GREEN, (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={560 + i * 84} y={132} width={62} height={62} rx={10} fill="none" stroke={GREEN} strokeWidth={3} />
            ))}
            {[0, 1, 2].map((i) => (
              <line key={i} x1={622 + i * 84} y1={163} x2={644 + i * 84} y2={163} stroke={GREEN} strokeWidth={3} />
            ))}
          </g>
        ))}
        {card(296, "UDP", AMBER, (
          <g>
            {[[600, 348], [648, 376], [700, 344], [752, 380], [800, 352]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={17} fill="none" stroke={AMBER} strokeWidth={3} />
            ))}
          </g>
        ))}
      </MStage>
      <MPanel>
        <MRow label="TCP" value={L.tcpTraits} color={GREEN} />
        <MRow label="UDP" value={L.udpTraits} color={AMBER} />
        <MRow label="TCP" value={L.tcpHeader} color={GREEN} />
        <MRow label="UDP" value={L.udpHeader} color={AMBER} />
        <MHint text={L.ordered} />
        <MHint text={L.unordered} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the causal three-way handshake ---------- */

export function MStepHandshake({ labels: L }: { labels: TcpUdpLabels }) {
  const cx = 120;
  const sx = 840;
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
        {/* FL1 (§1 box 2): the lifelines start BELOW the device labels' rendered
            boxes (baseline 178 → box bottom ≈ 199; the old 196 top poked 3 u
            into both labels at 390 AND 360, AR+EN) — 206 leaves 7 u. */}
        <line x1={cx} y1={206} x2={cx} y2={512} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        <line x1={sx} y1={206} x2={sx} y2={512} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        {/* SYN: seq=1000 */}
        <line x1={cx} y1={236} x2={sx} y2={300} stroke={GREEN} strokeWidth={3} />
        <path d={`M ${sx - 18} ${292} L ${sx} ${300} L ${sx - 18} ${308}`} fill="none" stroke={GREEN} strokeWidth={3} />
        <Chip x={480} y={244} label="SYN seq=1000" color={GREEN} fontSize={38} h={66} w={470} />
        {/* SYN-ACK: seq=2000 ack=1001 — departs exactly at arrival */}
        <line x1={sx} y1={300} x2={cx} y2={386} stroke={CYAN} strokeWidth={3} />
        <path d={`M ${cx + 18} ${378} L ${cx} ${386} L ${cx + 18} ${394}`} fill="none" stroke={CYAN} strokeWidth={3} />
        <Chip x={480} y={344} label="SYN-ACK seq=2000 ack=1001" color={CYAN} fontSize={38} h={66} w={680} />
        {/* ACK */}
        <line x1={cx} y1={386} x2={sx} y2={452} stroke={VIOLET} strokeWidth={3} />
        <path d={`M ${sx - 18} ${444} L ${sx} ${452} L ${sx - 18} ${460}`} fill="none" stroke={VIOLET} strokeWidth={3} />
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

/* ---------- Step 3: reliability (loss → silence → retransmit) ---------- */

export function MStepReliability({ labels: L }: { labels: TcpUdpLabels }) {
  const cx = 120;
  const sx = 840;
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
        {/* FL1: lifelines start below the labels' rendered boxes (baseline 158 →
            box bottom ≈ 179; the old 176 poked 3 u) — 186 leaves 7 u. */}
        <line x1={cx} y1={186} x2={cx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        <line x1={sx} y1={186} x2={sx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        {/* delivered */}
        <line x1={cx} y1={216} x2={sx} y2={252} stroke={GREEN} strokeWidth={3} />
        <Chip x={480} y={214} label="seq=1000 ✓" color={GREEN} fontSize={38} h={62} w={400} />
        <Check x={sx} y={252} size={38} color={GREEN} />
        {/* lost */}
        <line x1={cx} y1={296} x2={430} y2={318} stroke={DANGER} strokeWidth={3} strokeDasharray="8 8" />
        {/* the pill is sized to its label (240 = the gate's 218 u metric
            + 22) and seated at x=300 so the death cross (452,322 — just
            past the lost segment's end) clears the pill body by 7.8 u:
            w4's glyph law flagged the old wide pill (130..530) as a
            container the cross sat on; the narrower pill removes the
            straddle instead of naming it */}
        <Chip x={300} y={282} label="seq=2000 ✗" color={DANGER} fontSize={38} h={62} w={240} />
        {/* the cross sits 12 u further right of the label's trailing ✗ box
            (the gate's listed graze, 11×8.3 u box-corner — tightened as the
            entry's own deleteWhen required once a re-shoot touched this
            scene); the silence card below (top 348) stays clear (circle
            bottom 346.2) */}
        <Cross x={464} y={322} size={38} color={DANGER} />
        {/* the visible SILENCE GAP */}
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

/* ---------- Step 4: UDP speed (free stream, one lost) ---------- */

export function MStepSpeed({ labels: L }: { labels: TcpUdpLabels }) {
  const cx = 120;
  const sx = 840;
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
        {/* FL1: lifelines start below the labels' rendered boxes (baseline 172 →
            box bottom ≈ 193; the old 190 poked 3 u) — 200 leaves 7 u. The
            SERVER lifeline breaks around the lost caption's band (the
            router-switch fence class): the wide lost label (AR box to 896,
            EN to ≈ 882 — measured getBBox) rides y 358..409 after the
            +34 caption drop below, and the lifeline at x=840 crossed it;
            segments end 350 / resume 414 — 8 u and 5 u clear of the box
            band (+ the 0.85 u stroke grace). */}
        <line x1={cx} y1={200} x2={cx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        <line x1={sx} y1={200} x2={sx} y2={350} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        <line x1={sx} y1={414} x2={sx} y2={518} stroke="var(--ink-3)" strokeWidth={2.4} strokeDasharray="6 8" />
        {rows.map((y, i) => (
          <g key={i}>
            <line x1={cx} y1={y} x2={i === 2 ? 470 : sx} y2={y} stroke={i === 2 ? DANGER : AMBER} strokeWidth={3.2} strokeDasharray={i === 2 ? "8 8" : undefined} />
            {i === 2 ? (
              <>
                <Cross x={492} y={y} size={38} color={DANGER} />
                {/* FL1: the caption drops BELOW its line (the desktop fix's own
                    pattern — the rows are 64 u apart and the rendered 51 u text
                    box sat with its baseline ON the line, a visible
                    strike-through at 390 AND 360): baseline y+34 puts the box
                    at y+4..y+55 — 3 u clear of its line above (stroke grace
                    0.85), 9 u clear of the next line below. */}
                <Lbl x={530} y={y + 34} size={40} fill={DANGER} anchor="start">
                  {L.lostNoRetry}
                </Lbl>
              </>
            ) : (
              <Lbl x={530} y={y + 34} size={40} fill="var(--ink-2)" anchor="start">
                {`datagram ${i + 1}`}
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

/* ---------- Step 5: when to use which (stacked rows) ---------- */

export function MStepUseCases({ labels: L }: { labels: TcpUdpLabels }) {
  const cases = [
    { label: "HTTP/HTTPS", use: "TCP", color: GREEN },
    { label: "SSH", use: "TCP", color: GREEN },
    { label: "Email SMTP", use: "TCP", color: GREEN },
    { label: "Video Stream", use: "UDP", color: AMBER },
    { label: "VoIP Calls", use: "UDP", color: AMBER },
    { label: "Online Gaming", use: "UDP", color: AMBER },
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
              <text x={100} y={y + 32} className="svg-lbl" fontSize={38} fontWeight={600} textAnchor="start" dominantBaseline="middle" fill="var(--stage-ink)">
                {c.label}
              </text>
              {/* P0b-unroll round 2: the stricter parseAttrs (strict now
                  forwarded) measured the 40u protocol labels at halfH
                  24.8u — the 40-tall pill poked them 6.8u past its bottom
                  edge. The badge is content-sized now: 745..895 × y+2..y+58
                  carries the y+30-centred label (8u side margins, nested in
                  the 60-tall row). */}
              <rect x={640} y={y + 2} width={255} height={56} rx={20} fill={c.color} opacity={0.18} />
              <text x={768} y={y + 30} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={c.color}>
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
