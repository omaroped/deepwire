"use client";

/* ============================================================
   Subnetting scene — MOBILE step views (L13; ORDERS 17:11
   phone-scenes lane, w2 slice — claim D14-net-phone-w2). See
   subnetting-scene-mobile.tsx for the contract. Five authored
   vertical compositions in the desktop 960×540 viewBox (rendered
   ≈ 340 px wide at 390 → in-SVG text ≥ 38 u ≥ 12.7 px at 390 /
   ≥ 12.3 px at 360). Long hint prose lives in the HTML panel
   (MHint wraps); in-SVG text stays short (part labels, chips,
   addresses). All prose from subnetting-labels.ts existing keys
   only (AR first); ranges and addresses are direction-neutral
   tokens.

   Step truths carried from the desktop scene unchanged: the one
   /24 broadcast domain (8 host cards light together, 256
   addresses), the borrow (divider 24→25→26, two host cells flip,
   /24→/25→/26 with ×2/×4), the arithmetic panel (2 bits → 4
   subnets; 256 ÷ 4 = 64; 4 × 64 = 256), the two reserved
   addresses per subnet (.0 network, .63 broadcast, 62 usable),
   and the four-fence neighborhood map under one router (ranges
   .0–.63 … .192–.255, broadcast contained). Phone omissions,
   documented: the desktop s3 ✓ mark, the desktop s5 resident
   devices and the contained-broadcast pulse — the fences, ranges
   and the MRow carry those truths at this size.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { SubnettingLabels } from "./subnetting-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* ---------- Step 1: one huge /24 — a broadcast lights everyone ---------- */

