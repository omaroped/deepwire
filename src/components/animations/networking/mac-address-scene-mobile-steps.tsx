"use client";

/* ============================================================
   MAC address scene — MOBILE step views (L13; ORDERS 17:11 phone
   scenes lane, w2 slice — claim D14-net-phone-w2). See
   mac-address-scene-mobile.tsx for the contract. Five authored
   vertical compositions in the desktop 960×540 viewBox (rendered
   ≈ 340 px wide at 390 → in-SVG text ≥ 38 u renders ≥ 12.7 px at
   390 / ≥ 12.3 px at 360). Long hint prose lives in the HTML
   panel (MHint wraps); in-SVG text stays short (cards, chips,
   the real MAC strings). All prose from mac-address-labels.ts
   existing keys only (AR first); MAC/IP/SSID tokens are
   direction-neutral mono strings.

   Step truths carried from the desktop scene unchanged: the real
   MAC 3C:5A:B4:9F:1E:02 and its exact pair bits, the three
   network stops with their real IPs, the OUI/NIC split at the
   middle colon, the switch table with real ports, the two-hop
   MAC replacement while the IP stays fixed, and the three
   randomized per-network MACs.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, Check } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { MacLabels } from "./mac-address-labels";

const GOLD = "var(--net-amber)";
const BLUE = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const VIOLET = "var(--net-violet)";

const MAC = "3C:5A:B4:9F:1E:02";
const PAIRS = ["3C", "5A", "B4", "9F", "1E", "02"];
/* exact binary of each pair — the desktop table, never guessed. Authored as a
   literal table (P0b-unroll: the static extractor expands PAIR_BITS[i].map
   over authored rows; the hex-compute form was an honest skip forever).
   Same values the hex form produced: 0x3c 0x5a 0xb4 0x9f 0x1e 0x02. */
const PAIR_BITS = [
  [0, 0, 1, 1, 1, 1, 0, 0], /* 0x3c */
  [0, 1, 0, 1, 1, 0, 1, 0], /* 0x5a */
  [1, 0, 1, 1, 0, 1, 0, 0], /* 0xb4 */
  [1, 0, 0, 1, 1, 1, 1, 1], /* 0x9f */
  [0, 0, 0, 1, 1, 1, 1, 0], /* 0x1e */
  [0, 0, 0, 0, 0, 0, 1, 0], /* 0x02 */
];

/* the three networks the phone visits — IP flips, timing keys
   (the desktop table, same values and beat shape) */
const NET_STOPS = [
  { ip: "192.168.1.20", opacity: [0, 1, 1, 0, 0], times: [0, 0.08, 0.3, 0.36, 1] },
  { ip: "10.0.0.5", opacity: [0, 0, 1, 1, 0, 0], times: [0, 0.34, 0.4, 0.58, 0.64, 1] },
  { ip: "172.16.8.14", opacity: [0, 0, 0, 1, 1], times: [0, 0.6, 0.64, 0.7, 1] },
] as const;

/* ---------- Step 1: two cards — blue flips, gold holds ---------- */

export function MStepTwoCards({ labels: L }: { labels: MacLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the phone + the three networks it visits */}
        <Device x={190} y={150} kind="phone" color="var(--mod-networking)" scale={2} keyGlyph />
        {[
          { label: L.homeNet, y: 300 },
          { label: L.cafeNet, y: 380 },
          { label: L.officeNet, y: 460 },
        ].map((n, i) => (
          <motion.g key={n.label} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.2, ...EASE }}>
            <rect x={60} y={n.y - 30} width={320} height={60} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            {/* P0b-unroll: the leading colour bullets are gone — law 6 fires on
                a glyph inside a card (the ports s3 precedent); the row's
                stroke + label carry the identity */}
            <Lbl x={122} y={n.y} size={38} anchor="start" fill="var(--ink-2)">
              {n.label}
            </Lbl>
          </motion.g>
        ))}
        {/* the blue IP card — the address flips per network */}
        <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
          <rect x={440} y={84} width={480} height={168} rx={16} fill="var(--card)" stroke={BLUE} strokeWidth={2.4} />
          <Lbl x={680} y={122} size={38} weight={700} fill={BLUE}>
            {L.ipCard}
          </Lbl>
          {NET_STOPS.map((n) => (
            <motion.text
              key={n.ip}
              x={680}
              y={196}
              className="svg-lbl"
              fontSize={44}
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
        {/* the gold MAC card — never changes */}
        <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, ...EASE }}>
          <rect x={440} y={288} width={480} height={168} rx={16} fill="var(--card)" stroke={GOLD} strokeWidth={2.4} />
          <Lbl x={680} y={326} size={38} weight={700} fill={GOLD}>
            {L.macCard}
          </Lbl>
          <text x={680} y={398} className="svg-lbl" fontSize={42} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GOLD}>
            {MAC}
          </text>
          <Check x={874} y={308} size={38} color={GOLD} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.movesHint} />
        <MRow label={L.ipCard} value={L.ipPath} color={BLUE} />
        <MRow label={L.macCard} value={MAC} color={GOLD} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: six hex pairs × 8 bits ---------- */

