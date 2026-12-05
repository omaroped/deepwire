"use client";

/* ============================================================
   VPN scene — MOBILE step views, AR MIRROR (D18-rtl w4d; FL47,
   GAPS §5.4 L3 ratchet growth published in the tcp-udp claim).
   The dhcp/ports/tcp-udp precedent: AR renders a mirrored
   composition so the sequence's START side (the learner's device,
   «جهازكم») sits on the RTL start side — the RIGHT. Every
   horizontal coordinate is 960 − x of the EN file (rects mirror
   by their right edge: x → 960 − (x + w)); prose anchors swap
   start/end; glyph geometry is never flipped; Latin tokens
   (10.0.5.7 → 10.0.1.20 · GET /report, 203.0.113.7, Remote
   Access, Site-to-Site) stay LTR islands. s2 (the nested-packet
   seal) is horizontal-symmetric — shared with the EN file.
   Labels come from the same vpn-labels keys — sizes unchanged
   (38 u ≥ 12.3 px at 360). Measured defect: «جهازكم» cx LEFT of
   «خادم داخلي» (s1) and of «بوابة VPN» (s3) on the pre-fix tree
   (law-red-rtl-vpn.txt).
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, Check } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { VpnLabels } from "./vpn-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* the snoop eye, phone scale (paths only) — mirror of the EN helper */
function MSnoop({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.9)`}>
      <path d={`M ${-22} ${0} a 22 14 0 1 0 44 0 a 22 14 0 1 0 -44 0`} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
      <circle cx={0} cy={0} r={8.5} fill="var(--panel)" stroke={DANGER} strokeWidth={1.6} />
      <circle cx={0} cy={0} r={3.6} fill={DANGER} />
    </g>
  );
}

/* wrapped packet glyph, phone scale: outer header + inner packet */
function MWrapped({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.7)`}>
      <rect x={-34} y={-17} width={68} height={34} rx={6} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
      <rect x={-34} y={-17} width={68} height={9} rx={4} fill={VIOLET} opacity={0.85} />
      <rect x={-20} y={-2} width={40} height={14} rx={3} fill="var(--panel)" stroke={CYAN} strokeWidth={1.2} />
    </g>
  );
}

/* s2 (the nested-packet seal) is symmetric — re-exported from the EN file */
export { MStepSeal } from "./vpn-scene-mobile-steps";

/* ---------- Step 1: the exposed road (mirrored) ---------- */

export function MStepOpen({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the café zone — now the RIGHT (RTL start) side */}
        <rect x={524} y={64} width={400} height={296} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
        <Lbl x={724} y={94} size={38} fill="var(--ink-2)">
          {L.cafe}
        </Lbl>
        <Device x={820} y={258} kind="laptop" color={CYAN} scale={1.7} />
        <Lbl x={820} y={334} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.yourDevice}
        </Lbl>
        <Device x={630} y={128} kind="router" color="var(--ink-2)" scale={1.2} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.35 }}>
          {/* mirror of the EN s1 fix: eye 122 -> 114 + label 172 -> 174 —
              the eye's lower arc grazed «المتلصص»'s top band by ~6 u =
              2-3 px at 390/360 (FL1 label-crosses-line); 3.4 u of air now,
              and the lifted eye stays 25.8 u clear of «المقهى»'s box
              (measured live) — no new café crossing */}
          <MSnoop x={840} y={114} />
          <Lbl x={840} y={174} size={38} anchor="middle" fill={DANGER}>
            {L.snoop}
          </Lbl>
        </motion.g>
        {/* the company zone — the LEFT (RTL end) side */}
        <rect x={36} y={64} width={364} height={296} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
        <Lbl x={218} y={94} size={38} fill="var(--ink-2)">
          {L.company}
        </Lbl>
        <Device x={218} y={230} kind="server" color={GREEN} scale={1.8} />
        <Lbl x={218} y={322} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.internalServer}
        </Lbl>
        {/* the public wire + the exposed packet: travels device (right) →
            server (left) — the mirrored path direction carries the flow */}
        <Wire d="M 760 412 C 580 396 340 396 180 408" color={DANGER} width={2.6} flow flowSpeed={3.4} glowClass="dw-glow-accent" />
        <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
          <rect x={40} y={444} width={880} height={64} rx={12} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
          <text x={480} y={476} className="svg-lbl" fontSize={38} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
            {L.exposedPacket}
          </text>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.openHint} />
        <MHint text={L.seesEverything} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: crossing the no-gap tunnel (mirrored) ---------- */

export function MStepTunnel({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={860} y={280} kind="laptop" color={CYAN} scale={1.8} />
        <Lbl x={860} y={378} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.yourDevice}
        </Lbl>
        <Device x={100} y={280} kind="router" color={GREEN} scale={1.8} />
        <Lbl x={100} y={378} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.gateway}
        </Lbl>
        {/* the encrypted band — continuous, no gap (symmetric centre) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.4 }}>
          <rect x={230} y={236} width={500} height={110} rx={22} fill="var(--card)" stroke={VIOLET} strokeWidth={2.6} />
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.rect
              key={i}
              x={248 + i * 19.6}
              y={250}
              width={13}
              height={82}
              rx={5}
              fill={VIOLET}
              opacity={0.3}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 0.5 + i * 0.02, duration: 0.15 }}
            />
          ))}
          <Chip x={480} y={204} label={L.tunnelLabel} color={VIOLET} fontSize={38} h={58} w={360} />
          <motion.g initial={{ opacity: 0, x: 140 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 1.4, ease: "linear" }}>
            <MWrapped x={550} y={291} />
          </motion.g>
        </motion.g>
        {/* the snoop under the tunnel sees nothing */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.35 }}>
          <MSnoop x={620} y={466} />
          <Lbl x={550} y={466} size={38} anchor="end" fill={DANGER}>
            {L.snoopSees}
          </Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.tunnelHint} />
        <MRow label={L.encryptedBand} value={L.noGap} color={VIOLET} />
        <MHint text={L.snoopHdr} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: unwrap at the gateway; the reply wraps back (mirrored) ---------- */

