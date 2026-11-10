"use client";

/* ============================================================
   DHCP guided scene (960×540)
   The DORA story with protocol causality:
   1. a guest with nothing — empty identity card
   2. DISCOVER — broadcast to 255.255.255.255, source 0.0.0.0
   3. OFFER — the full bundle unfolds line by line
   4. REQUEST → ACK — the ACK departs exactly when the REQUEST
      arrives (shared timeline), green stamp lands
   5. the lease — 24h draining bar, T1 renewal at the midpoint,
      pool return on early departure
   Below 640 px the authored phone composition renders instead
   (dhcp-scene-mobile, L13 — ORDERS 17:11 phone scenes).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { DhcpLabels } from "./dhcp-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MDhcpStage, MStepGuest, MStepDiscover, MStepOffer, MStepRequest, MStepLease } from "./dhcp-scene-mobile";
/* D18-rtl (w0): the Arabic variant — the literal 960-x mirror of the
   EN phone composition (client on the RTL start side). Picked per lang
   below; both files carry the same step names and label contract. */
import {
  MStepGuest as MStepGuestAr,
  MStepDiscover as MStepDiscoverAr,
  MStepOffer as MStepOfferAr,
  MStepRequest as MStepRequestAr,
  MStepLease as MStepLeaseAr,
} from "./dhcp-scene-mobile-steps-ar";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-networking)";

export function DhcpScene({ step, stepT = 0, labels }: GuidedSceneProps<DhcpLabels>) {
  const L = labels;
  /* D18-rtl (w0): the labels tree carries the lang key (the guided
     boundary already narrowed DHCP_SCENE_LABELS[lang]) — AR renders the
     mirrored phone composition (dhcp-scene-mobile-steps-ar). */
  const isAr: boolean = L.lang === "ar";
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    const S = isAr
      ? { Guest: MStepGuestAr, Discover: MStepDiscoverAr, Offer: MStepOfferAr, Request: MStepRequestAr, Lease: MStepLeaseAr }
      : { Guest: MStepGuest, Discover: MStepDiscover, Offer: MStepOffer, Request: MStepRequest, Lease: MStepLease };
    return (
      <MDhcpStage labels={L}>
        {step === 0 ? <S.Guest labels={L} /> : null}
        {step === 1 ? <S.Discover labels={L} /> : null}
        {step === 2 ? <S.Offer labels={L} /> : null}
        {step === 3 ? <S.Request labels={L} /> : null}
        {step === 4 ? <S.Lease stepT={stepT} labels={L} /> : null}
      </MDhcpStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-07 · DHCP" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepGuest labels={L} /> : null}
      {step === 1 ? <StepDiscover labels={L} /> : null}
      {step === 2 ? <StepOffer labels={L} /> : null}
      {step === 3 ? <StepRequest labels={L} /> : null}
      {step === 4 ? <StepLease stepT={stepT} labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: a guest with no address ---------- */

function StepGuest({ labels }: { labels: DhcpLabels }) {
  const rows = [
    { y: 250, label: labels.ipRow },
    { y: 300, label: labels.maskRow },
    { y: 350, label: labels.serverRow },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.guestHint}
      </Lbl>

      {/* the phone + Wi-Fi signal arcs (exact polar points) */}
      <Device x={280} y={280} kind="phone" color={ACC} scale={1.7} keyGlyph />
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
          /* one-shot entrance pulse → hold (motion law: guided quiescence) */
          animate={{ opacity: [0, 0.75, 0.35] }}
          transition={{ duration: 1.8, times: [0, 0.5, 1], delay: i * 0.25 }}
        />
      ))}

      {/* the empty identity card */}
      <motion.g initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={560} y={170} width={320} height={240} rx={16} fill="var(--card)" stroke="var(--danger)" strokeWidth={2} strokeDasharray="8 6" />
        <Lbl x={720} y={204} size={15} weight={700} fill="var(--ink)">
          {labels.idCard}
        </Lbl>
        {rows.map((r, i) => (
          <motion.g key={r.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.2, duration: 0.3 }}>
            <Lbl x={592} y={r.y} size={13.5} anchor="start" fill="var(--ink-2)">
              {r.label}
            
            </Lbl>
            <line x1={770} y1={r.y + 10} x2={850} y2={r.y + 10} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 5" />
            <Lbl x={810} y={r.y} size={12} fill="var(--ink-2)">
              {labels.empty}
            </Lbl>
          </motion.g>
        ))}
      </motion.g>

      <Note x={100} y={404} w={320} title={labels.idCard} lines={[labels.guestQ, labels.guestA]} color={ACC} lineH={19} />
    </motion.g>
  );
}

