"use client";

/* ============================================================
   Ip-address scene — MOBILE step views (L13; ORDERS 17:11 phone
   scenes lane, w3). See ip-address-scene-mobile.tsx for the
   contract. Five authored vertical compositions in the desktop
   960×540 viewBox (rendered ≈ 340 px wide at 390, scale ≈ 0.354):
   every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
   ≥ 12.3 px at 360 (the P1 row for ip-address failed at 4.6 px —
   this composition replaces the shrunk desktop stage below 640).
   The teaching panel is HTML at 12–16 CSS px (MPanel/MHint/MRow
   from robotics/rb-mobile-stage — the shared, label-agnostic
   primitives). All prose comes from ip-address-labels.ts
   (existing keys only, AR first); numerals and dotted addresses
   are direction-neutral tokens.

   Step 5 keeps the desktop's interactivity: the eight HOST bits
   (24..31) are real HTML toggle buttons (≥ 44 px taps) wired to
   the SAME bits state the desktop SVG cells toggle; the network
   portion stays fixed so the network address 192.168.1.0 never
   moves — the /24 teaching point, unchanged truth.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { SceneLabels } from "./ip-address-labels";

const NET = "var(--mod-networking)";
const NET_TEXT = "var(--mod-networking-text)";
const HOST = "var(--accent)";

const join = (o: number[]) => o.join(".");

/* ---------- Step 1: what is an IP address ---------- */

export function MStepWhat({ labels: L }: { labels: SceneLabels }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={56} size={40} fill="var(--ink-2)">
          {L.whatHint}
        </Lbl>
        {/* your device ↔ router, the address chip on the device */}
        <Device x={250} y={200} kind="laptop" color={NET} scale={2.2} keyGlyph />
        <Lbl x={250} y={306} size={38} weight={700} fill="var(--ink)">
          {L.yourDevice}
        </Lbl>
        <Chip x={250} y={382} label="192.168.1.10" color={NET} fontSize={38} h={64} w={420} />
        <Wire d="M 370 200 C 470 200 540 200 620 200" color="var(--ink-3)" width={2.6} flow flowSpeed={4.5} glowClass="dw-glow-networking" />
        <Device x={730} y={200} kind="router" color="var(--mod-robotics)" scale={2.2} />
        <Lbl x={730} y={306} size={38} weight={700} fill="var(--ink)">
          {L.router}
        </Lbl>
        <Chip x={480} y={486} label="192.168.1.1" color="var(--mod-robotics)" fontSize={38} h={60} w={340} />
      </MStage>
      <MPanel>
        <MHint text={L.uniqueIdentity} />
        <MRow label={L.addressCard} value="192.168.1.10" color={NET} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: four octets (stacked rows) ---------- */

export function MStepOctets({ labels: L }: { labels: SceneLabels }) {
  const cards = [192, 168, 1, 10];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={56} size={40} fill="var(--ink-2)">
          {L.octetHint}
        </Lbl>
        {cards.map((v, i) => {
          const y = 112 + i * 104;
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 * i, ...EASE }}
            >
              <rect x={60} y={y} width={840} height={86} rx={14} fill="var(--card)" stroke={NET} strokeWidth={2.2} />
              <text x={150} y={y + 45} className="svg-lbl" fontSize={52} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={NET_TEXT}>
                {v}
              </text>
              <text x={480} y={y + 45} className="svg-lbl" fontSize={38} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-3)">
                0–255
              </text>
              <Lbl x={860} y={y + 45} size={38} fill="var(--ink-2)" anchor="end">
                {`${L.octet} ${i + 1}`}
              </Lbl>
            </motion.g>
          );
        })}
      </MStage>
      <MPanel>
        <MRow label="IPv4" value="4 × 8 bit" color={NET} />
        <MRow label="2^8" value="256" color={NET} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: binary (ONE row of 8 — the desktop's own
   one-byte row — weights shown, the sum INSIDE ITS CARD) ---------- */

