"use client";

/* ============================================================
   Router vs Switch scene — MOBILE step views (L13; ORDERS
   17:11 phone-scenes lane, w2 slice — claim
   D14-net-phone-router-switch). See router-switch-scene-mobile
   for the contract. Five authored vertical compositions in the
   desktop 960×540 viewBox (rendered ≈ 340 px wide at 390 →
   in-SVG text ≥ 38 u ≥ 12.7 px at 390 / ≥ 12.3 px at 360).
   All prose from router-switch-labels.ts existing keys only
   (AR first); MACs, ports and routes are direction-neutral
   tokens.

   Step truths carried from the desktop scene unchanged: the LAN
   star (the frame to a destination MAC, the correct port lights
   at delivery), the MAC table learning entry by entry (the five
   real rows), the broadcast flood out of EVERY port with the
   fence starting only at the router, the default gateway (the
   direct path crossed, the routing table picking the next hop)
   and the home box with two roles. Phone omissions, documented:
   the s2 device star shrinks to three devices (the table carries
   the five-port truth); the s3 internet cloud stays small.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, Check, Cross } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { RouterSwitchLabels } from "./router-switch-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* ---------- Step 1: the LAN star ---------- */

export function MStepLan({ labels: L }: { labels: RouterSwitchLabels }) {
  const devs = [
    { x: 140, y: 200, kind: "laptop" as const, color: CYAN },
    { x: 140, y: 400, kind: "pc" as const, color: "var(--net-violet)" },
    { x: 820, y: 200, kind: "phone" as const, color: GREEN },
    { x: 820, y: 400, kind: "server" as const, color: AMBER },
    { x: 300, y: 80, kind: "laptop" as const, color: "var(--ink-2)" },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {devs.map((d, i) => (
          <g key={i}>
            <Wire d={`M ${d.x} ${d.y} L 480 300`} color="var(--ink-3)" width={1.6} opacity={0.55} />
            <Device x={d.x} y={d.y} kind={d.kind} color={d.color} scale={0.95} />
          </g>
        ))}
        <Device x={480} y={300} kind="switch" color={ACC} scale={1.5} />
        <Lbl x={480} y={382} size={38} weight={700} fill={ACC} anchor="middle">
          {L.switchLabel}
        </Lbl>
        {/* the frame: laptop → switch → phone — the chip rides the clear
            band UNDER the switch label (FL1-box2: at y=165 the top laptop's
            wire M 300 80 L 480 300 pierced the 560u pill — the band 423..477
            has no wires: the bottom devs' spokes end at y=300, switch-label
            ink ends ≈ 396, portLit ink starts ≈ 505) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }}>
          <Chip x={480} y={450} label={L.frameTo} color={CYAN} fontSize={38} h={54} w={560} />
        </motion.g>
        <Wire d="M 165 215 C 280 250 380 275 448 293" color={CYAN} width={2.6} flow flowSpeed={2.6} glowClass="dw-glow-networking" />
        <Wire d="M 512 293 C 580 275 700 250 795 215" color={GREEN} width={2.6} flow flowSpeed={2.6} glowClass="dw-glow-green" />
        {/* the correct port lights at delivery */}
        <motion.g
          initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, ...EASE }} style={{ transformOrigin: "524px 282px" }}
        >
          <circle cx={524} cy={282} r={11} fill={GREEN} opacity={0.9} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25, duration: 0.35 }}>
          <Check x={820} y={128} size={38} color={GREEN} />
        </motion.g>
        <Lbl x={480} y={515} size={38} fill={GREEN} anchor="middle">
          {L.portLit}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.lanHint} />
        {L.rowsLan.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the learning MAC table ---------- */

const MAC_ROWS = [
  { mac: "3C:5A:B4", port: 1, color: CYAN },
  { mac: "A4:E9:1C", port: 2, color: "var(--net-violet)" },
  { mac: "9F:22:0D", port: 3, color: GREEN },
  { mac: "68:11:7B", port: 4, color: AMBER },
  { mac: "E2:8F:44", port: 5, color: "var(--ink-2)" },
];

export function MStepLearn({ labels: L }: { labels: RouterSwitchLabels }) {
  const devs = [
    { x: 70, y: 160, kind: "laptop" as const, color: CYAN },
    { x: 70, y: 440, kind: "pc" as const, color: "var(--net-violet)" },
    { x: 230, y: 90, kind: "phone" as const, color: GREEN },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {devs.map((d, i) => (
          <g key={i}>
            <Wire d={`M ${d.x} ${d.y} L 230 300`} color="var(--ink-3)" width={1.5} opacity={0.5} />
            <Device x={d.x} y={d.y} kind={d.kind} color={d.color} scale={0.95} />
          </g>
        ))}
        <Device x={230} y={300} kind="switch" color={ACC} scale={1.35} />
        {/* the MAC table filling entry by entry — the card re-spaced for
            the un-hide audit (Law 8b): the header now rides ABOVE row 0
            with ≥ 7 u of glyph clearance (the old 218/248 baselines
            painted «address → port» onto «3C:5A:B4» in BOTH locales);
            title 162, header 210, rows 252+50i h 42, last row 494 < card
            bottom 500 */}
        <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <rect x={430} y={130} width={500} height={370} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Lbl x={680} y={162} size={38} weight={700} fill="var(--ink)" anchor="middle">
            {L.macTable}
          </Lbl>
          <Lbl x={455} y={210} size={38} anchor="start" fill="var(--ink-2)">
            {L.tableHeader}
          </Lbl>
          {MAC_ROWS.map((r, i) => (
            <motion.g key={r.mac} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.3, ...EASE }}>
              <rect x={450} y={252 + i * 50} width={460} height={42} rx={9} fill="var(--panel)" />
              {/* Law 12 (w4's 0130Z numbers): the row CENTER is 273 + 50i —
                  the authored 260 + 50i rode 13 u high, so the gate's
                  0.62-halfH text model poked 15.6 u above the 42 u row
                  (TOL 4). Centered: 2.6 u top and bottom < 4. */}
              <Lbl x={470} y={273 + i * 50} size={38} weight={700} anchor="start" fill={r.color}>
                {r.mac}
              </Lbl>
              <Lbl x={830} y={273 + i * 50} size={38} anchor="start" fill="var(--ink-2)">
                {`→ ${r.port}`}
              </Lbl>
            </motion.g>
          ))}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.learnHint} />
        <MHint text={L.startedEmpty} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the flood and the fence ---------- */

