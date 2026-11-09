"use client";

/* ============================================================
   Firewall scene — MOBILE step views (L13; ORDERS 17:11
   phone-scenes lane, w2 slice — claim D14-net-phone-w2). See
   firewall-scene-mobile.tsx for the contract. Five authored
   vertical compositions in the desktop 960×540 viewBox (rendered
   ≈ 340 px wide at 390 → in-SVG text ≥ 38 u ≥ 12.7 px at 390 /
   ≥ 12.3 px at 360). All prose from firewall-labels.ts existing
   keys only (AR first); rule text, ports and IPs are
   direction-neutral tokens.

   Step truths carried from the desktop scene unchanged: the
   single gate (every internal path funnels through the wall's
   arch), the ordered rules with first-match-wins (the :443
   packet skips DENY :23, matches ALLOW :443), the stateless
   guard (the legitimate reply stopped at the wall), the stateful
   ledger (connection table; the matching reply passes, the fake
   reply stops at the threshold) and deny-by-default (whitelist
   passes, the rest falls into the deny bin). Phone omissions,
   documented: the s2 bottom LAN device and the s4 in-SVG
   «stopped at the threshold» caption — the MHint carries it.
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, Check, Cross } from "../shared";
import { MStage, StageBg, MPanel, MHint, MRow } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { FirewallLabels } from "./firewall-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* the brick wall glyph, phone scale — the gate arch is the ONLY opening */
function MWall({ x, y, w = 80, h = 240 }: { x: number; y: number; w?: number; h?: number }) {
  const rows = 6;
  const rh = h / rows;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="var(--card)" stroke={DANGER} strokeWidth={2.4} />
      {Array.from({ length: rows }).map((_, r) => {
        const yy = y + r * rh;
        const offset = r % 2 ? 0 : w / 2;
        return (
          <g key={r}>
            <line x1={x} y1={yy} x2={x + w} y2={yy} stroke={DANGER} strokeWidth={1} opacity={0.5} />
            <line x1={x + offset} y1={yy} x2={x + offset} y2={yy + rh} stroke={DANGER} strokeWidth={1} opacity={0.5} />
            <line x1={x + (offset + w / 2) % w} y1={yy} x2={x + (offset + w / 2) % w} y2={yy + rh} stroke={DANGER} strokeWidth={1} opacity={0.5} />
          </g>
        );
      })}
      {/* the gate arch */}
      <path
        d={`M ${x + w / 2 - 14} ${y + h} L ${x + w / 2 - 14} ${y + h - 34} a 14 14 0 0 1 28 0 L ${x + w / 2 + 14} ${y + h}`}
        fill="var(--bg)" stroke={DANGER} strokeWidth={1.8}
      />
    </g>
  );
}

/* ---------- Step 1: the single gate ---------- */

export function MStepWall({ labels: L }: { labels: FirewallLabels }) {
  const devs = [
    { x: 100, y: 250, kind: "pc" as const },
    { x: 100, y: 380, kind: "laptop" as const },
    { x: 240, y: 320, kind: "phone" as const },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* internal network */}
        <rect x={20} y={130} width={320} height={330} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
        <Lbl x={180} y={168} size={38} fill="var(--ink-2)" anchor="middle">
          {L.internalNet}
        </Lbl>
        {devs.map((d, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.15, ...EASE }} style={{ transformOrigin: `${d.x}px ${d.y}px` }}
          >
            <Device x={d.x} y={d.y} kind={d.kind} color={CYAN} scale={1.0} />
            {/* every path funnels into the gate arch */}
            <Wire
              d={`M ${d.x + 30} ${d.y} C 300 ${d.y + 10} 400 400 ${462 + i * 4} ${418 + i * 7}`}
              color="var(--ink-3)" width={1.6} opacity={0.65}
            />
          </motion.g>
        ))}
        {/* the wall */}
        <motion.g
          initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: "480px 320px" }}
        >
          <MWall x={440} y={200} />
          <Lbl x={480} y={480} size={38} weight={700} fill={DANGER} anchor="middle">
            {L.firewall}
          </Lbl>
        </motion.g>
        <Chip x={480} y={165} label={L.singleGate} color={DANGER} fontSize={38} h={54} w={250} />
        {/* to the internet */}
        <Wire d="M 522 300 L 740 300" color="var(--ink-3)" width={2.2} flow flowSpeed={3} glowClass="dw-glow-networking" />
        <Device x={800} y={300} kind="cloud" color="var(--ink-2)" scale={1.2} />
        <Lbl x={800} y={428} size={38} fill="var(--ink-2)" anchor="middle">
          {L.internet}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.wallHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the rules — first match decides ---------- */