export function MStepOne({ labels: L }: { labels: SubnettingLabels }) {
  const cols = [185, 390, 595, 800];
  const rows = [275, 405];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the one broadcast domain — the card carries the /24 · 256 chip
            fully inside its stroke (un-hide audit 2026-10-30: the chip's
            right edge is 915 u, the old 840 u card ended at 900 u — a 15 u
            poke that read as the pill crossing the zone border; 880 u puts
            the edge at 940 with 25 u of clearance and 20 u of stage) */}
        <rect x={60} y={125} width={880} height={335} rx={18} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} strokeDasharray="8 6" />
        {/* the broadcast ripple from the middle — painted BEFORE the host
            cards and the title (FL1 s1-s4 addendum, w2c5): the ripple is
            the domain-wide flush UNDER the devices; its stroke hides
            behind every opaque host card (the law's occlusion truth) and
            shows only in the inter-card gaps, and its largest ring is
            capped at r=92 so the arc never reaches the title band
            (y ≈ 166..217 at the old r=130 top 166) — no label is crossed
            by a visible stroke */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.3 }}>
          <circle cx={480} cy={296} r={10} fill={DANGER} opacity={0.9} />
          {[45, 68, 92].map((r) => (
            <motion.circle
              key={r}
              cx={480}
              cy={296}
              r={r}
              fill="none"
              stroke={DANGER}
              strokeWidth={2}
              initial={{ opacity: 0 }}
              /* one-shot entrance pulse → hold (motion law: guided quiescence) */
              animate={{ opacity: [0, 0.8, 0.3] }}
              transition={{ duration: 1.6, times: [0, 0.5, 1] }}
            />
          ))}
        </motion.g>
        <Lbl x={90} y={166} size={38} anchor="start" fill={DANGER}>
          {L.broadcastDomain}
        </Lbl>
        <Chip x={790} y={166} label="/24 · 256" color="var(--ink-2)" fontSize={38} h={54} w={250} />
        {/* 8 host cards, all lighting together on the broadcast */}
        {rows.flatMap((cy, r) =>
          cols.map((cx, c) => (
            <motion.g key={`${r}-${c}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + (r * 4 + c) * 0.06, ...EASE }}>
              <motion.rect
                x={cx - 85}
                y={cy - 50}
                width={170}
                height={100}
                rx={12}
                fill="var(--panel)"
                stroke="var(--ink-3)"
                strokeWidth={1.4}
                animate={{ stroke: DANGER, fill: `color-mix(in srgb, ${DANGER} 10%, var(--panel))` }}
                transition={{ delay: 1.0, duration: 0.4 }}
              />
              <Device x={cx - 40} y={cy} kind={c % 2 ? "pc" : "laptop"} color="var(--ink-2)" scale={0.95} />
              <Lbl x={cx + 42} y={cy} size={38} fill="var(--ink-2)">
                {`.${r * 4 + c + 10}`}
              </Lbl>
            </motion.g>
          ))
        )}
      </MStage>
      <MPanel>
        <MHint text={L.oneNetHint} />
        <MHint text={L.everyoneHears} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: borrowing bits — the divider slides 24→25→26 ---------- */

const BIT = { size: 24, gap: 3, y: 225, x0: 50 };
function bitX(i: number) {
  return BIT.x0 + i * (BIT.size + BIT.gap);
}

export function MStepBorrow({ labels: L }: { labels: SubnettingLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* part labels over the bar */}
        <Lbl x={374} y={175} size={38} fill={CYAN} weight={700}>
          {L.networkPart}
        </Lbl>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.6, times: [0, 0.25, 0.4, 1] }}>
          <Lbl x={805} y={175} size={38} fill={AMBER} weight={700} anchor="middle">
            {L.hostPart}
          </Lbl>
        </motion.g>
        {/* the 32-bit bar */}
        {Array.from({ length: 32 }).map((_, i) => {
          const isNet = i < 24;
          const isBorrowed = i === 24 || i === 25;
          return (
            <g key={i}>
              <rect
                x={bitX(i)}
                y={BIT.y}
                width={BIT.size}
                height={BIT.size}
                rx={4}
                fill={isNet ? `color-mix(in srgb, ${CYAN} 20%, var(--card))` : "var(--card)"}
                stroke={isNet ? CYAN : "var(--ink-3)"}
                strokeWidth={1.3}
              />
              {/* the two borrowed cells flip to network color, one bit at a time */}
              {isBorrowed ? (
                <motion.rect
                  x={bitX(i)}
                  y={BIT.y}
                  width={BIT.size}
                  height={BIT.size}
                  rx={4}
                  fill={`color-mix(in srgb, ${CYAN} 20%, var(--card))`}
                  stroke={CYAN}
                  strokeWidth={1.6}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1, 1] }}
                  transition={{ duration: 1.7, times: [0, i === 24 ? 0.3 : 0.55, i === 24 ? 0.42 : 0.67, 1] }}
                />
              ) : null}
            </g>
          );
        })}
        {/* the divider: 24 → 25 → 26, comet tail + danger glow */}
        <motion.g initial={{ x: 0 }} animate={{ x: [0, 0, 25, 25, 50, 50] }} transition={{ duration: 1.7, times: [0, 0.36, 0.42, 0.61, 0.67, 1] }}>
          <line
            x1={bitX(24) - 2 - 38} y1={BIT.y + BIT.size / 2}
            x2={bitX(24) - 2 - 12} y2={BIT.y + BIT.size / 2}
            stroke={DANGER} strokeWidth={3} strokeLinecap="round" opacity={0.28}
          />
          {/* comet tail: outer faint */}
          <line
            x1={bitX(24) - 2 - 62} y1={BIT.y + BIT.size / 2}
            x2={bitX(24) - 2 - 44} y2={BIT.y + BIT.size / 2}
            stroke={DANGER} strokeWidth={2} strokeLinecap="round" opacity={0.14}
          />
          <line x1={bitX(24) - 2} y1={BIT.y - 18} x2={bitX(24) - 2} y2={BIT.y + BIT.size + 18} stroke={DANGER} strokeWidth={2.6} className="dw-glow-accent" />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.6, times: [0, 0.55, 0.7, 1] }}>
          <Lbl x={725} y={315} size={38} fill={ACC} weight={700} anchor="middle">
            {L.borrowed}
          </Lbl>
        </motion.g>
        {/* mask chips appearing per state */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.08, 1] }}>
          <Chip x={150} y={380} label="/24" color="var(--ink-3)" fontSize={38} h={54} w={130} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.45, 0.55, 1] }}>
          <Chip x={330} y={380} label="/25" color={AMBER} fontSize={38} h={54} w={130} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.68, 0.78, 1] }}>
          <Chip x={490} y={380} label="/26" color={GREEN} fontSize={38} h={54} w={130} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.78, 0.9, 1] }}>
          <Chip x={740} y={380} label={L.subnetsCount} color={GREEN} fontSize={38} h={54} w={330} />
        </motion.g>
        {/* doubling / halving annotations */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.5, 0.62, 1] }}>
          <Lbl x={330} y={440} size={38} fill={AMBER} anchor="middle">
            ×2 · ÷2
          </Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.7, times: [0, 0.72, 0.84, 1] }}>
          <Lbl x={490} y={440} size={38} fill={GREEN} anchor="middle">
            ×4 · ÷4
          </Lbl>
        </motion.g>
        <Lbl x={480} y={500} size={38} fill="var(--ink-2)" anchor="middle">
          {L.subnetSize}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.borrowHint} />
        <MRow label={L.borrowedTwo} value={L.borrowedRange} color={VIOLET} />
        <MRow label="/24" value={L.maskOf(0)} />
        <MRow label="/25" value={L.maskOf(1)} color={AMBER} />
        <MRow label="/26" value={L.maskOf(2)} color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the arithmetic panel ---------- */

export function MStepMath({ labels: L }: { labels: SubnettingLabels }) {
  const lines = [
    { y: 205, text: L.borrowedTwo, color: VIOLET },
    { y: 265, text: L.mathLine2, color: CYAN },
    { y: 325, text: L.mathNote, color: GREEN },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
          <rect x={100} y={150} width={760} height={250} rx={16} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          {lines.map((l, i) => (
            <motion.g key={l.y} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.3, ...EASE }}>
              {/* Law 10 (w4's 0310Z finding 4): the rect grew 48 → 54 (top
                  l.y − 27) and the label re-centers at l.y — the measured
                  38 u ink band [y−30, y+13] poked 5 u above the old
                  48 u rows (TOL 4); now the worst poke is 3 u ≤ 4 and
                  w4's strict-model box sits fully inside. */}
              <rect x={112} y={l.y - 27} width={736} height={54} rx={10} fill="var(--panel)" />
              <Lbl x={480} y={l.y} size={38} weight={700} anchor="middle" fill={l.color}>
                {l.text}
              </Lbl>
            </motion.g>
          ))}
        </motion.g>
        <motion.g
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.55, ...EASE }} style={{ transformOrigin: "480px 450px" }}
        >
          <Chip x={480} y={450} label="/26" color={GREEN} fontSize={38} h={54} w={140} />
        </motion.g>
        <Lbl x={480} y={505} size={38} fill="var(--ink-2)" anchor="middle">
          {L.subnetSize}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.mathHint} />
        <MRow label={L.mathLine2} value="4 × 64 = 256" color={GREEN} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the two reserved addresses ---------- */

export function MStepReserved({ labels: L }: { labels: SubnettingLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the 64-address bar of the first subnet */}
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
          <rect x={200} y={190} width={560} height={48} rx={8} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
          {/* reserved network address */}
          <motion.rect
            x={200} y={190} width={44} height={48} rx={8} fill={DANGER}
            initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.7, duration: 0.3 }}
          />
          {/* usable span */}
          <motion.rect
            x={248}
            y={190}
            width={464}
            height={48}
            rx={4}
            fill={`color-mix(in srgb, ${GREEN} 18%, var(--panel))`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.3 }}
          />
          {/* reserved broadcast address */}
          <motion.rect
            x={716} y={190} width={44} height={48} rx={8} fill={VIOLET}
            initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 1.1, duration: 0.3 }}
          />
          <Lbl x={222} y={285} size={38} fill={DANGER} weight={700} anchor="middle">
            .0
          </Lbl>
          <Lbl x={738} y={285} size={38} fill={VIOLET} weight={700} anchor="middle">
            .63
          </Lbl>
        </motion.g>
        {/* the two reserved cards — 180 u tall with a 60 u row rhythm
            (FL1 s1-s4 addendum, w2c5): the old 44 u rhythm was tighter
            than the ~50 u bbox of 38 u text, so tag/address/role
            intruded ~3 px on each other at 390; 60 u rows clear every
            bbox with ~2.5 px to spare and the taller card still fits
            the stage (bottom 510, tick band below) */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
          <rect x={70} y={330} width={390} height={180} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
          <Lbl x={265} y={358} size={38} weight={700} fill={DANGER} anchor="middle">
            {L.reservedTag}
          </Lbl>
          <Lbl x={265} y={418} size={38} weight={700} anchor="middle" fill="var(--ink)">
            192.168.1.0
          </Lbl>
          <Lbl x={265} y={478} size={38} fill="var(--ink-2)" anchor="middle">
            {L.networkAddr}
          </Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, ...EASE }}>
          <rect x={500} y={330} width={390} height={180} rx={14} fill="var(--card)" stroke={VIOLET} strokeWidth={1.8} />
          <Lbl x={695} y={358} size={38} weight={700} fill={VIOLET} anchor="middle">
            {L.reservedTag}
          </Lbl>
          <Lbl x={695} y={418} size={38} weight={700} anchor="middle" fill="var(--ink)">
            192.168.1.63
          </Lbl>
          <Lbl x={695} y={478} size={38} fill="var(--ink-2)" anchor="middle">
            {L.broadcastAddr}
          </Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.reservedHint} />
        <MHint text={L.usableChip} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: the neighborhood map — four fences, one router ---------- */

export function MStepMap({ labels: L }: { labels: SubnettingLabels }) {
  const quads = [
    { x: 40, y: 170, name: L.accounting, i: 0, color: CYAN },
    { x: 500, y: 170, name: L.engineering, i: 1, color: GREEN },
    { x: 40, y: 340, name: L.admin, i: 2, color: VIOLET },
    { x: 500, y: 340, name: L.guests, i: 3, color: AMBER },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the router on its own top lane */}
        <Device x={480} y={100} kind="router" color={ACC} scale={1.0} />
        <Lbl x={575} y={100} size={38} weight={700} anchor="start" fill={ACC}>
          {L.routerLabel}
        </Lbl>
        {quads.map((q, k) => {
          const cx = q.x + 210;
          return (
            <motion.g
              key={q.name}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 + k * 0.18, ...EASE }} style={{ transformOrigin: `${cx}px ${q.y + 70}px` }}
            >
              <rect x={q.x} y={q.y} width={420} height={140} rx={16} fill="var(--card)" stroke={q.color} strokeWidth={2} />
              <Lbl x={cx} y={q.y + 42} size={38} weight={700} fill={q.color} anchor="middle">
                {q.name}
              </Lbl>
              <Chip x={cx} y={q.y + 100} label={L.rangeOf(q.i)} color="var(--ink-2)" fontSize={38} h={54} w={280} />
            </motion.g>
          );
        })}
        {/* router wires: fan to the top row, one trunk through the
            center channel, elbows into the bottom row */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.35 }}>
          <Wire d="M 452 128 C 380 145, 310 158, 250 170" color="var(--ink-3)" width={1.6} opacity={0.7} />
          <Wire d="M 508 128 C 580 145, 650 158, 710 170" color="var(--ink-3)" width={1.6} opacity={0.7} />
          <Wire d="M 480 138 L 480 322 L 250 322 L 250 340" color="var(--ink-3)" width={1.6} opacity={0.7} />
          <Wire d="M 480 138 L 480 322 L 710 322 L 710 340" color="var(--ink-3)" width={1.6} opacity={0.7} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.mapHint} />
        {/* the ranges ride the fences above; the containment note stays prose */}
        <MHint text={L.containedChip} />
        {quads.map((q) => (
          <MRow key={q.name} label={q.name} value={L.cidrOf(q.i)} color={q.color} />
        ))}
      </MPanel>
    </motion.div>
  );
}