/* ---------- Step 2: DISCOVER — broadcast ---------- */

function StepDiscover({ labels }: { labels: DhcpLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.discoverHint}
      </Lbl>

      <Device x={200} y={180} kind="phone" color={ACC} scale={1.4} />
      <Device x={760} y={180} kind="server" label="DHCP" color={GREEN} scale={1.3} />

      {/* broadcast cone to the whole network */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.45 }}>
        {/* 16:58 sprint (w7c): BOTH halves of the cone scale by the ONE
            factor CONE_SCALE — the 2052Z FL18 fix clamped ONLY the upper
            tips of the r=170/240 rays flat at y=121 u while the lower fan
            kept the natural 0.62 slope (59 vs 148.8 u at r=240 — the
            Director's PARTIAL verdict). k=0.39 shrinks every ray's offset
            by the same amount on BOTH sides of the axis, so the fan is
            symmetric again, and the LONGEST upper tip lands at y≈122 u —
            still 15 u below the discoverHint tight box (bottom y=106), so
            the 6 retired dhcp s2 frozen keys stay retired. The dashed
            axis, the arrow and the DISCOVER chip are untouched; the rays
            pass behind the chip as before. */}
        {[100, 170, 240].map((r, i) => {
          const CONE_SCALE = 0.39; /* the ONE factor — both halves */
          const yOff = r * 0.62 * CONE_SCALE;
          return (
          <path
            key={r}
            d={`M 250 180 L ${760 - r * 0.42} ${180 - yOff} M 250 180 L ${760 - r * 0.42} ${180 + yOff}`}
            stroke={CYAN}
            strokeWidth={1.6}
            opacity={0.5 - i * 0.13}
            strokeLinecap="round"
          />
          );
        })}
        <path d="M 250 180 L 690 180" stroke={CYAN} strokeWidth={2.4} strokeDasharray="7 6" />
        <path d="M 680 172 L 694 180 L 680 188" fill="none" stroke={CYAN} strokeWidth={2.4} strokeLinecap="round" />
        <Chip x={470} y={140} label="DISCOVER" color={CYAN} fontSize={15} h={32} glow />
      </motion.g>

      {/* the header — source all zeros, destination broadcast */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={300} y={300} width={360} height={110} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} />
        <Lbl x={480} y={326} size={12.5} weight={700} fill="var(--ink)">
          {labels.broadcast}
        </Lbl>
        <Lbl x={324} y={358} size={11} anchor="start" fill="var(--ink-2)">
          {labels.srcField}
        
            </Lbl>
        <Lbl x={410} y={358} size={14} weight={700} anchor="start" fill={AMBER}>
          0.0.0.0
        
            </Lbl>
        <Lbl x={324} y={388} size={11} anchor="start" fill="var(--ink-2)">
          {labels.dstField}
        
            </Lbl>
        <Lbl x={410} y={388} size={14} weight={700} anchor="start" fill={CYAN}>
          255.255.255.255
        
            </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: OFFER — the bundle line by line ---------- */