export function MStepRules({ labels: L }: { labels: FirewallLabels }) {
  const rules = [
    { y: 210, text: L.ruleDeny23, color: DANGER },
    { y: 290, text: L.ruleAllow443, color: GREEN },
    { y: 370, text: L.ruleMore, color: "var(--ink-3)" },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the arriving packet */}
        <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
          <Chip x={480} y={115} label={L.packet443} color={CYAN} fontSize={38} h={54} w={240} />
          <path d="M 480 145 L 480 168" fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="5 5" />
        </motion.g>
        {/* rules card — top-down scan */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
          <rect x={60} y={172} width={600} height={250} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          {rules.map((r, i) => (
            <motion.g key={r.y} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
              <rect
                x={84} y={r.y - 32} width={552} height={64} rx={9}
                fill={i === 1 ? `color-mix(in srgb, ${GREEN} 14%, var(--card))` : "var(--panel)"} stroke={i === 1 ? GREEN : "transparent"} strokeWidth={1.6}
              />
              <Lbl x={108} y={r.y - 6} size={38} weight={700} anchor="start" fill={r.color}>
                {r.text}
              </Lbl>
            </motion.g>
          ))}
          {/* the evaluation arrow walking down, stopping at rule 2 */}
          <motion.g
            initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 80, 80] }}
            transition={{ delay: 0.7, duration: 1.0, times: [0, 0.5, 1], ease: "linear" }}
          >
            <path d="M 70 185 L 70 262" stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
            <path d="M 62 250 L 70 262 L 78 250" fill="none" stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
          </motion.g>
        </motion.g>
        {/* rule 1: no match; rule 2: the first match decides */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.3 }}>
          <Lbl x={680} y={210} size={38} fill="var(--ink-2)" anchor="start">
            {L.noMatch}
          </Lbl>
        </motion.g>
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, ...EASE }} style={{ transformOrigin: "690px 290px" }}
        >
          {/* the first-match verdict rides the verdict column RIGHT of the
              rules card, on the matched row's line — it used to sit at
              (600,290) ON the rule-2 row band (the w4 0310Z finding 2:
              glyph-on-container, 49.4 u box inside rect@84,258 552×64); the
              band→card gap (636..660) is 24 u and cannot carry the box, so
              the column is the only clear seat — the row's green fill +
              stroke carry the verdict on the band itself (x=680 would cross
              the card edge by 4.7 u; 690 clears it by 5.3 u) */}
          <Check x={690} y={290} size={38} color={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.3 }}>
          <Lbl x={360} y={465} size={38} fill={GREEN} anchor="middle">
            {L.firstMatch}
          </Lbl>
        </motion.g>
        {/* the packet continues */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.4 }}>
          <Wire d="M 640 320 C 730 360 760 420 756 470" color={GREEN} width={2.4} flow flowSpeed={2.6} glowClass="dw-glow-green" />
          <Chip x={750} y={505} label={L.passes} color={GREEN} fontSize={38} h={54} w={200} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.rulesHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the forgetful guard (stateless) ---------- */

export function MStepStateless({ labels: L }: { labels: FirewallLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={110} y={300} kind="laptop" color={CYAN} scale={1.2} keyGlyph />
        <MWall x={440} y={200} />
        <Device x={810} y={300} kind="cloud" color="var(--ink-2)" scale={1.15} />
        {/* the request goes out — through the arch */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }}>
          <Wire
            d="M 160 300 C 280 400 380 424 466 424 M 494 424 C 620 424 720 380 756 320"
            color={GREEN} width={2.4} flow flowSpeed={3.4} glowClass="dw-glow-green"
          />
          <Chip x={270} y={210} label={L.requestOut} color={GREEN} fontSize={38} h={54} w={250} />
        </motion.g>
        {/* the reply returns — stopped at the wall */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.35 }}>
          <path d="M 760 350 C 660 400 580 396 528 382" fill="none" stroke={DANGER} strokeWidth={2.6} strokeDasharray="7 6" />
          <Cross x={544} y={380} size={38} color={DANGER} />
          <Chip x={730} y={455} label={L.replyBlocked} color={DANGER} fontSize={38} h={54} w={300} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.statelessHint} />
        <MHint text={L.judgedAlone} />
        {L.rowsStateless.map(([k, v]) => <MRow key={k} label={k} value={v} />)}
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: the guard who remembers (stateful) ---------- */