export function MStepUnwrap({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the company boundary — now the LEFT half's edge */}
        <line x1={420} y1={72} x2={420} y2={512} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="9 8" />
        <Lbl x={390} y={96} size={38} anchor="end" fill="var(--ink-2)">
          {L.company}
        </Lbl>
        <Device x={840} y={280} kind="laptop" color={CYAN} scale={1.5} />
        <Device x={340} y={280} kind="router" color={GREEN} scale={1.7} />
        {/* x 316 (not the router's 340): the bold AR label's right end
            reached the x=420 boundary line at 360 px (net-label-crossing) */}
        <Lbl x={316} y={360} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.gateway}
        </Lbl>
        <Device x={120} y={280} kind="server" color={GREEN} scale={1.5} />
        {/* the wrapped packet arrives through the tunnel (device right →
            gateway left) */}
        <motion.g initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <Wire d="M 792 280 L 448 280" color={VIOLET} width={2.6} flow flowSpeed={3.2} glowClass="dw-glow-violet" />
          <MWrapped x={630} y={280} />
        </motion.g>
        {/* the unwrap moment — the mirrored card spans the LEFT edge; the
            check rides its right, the label sits clear of it (the EN
            Law-7c clearance mirrored) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.35 }}>
          <rect x={8} y={136} width={398} height={72} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <Check x={370} y={172} size={38} color={GREEN} />
          <Lbl x={178} y={172} size={38} weight={700} anchor="middle" fill={GREEN}>
            {L.wrapperRemoved}
          </Lbl>
        </motion.g>
        {/* the original forwarded inside at its first address (gateway →
            server, right → left) */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.15, ...EASE }}>
          <Wire d="M 292 280 L 174 280" color={CYAN} width={2.6} flow flowSpeed={2.6} glowClass="dw-glow-networking" />
          <Chip x={160} y={505} label="10.0.1.20" color={CYAN} fontSize={38} h={54} w={250} />
        </motion.g>
        {/* the reply returns wrapped — the EN wire mirrored (the authored
            w=470 reply pill clearance rides the mirror; the glyph rides
            the return path and clears the pill band as in EN) */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, ...EASE }}>
          <Wire d="M 174 444 C 320 458 600 458 788 434" color={VIOLET} width={2.4} dash="6 6" />
          <MWrapped x={480} y={424} />
          <Chip x={545} y={508} label={L.replyReturns} color={VIOLET} fontSize={38} h={52} w={470} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.unwrapHint} />
        <MRow label={L.originalForwarded} value="10.0.1.20" color={CYAN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: two tunnel kinds, one company network (mirrored) ---------- */

export function MStepMap({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the company network — now the LEFT edge */}
        <rect x={36} y={72} width={284} height={440} rx={18} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <Lbl x={178} y={104} size={38} fill="var(--ink-2)">
          {L.company}
        </Lbl>
        <Device x={178} y={200} kind="server" color={GREEN} scale={1.5} />
        <Device x={178} y={380} kind="db" color={GREEN} scale={1.4} />
        {/* Remote Access — one traveler (device on the row's RTL start
            side, the right) */}
        <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <rect x={360} y={140} width={540} height={72} rx={26} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="8 6" />
          <Device x={830} y={176} kind="laptop" color={CYAN} scale={1.2} />
          <Chip x={590} y={176} label={L.remoteAccess} color={VIOLET} fontSize={38} h={54} w={360} />
          <Wire d="M 356 176 C 340 176 334 190 320 200" color={VIOLET} width={2} />
        </motion.g>
        {/* Site-to-Site — a whole branch */}
        <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, ...EASE }}>
          <rect x={360} y={296} width={540} height={72} rx={26} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} strokeDasharray="8 6" />
          <Chip x={590} y={332} label={L.siteToSite} color={AMBER} fontSize={38} h={54} w={330} />
          <Wire d="M 356 332 C 340 332 334 330 320 330" color={AMBER} width={2} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
          <rect x={360} y={400} width={540} height={112} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} strokeDasharray="7 5" />
          <Lbl x={630} y={430} size={38} anchor="middle" fill="var(--ink-2)">
            {L.branchOffice}
          </Lbl>
          <Device x={550} y={478} kind="pc" color={CYAN} scale={1.2} />
          <Device x={710} y={478} kind="laptop" color={CYAN} scale={1.2} />
        </motion.g>
        {/* the shared ground */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
          <Lbl x={630} y={270} size={38} anchor="middle" fill="var(--ink-2)">
            {L.sameNetwork}
          </Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.mapHint} />
        <MRow label={L.remoteAccess} value={L.travelingEmployee} color={VIOLET} />
        <MRow label={L.siteToSite} value={L.branchOffice} color={AMBER} />
      </MPanel>
    </motion.div>
  );
}