function StepOffer({ labels }: { labels: DhcpLabels }) {
  const bundle = [
    { label: labels.bundleAddress, color: GREEN },
    { label: labels.bundleMask, color: CYAN },
    { label: labels.bundleGateway, color: VIOLET },
    { label: labels.bundleDns, color: AMBER },
    { label: labels.bundleLease, color: GREEN },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.offerHint}
      </Lbl>

      <Device x={180} y={160} kind="phone" color={ACC} scale={1.25} />
      <Device x={780} y={160} kind="server" label="DHCP" color={GREEN} scale={1.25} />

      {/* OFFER: unicast server → client */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
        <path d="M 726 200 C 560 226 380 226 236 202" fill="none" stroke={GREEN} strokeWidth={2.4} strokeDasharray="7 6" />
        <path d="M 248 194 L 234 202 L 248 210" fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" />
        <Chip x={480} y={246} label="OFFER" color={GREEN} fontSize={15} h={32} glow />
      </motion.g>

      {/* the bundle card — lines appear one by one */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={310} y={290} width={340} height={196} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Lbl x={480} y={316} size={13} weight={700} fill={GREEN}>
          {labels.offerBundle}
        </Lbl>
        {bundle.map((b, i) => (
          <motion.g key={b.label} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.85 + i * 0.28, ...EASE }}>
            <rect x={330} y={336 + i * 28} width={300} height={24} rx={6} fill="var(--panel)" />
            <circle cx={344} cy={348 + i * 28} r={3.2} fill={b.color} />
            <Lbl x={356} y={348 + i * 28} size={12} weight={600} anchor="start" fill="var(--ink)">
              {b.label}
            
            </Lbl>
          </motion.g>
        ))}
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: REQUEST then ACK — causal ---------- */

function StepRequest({ labels }: { labels: DhcpLabels }) {
  /* shared timeline: REQUEST departs t0=210, arrives t1=290;
     ACK departs exactly at t1, arrives t2=370 */
  const t0 = 210;
  const t1 = 290;
  const t2 = 370;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.requestHint}
      </Lbl>

      <Device x={200} y={160} kind="phone" color={ACC} scale={1.3} />
      <Device x={760} y={160} kind="server" label="DHCP" color={GREEN} scale={1.3} />
      {/* FL18 (w7c, ORDERS 19:40 arbitration): the server rail's top used
          to START inside the device label's box — «DHCP» renders at
          (760, 217) and the rail began at y=205 u (2 frozen dhcp s4 rows,
          evidence/FL18/w7c/dhcp-s4-red). The rail now begins at y=232 u,
          below the label's tight box — the same break/clear idiom as this
          file's s5 T1 tick; the phone rail (no label) is untouched. */}
      <line x1={200} y1={205} x2={200} y2={420} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 6" />
      <line x1={760} y1={232} x2={760} y2={420} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 6" />

      {/* REQUEST — broadcast, client → server */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.35 }}>
        <line x1={200} y1={t0} x2={760} y2={t1} stroke={VIOLET} strokeWidth={2.4} />
        <path d={`M 748 ${t1 - 7} L 760 ${t1} L 748 ${t1 + 7}`} fill="none" stroke={VIOLET} strokeWidth={2.4} strokeLinecap="round" />
        <Chip x={430} y={t0 - 24} label={labels.requestChip} color={VIOLET} fontSize={13} h={28} glow />
      </motion.g>

      {/* ACK — departs exactly at REQUEST arrival (t1) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75, duration: 0.35 }}>
        <line x1={760} y1={t1} x2={200} y2={t2} stroke={GREEN} strokeWidth={2.4} />
        <path d={`M 212 ${t2 - 7} L 200 ${t2} L 212 ${t2 + 7}`} fill="none" stroke={GREEN} strokeWidth={2.4} strokeLinecap="round" />
        <Chip x={480} y={(t1 + t2) / 2 - 24} label={labels.ackChip} color={GREEN} fontSize={13} h={28} glow />
      </motion.g>

      <Lbl x={480} y={392} size={12} weight={600} fill={VIOLET}>{labels.reqFields}</Lbl>
      <Lbl x={480} y={410} size={12} weight={600} fill={GREEN}>{labels.ackFields}</Lbl>

      {/* the green stamp lands at t2 */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.3, ...EASE }} style={{ transformOrigin: "480px 450px" }}>
        <rect x={330} y={424} width={300} height={52} rx={12} fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`} stroke={GREEN} strokeWidth={2} />
        <Check x={366} y={450} size={18} color={GREEN} />
        <Lbl x={494} y={450} size={14} weight={700} anchor="middle" fill={GREEN}>
          {labels.leaseOfficial}
        
            </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the lease and renewal ---------- */

function StepLease({ stepT, labels }: { stepT: number; labels: DhcpLabels }) {
  /* the bar drains with the player clock: full → T1 (halfway);
     renewal at T1 refills it to full for the next cycle */
  const t = Math.max(0, Math.min(1, stepT));
  const drain = Math.max(0.5, 1 - t / 2); /* 1 → 0.5 across the step */
  const BAR = { x: 240, y: 300, w: 480, h: 26 };
  const fillW = BAR.w * drain;
  const t1x = BAR.x + BAR.w / 2;

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.renewHint}
      </Lbl>

      {/* the leased address */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={330} y={150} width={300} height={84} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={480} y={176} size={12} fill="var(--ink-2)">
          {labels.leaseLabel}
        </Lbl>
        <Lbl x={480} y={208} size={22} weight={700} anchor="middle" fill={GREEN}>
          192.168.1.50
        
            </Lbl>
      </motion.g>

      {/* the draining bar */}
      <rect x={BAR.x} y={BAR.y} width={BAR.w} height={BAR.h} rx={13} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
      <rect x={BAR.x} y={BAR.y} width={fillW} height={BAR.h} rx={13} fill={fillW > BAR.w / 2 + 2 ? GREEN : AMBER} opacity={0.85} className="dhcp-lease-fill" />
      {/* FL1 s5 addendum: the T1 tick BREAKS behind the bar (the dns-s4
          stroke-over-pill class — the bar is rx≈h/2, the probe's pill
          class): two segments, 290→299 above and 327→336 below, the
          marker still reads across the bar's midpoint. */}
      <line x1={t1x} y1={BAR.y - 10} x2={t1x} y2={BAR.y - 1} stroke={AMBER} strokeWidth={2} strokeDasharray="4 4" />
      <line x1={t1x} y1={BAR.y + BAR.h + 1} x2={t1x} y2={BAR.y + BAR.h + 10} stroke={AMBER} strokeWidth={2} strokeDasharray="4 4" />
      <Lbl x={t1x} y={BAR.y - 26} size={11.5} fill={AMBER}>
        {labels.t1Mark}
      </Lbl>
      <Lbl x={BAR.x} y={BAR.y + BAR.h + 24} size={11.5} fill="var(--ink-2)">
        0h
      </Lbl>
      <Lbl x={BAR.x + BAR.w} y={BAR.y + BAR.h + 24} size={11.5} fill="var(--ink-2)">
        24h
      </Lbl>

      {/* renewal request at T1: device → server */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
        <Device x={130} y={390} kind="phone" color={ACC} scale={1.1} />
        <Device x={830} y={390} kind="server" color={GREEN} scale={1.1} />
        <Wire d="M 168 390 L 780 390" color={VIOLET} width={1.8} dash="6 6" />
        <Chip x={480} y={366} label={labels.renewAsk} color={VIOLET} fontSize={12} h={26} />
      </motion.g>

      {/* pool return note */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
        <Chip x={700} y={452} label={labels.poolChip} color="var(--ink-2)" fontSize={12} h={26} />
        <path d="M 700 396 L 700 436" fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="4 5" />
        <path d="M 693 428 L 700 438 L 707 428" fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeLinecap="round" />
        <Lbl x={410} y={452} size={12.5} fill="var(--ink-2)">
          {labels.poolReturn}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
