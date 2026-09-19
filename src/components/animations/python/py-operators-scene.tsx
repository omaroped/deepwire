"use client";

/* ============================================================
   M63 — py-operators guided scene (960×540)
   1. the arithmetic family — four expression tiles
   2. floor & remainder — 7 apples on pair-plates (exact 3+1)
   3. power & comparison — 2**10 ladder + comparison gates
   4. logic & truthiness — and/or/not gate board
   5. parentheses settle it — two evaluation trees (14 vs 20)
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyOperatorsLabels } from "./py-operators-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* an expression tile: "7 + 2 → 9" with a machine slot */
function ExprTile({ x, y, lhs, op, rhs, result, color, resultColor }: { x: number; y: number; lhs: string; op: string; rhs: string; result: string; color: string; resultColor?: string }) {
  return (
    <g>
      <rect x={x - 150} y={y - 30} width={300} height={60} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      <text x={x - 40} y={y + 1} className="svg-lbl" fontSize={17} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
        <tspan fill={CYAN}>{lhs}</tspan>
        <tspan fill={color}> {op} </tspan>
        <tspan fill={CYAN}>{rhs}</tspan>
      </text>
      <text x={x + 52} y={y + 1} className="svg-lbl" fontSize={15} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
        =
      </text>
      <rect x={x + 76} y={y - 17} width={64} height={34} rx={8} fill="var(--panel)" stroke={resultColor ?? color} strokeWidth={1.8} />
      <text x={x + 108} y={y + 1} className="svg-lbl" fontSize={15} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={resultColor ?? color}>
        {result}
      </text>
    </g>
  );
}

export function PyOperatorsScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyOperatorsLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-03 · OPERATORS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepArith labels={L} /> : null}
      {step === 1 ? <StepFloor labels={L} /> : null}
      {step === 2 ? <StepPower labels={L} /> : null}
      {step === 3 ? <StepLogic labels={L} /> : null}
      {step === 4 ? <StepParens labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the arithmetic family ---------- */

function StepArith({ labels: L }: { labels: PyOperatorsLabels }) {
  const tiles = [
    { x: 310, y: 200, lhs: "7", op: "+", rhs: "2", result: "9", c: GREEN },
    { x: 650, y: 200, lhs: "7", op: "-", rhs: "2", result: "5", c: AMBER },
    { x: 310, y: 320, lhs: "7", op: "*", rhs: "2", result: "14", c: VIOLET },
    { x: 650, y: 320, lhs: "7", op: "/", rhs: "2", result: "3.5", c: DANGER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>
      {tiles.map((t, i) => (
        <motion.g key={t.op} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.18, ...EASE }}>
          <ExprTile x={t.x} y={t.y} lhs={t.lhs} op={t.op} rhs={t.rhs} result={t.result} color={t.c} />
        </motion.g>
      ))}
      {/* the float badge on the division result */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.4 }}>
        <Chip x={650} y={380} label="float" color={DANGER} fontSize={10} h={22} w={90} />
      </motion.g>
      <Lbl x={480} y={440} size={12} fill="var(--ink-2)">
        {L.resultSlot}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: floor & remainder ---------- */

function StepFloor({ labels: L }: { labels: PyOperatorsLabels }) {
  /* 7 apples → 3 pair-plates + 1 remainder (exact) */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the expressions */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <ExprTile x={280} y={180} lhs="7" op="//" rhs="2" result="3" color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, ...EASE }}>
        <ExprTile x={680} y={180} lhs="7" op="%" rhs="2" result="1" color={AMBER} />
      </motion.g>

      {/* the apple plates (bottom) */}
      <motion.g initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, ...EASE }}>
        <rect x={150} y={270} width={480} height={200} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {[0, 1, 2].map((p) => (
          <motion.g key={p} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 + p * 0.2, ...EASE }}>
            <ellipse cx={250 + p * 140} cy={380} rx={54} ry={20} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
            {[0, 1].map((a) => (
              <circle key={a} cx={250 + p * 140 - 22 + a * 44} cy={376} r={12} fill={GREEN} opacity={0.8} />
            ))}
          </motion.g>
        ))}
        {/* the remainder apple — alone */}
        <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.7, ...EASE }} style={{ transformOrigin: "560px 376px" }}>
          <circle cx={560} cy={376} r={12} fill={AMBER} />
          <circle cx={560} cy={376} r={20} fill="none" stroke={AMBER} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.7} />
        </motion.g>
        <Lbl x={250} y={428} size={11} fill={GREEN}>
          {L.groupsOf} · 3
        </Lbl>
        <Lbl x={560} y={428} size={11} fill={AMBER}>
          {L.remainderLeft} · 1
        </Lbl>
      </motion.g>

      <Note x={680} y={290} w={210} title="7 // 2 = 3 · 7 % 2 = 1" lines={[L.floorHint]} color={GREEN} />
    </motion.g>
  );
}

