"use client";

/* ============================================================
   DHCP scene — MOBILE step views (L13; ORDERS 17:11 phone-scenes
   lane, w2 slice — claim D14-net-phone-w2). See
   dhcp-scene-mobile.tsx for the contract. Five authored vertical
   compositions in the desktop 960×540 viewBox (rendered ≈ 340 px
   wide at 390 → in-SVG text ≥ 38 u renders ≥ 12.7 px at 390 /
   ≥ 12.3 px at 360). Long hint prose lives in the HTML panel;
   in-SVG text stays short (field rows, bundle lines, stamps).
   All prose from dhcp-labels.ts existing keys only (AR first);
   addresses are direction-neutral mono tokens.

   Step truths carried from the desktop scene unchanged: the
   empty identity card, the broadcast DISCOVER from source
   0.0.0.0 to 255.255.255.255, the five-line Offer bundle with
   its real values, the CAUSAL REQUEST → ACK pair (the ACK
   departs exactly when the REQUEST arrives — one shared
   timeline), and the 24 h lease draining to the T1 midpoint
   with the pool return on early departure (stepT-driven).

   D18-rtl (w0, FINISH-LINE §5 last box — "Arabic reads right to
   left everywhere: arrows, steppers and progress bars too"):
   in AR the horizontal composition is MIRRORED — the client sits
   on the RIGHT (the RTL start side), the server on the LEFT, so
   the learner's own device and every client→server message run
   right-to-left; server→client replies keep their physical
   direction (left→right). Packet physics is content; reading
   order is chrome. The lease bar keeps its LTR time axis (a
   plot island, same convention as the course plots). Mirroring
   is mx() on x + start↔end anchor swaps for prose labels —
   glyphs are never scale-flipped. Latin tokens (0.0.0.0,
   255.255.255.255, DHCP, 192.168.1.50, 0h, 24h) stay LTR text.
   The law tests/ci/rtl-arrows.test.mjs pins this composition
   (grow-only ratchet) and probes the data-dw-dhcp roles.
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

type Lang = "ar" | "en";

/* ---------- the D18-rtl mirror helpers (AR = right-to-left stage) ---------- */

/** mirror an authored x across the 960-wide stage */
const mxOf = (lang: Lang) => (x: number) => (lang === "ar" ? 960 - x : x);
/** prose labels swap their start/end anchor in AR (glyphs never flip) */
const maOf = (lang: Lang) => (a: "start" | "middle" | "end"): "start" | "middle" | "end" =>
  lang === "ar" ? (a === "start" ? "end" : a === "end" ? "start" : "middle") : a;
/** horizontal slide-in entrances mirror too (they arrive from the reading side) */
const slideXOf = (lang: Lang) => (dx: number) => (lang === "ar" ? -dx : dx);

/** the Wi-Fi arc fan: keyed per lang (ADR-0015 D4 — no inline lang literal
 *  picks in components). EN fans right of the phone; AR is the point
 *  mirror (the fan rides LEFT of the mirrored phone at the same spot). */
const ARC_FAN_TRANSFORM: Record<Lang, string> = {
  ar: "translate(1210 -167) scale(-1.5 1.5)",
  en: "translate(-250 -167) scale(1.5)",
};

/* ---------- Step 1: a guest with no address ---------- */

