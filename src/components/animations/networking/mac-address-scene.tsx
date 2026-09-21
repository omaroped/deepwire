"use client";

/* ============================================================
   M34 — MAC address guided scene (960×540)
   Five EXCLUSIVE step blocks:
   1. two cards — the blue IP flips per network, the gold MAC
      holds since the factory (3 network stops)
   2. the format — six hex pairs, each exploded to its 8 bits
   3. the OUI/serial split — IEEE maker half vs card half
   4. the neighborhood — switch MAC table delivery, then MAC
      replacement at every hop while IP stays fixed
   5. privacy — Wi-Fi probes leak the original; randomization
      mints a temporary MAC per network
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { MacLabels } from "./mac-address-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const GOLD = "var(--net-amber)";
const BLUE = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

const MAC = "3C:5A:B4:9F:1E:02";
const PAIRS = ["3C", "5A", "B4", "9F", "1E", "02"];
/* exact binary of each pair — verified, never guessed */
const PAIR_BITS = [0x3c, 0x5a, 0xb4, 0x9f, 0x1e, 0x02].map((v) =>
  Array.from({ length: 8 }, (_, i) => ((v >> (7 - i)) & 1) === 1)
);

/* the three networks the phone visits — IP flips, timing keys */
const NET_STOPS = [
  { ip: "192.168.1.20", opacity: [0, 1, 1, 0, 0], times: [0, 0.08, 0.3, 0.36, 1] },
  { ip: "10.0.0.5", opacity: [0, 0, 1, 1, 0, 0], times: [0, 0.34, 0.4, 0.58, 0.64, 1] },
  { ip: "172.16.8.14", opacity: [0, 0, 0, 1, 1], times: [0, 0.6, 0.64, 0.7, 1] },
] as const;

export function MacAddressScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as MacLabels;
  return (
    <Scene title={L.title} dwg="DWG NET-04 · MAC ADDRESS" accentVar="var(--mod-networking)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepTwoCards labels={L} /> : null}
      {step === 1 ? <StepFormat labels={L} /> : null}
      {step === 2 ? <StepOui labels={L} /> : null}
      {step === 3 ? <StepLocal labels={L} /> : null}
      {step === 4 ? <StepPrivacy labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: two cards ---------- */

function StepTwoCards({ labels }: { labels: MacLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the phone in the middle */}
      <Device x={480} y={290} kind="phone" color="var(--mod-networking)" scale={1.7} />

      {/* blue IP card — flips per network */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <rect x={90} y={130} width={280} height={118} rx={14} fill="var(--card)" stroke={BLUE} strokeWidth={2} />
        <Lbl x={230} y={160} size={14} weight={700} fill={BLUE}>
          {labels.ipCard}
        </Lbl>
        {NET_STOPS.map((n) => (
          <motion.text
            key={n.ip}
            x={230}
            y={204}
            className="svg-lbl"
            fontSize={22}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={BLUE}
            initial={{ opacity: 0 }}
            animate={{ opacity: [...n.opacity] }}
            transition={{ duration: 4.2, times: [...n.times] }}
          >
            {n.ip}
          </motion.text>
        ))}
      </motion.g>

      {/* gold MAC card — never changes */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.4 }}>
        <rect x={590} y={130} width={300} height={118} rx={14} fill="var(--card)" stroke={GOLD} strokeWidth={2} />
        <Lbl x={740} y={160} size={14} weight={700} fill={GOLD}>
          {labels.macCard}
        </Lbl>
        <text x={740} y={204} className="svg-lbl" fontSize={19} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GOLD}>
          {MAC}
        </text>
        <Check x={868} y={148} size={16} color={GOLD} />
      </motion.g>

      {/* network stops */}
      {[
        { label: labels.homeNet, cx: 250 },
        { label: labels.cafeNet, cx: 480 },
        { label: labels.officeNet, cx: 710 },
      ].map((n, i) => (
        <motion.g key={n.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.2, ...EASE }}>
          <rect x={n.cx - 105} y={420} width={210} height={54} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
          <circle cx={n.cx - 76} cy={447} r={4.5} fill={BLUE} />
          <Lbl x={n.cx + 10} y={447} size={14} fill="var(--ink-2)">
            {n.label}
          </Lbl>
        </motion.g>
      ))}

      <Lbl x={480} y={112} size={14} fill="var(--ink-2)">
        {labels.movesHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: six hex pairs × 8 bits ---------- */

function StepFormat({ labels }: { labels: MacLabels }) {
  const cardW = 130;
  const gap = 12;
  const startX = (960 - (6 * cardW + 5 * gap)) / 2; // 60
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.formatHint}
      </Lbl>
      <Chip x={480} y={148} label={MAC} color="var(--mod-networking)" fontSize={17} h={34} w={300} />

      {PAIRS.map((p, i) => {
        const x = startX + i * (cardW + gap);
        const cx = x + cardW / 2;
        return (
          <motion.g key={p + i} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.14, ...EASE }}>
            <rect x={x} y={212} width={cardW} height={74} rx={12} fill="var(--card)" stroke="var(--mod-networking)" strokeWidth={1.6} />
            <text x={cx} y={249} className="svg-lbl" fontSize={26} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
              {p}
            </text>
            {/* the 8 bits of this pair */}
            {PAIR_BITS[i].map((on, j) => (
              <rect
                key={j}
                x={cx - 59 + j * 15}
                y={298}
                width={13}
                height={13}
                rx={3}
                fill={on ? "var(--mod-networking)" : "var(--panel)"}
                stroke={on ? "var(--mod-networking)" : "var(--ink-3)"}
                strokeWidth={1}
                opacity={on ? 0.92 : 0.8}
              />
            ))}
            <Lbl x={cx} y={340} size={11.5} fill="var(--ink-2)">
              {labels.pairBits}
            </Lbl>
          </motion.g>
        );
      })}

      {/* 6 × 8 = 48 */}
      <Chip x={330} y={408} label="6 × 8" color={VIOLET} fontSize={15} h={32} w={92} />
      <Lbl x={392} y={408} size={16} fill="var(--ink-2)" weight={600} anchor="start">
        {`= ${labels.totalBits}`}
      </Lbl>
      <Lbl x={480} y={462} size={14} fill="var(--ink-2)">
        {labels.trillionNote}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: OUI / serial split ---------- */

