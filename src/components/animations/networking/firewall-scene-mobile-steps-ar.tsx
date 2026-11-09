"use client";

/* ============================================================
   Firewall scene — MOBILE step views, AR MIRROR (D18-rtl w4d;
   FL47, the published ratchet growth). The dhcp/ports/tcp-udp/vpn
   precedent: AR renders a mirrored composition so the RTL start
   side (the RIGHT) carries the internal network and the learner's
   devices; «طلب خارج» flows right→left toward the internet on the
   LEFT. Every horizontal coordinate is 960 − x of the EN file
   (rects mirror by their right edge: x → 960 − (x + w)); prose
   anchors swap start/end; glyphs are never flipped; rule text,
   ports and IPs are direction-neutral tokens (the wall glyph and
   the centred chips are horizontal-symmetric and stay). Labels
   come from the same firewall-labels keys — sizes unchanged
   (38 u ≥ 12.3 px at 360). Measured defect: «الشبكة الداخلية» cx
   89.4 LEFT of «الإنترنت» 307.7 at 390 on the pre-fix tree
   (law-red-rtl-firewall.txt).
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

/* the brick wall glyph, phone scale — the gate arch is the ONLY opening
   (horizontal-symmetric: mirrors onto itself, same as EN) */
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
      <path
        d={`M ${x + w / 2 - 14} ${y + h} L ${x + w / 2 - 14} ${y + h - 34} a 14 14 0 0 1 28 0 L ${x + w / 2 + 14} ${y + h}`}
        fill="var(--bg)" stroke={DANGER} strokeWidth={1.8}
      />
    </g>
  );
}

/* ---------- Step 1: the single gate (mirrored) ---------- */