export function MStepStateful({ labels: L }: { labels: FirewallLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the connection table above the gate — and its verdict row.
            Un-hide audit 2026-10-30: the card grows upward (y=96, h=112)
            and the rule band widens to 610 u (x=175..785) — the connRow
            token line measures ~593 u, the old 580 u band poked it 6.6 u
            per side (the gate's EN+AR riders); connRow re-seats at y=174
            inside the 150..200 band with clean margins both axes */}
        <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <rect x={170} y={96} width={620} height={110} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <Lbl x={480} y={120} size={38} weight={700} fill="var(--ink)" anchor="middle">
            {L.connTable}
          </Lbl>
          <motion.rect
            x={175} y={150} width={610} height={50} rx={8}
            fill={`color-mix(in srgb, ${GREEN} 14%, var(--card))`}
            stroke={GREEN} strokeWidth={1.8}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.3 }}
          />
          <Lbl x={480} y={174} size={38} weight={700} anchor="middle" fill={GREEN}>
            {L.connRowShort}
          </Lbl>
        </motion.g>
        <motion.g
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, ...EASE }} style={{ transformOrigin: "480px 238px" }}
        >
          {/* the ledger's verdict, full-width: the EN string is 29 chars and
              cannot ride a side chip without overflowing the stage */}
          <Chip x={480} y={238} label={L.connMatched} color={GREEN} fontSize={38} h={54} w={620} />
        </motion.g>
        <Device x={90} y={360} kind="laptop" color={CYAN} scale={1.0} />
        <MWall x={440} y={270} h={190} />
        <Device x={820} y={360} kind="cloud" color="var(--ink-2)" scale={1.1} />
        {/* request out — recorded in the ledger above */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.35 }}>
          <Wire
            d="M 130 360 C 280 420 380 448 466 448 M 494 448 C 620 448 720 410 764 380"
            color={VIOLET} width={2.2} flow flowSpeed={3.4} glowClass="dw-glow-violet"
          />
          <Chip x={250} y={300} label={L.requestOut} color={VIOLET} fontSize={38} h={54} w={220} />
        </motion.g>
        {/* the matching reply passes */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.35 }}>
          <Wire d="M 764 388 C 660 402 570 398 528 388" color={GREEN} width={2.4} flow flowSpeed={3} glowClass="dw-glow-green" />
          <Check x={544} y={386} size={38} color={GREEN} />
        </motion.g>
        {/* the fake reply — stopped at the threshold */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.35 }}>
          <path d="M 790 375 C 720 415 660 425 615 425" fill="none" stroke={AMBER} strokeWidth={2.2} strokeDasharray="5 6" />
          <Cross x={600} y={422} size={38} color={DANGER} />
          <Chip x={770} y={462} label={L.fakeReply} color={AMBER} fontSize={38} h={54} w={260} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.statefulHint} />
        <MHint text={L.stoppedAtThreshold} />
        <MRow label={L.connTable} value={L.connRow} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: deny by default ---------- */

export function MStepDefault({ labels: L }: { labels: FirewallLabels }) {
  const packets = [
    { port: ":443", y: 220, verdict: "pass", color: GREEN },
    { port: ":80", y: 300, verdict: "drop", color: DANGER },
    { port: ":23", y: 380, verdict: "drop", color: DANGER },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={110} y={300} kind="laptop" color={CYAN} scale={1.1} />
        <MWall x={440} y={180} h={260} />
        <Device x={830} y={300} kind="cloud" color="var(--ink-2)" scale={1.1} />
        {/* the whitelist above the gate — w=478: the AR label measures
            ~450 u, the old 440 u chip put it 32.3 u over the pill contract
            (the gate's AR rider — label rendered on the stroke) */}
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <Chip x={480} y={130} label={L.whitelist} color={GREEN} fontSize={38} h={54} w={478} />
        </motion.g>
        {/* the packets and their verdicts */}
        {packets.map((p, i) => (
          <motion.g key={p.port} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.22, ...EASE }}>
            <Chip x={760} y={p.y} label={p.port} color={p.color} fontSize={38} h={54} w={160} />
            <path d={`M 676 ${p.y} L 528 ${p.y}`} fill="none" stroke={p.color} strokeWidth={2.2} strokeDasharray="6 5" />
            {p.verdict === "pass" ? (
              <g>
                <Wire d={`M 436 ${p.y} L 180 ${p.y + 18}`} color={GREEN} width={2.2} flow flowSpeed={2.6} glowClass="dw-glow-green" />
                <Check x={550} y={190} size={38} color={GREEN} />
              </g>
            ) : (
              <g>
                {/* falls into the deny bin */}
                <path
              d={`M 440 ${p.y} C 428 ${p.y + 34} 408 ${p.y + 58} 396 ${p.y + 74}`}
              fill="none" stroke={DANGER} strokeWidth={2.2} strokeDasharray="4 5"
            />
                <Cross x={548} y={p.y - 26} size={38} color={DANGER} />
              </g>
            )}
          </motion.g>
        ))}
        {/* the deny bin — FL1 s5 addendum: the trapezoid lifts 10 u
            (420..490 → 410..480): its bottom edge ran into the denyBin
            label's box below (the label's Arabic ascenders reach ≈ 484).
            The drop paths still land inside the mouth. */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
          <path d="M 330 410 L 344 480 L 422 480 L 436 410 Z" fill="var(--panel)" stroke={DANGER} strokeWidth={2} strokeDasharray="6 5" />
          <Lbl x={381} y={514} size={38} fill={DANGER} anchor="middle">
            {L.denyBin}
          </Lbl>
          <Chip x={640} y={455} label={L.denyDefault} color={DANGER} fontSize={38} h={54} w={340} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.defaultHint} />
        <MHint text={L.onlyExceptions} />
      </MPanel>
    </motion.div>
  );
}
