"use client";

/* ============================================================
   M31.2 — ip-address guided scene (960×540)
   Five EXCLUSIVE step blocks — one beat's DOM at a time.
   Step 5 is a live what-if sandbox: clickable bit cells.
   Readouts render from the same React state as the SVG.
   ============================================================ */

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Scene,
  Device,
  Wire,
  Lbl,
  Chip,
  Note,
  BitCell,
} from "../shared";
import type { GuidedSceneProps } from "../registry";

const OCTETS = [192, 168, 1, 10];
const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

function toBits(octets: number[]): boolean[] {
  const bits: boolean[] = [];
  for (const o of octets) {
    for (let i = 7; i >= 0; i--) bits.push(((o >> i) & 1) === 1);
  }
  return bits;
}

function bitsToOctets(bits: boolean[]): number[] {
  const out: number[] = [];
  for (let g = 0; g < 4; g++) {
    let v = 0;
    for (let i = 0; i < 8; i++) v = v * 2 + (bits[g * 8 + i] ? 1 : 0);
    out.push(v);
  }
  return out;
}

const octetStr = (o: number[]) => o.join(".");

export function IpAddressScene({ step, labels }: GuidedSceneProps) {
  const [bits, setBits] = useState<boolean[]>(() => toBits(OCTETS));
  const octets = useMemo(() => bitsToOctets(bits), [bits]);
  const networkOctets = useMemo(
    () => [octets[0], octets[1], octets[2], 0],
    [octets]
  );

  const toggleBit = (i: number) =>
    setBits((b) => b.map((v, j) => (j === i ? !v : v)));

  return (
    <Scene title={labels.title} dwg="DWG NET-01 · IP ADDRESS" accentVar="var(--mod-networking)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>

      {step === 0 ? <StepWhat labels={labels} /> : null}
      {step === 1 ? <StepOctets labels={labels} /> : null}
      {step === 2 ? <StepBinary labels={labels} /> : null}
      {step === 3 ? <StepSplit labels={labels} /> : null}
      {step === 4 ? (
        <StepTry
          labels={labels}
          bits={bits}
          octets={octets}
          networkOctets={networkOctets}
          onToggle={toggleBit}
        />
      ) : null}
    </Scene>
  );
}

/* ---------- Step 1: what is an IP address ---------- */

function StepWhat({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Wire d="M 330 400 C 420 400 540 400 620 400" color="var(--ink-3)" width={2} flow flowSpeed={5} glowClass="dw-glow-net" />
      <Device x={280} y={390} kind="laptop" label={labels.yourDevice} color="var(--mod-networking)" scale={1.5} keyGlyph />
      <Device x={670} y={390} kind="router" label={labels.router} color="var(--mod-robotics)" scale={1.5} />
      <motion.g
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35, ...EASE }}
        style={{ transformOrigin: "280px 240px" }}
      >
        <Chip x={280} y={240} label="192.168.1.10" color="var(--mod-networking)" fontSize={16} h={36} />
      </motion.g>
      <line x1={280} y1={258} x2={280} y2={330} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="3 5" />
      <Lbl x={480} y={150} size={15} fill="var(--ink-2)">
        {labels.whatHint}
      </Lbl>
      <Note x={600} y={200} w={280} title={labels.addressCard} lines={["192.168.1.10", labels.uniqueIdentity]} color="var(--mod-networking)" />
    </motion.g>
  );
}

/* ---------- Step 2: four octets ---------- */