function StepOui({ labels }: { labels: MacLabels }) {
  const cardW = 130;
  const gap = 12;
  const startX = (960 - (6 * cardW + 5 * gap)) / 2;
  const divX = startX + 3 * cardW + 2 * gap + gap / 2; // 480.0
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={96} size={14} fill="var(--ink-2)">
        {MAC}
      </Lbl>

      {/* OUI half */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.4 }}>
        <path d={`M ${startX + 4} 158 L ${startX + 4} 136 L ${divX - 26} 136 L ${divX - 26} 158`} fill="none" stroke={GREEN} strokeWidth={2} />
        <Lbl x={(startX + divX - 26) / 2} y={120} size={14} weight={700} fill={GREEN}>
          {labels.ouiLabel}
        </Lbl>
      </motion.g>
      {/* serial half */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
        <path d={`M ${divX + 26} 158 L ${divX + 26} 136 L ${startX + 6 * cardW + 5 * gap - 4} 136 L ${startX + 6 * cardW + 5 * gap - 4} 158`} fill="none" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={(divX + 26 + startX + 6 * cardW + 5 * gap - 4) / 2} y={120} size={14} weight={700} fill={VIOLET}>
          {labels.serialLabel}
        </Lbl>
      </motion.g>

      {/* the divider */}
      <motion.line
        x1={divX}
        y1={172}
        x2={divX}
        y2={300}
        stroke="var(--danger)"
        strokeWidth={2.4}
        strokeDasharray="7 6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.35 }}
      />

      {PAIRS.map((p, i) => {
        const x = startX + i * (cardW + gap);
        const cx = x + cardW / 2;
        const isOui = i < 3;
        const color = isOui ? GREEN : VIOLET;
        return (
          <motion.g key={p + i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1, ...EASE }}>
            <rect x={x} y={182} width={cardW} height={96} rx={12} fill={`color-mix(in srgb, ${color} 9%, var(--card))`} stroke={color} strokeWidth={1.8} />
            <text x={cx} y={232} className="svg-lbl" fontSize={27} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color}>
              {p}
            </text>
            <Lbl x={cx} y={262} size={10.5} fill="var(--ink-2)">
              {isOui ? "OUI" : "NIC"}
            </Lbl>
          </motion.g>
        );
      })}

      {/* maker chips */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.4 }}>
        <Chip x={250} y={330} label={labels.ouiChip} color={GREEN} fontSize={14} h={32} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
        <Chip x={710} y={330} label={labels.serialChip} color={VIOLET} fontSize={14} h={32} />
      </motion.g>

      <Note x={330} y={392} w={300} title={labels.makerNoteTitle} lines={labels.makerNoteLines} color="var(--mod-networking)" />
    </motion.g>
  );
}

/* ---------- Step 4: the neighborhood ---------- */