/* ---------- Step 3: power & comparison ---------- */

function StepPower({ labels: L }: { labels: PyOperatorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* the power ladder: 2**10 */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={180} width={360} height={280} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <ExprTile x={310} y={240} lhs="2" op="**" rhs="10" result="1024" color={VIOLET} />
        {/* doubling ladder steps */}
        {["2", "4", "8", "16"].map((v, i) => (
          <motion.g key={v} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.2, ...EASE }}>
            <rect x={172 + i * 78} y={330} width={62} height={34} rx={8} fill="var(--panel)" stroke={VIOLET} strokeWidth={1.4} />
            <text x={203 + i * 78} y={347} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
              {v}
            </text>
            {i < 3 ? <Lbl x={236 + i * 78} y={347} size={10} fill="var(--ink-2)">{"·"}</Lbl> : null}
          </motion.g>
        ))}
        <Lbl x={310} y={414} size={11} fill="var(--ink-2)">
          ×2 ×2 ×2 … ×2
        </Lbl>
      </motion.g>

      {/* comparison gates */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={520} y={180} width={330} height={280} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        {[
          { y: 240, expr: "3 < 5", res: "True", ok: true },
          { y: 300, expr: "3 > 5", res: "False", ok: false },
          { y: 360, expr: "3 == 3", res: "True", ok: true },
          { y: 420, expr: "3 != 3", res: "False", ok: false },
        ].map((c, i) => (
          <motion.g key={c.expr} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 + i * 0.18, ...EASE }}>
            <rect x={548} y={c.y - 22} width={130} height={44} rx={9} fill="var(--panel)" />
            <text x={613} y={c.y + 1} className="svg-lbl" fontSize={15} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill="var(--stage-ink)">
              {c.expr}
            </text>
            <Chip x={760} y={c.y} label={c.res} color={c.ok ? GREEN : DANGER} fontSize={11} h={26} w={80} />
          </motion.g>
        ))}
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: logic & truthiness ---------- */

function StepLogic({ labels: L }: { labels: PyOperatorsLabels }) {
  /* gate board: and / or / not */
  const gates = [
    { x: 260, y: 230, op: "and", a: "True", b: "False", res: "False", c: CYAN },
    { x: 620, y: 230, op: "or", a: "True", b: "False", res: "True", c: GREEN },
    { x: 440, y: 390, op: "not", a: "True", b: "", res: "False", c: AMBER },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {gates.map((g, i) => (
        <motion.g key={g.op} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.25, ...EASE }}>
          {/* gate glyph */}
          <path
            d={`M ${g.x - 90} ${g.y - 34} L ${g.x - 40} ${g.y - 34} Q ${g.x + 34} ${g.y - 34} ${g.x + 34} ${g.y} Q ${g.x + 34} ${g.y + 34} ${g.x - 40} ${g.y + 34} L ${g.x - 90} ${g.y + 34} Z`}
            fill="var(--card)"
            stroke={g.c}
            strokeWidth={2.2}
          />
          <text x={g.x - 26} y={g.y + 1} className="svg-lbl" fontSize={15} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={g.c}>
            {g.op}
          </text>
          {/* inputs */}
          <Chip x={g.x - 140} y={g.y - 20} label={g.a} color={g.a === "True" ? GREEN : DANGER} fontSize={10.5} h={24} w={76} />
          {g.b ? <Chip x={g.x - 140} y={g.y + 20} label={g.b} color={g.b === "True" ? GREEN : DANGER} fontSize={10.5} h={24} w={76} /> : null}
          <line x1={g.x - 102} y1={g.y - 20} x2={g.x - 90} y2={g.y - 10} stroke="var(--ink-3)" strokeWidth={1.4} />
          {g.b ? <line x1={g.x - 102} y1={g.y + 20} x2={g.x - 90} y2={g.y + 10} stroke="var(--ink-3)" strokeWidth={1.4} /> : null}
          {/* output */}
          <line x1={g.x + 34} y1={g.y} x2={g.x + 66} y2={g.y} stroke={g.c} strokeWidth={2} />
          <Chip x={g.x + 112} y={g.y} label={g.res} color={g.res === "True" ? GREEN : DANGER} fontSize={11} h={26} w={84} />
        </motion.g>
      ))}

      {/* the truthiness note */}
      <Note x={660} y={330} w={200} title="and · or · not" lines={["True · False", "0 · \"\" · [] → False"]} color={VIOLET} />
    </motion.g>
  );
}

