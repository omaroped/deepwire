"use client";

/* ============================================================
   M58 — rb-transparency guided scene (960×540)
   1. resources scatter — one system across three machines
   2. access transparency — local call and remote call, one shape
   3. location transparency — addresses vanish, logical names stay
   4. the middleware backstage — marshal → cross → unmarshal
   5. the limits of the promise — latency, then disconnect
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbTransparencyLabels } from "./rb-transparency-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

export function RbTransparencyScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as RbTransparencyLabels;
  return (
    <Scene title={L.title} dwg="DWG RBT-13 · TRANSPARENCY" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepScatter labels={L} /> : null}
      {step === 1 ? <StepAccess labels={L} /> : null}
      {step === 2 ? <StepLocation labels={L} /> : null}
      {step === 3 ? <StepBackstage labels={L} /> : null}
      {step === 4 ? <StepLimits labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: resources scatter ---------- */

function StepScatter({ labels: L }: { labels: RbTransparencyLabels }) {
  const machines = [
    { x: 190, y: 300, label: L.robotMachine, node: L.sensorsNode, c: CYAN },
    { x: 480, y: 220, label: L.labMachine, node: L.plannerNode, c: VIOLET },
    { x: 790, y: 300, label: L.cloudMachine, node: L.dbNode, c: GREEN },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* network cloud between machines */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.6 }}>
        <path d="M 300 330 C 340 300 380 300 420 280 M 540 280 C 590 300 640 300 680 330" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" opacity={0.7} />
        <circle r={4} fill={AMBER}>
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 300 330 C 340 300 380 300 420 280" />
        </circle>
        <circle r={4} fill={AMBER}>
          <animateMotion dur="3.0s" repeatCount="indefinite" path="M 540 280 C 590 300 640 300 680 330" />
        </circle>
      </motion.g>

      {machines.map((m, i) => (
        <motion.g key={m.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.25, ...EASE }}>
          {/* machine box */}
          <rect x={m.x - 95} y={m.y - 70} width={190} height={140} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
          <Lbl x={m.x} y={m.y - 46} size={11} fill="var(--ink-2)">
            {m.label}
          </Lbl>
          {/* the node inside */}
          <rect x={m.x - 72} y={m.y - 26} width={144} height={52} rx={10} fill="var(--panel)" stroke={m.c} strokeWidth={2} />
          <text x={m.x} y={m.y + 2} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={m.c}>
            {m.node}
          </text>
          {/* machine address chip */}
          <Chip x={m.x} y={m.y + 90} label={i === 0 ? "10.0.0.2" : i === 1 ? "10.0.0.5" : "203.0.113.9"} color="var(--ink-3)" fontSize={10} h={22} w={100} />
        </motion.g>
      ))}
    </motion.g>
  );
}

/* ---------- Step 2: access transparency ---------- */

function StepAccess({ labels: L }: { labels: RbTransparencyLabels }) {
  /* two identical-looking calls side by side */
  const call = (x: number, label: string, code: string, c: string) => (
    <g>
      <rect x={x - 190} y={220} width={380} height={150} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
      <Lbl x={x} y={248} size={11.5} fill={c}>
        {label}
      </Lbl>
      <rect x={x - 150} y={266} width={300} height={44} rx={10} fill="var(--panel)" />
      <text x={x} y={289} className="svg-lbl" fontSize={14} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
        {code}
      </text>
      <rect x={x - 110} y={324} width={220} height={30} rx={8} fill={c} opacity={0.12} />
      <text x={x} y={340} className="svg-lbl" fontSize={11} textAnchor="middle" dominantBaseline="middle" fill={c}>
        returns 42
      </text>
    </g>
  );
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        {call(250, L.localCall, "get(\"/reading\")", CYAN)}
        {/* local disk glyph */}
        <g>
          <rect x={196} y={410} width={108} height={14} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
          <circle cx={250} cy={417} r={3} fill="var(--ink-2)" />
        </g>
      </motion.g>

      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        {call(710, L.remoteCall, "get(\"/reading\")", VIOLET)}
        {/* the distant server glyph + channel */}
        <g>
          <rect x={656} y={402} width={108} height={30} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.6} />
          <line x1={682} y1={408} x2={682} y2={426} stroke={VIOLET} strokeWidth={1.2} />
          <line x1={738} y1={408} x2={738} y2={426} stroke={VIOLET} strokeWidth={1.2} />
          <line x1={380} y1={417} x2={640} y2={417} stroke={VIOLET} strokeWidth={1.6} strokeDasharray="4 5" opacity={0.7} />
        </g>
      </motion.g>

      {/* the equality sign between the two */}
      <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.0, ...EASE }} style={{ transformOrigin: "480px 295px" }}>
        <circle cx={480} cy={295} r={26} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
        <line x1={468} y1={290} x2={492} y2={290} stroke={ACC} strokeWidth={3} strokeLinecap="round" />
        <line x1={468} y1={301} x2={492} y2={301} stroke={ACC} strokeWidth={3} strokeLinecap="round" />
      </motion.g>

      <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">
        {L.sameShape}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: location transparency ---------- */

