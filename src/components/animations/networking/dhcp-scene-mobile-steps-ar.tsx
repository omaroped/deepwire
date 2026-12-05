"use client";

/* ============================================================
   DHCP scene — MOBILE step views, ARABIC (RTL) VARIANT — D18-rtl
   (w0, FINISH-LINE §5 last box). The literal MIRROR of
   dhcp-scene-mobile-steps.tsx / ports-scene-mobile-steps.tsx:
   identical truths, identical labels (L.*), identical animation
   timing — every horizontal coordinate is the authored 960-x
   point-mirror (client on the RTL start side, right), prose
   anchors swap start/end, glyphs are never flipped, Latin tokens
   and the lease/time axes stay LTR islands.

   WHY A SEPARATE FILE WITH LITERALS: the scene-overlap gate's
   static extractor resolves literal coordinates only (its
   skipped-dynamic-sites ratchet may only go DOWN); a runtime
   mx(x) mirror turned every site into an honest skip. Authoring
   the AR geometry as literals keeps that gate's coverage intact
   on the EN files and gives the AR side the same static
   auditability. The RTL composition is pinned in the browser by
   tests/ci/rtl-arrows.test.mjs (L3 grow-only pins).
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, Check } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { DhcpLabels } from "./dhcp-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-networking)";


/* ---------- Step 1: a guest with no address ---------- */

export function MStepGuest({ labels: L}: { labels: DhcpLabels }) {
  const rows = [
    { y: 190, label: L.ipRow },
    { y: 262, label: L.maskRow },
    { y: 334, label: L.serverRow },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the phone + Wi-Fi arcs (the desktop polar points, scaled);
            the arc fan mirrors with the phone in AR */}
        <g data-dw-dhcp="client">
          <Device x={790} y={260} kind="phone" color={ACC} scale={2} keyGlyph />
        </g>
        <g transform="translate(1210 -167) scale(-1.5 1.5)">
          <circle cx={280} cy={238} r={5} fill={ACC} />
          {[
            { r: 40, d: "M 300 200.4 A 40 40 0 0 1 317.6 221.3" },
            { r: 80, d: "M 320 165.7 A 80 80 0 0 1 355.2 207.6" },
            { r: 120, d: "M 340 131.1 A 120 120 0 0 1 392.8 194" },
          ].map((a, i) => (
            <motion.path
              key={a.r}
              d={a.d}
              fill="none"
              stroke={ACC}
              strokeWidth={2.2}
              strokeLinecap="round"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.75, 0.35] }}
              transition={{ duration: 1.8, times: [0, 0.5, 1], delay: i * 0.25 }}
            />
          ))}
        </g>
        {/* the empty identity card */}
        <motion.g initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
          {/* the card spans [460,920] authored; AR mirrors it to [40,500]
              (mx of the RIGHT edge — a rect grows rightward from its x) */}
          <rect
            x={40} y={84} width={460} height={310} rx={18}
            fill="var(--card)" stroke="var(--danger)" strokeWidth={2.2} strokeDasharray="9 7"
          />
          <Lbl x={270} y={120} size={38} weight={700} fill="var(--ink)">
            {L.idCard}
          </Lbl>
          {rows.map((r, i) => (
            <motion.g key={r.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.2, duration: 0.3 }}>
              <Lbl x={468} y={r.y} size={38} anchor={"end"} fill="var(--ink-2)">
                {r.label}
              </Lbl>
              <line x1={280} y1={r.y + 14} x2={205} y2={r.y + 14} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" />
              <Lbl x={72} y={r.y} size={38} anchor={"start"} fill="var(--ink-3)">
                {L.empty}
              </Lbl>
            </motion.g>
          ))}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.guestHint} />
        <MHint text={`${L.guestQ} ${L.guestA}`} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: DISCOVER — broadcast from all zeros ---------- */