export function MStepFormat({ labels: L }: { labels: MacLabels }) {
  const cardW = 132;
  const gap = 16;
  const startX = (960 - (6 * cardW + 5 * gap)) / 2; /* 66 */
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={52} size={38} fill="var(--ink-2)">
          {L.formatHint}
        </Lbl>
        <Chip x={480} y={116} label={MAC} color="var(--mod-networking)" fontSize={40} h={64} w={620} />
        {PAIRS.map((p, i) => {
          const x = startX + i * (cardW + gap);
          const cx = x + cardW / 2;
          return (
            <motion.g key={p + i} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.12, ...EASE }}>
              <rect x={x} y={182} width={cardW} height={120} rx={14} fill="var(--card)" stroke="var(--mod-networking)" strokeWidth={1.8} />
              <text x={cx} y={232} className="svg-lbl" fontSize={52} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
                {p}
              </text>
              {/* the 8 bits of this pair */}
              {PAIR_BITS[i].map((on, j) => (
                <rect
                  key={j}
                  x={cx - 63 + j * 16}
                  y={268}
                  width={13}
                  height={13}
                  rx={3}
                  fill={on ? "var(--mod-networking)" : "var(--panel)"}
                  stroke={on ? "var(--mod-networking)" : "var(--ink-3)"}
                  strokeWidth={1}
                  opacity={on ? 0.92 : 0.8}
                />
              ))}
            </motion.g>
          );
        })}
        <Lbl x={480} y={356} size={38} anchor="middle" fill="var(--ink-2)">
          {L.pairBits}
        </Lbl>
        {/* 6 × 8 = 48 */}
        <Chip x={300} y={432} label="6 × 8" color={VIOLET} fontSize={38} h={56} w={170} />
        <Lbl x={410} y={432} size={44} fill="var(--ink)" weight={700} anchor="start">
          {`= ${L.totalBits}`}
        </Lbl>
        <Lbl x={480} y={508} size={38} anchor="middle" fill="var(--ink-2)">
          {L.trillionNote}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.formatHint} />
        <MRow label={MAC} value={`6 × 8 = ${L.totalBits}`} color="var(--mod-networking)" />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: OUI / serial split ---------- */

export function MStepOui({ labels: L }: { labels: MacLabels }) {
  const cardW = 132;
  const gap = 16;
  const startX = (960 - (6 * cardW + 5 * gap)) / 2;
  const divX = 480;
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <text x={480} y={56} className="svg-lbl" fontSize={44} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          {MAC}
        </text>
        {/* the divider at the middle colon */}
        <motion.line x1={divX} y1={92} x2={divX} y2={308} stroke="var(--danger)" strokeWidth={3} strokeDasharray="8 7"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.35 }} />
        {PAIRS.map((p, i) => {
          const x = startX + i * (cardW + gap);
          const cx = x + cardW / 2;
          const isOui = i < 3;
          const color = isOui ? GREEN : VIOLET;
          return (
            <motion.g key={p + i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1, ...EASE }}>
              <rect x={x} y={102} width={cardW} height={136} rx={14} fill={`color-mix(in srgb, ${color} 9%, var(--card))`} stroke={color} strokeWidth={2} />
              <text x={cx} y={156} className="svg-lbl" fontSize={52} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={color}>
                {p}
              </text>
              <Lbl x={cx} y={212} size={38} anchor="middle" fill="var(--ink-2)">
                {isOui ? "OUI" : "NIC"}
              </Lbl>
            </motion.g>
          );
        })}
        {/* the maker chips — who granted which half */}
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, ...EASE }}>
          <Chip x={240} y={300} label={L.ouiChip} color={GREEN} fontSize={38} h={58} w={430} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
          {/* explicit w from the calibration tables (the AR label measures
              438.3 u on the gate's metric + 22 = 460.3 ⇒ w=466; the authored
              w=430 left it 30.3 u past the pill ends — the measure hook does
              not fire in the guided step view, the nat s1 defect class) */}
          <Chip x={720} y={300} label={L.serialChip} color={VIOLET} fontSize={38} h={58} w={466} />
        </motion.g>
        {/* the brace labels under the chips */}
        <Lbl x={240} y={376} size={38} weight={700} anchor="middle" fill={GREEN}>
          {L.ouiLabel}
        </Lbl>
        <Lbl x={720} y={376} size={38} weight={700} anchor="middle" fill={VIOLET}>
          {L.serialLabel}
        </Lbl>
      </MStage>
      <MPanel>
        <MRow label={L.ouiLabel} value="3C:5A:B4" color={GREEN} />
        <MRow label={L.serialLabel} value="9F:1E:02" color={VIOLET} />
        <MHint text={`${L.makerNoteLines[0]} ${L.makerNoteLines[1]}`} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the neighborhood — table inside, replacement outside ---------- */