function StepLocation({ labels: L }: { labels: RbTransparencyLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* before: raw addresses */}
      <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={180} y={150} width={600} height={70} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {["10.0.0.2:5566", "10.0.0.5:5566", "203.0.113.9:5432"].map((addr, i) => (
          <motion.g key={addr} initial={{ opacity: 1 }} animate={{ opacity: [1, 0.12] }} transition={{ delay: 0.9 + i * 0.35, duration: 0.7 }}>
            <Chip x={300 + i * 190} y={185} label={addr} color="var(--ink-3)" fontSize={11} h={28} w={150} />
          </motion.g>
        ))}
        <Lbl x={160} y={185} size={10.5} fill="var(--ink-2)" anchor="end">
          {L.addressesVanish}
        </Lbl>
      </motion.g>

      {/* the veil line */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.5 }}>
        <line x1={180} y1={252} x2={780} y2={252} stroke={ACC} strokeWidth={2} strokeDasharray="8 6" />
        <path d="M 480 240 L 492 252 L 480 264 L 468 252 Z" fill={ACC} opacity={0.3} />
      </motion.g>

      {/* after: logical names */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.0, ...EASE }}>
        <rect x={180} y={286} width={600} height={70} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
        {[
          { n: "/lidar", c: CYAN },
          { n: "/planner", c: VIOLET },
          { n: "/db", c: GREEN },
        ].map((nm, i) => (
          <Chip key={nm.n} x={300 + i * 190} y={321} label={nm.n} color={nm.c} fontSize={12.5} h={32} w={150} />
        ))}
        <Lbl x={160} y={321} size={10.5} fill={ACC} anchor="end">
          {L.logicalNames}
        </Lbl>
      </motion.g>

      {/* the program above using names only */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.5 }}>
        <rect x={330} y={410} width={300} height={56} rx={12} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <text x={480} y={440} className="svg-lbl" fontSize={13} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          read("/lidar")
        </text>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the middleware backstage ---------- */