export function MStepGuest({ labels: L, lang = "en" }: { labels: DhcpLabels; lang?: Lang }) {
  const mx = mxOf(lang);
  const ma = maOf(lang);
  const sx = slideXOf(lang);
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
          <Device x={mx(170)} y={260} kind="phone" color={ACC} scale={2} keyGlyph />
        </g>
        <g transform={ARC_FAN_TRANSFORM[lang]}>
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
        <motion.g initial={{ opacity: 0, x: sx(24) }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
          {/* the card spans [460,920] authored; AR mirrors it to [40,500]
              (mx of the RIGHT edge — a rect grows rightward from its x) */}
          <rect x={lang === "ar" ? mx(920) : 460} y={84} width={460} height={310} rx={18} fill="var(--card)" stroke="var(--danger)" strokeWidth={2.2} strokeDasharray="9 7" />
          <Lbl x={mx(690)} y={120} size={38} weight={700} fill="var(--ink)">
            {L.idCard}
          </Lbl>
          {rows.map((r, i) => (
            <motion.g key={r.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.2, duration: 0.3 }}>
              <Lbl x={mx(492)} y={r.y} size={38} anchor={ma("start")} fill="var(--ink-2)">
                {r.label}
              </Lbl>
              <line x1={mx(680)} y1={r.y + 14} x2={mx(755)} y2={r.y + 14} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" />
              <Lbl x={mx(888)} y={r.y} size={38} anchor={ma("end")} fill="var(--ink-3)">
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

export function MStepDiscover({ labels: L, lang = "en" }: { labels: DhcpLabels; lang?: Lang }) {
  const mx = mxOf(lang);
  const ma = maOf(lang);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <g data-dw-dhcp="client">
          <Device x={mx(150)} y={190} kind="phone" color={ACC} scale={1.7} />
        </g>
        <g data-dw-dhcp="server">
          <Device x={mx(810)} y={190} kind="server" color={GREEN} scale={1.8} />
        </g>
        <Lbl x={mx(810)} y={286} size={38} weight={700} anchor="middle" fill="var(--ink)">
          DHCP
        </Lbl>
        {/* the broadcast cone to the whole network */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.45 }}>
          {[100, 170, 240].map((r, i) => (
            <path
              key={r}
              d={`M ${mx(205)} 190 L ${mx(810 - r * 0.42)} ${190 - r * 0.62} M ${mx(205)} 190 L ${mx(810 - r * 0.42)} ${190 + r * 0.62}`}
              stroke={CYAN}
              strokeWidth={1.8}
              opacity={0.5 - i * 0.13}
              strokeLinecap="round"
            />
          ))}
          <path d={`M ${mx(210)} 190 L ${mx(740)} 190`} stroke={CYAN} strokeWidth={2.6} strokeDasharray="8 7" />
          <path d={`M ${mx(726)} 181 L ${mx(744)} 190 L ${mx(726)} 199`} fill="none" stroke={CYAN} strokeWidth={2.6} strokeLinecap="round" />
          <Chip x={mx(470)} y={84} label="DISCOVER" color={CYAN} fontSize={38} h={58} w={400} glow />
        </motion.g>
        {/* the header — source all zeros, destination broadcast */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
          <rect x={140} y={330} width={680} height={182} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
          <Lbl x={480} y={362} size={38} weight={700} fill="var(--ink)">
            {L.broadcast}
          </Lbl>
          <Lbl x={mx(172)} y={416} size={38} anchor={ma("start")} fill="var(--ink-2)">
            {L.srcField}
          </Lbl>
          <text x={mx(790)} y={416} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor={ma("end")} dominantBaseline="middle" fill={AMBER}>
            0.0.0.0
          </text>
          <Lbl x={mx(172)} y={476} size={38} anchor={ma("start")} fill="var(--ink-2)">
            {L.dstField}
          </Lbl>
          <text x={mx(790)} y={476} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor={ma("end")} dominantBaseline="middle" fill={CYAN}>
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

export function MStepOffer({ labels: L, lang = "en" }: { labels: DhcpLabels; lang?: Lang }) {
  const mx = mxOf(lang);
  const ma = maOf(lang);
  const sx = slideXOf(lang);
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
          <Device x={mx(150)} y={120} kind="phone" color={ACC} scale={1.4} />
        </g>
        <g data-dw-dhcp="server">
          <Device x={mx(810)} y={120} kind="server" color={GREEN} scale={1.5} />
        </g>
        <Lbl x={mx(810)} y={196} size={38} weight={700} anchor="middle" fill="var(--ink)">
          DHCP
        </Lbl>
        {/* OFFER: unicast server → client (the flight mirrors with the
            composition; the head always lands on the client) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
          <path d={`M ${mx(742)} 130 C ${mx(570)} 168 ${mx(380)} 168 ${mx(216)} 136`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeDasharray="8 7" />
          <path d={`M ${mx(232)} 126 L ${mx(214)} 135 L ${mx(232)} 144`} fill="none" stroke={GREEN} strokeWidth={2.6} strokeLinecap="round" />
          <Chip x={mx(480)} y={210} label="OFFER" color={GREEN} fontSize={38} h={56} w={300} glow />
        </motion.g>
        {/* the bundle card — lines appear one by one */}
        <motion.g
          data-dw-dhcp="offer-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, ...EASE }}
        >
          <rect x={110} y={258} width={740} height={266} rx={16} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} />
          <Lbl x={480} y={288} size={38} weight={700} fill={GREEN}>
            {L.offerBundle}
          </Lbl>
          {bundle.map((b, i) => (
            <motion.g key={b.label} initial={{ opacity: 0, x: sx(-14) }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.85 + i * 0.24, ...EASE }}>
              <rect x={140} y={316 + i * 40} width={680} height={34} rx={8} fill="var(--panel)" />
              <circle cx={mx(160)} cy={333 + i * 40} r={4.5} fill={b.color} />
              <Lbl x={mx(178)} y={333 + i * 40} size={38} weight={600} anchor={ma("start")} fill="var(--ink)">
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

export function MStepRequest({ labels: L, lang = "en" }: { labels: DhcpLabels; lang?: Lang }) {
  const mx = mxOf(lang);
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
          <Device x={mx(130)} y={130} kind="phone" color={ACC} scale={1.6} />
        </g>
        <g data-dw-dhcp="server">
          <Device x={mx(830)} y={130} kind="server" color={GREEN} scale={1.6} />
        </g>
        <Lbl x={mx(830)} y={216} size={38} weight={700} anchor="middle" fill="var(--ink)">
          DHCP
        </Lbl>
        <line x1={mx(130)} y1={200} x2={mx(130)} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 7" />
        <line x1={mx(830)} y1={200} x2={mx(830)} y2={470} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 7" />
        {/* REQUEST — broadcast, client → server */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.35 }}>
          <line x1={mx(130)} y1={t0} x2={mx(830)} y2={t1} stroke={VIOLET} strokeWidth={2.8} />
          <path d={`M ${mx(816)} ${t1 - 8} L ${mx(830)} ${t1} L ${mx(816)} ${t1 + 8}`} fill="none" stroke={VIOLET} strokeWidth={2.8} strokeLinecap="round" />
          <Chip x={mx(430)} y={t0 - 30} label={L.requestChip} color={VIOLET} fontSize={38} h={54} w={480} glow />
        </motion.g>
        {/* ACK — departs exactly at the REQUEST arrival (t1) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.35 }}>
          <line x1={mx(830)} y1={t1} x2={mx(130)} y2={t2} stroke={GREEN} strokeWidth={2.8} />
          <path d={`M ${mx(144)} ${t2 - 8} L ${mx(130)} ${t2} L ${mx(144)} ${t2 + 8}`} fill="none" stroke={GREEN} strokeWidth={2.8} strokeLinecap="round" />
          <Chip x={mx(480)} y={(t1 + t2) / 2 - 4} label={L.ackChip} color={GREEN} fontSize={38} h={54} w={520} glow />
        </motion.g>
        {/* the green stamp lands at t2 */}
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, ...EASE }}
          style={{ transformOrigin: "480px 505px" }}
        >
          <rect x={150} y={478} width={660} height={58} rx={14} fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`} stroke={GREEN} strokeWidth={2.2} />
          <Check x={mx(196)} y={507} size={38} color={GREEN} />
          <Lbl x={490} y={507} size={38} weight={700} anchor="middle" fill={GREEN}>
            {L.leaseOfficial}
          </Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.requestHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: the lease drains to T1, then renews ---------- */

export function MStepLease({ stepT = 0, labels: L, lang = "en" }: { stepT?: number; labels: DhcpLabels; lang?: Lang }) {
  const mx = mxOf(lang);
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
        <Lbl x={t1x} y={290} size={38} anchor="middle" fill={AMBER}>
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
            <Device x={mx(140)} y={482} kind="phone" color={ACC} scale={1.3} />
          </g>
          <g data-dw-dhcp="server">
            <Device x={mx(820)} y={482} kind="server" color={GREEN} scale={1.3} />
          </g>
          <Wire d={`M ${mx(186)} 482 L ${mx(774)} 482`} color={VIOLET} width={2.2} dash="6 6" />
          <Chip x={mx(480)} y={442} label={L.renewAsk} color={VIOLET} fontSize={38} h={54} w={520} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.renewHint} />
        <MHint text={L.poolReturn} />
      </MPanel>
    </motion.div>
  );
}