export function MStepBinary({ labels: L }: { labels: SceneLabels }) {
  const bits = [0, 0, 0, 0, 1, 0, 1, 0]; // 00001010 — bit 7 first
  const cell = 88;
  const gap = 18;
  const rowW = 8 * cell + 7 * gap; /* 830 */
  const startX = (960 - rowW) / 2; /* 65 */
  const rowY = 158;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the FL63-IP re-tier: the shipped two-rows-of-4 composition
            bottomed at 483 u of the 540 box — below the 360 band cut the
            sum «8 + 2 = 10» was INVISIBLE (ar −22.9 px / en −15.7 px) and
            the second row bottom-shaved; the bare 44 u sum rendered
            15.5 px @390 / 14.1 px @360, under the 16 px floor, with NO
            card (the desktop draws rect x290 w380 h72 around it). The
            row is now the desktop's ONE row of 8 cells (one byte, one
            row), pitched so the card bottoms at 334 u — inside the
            binding ar-360 window (≈ 348 u) with 4.6 px air, and every
            glyph size is UNTOUCHED except the sum, which GROWS 44 → 52 u
            (16.7 px @360 / 18.3 px @390) — never a shrink. Law:
            tests/ci/ip-address-sum-fit.test.mjs. */}
        <Chip x={480} y={48} label="10" color={NET} fontSize={38} h={58} w={140} />
        <path d="M 480 82 L 480 96" stroke="var(--ink-3)" strokeWidth={2} />
        <path d="M 472 96 L 480 106 L 488 96" fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
        {bits.map((b, i) => {
          const x = startX + i * (cell + gap);
          const weight = Math.pow(2, 7 - i);
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.06, ...EASE }}
            >
              <rect
                x={x}
                y={rowY}
                width={cell}
                height={cell}
                rx={12}
                fill={b === 1 ? "var(--net-amber)" : "var(--card)"}
                stroke="var(--net-amber)"
                strokeWidth={2}
                opacity={b === 1 ? 0.92 : 0.55}
              />
              <text
                x={x + cell / 2}
                y={rowY + cell / 2}
                className="svg-lbl"
                fontSize={64}
                fontWeight={700}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={b === 1 ? "var(--card)" : "var(--net-amber)"}
              >
                {b}
              </text>
              <text
                x={x + cell / 2}
                y={128}
                className="svg-lbl"
                fontSize={40}
                fontWeight={600}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={b === 1 ? "var(--net-amber)" : "var(--ink-3)"}
              >
                {weight}
              </text>
            </motion.g>
          );
        })}
        {/* the lit weights sum to the octet value — drawn INSIDE ITS CARD
            (the desktop StepBinary card pattern); data-dw-ip-sum(-card)
            are measurement markers only (the FL63-IP sum-fit law) */}
        <g data-dw-ip-sum-card>
          <rect x={290} y={256} width={380} height={80} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={2} />
          <text data-dw-ip-sum x={480} y={302} className="svg-lbl" fontSize={52} fontWeight={700}
            textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
            8 + 2 = 10
          </text>
        </g>
      </MStage>
      <MPanel>
        <MHint text={L.sumHint} />
        <MRow label="10" value="00001010" color="var(--net-amber)" />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: network/host split (octet rows) ---------- */