export function MStepDiscover({ labels: L}: { labels: DhcpLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <g data-dw-dhcp="client">
          <Device x={810} y={190} kind="phone" color={ACC} scale={1.7} />
        </g>
        <g data-dw-dhcp="server">
          <Device x={150} y={190} kind="server" color={GREEN} scale={1.8} />
        </g>
        <Lbl x={150} y={286} size={38} weight={700} anchor="middle" fill="var(--ink)">
          DHCP
        </Lbl>
        {/* the broadcast cone to the whole network */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.45 }}>
          {[100, 170, 240].map((r, i) => (
            <path
              key={r}
              d={`M 755 190 L ${150 + r * 0.42} ${190 - r * 0.3} M 755 190 L ${150 + r * 0.42} ${190 + r * 0.3}`}
              stroke={CYAN}
              strokeWidth={1.8}
              opacity={0.5 - i * 0.13}
              strokeLinecap="round"
            />
          ))}
          <path d={`M 750 190 L 220 190`} stroke={CYAN} strokeWidth={2.6} strokeDasharray="8 7" />
          <path d={`M 234 181 L 216 190 L 234 199`} fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />
          <Chip x={490} y={84} label="DISCOVER" color={CYAN} fontSize={38} h={58} w={400} glow />
        </motion.g>
        {/* the header — source all zeros, destination broadcast */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
          <rect x={70} y={330} width={820} height={182} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
          <Lbl x={480} y={362} size={38} weight={700} fill="var(--ink)">
            {L.broadcast}
          </Lbl>
          <Lbl x={850} y={416} size={38} anchor={"end"} fill="var(--ink-2)">
            {L.srcField}
          </Lbl>
          <text x={110} y={416} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor={"start"} dominantBaseline="middle" fill={AMBER}>
            0.0.0.0
          </text>
          <Lbl x={850} y={476} size={38} anchor={"end"} fill="var(--ink-2)">
            {L.dstField}
          </Lbl>
          <text x={110} y={476} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor={"start"} dominantBaseline="middle" fill={CYAN}>
            255.255.255.255
          </text>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.discoverHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: OFFER — the bundle line by line ---------- */

export function MStepOffer({ labels: L}: { labels: DhcpLabels }) {
  const bundle = [
    { label: L.bundleAddress, color: GREEN },
    { label: L.bundleMask, color: CYAN },
    { label: L.bundleGateway, color: VIOLET },
    { label: L.bundleDns, color: AMBER },
    { label: L.bundleLease, color: GREEN },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <g data-dw-dhcp="client">
          <Device x={810} y={120} kind="phone" color={ACC} scale={1.4} />
        </g>
        <g data-dw-dhcp="server">
          <Device x={150} y={120} kind="server" color={GREEN} scale={1.5} />
        </g>
        <Lbl x={150} y={196} size={38} weight={700} anchor="middle" fill="var(--ink)">
          DHCP
        </Lbl>
        {/* OFFER: unicast server → client (the flight mirrors with the
            composition; the head always lands on the client) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
          <path d={`M 218 130 C 390 168 580 168 744 136`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeDasharray="8 7" />
          <path d={`M 728 126 L 746 135 L 728 144`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" />
          <Chip x={480} y={196} label="OFFER" color={GREEN} fontSize={38} h={56} w={300} glow />
        </motion.g>
        {/* the bundle card — lines appear one by one */}
        <motion.g
          data-dw-dhcp="offer-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, ...EASE }}
        >
          {/* card 232..526 (was 246..536 — its bottom edge was cut by the phone stage frame) */}
          <rect x={110} y={232} width={740} height={294} rx={16} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
          <Lbl x={480} y={262} size={38} weight={700} fill={GREEN}>
            {L.offerBundle}
          </Lbl>
          {bundle.map((b, i) => (
            <motion.g key={b.label} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.85 + i * 0.24, ...EASE }}>
              {/* AR rows: 50 u pitch at 34 u (was 46 at 38): the Arabic ink of
                  the mask and gateway rows overlapped 2 px (net-label-crossing
                  AR 390, 2026-12-05); 34 u stays >= 12.7 px at 360 */}
              <rect x={140} y={282 + i * 50} width={680} height={40} rx={8} fill="var(--panel)" />
              <circle cx={800} cy={302 + i * 50} r={4.5} fill={b.color} />
              <Lbl x={782} y={302 + i * 50} size={34} weight={600} anchor={"end"} fill="var(--ink)">
                {b.label}
              </Lbl>
            </motion.g>
          ))}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.offerHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: REQUEST then ACK — causal, one timeline ---------- */

export function MStepRequest({ labels: L}: { labels: DhcpLabels }) {
  /* the shared timeline: REQUEST departs t0, arrives t1; the ACK
     departs EXACTLY at t1 and arrives t2 (the desktop causality) */
  const t0 = 250;
  const t1 = 330;
  const t2 = 410;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <g data-dw-dhcp="client">
          <Device x={830} y={130} kind="phone" color={ACC} scale={1.6} />
        </g>
        <g data-dw-dhcp="server">
          <Device x={130} y={130} kind="server" color={GREEN} scale={1.6} />
        </g>
        <Lbl x={130} y={216} size={38} weight={700} anchor="middle" fill="var(--ink)">
          DHCP
        </Lbl>
        <line x1={830} y1={252} x2={830} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 7" />
        <line x1={130} y1={252} x2={130} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 7" />
        {/* REQUEST — broadcast, client → server */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.35 }}>
          <line x1={830} y1={t0} x2={130} y2={t1} stroke={VIOLET} strokeWidth={2.8} />
          <path d={`M 144 ${t1 - 8} L 130 ${t1} L 144 ${t1 + 8}`} fill="none" stroke={VIOLET} strokeWidth={2.8} strokeLinecap="round" />
          <Chip x={530} y={t0 - 30} label={L.requestChip} color={VIOLET} fontSize={38} h={54} w={480} glow />
        </motion.g>
        {/* ACK — departs exactly at the REQUEST arrival (t1) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.35 }}>
          <line x1={130} y1={t1} x2={830} y2={t2} stroke={GREEN} strokeWidth={2.8} />
          <path d={`M 816 ${t2 - 8} L 830 ${t2} L 816 ${t2 + 8}`} fill="none" stroke={GREEN} strokeWidth={2.8} strokeLinecap="round" />
          <Chip x={480} y={(t1 + t2) / 2 - 4} label={L.ackChip} color={GREEN} fontSize={38} h={54} w={520} glow />
        </motion.g>
        {/* the green stamp lands at t2 */}
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, ...EASE }}
          style={{ transformOrigin: "480px 505px" }}
        >
          <rect x={150} y={478} width={660} height={58} rx={14} fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`} stroke={GREEN} strokeWidth={2.2} />
          <Check x={764} y={507} size={38} color={GREEN} />
          <Lbl x={490} y={507} size={38} weight={700} anchor="middle" fill={GREEN}>
            {L.leaseOfficial}
          </Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.requestHint} />
        {L.rowsDeal.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: the lease drains to T1, then renews ---------- */

export function MStepLease({ stepT = 0, labels: L }: { stepT?: number; labels: DhcpLabels }) {
  /* the bar drains with the player clock: full → T1 (halfway);
     renewal at T1 refills it for the next cycle (desktop math).
     The bar itself is a TIME AXIS (0h → 24h) — a plot island:
     it keeps its LTR direction in AR like every course plot. */
  const t = Math.max(0, Math.min(1, stepT));
  const drain = Math.max(0.5, 1 - t / 2);
  const BAR = { x: 100, y: 320, w: 760, h: 40 };
  const fillW = BAR.w * drain;
  const t1x = BAR.x + BAR.w / 2;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the leased address */}
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
          <rect x={280} y={72} width={400} height={128} rx={16} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
          <Lbl x={480} y={106} size={38} fill="var(--ink-2)">
            {L.leaseLabel}
          </Lbl>
          <text x={480} y={162} className="svg-lbl" fontSize={46} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            192.168.1.50
          </text>
        </motion.g>
        {/* the draining bar (pure fn of stepT) — LTR time island */}
        <rect x={BAR.x} y={BAR.y} width={BAR.w} height={BAR.h} rx={16} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.6} />
        <rect
          x={BAR.x} y={BAR.y} width={fillW} height={BAR.h} rx={16}
          fill={fillW > BAR.w / 2 + 2 ? GREEN : AMBER} opacity={0.85} className="dhcp-lease-fill"
        />
        <line x1={t1x} y1={BAR.y - 12} x2={t1x} y2={BAR.y + BAR.h + 12} stroke={AMBER} strokeWidth={2.2} strokeDasharray="5 5" />
        {/* FL1 s5 addendum: the T1 label lifts 290 → 278 (the mirror of the
            EN steps file's fix) — the Arabic descender box touched the
            tick's top sample at 390/360. The tick keeps its full span. */}
        <Lbl x={t1x} y={278} size={38} anchor="middle" fill={AMBER}>
          {L.t1Mark}
        </Lbl>
        <Lbl x={BAR.x + 26} y={396} size={38} anchor="start" fill="var(--ink-2)">
          0h
        </Lbl>
        <Lbl x={BAR.x + BAR.w - 26} y={396} size={38} anchor="end" fill="var(--ink-2)">
          24h
        </Lbl>
        {/* the quiet renewal at T1: device → server (mirrors with the
            composition like every client→server message) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
          <g data-dw-dhcp="client">
            <Device x={820} y={482} kind="phone" color={ACC} scale={1.3} />
          </g>
          <g data-dw-dhcp="server">
            <Device x={140} y={482} kind="server" color={GREEN} scale={1.3} />
          </g>
          <Wire d={`M 774 482 L 186 482`} color={VIOLET} width={2.2} dash="6 6" />
          <Chip x={480} y={442} label={L.renewAsk} color={VIOLET} fontSize={38} h={54} w={520} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.renewHint} />
        <MHint text={L.poolReturn} />
      </MPanel>
    </motion.div>
  );
}