function StepBackstage({ labels: L }: { labels: RbTransparencyLabels }) {
  /* marshal → bytes crossing → unmarshal */
  const bytes = Array.from({ length: 14 }).map((_, i) => ({ x: 400 + i * 12, y: 300 }));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the caller */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={270} width={170} height={80} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
        <text x={215} y={312} className="svg-lbl" fontSize={12.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
          {L.localCall}
        </text>
      </motion.g>

      {/* marshal box */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: "360px 310px" }}>
        <rect x={320} y={276} width={100} height={68} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <text x={370} y={302} className="svg-lbl" fontSize={10.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
          {L.marshal}
        </text>
        <text x={370} y={322} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          0x7B 0x22 …
        </text>
      </motion.g>

      {/* the byte stream crossing the network */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.5 }}>
        <rect x={440} y={284} width={180} height={52} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
        {bytes.map((b, i) => (
          <motion.rect key={i} x={b.x - 4} y={b.y - 8} width={8} height={16} rx={2} fill={i % 3 === 0 ? AMBER : VIOLET} initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 1.0 + i * 0.05, duration: 0.2 }} />
        ))}
        <Lbl x={530} y={358} size={10.5} fill="var(--ink-2)">
          {L.networkCrossing}
        </Lbl>
        {/* moving shimmer (opacity pulse, settle-safe) */}
        <motion.rect x={444} y={286} width={26} height={48} rx={8} fill={AMBER} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.35, 0] }} transition={{ duration: 1.8, ease: "linear" }} /> {/* one crossing, then gone (motion law: guided quiescence, D-022 — the old "settle-safe" belief is falsified: settle was geometry-blind) */}
      </motion.g>

      {/* unmarshal box */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5, ...EASE }} style={{ transformOrigin: "680px 310px" }}>
        <rect x={620} y={276} width={100} height={68} rx={10} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <text x={670} y={302} className="svg-lbl" fontSize={10.5} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
          {L.unmarshal}
        </text>
        <text x={670} y={322} className="svg-lbl" fontSize={9.5} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
          {`{value: 42}`}
        </text>
      </motion.g>

      {/* the far node */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.8, ...EASE }}>
        <rect x={760} y={270} width={140} height={80} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} />
        <g stroke={VIOLET} strokeWidth={1.6} fill="none">
          <rect x={800} y={292} width={60} height={34} rx={5} />
          <line x1={800} y1={304} x2={860} y2={304} />
          <line x1={800} y1={316} x2={860} y2={316} />
        </g>
      </motion.g>

      {/* flow arrows */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
        <path d="M 300 310 L 318 310" stroke={AMBER} strokeWidth={2} />
        <path d="M 420 310 L 438 310" stroke={AMBER} strokeWidth={2} />
        <path d="M 620 310 L 602 310" stroke={GREEN} strokeWidth={2} />
        <path d="M 720 310 L 758 310" stroke={GREEN} strokeWidth={2} />
      </motion.g>

      {/* the curtain edge */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 2.1, duration: 0.6 }}>
        <line x1={130} y1={238} x2={900} y2={238} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 8" />
        <Lbl x={130} y={222} size={10} fill="var(--ink-2)" anchor="start">
          {L.s4Hint}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: the limits of the promise ---------- */

function StepLimits({ labels: L }: { labels: RbTransparencyLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the link status strip */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={280} y={160} width={400} height={54} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={360} y={186} size={11.5} fill="var(--ink-2)" anchor="end">
          link
        </Lbl>
        {/* green → amber → red lights */}
        <motion.circle cx={400} cy={187} r={9} fill={GREEN} initial={{ opacity: 1 }} animate={{ opacity: [1, 0.15] }} transition={{ delay: 0.9, duration: 0.5 }} />
        <motion.circle cx={440} cy={187} r={9} fill={AMBER} initial={{ opacity: 0.15 }} animate={{ opacity: [0.15, 1, 1, 0.2] }} transition={{ delay: 0.9, duration: 1.6, times: [0, 0.25, 0.8, 1] }} />
        <motion.circle cx={480} cy={187} r={9} fill={DANGER} initial={{ opacity: 0.15 }} animate={{ opacity: [0.15, 1] }} transition={{ delay: 2.4, duration: 0.4 }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.4 }}>
          <Lbl x={560} y={180} size={10.5} fill={AMBER}>
            {L.latency} ↑
          </Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.4 }}>
          <Lbl x={560} y={198} size={10.5} fill={DANGER}>
            {L.disconnect} ✗
          </Lbl>
        </motion.g>
      </motion.g>

      {/* the call panel — tries then fails */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        <rect x={280} y={250} width={400} height={120} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        <rect x={310} y={272} width={340} height={42} rx={10} fill="var(--panel)" />
        <text x={480} y={294} className="svg-lbl" fontSize={13} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
          read("/lidar")
        </text>
        {/* spinner (opacity pulse) then the error */}
        <motion.g initial={{ opacity: 0.9 }} animate={{ opacity: [0.9, 0.2, 0.9] }} transition={{ delay: 0.9, duration: 0.8, repeat: 2, ease: "easeInOut" }}>
          <path d="M 452 342 a 14 14 0 1 1 14 14" fill="none" stroke={AMBER} strokeWidth={2.4} strokeLinecap="round" />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 0.3 }}>
          <Cross x={508} y={340} size={19} />
          <text x={580} y={342} className="svg-lbl" fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
            TimeoutError
          </text>
        </motion.g>
      </motion.g>

      {/* the verdict */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.0, ...EASE }}>
        <Note x={310} y={410} w={340} title={L.warning} lines={[L.s5Hint]} color={DANGER} />
      </motion.g>
    </motion.g>
  );
}