function StepLocal({ labels }: { labels: MacLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={96} size={14} fill="var(--ink-2)">
        {labels.localHint}
      </Lbl>

      {/* LAN box */}
      <rect x={64} y={128} width={470} height={330} rx={18} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="8 7" />
      <Lbl x={488} y={152} size={12.5} fill="var(--ink-2)" anchor="end">
        {labels.lanBox}
      </Lbl>

      {/* switch + its MAC table */}
      <Device x={300} y={230} kind="switch" label={labels.switchDev} color="var(--mod-networking)" scale={1.25} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
        <rect x={200} y={300} width={210} height={92} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={305} y={324} size={12.5} weight={700} fill="var(--ink)">
          {labels.switchTable}
        </Lbl>
        <text x={222} y={350} className="svg-lbl" fontSize={12} dominantBaseline="middle" fill="var(--ink-2)">
          {labels.tableRowPhone}
        </text>
        <text x={222} y={374} className="svg-lbl" fontSize={12} dominantBaseline="middle" fill={GREEN}>
          {labels.tableRowLaptop}
        </text>
      </motion.g>

      {/* LAN members */}
      <Device x={140} y={400} kind="phone" label={labels.phone} color={BLUE} scale={1.15} />
      <Device x={460} y={400} kind="laptop" label={labels.laptop} color={GREEN} scale={1.15} />

      {/* LAN delivery: phone → switch → laptop (routed around the table) */}
      <Wire d="M 168 372 C 192 336 224 300 276 258" color={GREEN} width={2} flow flowSpeed={3} glowClass="dw-glow-green" />
      <Wire d="M 432 372 C 445 330 420 290 330 256" color={GREEN} width={2} flow flowSpeed={3} glowClass="dw-glow-green" />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.35 }}>
        <Chip x={210} y={158} label={labels.frameLan} color={GREEN} fontSize={11.5} h={27} w={250} />
      </motion.g>

      {/* router + internet */}
      <Device x={640} y={250} kind="router" label={labels.router} color={GOLD} scale={1.2} labelBelow={false} />
      <Device x={856} y={250} kind="cloud" label={labels.internet} color="var(--ink-2)" scale={1.05} />

      {/* hop links with replaced MAC chips */}
      <Wire d="M 345 232 C 440 240 550 248 602 250" color="var(--ink-3)" width={2} />
      <Wire d="M 692 250 L 820 250" color="var(--ink-3)" width={2} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.35 }}>
        <Chip x={468} y={178} label={labels.frameHop1} color="var(--ink-2)" fontSize={11.5} h={27} w={215} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.35 }}>
        <Chip x={750} y={178} label={labels.frameHop2} color={GOLD} fontSize={11.5} h={27} w={225} />
        <Lbl x={750} y={214} size={10.5} fill={GOLD}>
          {labels.macReplaced}
        </Lbl>
      </motion.g>

      {/* the constant IP pill, braced under both hops */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        <path d="M 468 252 L 468 296 L 750 296 L 750 252" fill="none" stroke="var(--mod-networking)" strokeWidth={1.4} strokeDasharray="3 4" />
        <rect x={390} y={300} width={340} height={40} rx={20} fill="var(--accent-tint)" stroke="var(--mod-networking)" strokeWidth={1.6} />
        <Lbl x={560} y={320} size={13} fill="var(--accent-deep)" weight={700}>
          {labels.ipConstant}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: privacy & randomization ---------- */

const SSIDS = [
  { name: "HomeNet", mac: "9E:7D:22:44:0A:11", cx: 230 },
  { name: "CafeWiFi", mac: "62:C1:08:9B:33:7F", cx: 480 },
  { name: "MallFree", mac: "18:F4:5C:D2:81:9E", cx: 730 },
];

function StepPrivacy({ labels }: { labels: MacLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.privacyHint}
      </Lbl>

      {/* the phone scanning */}
      <Device x={480} y={216} kind="phone" color="var(--mod-networking)" scale={1.5} />
      {[54, 92, 130].map((r, i) => (
        <motion.circle
          key={r}
          cx={480}
          cy={216}
          r={r}
          fill="none"
          stroke="var(--mod-networking)"
          strokeWidth={1.4}
          strokeDasharray="5 7"
          initial={{ opacity: 0 }}
          /* one-shot radar sweep → hold (motion law: guided quiescence, D-022) */
          animate={{ opacity: [0, 0.7, 0.35] }}
          transition={{ duration: 2, times: [0, 0.5, 1], delay: i * 0.3 }}
        />
      ))}

      {/* the original MAC — exposed */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
        <rect x={640} y={118} width={280} height={56} rx={12} fill="var(--card)" stroke="var(--danger)" strokeWidth={1.8} />
        <Lbl x={780} y={138} size={11.5} fill="var(--danger)">
          {labels.originalMac}
        </Lbl>
        <text x={780} y={160} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          {MAC}
        </text>
      </motion.g>

      {/* discovered networks + randomized MACs */}
      {SSIDS.map((s, i) => (
        <motion.g key={s.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.22, ...EASE }}>
          <rect x={s.cx - 120} y={388} width={240} height={120} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
          <text x={s.cx} y={416} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
            {s.name}
          </text>
          <rect x={s.cx - 104} y={432} width={208} height={34} rx={8} fill="var(--panel)" />
          <text x={s.cx} y={450} className="svg-lbl" fontSize={13.5} textAnchor="middle" dominantBaseline="middle" fill="var(--net-violet)">
            {s.mac}
          </text>
          <Lbl x={s.cx} y={488} size={10.5} fill="var(--ink-2)">
            {labels.randomTag}
          </Lbl>
        </motion.g>
      ))}

      <Lbl x={480} y={362} size={13} fill="var(--ink-2)">
        {labels.noTracking}
      </Lbl>
    </motion.g>
  );
}