export function MStepLocal({ labels: L }: { labels: MacLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the LAN box: switch + table + the two members (text rows) */}
        <rect x={36} y={64} width={888} height={284} rx={18} fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="9 8" />
        {/* FL1 s4 class B (w2c5): 94 → 84 so the card's raised top (108)
            keeps the 7b disjointness the L10 reject guards.
            fix lane (Item 2): y 84 → 90 so lanBox stays inside rect@36,64 (no top poke);
            card 108..271 → 114..271 so lanBox clears card top per Law 7b. */}
        <Lbl x={60} y={90} size={38} fill="var(--ink-2)" anchor="start">
          {L.lanBox}
        </Lbl>
        <Device x={120} y={168} kind="switch" color="var(--mod-networking)" scale={1.8} />
        {/* FL1 s4 phone corpus (w2c5): the label's right edge sat 1 u from the
            blue wire's rising tail (172,206) — EN "switch" measured ~118 u wide
            and grazed the stroke band. x 120 → 104 keeps the label under the
            glyph and clears the tail by 17 u (both langs, one site). */}
        <Lbl x={104} y={246} size={38} weight={700} anchor="middle" fill="var(--ink)">
          {L.switchDev}
        </Lbl>
        {/* the switch table — real ports */}
        <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          {/* un-hide audit fix (w3, ORDERS 00:30): the vt detector measured
              the 38 u title overlapping row 1 by 21% at 40 u delta (the bold
              AR title box is taller than its layout y suggests). Spread the
              rows: title → row1 ≥ 48 u, row1 → row2 = 42 u (proven safe),
              card grown 126 → 146 (bottom 270 still clears the 280 wires and
              the 310 member rows). */}
          {/* FL1 s4 phone corpus (w2c5), class B — the MAC-row stack: the two
              rows sat 42 u apart but a 38 u label's rendered box is ~51 u
              (baseline−30..+21 measured on the live stage), so the rows
              crossed by 9 u ≈ 3 px at 390 (law: 116x3 / 121x3). Re-pack under
              every scene-law pin: the lanBox label lifts 94 → 84 (its 7b pin
              rides the authored constant), the card grows upward 124..270 →
              108..271 (bottom ≤ 271 keeps law 7d's +6 u inflated box under
              the wires' 278 corridor), and the title/rows re-space to
              139/192/245 — rendered-box gaps 2 u / 2 u, 12 u to the wires. */}
          <rect x={250} y={114} width={670} height={157} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Lbl x={525} y={142} size={38} weight={700} fill="var(--ink)">
            {L.switchTable}
          </Lbl>
          <Lbl x={282} y={192} size={38} anchor="start" fill="var(--ink-2)">
            {L.tableRowPhone}
          </Lbl>
          <Lbl x={282} y={245} size={38} anchor="start" fill={GREEN}>
            {L.tableRowLaptop}
          </Lbl>
        </motion.g>
        {/* the two members as label rows (dots, no glyphs — the labels
            must clear the chip row below with real margin) */}
        {/* FL1 s4 phone corpus (w2c5): the member row drops 310 → 326 — the
            51 u line-box of a 38 u label tops at baseline−30, so at 310 the
            boxes (280..331) ate the wire corridor (278..292) that w3's graze
            fix routes under the table card; at 326 the boxes (296..347) clear
            the corridor by 4 u and keep 11 u to the LAN-frame chip below. */}
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ...EASE }}>
          <circle cx={470} cy={326} r={7} fill={BLUE} />
          <Lbl x={492} y={326} size={38} anchor="start" fill="var(--ink)">
            {L.phone}
          </Lbl>
          <circle cx={770} cy={326} r={7} fill={GREEN} />
          <Lbl x={792} y={326} size={38} anchor="start" fill="var(--ink)">
            {L.laptop}
          </Lbl>
        </motion.g>
        {/* ORDERS 04:45 graze fix (w3): both member wires are re-routed
            through the corridor UNDER the switch-table card — they hold
            y >= 278 while x >= 244 (card bottom 270) and only lift to the
            switch past the card's left edge; Law 7d samples both paths. */}
        {/* FL1 s4 phone corpus (w2c5): the corridor itself is w3's accepted
            geometry (ORDERS 04:45) and is byte-identical — only the first M
            point grows a vertical drop so each wire still meets its member
            dot (now at y 326) after the row moved below the corridor. */}
        <Wire
          d="M 470 319 L 470 282 C 440 290 360 292 280 288 C 250 286 236 284 226 280 C 206 272 198 244 172 206"
          color={BLUE}
          width={2.4}
          flow
          flowSpeed={3}
          glowClass="dw-glow-networking"
        />
        <Wire
          d="M 770 319 L 770 280 C 690 280 560 282 420 278 C 330 278 262 278 232 278 C 210 273 200 250 196 222"
          color={GREEN}
          width={2.4}
          flow
          flowSpeed={3}
          glowClass="dw-glow-green"
        />
        {/* the LAN frame, then the two hops — the chips keep >= 24 u
            clearance from the member labels above */}
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0, ...EASE }}>
          <Chip x={480} y={384} label={L.frameLan} color={GREEN} fontSize={38} h={52} w={640} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
          <Chip x={480} y={446} label={L.frameHop1} color="var(--ink-2)" fontSize={38} h={52} w={520} filled={false} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, ...EASE }}>
          <Chip x={480} y={508} label={L.frameHop2} color={GOLD} fontSize={38} h={52} w={520} glow />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.localHint} />
        {L.rowsMacs.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
        <MRow label={L.macReplaced} value={L.frameHop2} color={GOLD} />
        <MRow label={L.ipConstant} value="IP ✕ 3 hops" color="var(--mod-networking)" />
      </MPanel>
    </motion.div>
  );
}