function StepOctets({ labels }: { labels: Record<string, string> }) {
  const cards = [192, 168, 1, 10];
  const cardW = 168;
  const gap = 34;
  const total = cards.length * cardW + (cards.length - 1) * gap;
  const startX = (960 - total) / 2;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {cards.map((v, i) => {
        const cx = startX + i * (cardW + gap) + cardW / 2;
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, y: -22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 * i, ...EASE }}
          >
            <rect
              x={cx - cardW / 2}
              y={220}
              width={cardW}
              height={120}
              rx={14}
              fill="var(--card)"
              stroke="var(--mod-networking)"
              strokeWidth={1.8}
            />
            <text
              x={cx}
              y={278}
              className="svg-lbl"
              fontSize={40}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--mod-networking-text)"
            >
              {v}
            </text>
            <Lbl x={cx} y={318} size={13} fill="var(--ink-2)">
              {`${labels.octet} ${i + 1}`}
            </Lbl>
            <Lbl x={cx} y={205} size={13} fill="var(--ink-2)" anchor="middle">
              0–255
            </Lbl>
          </motion.g>
        );
      })}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={startX + (i + 1) * cardW + i * gap + gap / 2}
          cy={280}
          r={4}
          fill="var(--ink-2)"
        />
      ))}
      <Lbl x={480} y={400} size={15} fill="var(--ink-2)">
        {labels.octetHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: binary ---------- */

function StepBinary({ labels }: { labels: Record<string, string> }) {
  const bits = [0, 0, 0, 0, 1, 0, 1, 0]; // 00001010
  const size = 46;
  const gap = 10;
  const total = 8 * size + 7 * gap;
  const startX = (960 - total) / 2;
  const litVals = bits.map((b, i) => (b === 1 ? Math.pow(2, 7 - i) : 0)).filter((v) => v > 0);

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Chip x={480} y={180} label="10" color="var(--mod-networking)" fontSize={20} h={40} w={92} />
      <path d="M 480 204 L 480 236" stroke="var(--ink-3)" strokeWidth={1.6} />
      <path d="M 474 230 L 480 240 L 486 230" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      {bits.map((b, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + i * 0.06, ...EASE }}
        >
          <BitCell
            x={startX + i * (size + gap)}
            y={250}
            size={size}
            on={b === 1}
            color="var(--net-amber)"
            index={i}
            label={b === 1 ? "1" : "0"}
          />
        </motion.g>
      ))}
      {bits.map((b, i) =>
        b === 1 ? (
          <motion.text
            key={`w${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 + i * 0.06, duration: 0.3 }}
            x={startX + i * (size + gap) + size / 2}
            y={236}
            className="svg-lbl"
            fontSize={13}
            textAnchor="middle"
            fill="var(--net-amber)"
          >
            {Math.pow(2, 7 - i)}
          </motion.text>
        ) : null
      )}
      <motion.g
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, ...EASE }}
      >
        <rect x={290} y={360} width={380} height={72} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={330} y={396} size={16} fill="var(--ink-2)" anchor="start">
          {litVals.join(" + ") + " = 10"}
        </Lbl>
        <Lbl x={640} y={396} size={14} fill="var(--ink-2)" anchor="end">
          {labels.sumHint}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: network/host split ---------- */

function StepSplit({ labels }: { labels: Record<string, string> }) {
  const bits = toBits(OCTETS);
  const size = 17;
  const gap = 4;
  const groupGap = 18;
  const total = 32 * size + 28 * gap + 3 * groupGap;
  const startX = (960 - total) / 2;
  const maskY = 300;
  const bitY = 220;

  const xOf = (i: number) => {
    const g = Math.floor(i / 8);
    const k = i % 8;
    return startX + g * (8 * size + 7 * gap + groupGap) + k * (size + gap);
  };

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {bits.map((b, i) => {
        const isNet = i < 24;
        const color = isNet ? "var(--mod-networking)" : "var(--accent)";
        return (
          <motion.rect
            key={i}
            x={xOf(i)}
            y={bitY}
            width={size}
            height={size}
            rx={4}
            fill={b ? color : "var(--card)"}
            stroke={color}
            strokeWidth={1.4}
            initial={{ opacity: 0 }}
            animate={{ opacity: b ? 0.92 : 0.7 }}
            transition={{ delay: i * 0.015, duration: 0.25 }}
          />
        );
      })}
      <motion.g initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={startX} y={maskY} width={xOf(23) + size - startX} height={30} rx={6} fill="var(--mod-networking)" opacity={0.14} />
        <line x1={startX} y1={maskY - 8} x2={xOf(23) + size} y2={maskY - 8} stroke="var(--mod-networking)" strokeWidth={1.4} />
        <Lbl x={startX + (xOf(23) + size - startX) / 2} y={maskY + 15} size={13} fill="var(--mod-networking-text)">
          255.255.255
        </Lbl>
        <rect x={xOf(24)} y={maskY} width={xOf(31) + size - xOf(24)} height={30} rx={6} fill="var(--accent)" opacity={0.14} />
        <line x1={xOf(24)} y1={maskY - 8} x2={xOf(31) + size} y2={maskY - 8} stroke="var(--accent)" strokeWidth={1.4} />
        <Lbl x={(xOf(24) + xOf(31) + size) / 2} y={maskY + 15} size={13} fill="var(--accent)">
          .0
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.3 }}>
        <circle cx={250} cy={182} r={5} fill="var(--mod-networking)" />
        <Lbl x={262} y={182} size={14} anchor="start" fill="var(--ink-2)">
          {labels.networkPortion}
        </Lbl>
        <circle cx={700} cy={182} r={5} fill="var(--accent)" />
        <Lbl x={712} y={182} size={14} anchor="start" fill="var(--ink-2)">
          {labels.hostPortion}
        </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, ...EASE }}>
        <Chip x={330} y={400} label={octetStr([192, 168, 1, 0])} color="var(--mod-networking)" fontSize={15} />
        <Lbl x={330} y={440} size={13} fill="var(--ink-2)">
          {labels.networkAddress}
        </Lbl>
        <Chip x={630} y={400} label="10" color="var(--accent)" fontSize={15} />
        <Lbl x={630} y={440} size={13} fill="var(--ink-2)">
          {labels.hostAddress}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: interactive sandbox ---------- */

function StepTry({
  labels,
  bits,
  octets,
  networkOctets,
  onToggle,
}: {
  labels: Record<string, string>;
  bits: boolean[];
  octets: number[];
  networkOctets: number[];
  onToggle: (i: number) => void;
}) {
  const size = 17;
  const gap = 4;
  const groupGap = 18;
  const total = 32 * size + 28 * gap + 3 * groupGap;
  const startX = (960 - total) / 2;
  const bitY = 190;

  const xOf = (i: number) => {
    const g = Math.floor(i / 8);
    const k = i % 8;
    return startX + g * (8 * size + 7 * gap + groupGap) + k * (size + gap);
  };

  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {bits.map((b, i) => {
        const isNet = i < 24;
        const color = isNet ? "var(--mod-networking)" : "var(--accent)";
        return (
          <motion.rect
            key={i}
            x={xOf(i)}
            y={bitY}
            width={size}
            height={size}
            rx={4}
            fill={b ? color : "var(--card)"}
            stroke={color}
            strokeWidth={1.4}
            initial={{ opacity: 0 }}
            animate={{ opacity: b ? 0.92 : 0.7 }}
            transition={{ duration: 0.2 }}
            style={{ cursor: "pointer" }}
            onClick={() => onToggle(i)}
          />
        );
      })}
      {[0, 1, 2, 3].map((g) => (
        <Lbl key={g} x={xOf(g * 8) + (8 * size + 7 * gap) / 2} y={bitY + 38} size={14} fill="var(--ink-2)">
          {String(octets[g])}
        </Lbl>
      ))}
      <Lbl x={xOf(0) + (xOf(23) + size - xOf(0)) / 2} y={bitY - 22} size={14} fill="var(--mod-networking-text)">
        {labels.networkPortion}
      </Lbl>
      <Lbl x={(xOf(24) + xOf(31) + size) / 2} y={bitY - 22} size={14} fill="var(--accent)">
        {labels.hostPortion}
      </Lbl>

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <rect x={180} y={300} width={280} height={92} rx={12} fill="var(--card)" stroke="var(--mod-networking)" strokeWidth={1.5} />
        <Lbl x={320} y={330} size={13} fill="var(--ink-2)">
          {labels.deviceAddress}
        </Lbl>
        <text
          x={320}
          y={366}
          className="svg-lbl"
          fontSize={20}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--mod-networking-text)"
        >
          {octetStr(octets)}
        </text>

        <rect x={500} y={300} width={280} height={92} rx={12} fill="var(--card)" stroke="var(--accent)" strokeWidth={1.5} />
        <Lbl x={640} y={330} size={13} fill="var(--ink-2)">
          {labels.networkAddress}
        </Lbl>
        <text
          x={640}
          y={366}
          className="svg-lbl"
          fontSize={20}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="var(--accent)"
        >
          {octetStr(networkOctets)}
        </text>
      </motion.g>

      <Lbl x={480} y={442} size={15} fill="var(--ink-2)">
        {labels.tryHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- scene labels (bilingual) ---------- */

export interface SceneLabels {
  title: string;
  yourDevice: string;
  router: string;
  whatHint: string;
  addressCard: string;
  uniqueIdentity: string;
  octet: string;
  octetHint: string;
  sumHint: string;
  networkPortion: string;
  hostPortion: string;
  networkAddress: string;
  hostAddress: string;
  deviceAddress: string;
  tryHint: string;
}

export const IP_ADDRESS_SCENE_LABELS: Record<"ar" | "en", SceneLabels> = {
  ar: {
    title: "عنوان IP — 192.168.1.10",
    yourDevice: "حاسوبكم",
    router: "الموجِّه",
    whatHint: "كل جهاز متصل يحمل عنوانًا فريدًا",
    addressCard: "بطاقة العنوان",
    uniqueIdentity: "هوية فريدة لا تتكرر على الشبكة",
    octet: "ثُمانية",
    octetHint: "أربع ثُمانيات · كل واحدة من 0 إلى 255",
    sumHint: "البِتات المضاءة تجمع لتكوِّن 10",
    networkPortion: "جزء الشبكة",
    hostPortion: "جزء المضيف",
    networkAddress: "عنوان الشبكة",
    hostAddress: "المضيف",
    deviceAddress: "عنوان الجهاز",
    tryHint: "انقروا على أي بت وشاهدوا الفرق بين جزء الشبكة وجزء المضيف",
  },
  en: {
    title: "IP Address — 192.168.1.10",
    yourDevice: "Your device",
    router: "Router",
    whatHint: "Every connected device carries a unique address",
    addressCard: "Address card",
    uniqueIdentity: "A unique identity, never repeated on the network",
    octet: "Octet",
    octetHint: "Four octets · each ranging 0–255",
    sumHint: "Lit bits sum up to 10",
    networkPortion: "Network portion",
    hostPortion: "Host portion",
    networkAddress: "Network address",
    hostAddress: "Host",
    deviceAddress: "Device address",
    tryHint: "Click any bit and watch the difference between network and host portions",
  },
};
