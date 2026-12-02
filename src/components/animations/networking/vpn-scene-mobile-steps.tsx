"use client";

/* ============================================================
   VPN scene — MOBILE step views (L13; ORDERS 17:11 phone-scenes
   lane, w2 slice — claim D14-net-phone-w2). See
   vpn-scene-mobile.tsx for the contract. Five authored vertical
   compositions in the desktop 960×540 viewBox (rendered ≈ 340 px
   wide at 390 → in-SVG text ≥ 38 u renders ≥ 12.7 px at 390 /
   ≥ 12.3 px at 360). Long hint prose lives in the HTML panel
   (MHint wraps); in-SVG text stays short (zone names, packet
   rows, chips). All prose from vpn-labels.ts existing keys only
   (AR first); addresses are direction-neutral mono tokens.

   Step truths carried from the desktop scene unchanged: the
   exposed packet 10.0.5.7 → 10.0.1.20 · GET /report readable on
   the public wire, the NEST (outer aimed at the GATEWAY
   203.0.113.7, the original asleep inside aimed at the server
   10.0.1.20), the continuous no-gap encryption band with the
   snoop seeing scrambled bytes only, the unwrap at the gateway
   with the original forwarded at its first address and the reply
   returning wrapped, and the two tunnel kinds (Remote Access +
   Site-to-Site) landing on the same company network.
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

/* the snoop eye, phone scale (paths only) */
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

/* ---------- Step 1: the exposed road ---------- */

export function MStepOpen({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the café zone */}
        <rect x={36} y={64} width={400} height={296} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
        <Lbl x={236} y={94} size={38} fill="var(--ink-2)">
          {L.cafe}
        </Lbl>
        <Device x={140} y={258} kind="laptop" color={CYAN} scale={1.7} />
        <Lbl x={140} y={334} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.yourDevice}
        </Lbl>
        <Device x={330} y={128} kind="router" color="var(--ink-2)" scale={1.2} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.35 }}>
          {/* eye 122 -> 114 + label 172 -> 174: the eye's lower arc grazed
              the label's top band by ~6 u = 2-3 px at 390/360 (FL1
              label-crosses-line, both langs) — 3.4 u of air now, and the
              lifted eye stays x-disjoint from the café label (25.8 u AR,
              8.6 u EN), so no new «المقهى»/"café" crossing */}
          <MSnoop x={120} y={114} />
          <Lbl x={120} y={174} size={38} anchor="middle" fill={DANGER}>
            {L.snoop}
          </Lbl>
        </motion.g>
        {/* the company zone */}
        <rect x={560} y={64} width={364} height={296} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
        <Lbl x={742} y={94} size={38} fill="var(--ink-2)">
          {L.company}
        </Lbl>
        <Device x={742} y={230} kind="server" color={GREEN} scale={1.8} />
        <Lbl x={742} y={322} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.internalServer}
        </Lbl>
        {/* the public wire + the exposed packet, readable by design */}
        <Wire d="M 200 412 C 380 396 620 396 780 408" color={DANGER} width={2.6} flow flowSpeed={3.4} glowClass="dw-glow-accent" />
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

/* ---------- Step 2: sealing — the nest ---------- */