/* ---------- Step 5: parentheses settle it ---------- */

function StepParens({ labels: L }: { labels: PyOperatorsLabels }) {
  /* two evaluation trees side by side */
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* left tree: 2 + 3 * 4 → 14 (mult first) */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={130} y={170} width={330} height={300} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={295} y={196} size={13} weight={700} fill="var(--stage-ink)">
          2 + 3 * 4
        </Lbl>
        {/* tree: + root, 2 left, * right (3,4) */}
        <g stroke="var(--ink-3)" strokeWidth={1.4}>
          <line x1={295} y1={240} x2={220} y2={300} />
          <line x1={295} y1={240} x2={360} y2={300} />
          <line x1={360} y1={300} x2={322} y2={356} />
          <line x1={360} y1={300} x2={398} y2={356} />
        </g>
        <Chip x={295} y={228} label="+" color={AMBER} fontSize={13} h={26} w={44} />
        <Chip x={220} y={312} label="2" color={CYAN} fontSize={12} h={24} w={44} />
        <Chip x={360} y={292} label="*" color={VIOLET} fontSize={12} h={24} w={44} />
        <Chip x={322} y={368} label="3" color={CYAN} fontSize={12} h={24} w={44} />
        <Chip x={398} y={368} label="4" color={CYAN} fontSize={12} h={24} w={44} />
        {/* evaluation chips */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
          <rect x={172} y={406} width={90} height={30} rx={8} fill="var(--panel)" />
          <text x={217} y={421} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
            3*4=12
          </text>
          <rect x={272} y={406} width={100} height={30} rx={8} fill="var(--panel)" />
          <text x={322} y={421} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
            2+12=14
          </text>
        </motion.g>
        <Chip x={295} y={456} label="14" color={AMBER} fontSize={15} h={32} w={70} />
      </motion.g>

      {/* right tree: (2 + 3) * 4 → 20 */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={500} y={170} width={330} height={300} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={665} y={196} size={13} weight={700} fill="var(--stage-ink)">
          (2 + 3) * 4
        </Lbl>
        {/* tree: * root, + left (2,3), 4 right */}
        <g stroke="var(--ink-3)" strokeWidth={1.4}>
          <line x1={665} y1={240} x2={580} y2={300} />
          <line x1={665} y1={240} x2={740} y2={312} />
          <line x1={580} y1={300} x2={542} y2={356} />
          <line x1={580} y1={300} x2={618} y2={356} />
        </g>
        <Chip x={665} y={228} label="*" color={VIOLET} fontSize={13} h={26} w={44} />
        <Chip x={580} y={292} label="+" color={AMBER} fontSize={12} h={24} w={44} />
        <Chip x={740} y={312} label="4" color={CYAN} fontSize={12} h={24} w={44} />
        <Chip x={542} y={368} label="2" color={CYAN} fontSize={12} h={24} w={44} />
        <Chip x={618} y={368} label="3" color={CYAN} fontSize={12} h={24} w={44} />
        {/* the parentheses bubble */}
        <motion.ellipse cx={580} cy={292} rx={56} ry={38} fill="none" stroke={GREEN} strokeWidth={1.6} strokeDasharray="4 4" initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 1.0, duration: 0.5 }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.5 }}>
          <rect x={542} y={406} width={100} height={30} rx={8} fill="var(--panel)" />
          <text x={592} y={421} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill={AMBER}>
            2+3=5
          </text>
          <rect x={652} y={406} width={100} height={30} rx={8} fill="var(--panel)" />
          <text x={702} y={421} className="svg-lbl" fontSize={12} textAnchor="middle" dominantBaseline="middle" fill={VIOLET}>
            5*4=20
          </text>
        </motion.g>
        <Chip x={665} y={456} label="20" color={GREEN} fontSize={15} h={32} w={70} />
      </motion.g>

      <Lbl x={295} y={494} size={11} fill="var(--ink-2)">
        {L.precedence}
      </Lbl>
      <Lbl x={665} y={494} size={11} fill={GREEN}>
        {L.parenthesesWin}
      </Lbl>
    </motion.g>
  );
}