const SSIDS = [
  { name: "HomeNet", mac: "9E:7D:22:44:0A:11" },
  { name: "CafeWiFi", mac: "62:C1:08:9B:33:7F" },
  { name: "MallFree", mac: "1A:F4:5C:D2:81:9E" },
];

export function MStepPrivacy({ labels: L }: { labels: MacLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the phone scanning — one-shot radar rings. P0b-unroll: the outer
            ring shrank 130 → 92 — it swept 37.5 u INTO the first network
            row (law 6: a glyph on a card); 92 clears the row top (224) and
            the three-ring pulse still reads */}
        <Device x={170} y={130} kind="phone" color="var(--mod-networking)" scale={1.8} />
        {[48, 70, 92].map((r, i) => (
          <motion.circle
            key={r}
            cx={170}
            cy={130}
            r={r}
            fill="none"
            stroke="var(--mod-networking)"
            strokeWidth={2}
            strokeDasharray="6 8"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0.35] }}
            transition={{ duration: 2, times: [0, 0.5, 1], delay: i * 0.3 }}
          />
        ))}
        {/* the original MAC — exposed */}
        <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <rect x={430} y={64} width={490} height={132} rx={16} fill="var(--card)" stroke="var(--danger)" strokeWidth={2.2} />
          <Lbl x={675} y={100} size={38} anchor="middle" fill="var(--danger)">
            {L.originalMac}
          </Lbl>
          <text x={675} y={158} className="svg-lbl" fontSize={42} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            {MAC}
          </text>
        </motion.g>
        {/* the discovered networks + the randomized per-network MACs */}
        {SSIDS.map((s, i) => (
          <motion.g key={s.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + i * 0.22, ...EASE }}>
            <rect x={60} y={224 + i * 100} width={840} height={88} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <Lbl x={92} y={268 + i * 100} size={38} weight={700} anchor="start" fill="var(--stage-ink)">
              {s.name}
            </Lbl>
            <text x={868} y={268 + i * 100} className="svg-lbl" fontSize={40} fontWeight={700} textAnchor="end" dominantBaseline="middle" fill={VIOLET}>
              {s.mac}
            </text>
          </motion.g>
        ))}
        <Lbl x={480} y={524} size={38} anchor="middle" fill="var(--ink-2)">
          {L.randomTag}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.privacyHint} />
        <MRow label={L.randomTag} value="9E:7D:22:… per network" color={VIOLET} />
        <MHint text={L.noTracking} />
      </MPanel>
    </motion.div>
  );
}