export function MStepSeal({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the outer packet — aimed at the GATEWAY */}
        <motion.g initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: "480px 250px" }}>
          <rect x={80} y={80} width={800} height={310} rx={20} fill="var(--card)" stroke={VIOLET} strokeWidth={2.6} />
          <Lbl x={480} y={116} size={38} weight={700} fill={VIOLET}>
            {L.outerPacket}
          </Lbl>
          <rect x={110} y={146} width={740} height={56} rx={10} fill="var(--panel)" />
          <Lbl x={480} y={174} size={38} weight={700} anchor="middle" fill={VIOLET}>
            {L.outerDst}
          </Lbl>
        </motion.g>
        {/* the original packet asleep inside — aimed at the SERVER */}
        <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, ...EASE }}>
          <rect x={120} y={236} width={720} height={122} rx={14} fill={`color-mix(in srgb, ${CYAN} 10%, var(--card))`} stroke={CYAN} strokeWidth={2.2} />
          <Lbl x={480} y={266} size={38} weight={700} fill={CYAN}>
            {L.innerPacket}
          </Lbl>
          <rect x={150} y={292} width={660} height={52} rx={9} fill="var(--panel)" />
          <Lbl x={480} y={318} size={38} weight={700} anchor="middle" fill={CYAN}>
            {L.innerDst}
          </Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
          <Lbl x={480} y={452} size={38} anchor="middle" fill="var(--ink-2)">
            {L.nested}
          </Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, duration: 1.1, ease: "linear" }}>
          <MWrapped x={480} y={505} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.sealHint} />
        <MRow label={L.outerPacket} value={L.outerPacketValue} color={VIOLET} />
        <MRow label={L.innerPacket} value={L.innerPacketValue} color={CYAN} />
        <MHint text={L.outerSrc} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: crossing the no-gap tunnel ---------- */