export function MStepSplit({ labels: L }: { labels: SceneLabels }) {
  const cards = [192, 168, 1, 10];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {cards.map((v, i) => {
          const y = 88 + i * 92;
          const isNet = i < 3;
          const color = isNet ? NET : HOST;
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 * i, ...EASE }}
            >
              <rect x={60} y={y} width={840} height={76} rx={14} fill={`color-mix(in srgb, ${color} 10%, var(--card))`} stroke={color} strokeWidth={2.2} />
              <text x={150} y={y + 40} className="svg-lbl" fontSize={48} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color}>
                {v}
              </text>
              <Lbl x={860} y={y + 40} size={38} weight={600} fill={color} anchor="end">
                {isNet ? L.networkPortion : L.hostPortion}
              </Lbl>
            </motion.g>
          );
        })}
        {/* the /24 mask line under the rows */}
        <text x={480} y={498} className="svg-lbl" fontSize={40} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          255.255.255.0
        </text>
      </MStage>
      <MPanel>
        <MRow label={L.networkAddress} value="192.168.1.0" color={NET} />
        <MRow label={L.hostAddress} value="10" color={HOST} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: interactive sandbox (HTML bit taps) ---------- */

export function MStepTry({
  labels: L,
  bits,
  octets,
  networkOctets,
  onToggle,
}: {
  labels: SceneLabels;
  bits: boolean[];
  octets: number[];
  networkOctets: number[];
  onToggle: (i: number) => void;
}) {
  const hostBits = bits.slice(24); // bits 24..31 — the host octet only
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* device address — live from the same React state as desktop */}
        <rect x={90} y={84} width={780} height={140} rx={16} fill="var(--card)" stroke={NET} strokeWidth={2.4} />
        <Lbl x={480} y={126} size={38} fill="var(--ink-2)">
          {L.deviceAddress}
        </Lbl>
        <text x={480} y={190} className="svg-lbl" fontSize={56} fontWeight={700}
          textAnchor="middle" dominantBaseline="middle" fill={NET_TEXT}
          style={{ fontVariantNumeric: "tabular-nums" }}>
          {join(octets)}
        </text>
        {/* the mask seam */}
        <path d="M 480 224 L 480 268" stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="4 8" />
        <path d="M 470 260 L 480 274 L 490 260" fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
        {/* network address — the host bits never move it */}
        <rect x={90} y={290} width={780} height={140} rx={16} fill="var(--card)" stroke={HOST} strokeWidth={2.4} />
        <Lbl x={480} y={332} size={38} fill="var(--ink-2)">
          {L.networkAddress}
        </Lbl>
        <text x={480} y={396} className="svg-lbl" fontSize={56} fontWeight={700}
          textAnchor="middle" dominantBaseline="middle" fill={HOST}
          style={{ fontVariantNumeric: "tabular-nums" }}>
          {join(networkOctets)}
        </text>
        {/* colour key: network vs host */}
        <circle cx={210} cy={482} r={9} fill={NET} />
        <Lbl x={230} y={482} size={38} anchor="start" fill="var(--ink-2)">
          {L.networkPortion}
        </Lbl>
        <circle cx={660} cy={482} r={9} fill={HOST} />
        <Lbl x={680} y={482} size={38} anchor="start" fill="var(--ink-2)">
          {L.hostPortion}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.tryHint} />
        {/* the eight HOST bits — real HTML toggles (≥ 44 px taps), the
            same bits state the desktop SVG cells toggle (indexes 24..31);
            the grid pins dir=ltr so the bit order matches the 00001010
            string and the desktop's LTR-locked geometry in BOTH langs */}
        <div dir="ltr" className="mb-3 grid grid-cols-4 gap-2">
          {hostBits.map((b, k) => (
            <button
              key={k}
              type="button"
              onClick={() => onToggle(24 + k)}
              aria-pressed={b}
              className="min-h-[44px] rounded-lg border font-mono text-[16px] font-bold transition-colors"
              style={{
                borderColor: b ? "var(--net-amber)" : "var(--hairline)",
                background: b ? "color-mix(in srgb, var(--net-amber) 18%, var(--card))" : "var(--panel)",
                color: "var(--ink)",
              }}
            >
              {b ? 1 : 0}
            </button>
          ))}
        </div>
        <MRow label={L.hostAddress} value={String(octets[3])} color={HOST} />
        <MRow label={L.networkAddress} value={join(networkOctets)} color={NET} />
      </MPanel>
    </motion.div>
  );
}