export function MStepFlood({ labels: L }: { labels: RouterSwitchLabels }) {
  const SW = { x: 250, y: 300 };
  const devs = [
    { x: 80, y: 160 },
    { x: 80, y: 440 },
    { x: 250, y: 90 },
    { x: 420, y: 160 },
    { x: 420, y: 440 },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {devs.map((d, i) => (
          <g key={i}>
            <Wire d={`M ${d.x} ${d.y} L ${SW.x} ${SW.y}`} color="var(--ink-3)" width={1.5} opacity={0.5} />
            <Device x={d.x} y={d.y} kind={i % 2 ? "pc" : "laptop"} color="var(--ink-2)" scale={0.95} />
          </g>
        ))}
        <Device x={SW.x} y={SW.y} kind="switch" color={ACC} scale={1.35} />
        {/* explicit w from the calibration tables (EN «a broadcast message»
            360.6 u + 22 = 382.6 ⇒ w=386 — the authored w=330 left the EN
            label 53.4 u past both pill ends, the gate's worst listed
            debt). FL1-box2: y 236 → 48 — the star's three spokes ALL
            converge on the switch through the 209..263 band, so no pill
            fits inside the star; the top clear band right of the (250,90)
            glyph (ink ends x≈276, pill starts 287) clears the fenceStops
            label below (cell top ≈ 81 vs pill bottom 75 — the scene-overlap
            gate's box model), the fence line (y from 130) and the stage
            frame (y=1.5) — the measure hook does not fire in the
            guided step view (the nat s1 defect class) */}
        <Chip x={480} y={48} label={L.broadcastMsg} color={DANGER} fontSize={38} h={54} w={386} />
        {/* flood: arrows out of EVERY port at once */}
        {devs.map((d, i) => (
          <motion.g key={`f-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.4 }}>
            <path d={`M ${SW.x} ${SW.y} L ${d.x} ${d.y}`} fill="none" stroke={DANGER} strokeWidth={2.2} strokeDasharray="6 6" />
            <motion.circle
              cx={d.x} cy={d.y} r={34} fill="none" stroke={DANGER} strokeWidth={2.2}
              initial={{ opacity: 0 }}
              /* one-shot entrance pulse → hold (motion law: guided quiescence) */
              animate={{ opacity: [0, 0.8, 0.3] }}
              transition={{ duration: 1.4, times: [0, 0.5, 1] }}
            />
          </motion.g>
        ))}
        {/* the fence at the router — TWO segments (Law 11, ORDERS 00:40:
            the stroke must break, not run behind the pill — the dns-s4
            class): the fence pill (680,395, band 368..422) sits IN the
            fence's line, so the dashes part around it — 130..360 above
            and 426..470 below (ink ≥ 423.5 vs pill bottom 422), the full
            130..470 extent kept. FL1: the upper end 364 → 360 — the last
            dash's ink (≤ 362.5) sat 0.9 px from the chip label's box top
            (≈ 369; the EN label pokes 1 u above the pill top), inside the
            law's 0.75 px grace + margin — 6.5 u of air now.
            The band 368..422 also stays inside the 360 visible band
            (the d18 one-screen narration overlay covers stage-y ≥ ~450
            at 360 — measured), so the tag is visible at BOTH widths. */}
        <line x1={560} y1={130} x2={560} y2={360} stroke={AMBER} strokeWidth={3} strokeDasharray="10 7" />
        <Device x={680} y={300} kind="router" color={AMBER} scale={1.2} />
        {/* the fence's lower segment — the dashes resume under the pill */}
        <line x1={560} y1={426} x2={560} y2={470} stroke={AMBER} strokeWidth={3} strokeDasharray="10 7" />
        {/* explicit w from the calibration tables (EN «broadcast-domain
            fence» measures 417.2 u on the gate's metric + 22 = 439.2 ⇒
            w=444 — the authored w=280 left the EN label 159.2 u past
            both ends, the gate's worst entry; AR needed only ~283).
            Keeps the position it was authored at (680,395) — the fence
            parts around it (see the fence comment above). */}
        <Chip x={680} y={395} label={L.fenceLabel} color={AMBER} fontSize={38} h={54} w={444} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.35 }}>
          <Cross x={560} y={165} size={38} color={DANGER} />
        </motion.g>
        <Lbl x={560} y={100} size={38} fill={DANGER} anchor="middle">
          {L.fenceStops}
        </Lbl>
        <Device x={880} y={300} kind="cloud" color="var(--ink-2)" scale={0.9} />
      </MStage>
      <MPanel>
        <MHint text={L.floodHint} />
        {L.rowsFlood.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the default gateway ---------- */

export function MStepGateway({ labels: L }: { labels: RouterSwitchLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={110} y={240} kind="laptop" color={CYAN} scale={1.2} />
        <Device x={480} y={240} kind="router" color={AMBER} scale={1.3} />
        <Device x={850} y={240} kind="server" color={GREEN} scale={1.2} />
        {/* the blocked direct path */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }}>
          <path d="M 155 205 C 350 125 610 125 805 205" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 7" />
          <Cross x={480} y={130} size={38} color={DANGER} />
          <Lbl x={480} y={80} size={38} fill="var(--ink-2)" anchor="middle">
            {L.directBlocked}
          </Lbl>
        </motion.g>
        {/* the actual path: device → gateway → server */}
        <Wire d="M 165 250 C 280 254 380 254 440 252" color={CYAN} width={2.6} flow flowSpeed={2.6} glowClass="dw-glow-networking" />
        <Wire d="M 522 252 C 620 254 740 254 806 250" color={GREEN} width={2.6} flow flowSpeed={2.6} glowClass="dw-glow-green" />
        {/* the routing table — taller card (296..468) so the title clears
            the 192.168.1.0/24 row (the 16:44 overprint reject), and the
            next-hop pill moves BELOW the card as its green takeaway tag
            (it used to sit ON the card's top-right corner) */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
          <rect x={240} y={296} width={480} height={172} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Lbl x={480} y={328} size={38} weight={700} fill="var(--ink)" anchor="middle">
            {L.routingTable}
          </Lbl>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.3 }}>
            <rect x={265} y={364} width={430} height={44} rx={8} fill="var(--panel)" />
            <Lbl x={480} y={386} size={38} anchor="middle" fill="var(--ink-2)">
              {L.routeRow1}
            </Lbl>
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.3 }}>
            <rect
              x={265} y={414} width={430} height={44} rx={8}
              fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`} stroke={GREEN} strokeWidth={1.8}
            />
            <Lbl x={480} y={436} size={38} weight={700} anchor="middle" fill={GREEN}>
              {L.routeRow2}
            </Lbl>
          </motion.g>
        </motion.g>
        {/* the next hop — the card's takeaway tag, centered below it;
            explicit w from the calibration tables (the AR label is
            251.9 u + 22 u Chip padding = 273.9 ⇒ w=278; the measure
            hook does not fire in the guided step view — the nat s1
            defect class) */}
        <Chip x={480} y={502} label={L.nextHop} color={GREEN} fontSize={38} h={54} w={278} />
      </MStage>
      <MPanel>
        <MHint text={L.gatewayHint} />
        {L.rowsGateway.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: one box, two roles ---------- */

export function MStepTeam({ labels: L }: { labels: RouterSwitchLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the home router box */}
        <motion.g
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, ...EASE }} style={{ transformOrigin: "480px 280px" }}
        >
          {/* the caption rides ABOVE the box: the EN string is 33 chars and
              cannot sit inside the 560-wide box at the 38 u floor */}
          <Lbl x={480} y={124} size={38} weight={700} fill={ACC} anchor="middle">
            {L.homeRouter}
          </Lbl>
          <rect x={200} y={150} width={560} height={260} rx={20} fill="var(--card)" stroke={ACC} strokeWidth={2.6} />
          {/* internal switch — x 350 (was 330): the EN label "internal switch" (≈ 260 u) touched the box's left edge at 390 */}
          <Device x={350} y={280} kind="switch" color={CYAN} scale={1.1} />
          <Lbl x={350} y={365} size={38} fill={CYAN} anchor="middle">
            {L.insideSwitch}
          </Lbl>
          {/* router role */}
          <Device x={620} y={280} kind="router" color={AMBER} scale={1.1} />
          <Lbl x={620} y={365} size={38} fill={AMBER} anchor="middle">
            {L.insideRouter}
          </Lbl>
          {/* internal bridge */}
          <Wire d="M 412 280 L 558 280" color={ACC} width={2.2} flow flowSpeed={3} glowClass="dw-glow-accent" />
        </motion.g>
        {/* home devices on the left */}
        {[
          { y: 190, kind: "laptop" as const },
          { y: 280, kind: "pc" as const },
          { y: 370, kind: "phone" as const },
        ].map((d, i) => (
          <motion.g key={d.y} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15, ...EASE }}>
            <Device x={75} y={d.y} kind={d.kind} color="var(--ink-2)" scale={0.95} />
            <Wire d={`M 108 ${d.y} C 150 ${d.y} 170 280 200 280`} color="var(--ink-3)" width={1.6} opacity={0.6} />
          </motion.g>
        ))}
        {/* to the internet */}
        <motion.g initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, ...EASE }}>
          <Device x={870} y={280} kind="cloud" color="var(--ink-2)" scale={1.0} />
          <Wire d="M 760 280 L 830 280" color={AMBER} width={2.4} flow flowSpeed={3} glowClass="dw-glow-amber" />
          {/* no toInternet label on the phone: the 15-char EN string cannot
              fit right of the box without clipping the stage edge — the
              cloud + the amber wire carry it (documented in VIEWED) */}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.teamHint} />
      </MPanel>
    </motion.div>
  );
}