export function MStepTunnel({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={100} y={280} kind="laptop" color={CYAN} scale={1.8} />
        {/* edge-anchored: centred at 100/860 the EN labels (≈ 230 u at 38 u)
            ran past the 960 u stage edge ("VPN gatewa" on phones) */}
        <Lbl x={16} y={378} size={38} weight={700} anchor="start" fill="var(--ink)">
          {L.yourDevice}
        </Lbl>
        <Device x={860} y={280} kind="router" color={GREEN} scale={1.8} />
        <Lbl x={944} y={378} size={38} weight={700} anchor="end" fill="var(--ink)">
          {L.gateway}
        </Lbl>
        {/* the encrypted band — continuous, no gap */}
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
          <motion.g initial={{ opacity: 0, x: -140 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 1.4, ease: "linear" }}>
            <MWrapped x={410} y={291} />
          </motion.g>
        </motion.g>
        {/* the snoop under the tunnel sees nothing */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.35 }}>
          <MSnoop x={340} y={466} />
          <Lbl x={410} y={466} size={38} anchor="start" fill={DANGER}>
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

/* ---------- Step 4: unwrap at the gateway; the reply wraps back ---------- */

export function MStepUnwrap({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the company boundary — ONE line broken around TWO label bands
            (the tcp-udp lifeline-break class): the EN «VPN gateway» box
            (svg y 329..381, measured live) and the reply chip's label box
            (top 477 — the label pokes 5 u above the opaque pill 482, the
            only unoccluded sliver) both took the x=540 stroke. Segments
            72..326 + 384..473 leave 3.5 u / 4 u of air; the boundary
            still reads as one dashed rule from the zone top to the reply
            chip. AR labels are narrower (no AR s4 rows) — EN file only. */}
        <line x1={540} y1={72} x2={540} y2={326} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="9 8" />
        <line x1={540} y1={384} x2={540} y2={473} stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="9 8" />
        <Lbl x={570} y={96} size={38} anchor="start" fill="var(--ink-2)">
          {L.company}
        </Lbl>
        <Device x={120} y={280} kind="laptop" color={CYAN} scale={1.5} />
        <Device x={620} y={280} kind="router" color={GREEN} scale={1.7} />
        <Lbl x={620} y={360} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.gateway}
        </Lbl>
        <Device x={840} y={280} kind="server" color={GREEN} scale={1.5} />
        {/* the wrapped packet arrives through the tunnel */}
        <motion.g initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <Wire d="M 168 280 L 512 280" color={VIOLET} width={2.6} flow flowSpeed={3.2} glowClass="dw-glow-violet" />
          <MWrapped x={330} y={280} />
        </motion.g>
        {/* the unwrap moment — the icon sits in its own left gutter, the
            label centred clear of it in both languages (Law 7c) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.35 }}>
          <rect x={554} y={136} width={398} height={72} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
          <Check x={590} y={172} size={38} color={GREEN} />
          <Lbl x={782} y={172} size={38} weight={700} anchor="middle" fill={GREEN}>
            {L.wrapperRemoved}
          </Lbl>
        </motion.g>
        {/* the original forwarded inside at its first address */}
        <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.15, ...EASE }}>
          <Wire d="M 668 280 L 786 280" color={CYAN} width={2.6} flow flowSpeed={2.6} glowClass="dw-glow-networking" />
          <Chip x={800} y={505} label="10.0.1.20" color={CYAN} fontSize={38} h={54} w={250} />
        </motion.g>
        {/* the reply returns wrapped — explicit w sized from the font
            calibration tables (the canvas-measured EN label is 443.8 u,
            + 22 u Chip padding = 465.8 ⇒ w=470) after the ORDERS 16:49
            reject (authored w=440 left the label poking past both ends).
            The runtime measure hook does not fire in the guided step
            view (the nat s1 «203.0.113.7» reject is the same defect),
            so the width is authored, not hook-measured. x=415 keeps
            ~25 u clear of the 10.0.1.20 chip. ORDERS 02:16 (the packet
            touches the «الرد يعود مغلّفًا» pill at 390): wire + glyph
            lifted 8 u — the glyph rides the return wire and its ink
            now clears the pill top by 29 u (482 − 453), measured in
            the rendered DOM at 390 AR + EN; the pill cannot move down
            (its bottom would cross the 540 u stage edge). */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, ...EASE }}>
          <Wire d="M 786 444 C 640 458 360 458 172 434" color={VIOLET} width={2.4} dash="6 6" />
          <MWrapped x={480} y={424} />
          <Chip x={415} y={508} label={L.replyReturns} color={VIOLET} fontSize={38} h={52} w={470} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.unwrapHint} />
        <MRow label={L.originalForwarded} value="10.0.1.20" color={CYAN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: two tunnel kinds, one company network ---------- */

export function MStepMap({ labels: L }: { labels: VpnLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the company network */}
        <rect x={640} y={72} width={284} height={440} rx={18} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <Lbl x={782} y={104} size={38} fill="var(--ink-2)">
          {L.company}
        </Lbl>
        <Device x={782} y={200} kind="server" color={GREEN} scale={1.5} />
        <Device x={782} y={380} kind="db" color={GREEN} scale={1.4} />
        {/* Remote Access — one traveler */}
        <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <rect x={60} y={140} width={540} height={72} rx={26} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="8 6" />
          <Device x={130} y={176} kind="laptop" color={CYAN} scale={1.2} />
          <Chip x={370} y={176} label={L.remoteAccess} color={VIOLET} fontSize={38} h={54} w={360} />
          <Wire d="M 604 176 C 620 176 626 190 640 200" color={VIOLET} width={2} />
        </motion.g>
        {/* Site-to-Site — a whole branch */}
        <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, ...EASE }}>
          <rect x={60} y={296} width={540} height={72} rx={26} fill="var(--card)" stroke={AMBER} strokeWidth={2.2} strokeDasharray="8 6" />
          <Chip x={370} y={332} label={L.siteToSite} color={AMBER} fontSize={38} h={54} w={330} />
          <Wire d="M 604 332 C 620 332 626 330 640 330" color={AMBER} width={2} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
          <rect x={60} y={400} width={540} height={112} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} strokeDasharray="7 5" />
          <Lbl x={330} y={430} size={38} anchor="middle" fill="var(--ink-2)">
            {L.branchOffice}
          </Lbl>
          <Device x={250} y={478} kind="pc" color={CYAN} scale={1.2} />
          <Device x={410} y={478} kind="laptop" color={CYAN} scale={1.2} />
        </motion.g>
        {/* the shared ground */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
          <Lbl x={330} y={270} size={38} anchor="middle" fill="var(--ink-2)">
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