export function MStepWall({ labels: L }: { labels: FirewallLabels }) {
  const devs = [
    { x: 860, y: 250, kind: "pc" as const },
    { x: 860, y: 380, kind: "laptop" as const },
    { x: 720, y: 320, kind: "phone" as const },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* internal network — the RIGHT (RTL start) side */}
        <rect x={620} y={130} width={320} height={330} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
        <Lbl x={780} y={168} size={38} fill="var(--ink-2)" anchor="middle">
          {L.internalNet}
        </Lbl>
        {devs.map((d, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.15, ...EASE }} style={{ transformOrigin: `${d.x}px ${d.y}px` }}
          >
            <Device x={d.x} y={d.y} kind={d.kind} color={CYAN} scale={1.0} />
            {/* every path funnels into the gate arch (mirrored wires) */}
            <Wire
              d={`M ${d.x - 30} ${d.y} C 660 ${d.y + 10} 560 400 ${498 - i * 4} ${418 + i * 7}`}
              color="var(--ink-3)" width={1.6} opacity={0.65}
            />
          </motion.g>
        ))}
        {/* the wall (symmetric centre) */}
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
        {/* to the internet — now the LEFT (RTL end) side */}
        <Wire d="M 438 300 L 220 300" color="var(--ink-3)" width={2.2} flow flowSpeed={3} glowClass="dw-glow-networking" />
        <Device x={160} y={300} kind="cloud" color="var(--ink-2)" scale={1.2} />
        <Lbl x={160} y={428} size={38} fill="var(--ink-2)" anchor="middle">
          {L.internet}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.wallHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: the rules — first match decides (mirrored) ---------- */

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
        {/* the arriving packet (symmetric top entry) */}
        <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
          <Chip x={480} y={115} label={L.packet443} color={CYAN} fontSize={38} h={54} w={240} />
          <path d="M 480 145 L 480 168" fill="none" stroke={CYAN} strokeWidth={2} strokeDasharray="5 5" />
        </motion.g>
        {/* rules card — top-down scan, rows read from the RIGHT edge */}
        <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, ...EASE }}>
          <rect x={300} y={172} width={600} height={250} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
          {rules.map((r, i) => (
            <motion.g key={r.y} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 + i * 0.25, duration: 0.3 }}>
              <rect
                x={324} y={r.y - 32} width={552} height={64} rx={9}
                fill={i === 1 ? `color-mix(in srgb, ${GREEN} 14%, var(--card))` : "var(--panel)"} stroke={i === 1 ? GREEN : "transparent"} strokeWidth={1.6}
              />
              <Lbl x={852} y={r.y - 6} size={38} weight={700} anchor="end" fill={r.color}>
                {r.text}
              </Lbl>
            </motion.g>
          ))}
          {/* the evaluation arrow walks down the card's RIGHT edge */}
          <motion.g
            initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 80, 80] }}
            transition={{ delay: 0.7, duration: 1.0, times: [0, 0.5, 1], ease: "linear" }}
          >
            <path d="M 890 185 L 890 262" stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
            <path d="M 898 250 L 890 262 L 882 250" fill="none" stroke={AMBER} strokeWidth={2.6} strokeLinecap="round" />
          </motion.g>
        </motion.g>
        {/* rule 1: no match; rule 2: the first match decides — the
            verdict column rides LEFT of the card (the EN 11 u clearance
            mirrored) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.3 }}>
          <Lbl x={280} y={210} size={38} fill="var(--ink-2)" anchor="end">
            {L.noMatch}
          </Lbl>
        </motion.g>
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, ...EASE }} style={{ transformOrigin: "270px 290px" }}
        >
          <Check x={270} y={290} size={38} color={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.3 }}>
          <Lbl x={600} y={465} size={38} fill={GREEN} anchor="middle">
            {L.firstMatch}
          </Lbl>
        </motion.g>
        {/* the packet continues (to the lower LEFT — the mirrored exit) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.4 }}>
          <Wire d="M 320 320 C 230 360 200 420 204 470" color={GREEN} width={2.4} flow flowSpeed={2.6} glowClass="dw-glow-green" />
          <Chip x={210} y={505} label={L.passes} color={GREEN} fontSize={38} h={54} w={200} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.rulesHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: the forgetful guard (stateless; mirrored) ---------- */

export function MStepStateless({ labels: L }: { labels: FirewallLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={850} y={300} kind="laptop" color={CYAN} scale={1.2} keyGlyph />
        <MWall x={440} y={200} />
        <Device x={150} y={300} kind="cloud" color="var(--ink-2)" scale={1.15} />
        {/* the request goes out — through the arch, right → left */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.35 }}>
          <Wire
            d="M 800 300 C 680 400 580 424 494 424 M 466 424 C 340 424 240 380 204 320"
            color={GREEN} width={2.4} flow flowSpeed={3.4} glowClass="dw-glow-green"
          />
          <Chip x={690} y={210} label={L.requestOut} color={GREEN} fontSize={38} h={54} w={250} />
        </motion.g>
        {/* the reply returns — stopped at the wall's LEFT face */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.35 }}>
          <path d="M 200 350 C 300 400 380 396 432 382" fill="none" stroke={DANGER} strokeWidth={2.6} strokeDasharray="7 6" />
          <Cross x={416} y={380} size={38} color={DANGER} />
          <Chip x={230} y={455} label={L.replyBlocked} color={DANGER} fontSize={38} h={54} w={300} />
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

/* ---------- Step 4: the guard who remembers (stateful; mirrored) ---------- */

export function MStepStateful({ labels: L }: { labels: FirewallLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the connection table above the gate (symmetric card + band) */}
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
          <Chip x={480} y={238} label={L.connMatched} color={GREEN} fontSize={38} h={54} w={620} />
        </motion.g>
        <Device x={870} y={360} kind="laptop" color={CYAN} scale={1.0} />
        <MWall x={440} y={270} h={190} />
        <Device x={140} y={360} kind="cloud" color="var(--ink-2)" scale={1.1} />
        {/* request out — recorded in the ledger above (right → left) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.35 }}>
          <Wire
            d="M 830 360 C 680 420 580 448 494 448 M 466 448 C 340 448 240 410 196 380"
            color={VIOLET} width={2.2} flow flowSpeed={3.4} glowClass="dw-glow-violet"
          />
          <Chip x={710} y={300} label={L.requestOut} color={VIOLET} fontSize={38} h={54} w={220} />
        </motion.g>
        {/* the matching reply passes (left → right, the mirrored return) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.35 }}>
          <Wire d="M 196 388 C 300 402 390 398 432 388" color={GREEN} width={2.4} flow flowSpeed={3} glowClass="dw-glow-green" />
          <Check x={416} y={386} size={38} color={GREEN} />
        </motion.g>
        {/* the fake reply — stopped at the threshold */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.35 }}>
          <path d="M 170 375 C 240 415 300 425 345 425" fill="none" stroke={AMBER} strokeWidth={2.2} strokeDasharray="5 6" />
          <Cross x={360} y={422} size={38} color={DANGER} />
          <Chip x={190} y={462} label={L.fakeReply} color={AMBER} fontSize={38} h={54} w={260} />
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

/* ---------- Step 5: deny by default (mirrored) ---------- */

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
        <Device x={850} y={300} kind="laptop" color={CYAN} scale={1.1} />
        <MWall x={440} y={180} h={260} />
        <Device x={130} y={300} kind="cloud" color="var(--ink-2)" scale={1.1} />
        {/* the whitelist above the gate (symmetric; the authored w=478
            AR-pill contract rides the mirror) */}
        <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
          <Chip x={480} y={130} label={L.whitelist} color={GREEN} fontSize={38} h={54} w={478} />
        </motion.g>
        {/* the packets arrive from the internet (LEFT) and their verdicts
            read rightward into the wall */}
        {packets.map((p, i) => (
          <motion.g key={p.port} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.22, ...EASE }}>
            <Chip x={200} y={p.y} label={p.port} color={p.color} fontSize={38} h={54} w={160} />
            <path d={`M 284 ${p.y} L 432 ${p.y}`} fill="none" stroke={p.color} strokeWidth={2.2} strokeDasharray="6 5" />
            {p.verdict === "pass" ? (
              <g>
                <Wire d={`M 524 ${p.y} L 780 ${p.y + 18}`} color={GREEN} width={2.2} flow flowSpeed={2.6} glowClass="dw-glow-green" />
                <Check x={410} y={190} size={38} color={GREEN} />
              </g>
            ) : (
              <g>
                {/* falls into the deny bin (now on the wall's RIGHT) */}
                <path
              d={`M 520 ${p.y} C 532 ${p.y + 34} 552 ${p.y + 58} 564 ${p.y + 74}`}
              fill="none" stroke={DANGER} strokeWidth={2.2} strokeDasharray="4 5"
            />
                <Cross x={412} y={p.y - 26} size={38} color={DANGER} />
              </g>
            )}
          </motion.g>
        ))}
        {/* the deny bin — mirrored (524..630), the FL1 s5 addendum's
            410..480 band rides the mirror */}
        <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, ...EASE }}>
          <path d="M 630 410 L 616 480 L 538 480 L 524 410 Z" fill="var(--panel)" stroke={DANGER} strokeWidth={2} strokeDasharray="6 5" />
          <Lbl x={579} y={514} size={38} fill={DANGER} anchor="middle">
            {L.denyBin}
          </Lbl>
          <Chip x={320} y={455} label={L.denyDefault} color={DANGER} fontSize={38} h={54} w={340} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.defaultHint} />
        <MHint text={L.onlyExceptions} />
      </MPanel>
    </motion.div>
  );
}
