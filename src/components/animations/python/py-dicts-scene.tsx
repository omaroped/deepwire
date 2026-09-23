"use client";

/* ============================================================
   M68 — py-dicts guided scene (960×540)
   1. a label on every drawer — the labeled cabinet
   2. the direct jump — user["city"] leaps to its drawer (vs list scan)
   3. fetching without crashing — .get() with a fallback
   4. pairs in insertion order — the queue stamp on each pair
   5. a dict born in one line — the comprehension cabinet
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Check, Cross, useMeasuredTextWidth } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PyDictsLabels } from "./py-dicts-labels";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* a labeled drawer */
function Drawer({ x, y, k, v, hot, w = 250 }: { x: number; y: number; k: string; v: string; hot?: boolean; w?: number }) {
  /* Q3.6 — key plate MEASURED (no char-count guess) */
  const [measured, measureEl] = useMeasuredTextWidth(k, 11.5, 700, true);
  const plateW = measured != null ? Math.max(60, measured + 22) : 60;
  return (
    <g>
      <rect x={x} y={y} width={w} height={58} rx={10} fill={hot ? ACC : "var(--card)"} opacity={hot ? 0.14 : 1} />
      <rect x={x} y={y} width={w} height={58} rx={10} fill="none" stroke={hot ? ACC : "var(--ink-3)"} strokeWidth={hot ? 2.4 : 1.8} />
      {/* the key label plate above the value */}
      <rect x={x + 14} y={y - 14} width={plateW} height={28} rx={8} fill={VIOLET} />
      <Lbl x={x + 14 + plateW / 2} y={y + 0.5} size={11.5} weight={700} anchor="middle" fill="var(--card)">
        {k}
      </Lbl>
      {measureEl}
      <text x={x + w / 2 + 10} y={y + 34} className="svg-lbl" fontSize={14} fontWeight={600} textAnchor="middle" dominantBaseline="middle" fill={hot ? ACC : "var(--ink-2)"} data-dw-code="true">
        {v}
      </text>
      {/* the drawer handle */}
      <line x1={x + w - 26} y1={y + 29} x2={x + w - 10} y2={y + 29} stroke="var(--ink-3)" strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
}

export function PyDictsScene({ step, labels }: GuidedSceneProps) {
  const L = labels as unknown as PyDictsLabels;
  return (
    <Scene title={L.title} dwg="DWG PY-08 · DICTS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepCabinet labels={L} /> : null}
      {step === 1 ? <StepJump labels={L} /> : null}
      {step === 2 ? <StepGet labels={L} /> : null}
      {step === 3 ? <StepOrder labels={L} /> : null}
      {step === 4 ? <StepComprehension labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: a label on every drawer ---------- */

function StepCabinet({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s1Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={250} y={146} width={460} height={46} rx={10} fill="var(--panel)" />
        <text x={276} y={170} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>user</tspan>
          <tspan fill="var(--ink-2)"> = {`{`}</tspan>
          <tspan fill={GREEN}>&quot;الاسم&quot;</tspan>
          <tspan fill="var(--ink-2)">: </tspan>
          <tspan fill={CYAN}>&quot;سارة&quot;</tspan>
          <tspan fill="var(--ink-2)">, …{`}`}</tspan>
        </text>
      </motion.g>

      {/* the cabinet */}
      {[
        { y: 250, k: "الاسم", v: '"سارة"' },
        { y: 330, k: "المدينة", v: '"الرياض"' },
        { y: 410, k: "العمر", v: "27" },
      ].map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.25, ...EASE }}>
          <Drawer x={330} y={d.y} k={d.k} v={d.v} hot={i === 0} />
        </motion.g>
      ))}

      <Chip x={790} y={280} label={L.pairs} color={VIOLET} fontSize={11} h={26} w={160} />
      <Lbl x={790} y={316} size={10.5} fill="var(--ink-2)">
        {L.key} → {L.value}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: the direct jump ---------- */

function StepJump({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s2Hint}
      </Lbl>

      {/* the request */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={300} y={150} width={360} height={46} rx={10} fill="var(--panel)" />
        <text x={326} y={174} className="svg-lbl" fontSize={13.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>user</tspan>
          <tspan fill={CYAN}>[&quot;المدينة&quot;]</tspan>
        </text>
      </motion.g>

      {/* the cabinet — only "المدينة" highlighted */}
      {[
        { y: 250, k: "الاسم", v: '"سارة"', hot: false },
        { y: 330, k: "المدينة", v: '"الرياض"', hot: true },
        { y: 410, k: "العمر", v: "27", hot: false },
      ].map((d, i) => (
        <motion.g key={d.k} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.2, ...EASE }}>
          <Drawer x={420} y={d.y} k={d.k} v={d.v} hot={d.hot} w={240} />
        </motion.g>
      ))}

      {/* the direct jump arc (green) vs the linear scan ghost (struck) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.5 }}>
        <path d="M 390 173 C 300 200 300 300 408 336" fill="none" stroke={GREEN} strokeWidth={2.6} />
        <path d="M 420 340 L 402 336 L 412 322 Z" fill={GREEN} />
        <Lbl x={296} y={256} size={10.5} fill={GREEN}>
          {L.hashJump}
        </Lbl>
      </motion.g>

      {/* the contrast: a linear scan that isn't needed */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, ...EASE }}>
        <Note x={690} y={210} w={210} title={L.directJump} lines={["list: scan n items", "dict: 1 jump — O(1)"]} color={GREEN} />
        <Check x={795} y={330} size={19} color={GREEN} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: fetching without crashing ---------- */

function StepGet({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s3Hint}
      </Lbl>

      {/* two attempts side by side */}
      {/* the risky [] access — KeyError */}
      <motion.g initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={120} y={180} width={380} height={240} rx={14} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <rect x={140} y={210} width={340} height={44} rx={9} fill="var(--panel)" />
        <text x={290} y={233} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>user</tspan>
          <tspan fill={CYAN}>[&quot;الهاتف&quot;]</tspan>
        </text>
        <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, duration: 0.25 }} style={{ transformOrigin: "290px 320px" }}>
          <Cross x={290} y={320} size={24} />
          <text x={290} y={364} className="svg-lbl" fontSize={13} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={DANGER}>
            KeyError
          </text>
        </motion.g>
        <Lbl x={290} y={400} size={10.5} fill={DANGER}>
          ✗ crash
        </Lbl>
      </motion.g>

      {/* the safe .get() — fallback */}
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, ...EASE }}>
        <rect x={540} y={180} width={380} height={240} rx={14} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <rect x={560} y={210} width={340} height={44} rx={9} fill="var(--panel)" />
        <text x={730} y={233} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>user</tspan>
          <tspan fill={CYAN}>.get(</tspan>
          <tspan fill={GREEN}>&quot;الهاتف&quot;</tspan>
          <tspan fill={CYAN}>, </tspan>
          <tspan fill={GREEN}>&quot;—&quot;</tspan>
          <tspan fill={CYAN}>)</tspan>
        </text>
        <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, duration: 0.3 }} style={{ transformOrigin: "730px 320px" }}>
          <Check x={730} y={320} size={24} color={GREEN} />
          <text x={730} y={364} className="svg-lbl" fontSize={14} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={GREEN}>
            &quot;—&quot;
          </text>
        </motion.g>
        <Lbl x={730} y={400} size={10.5} fill={GREEN}>
          {L.getSafe} · {L.notFound}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: pairs in insertion order ---------- */

function StepOrder({ labels: L }: { labels: PyDictsLabels }) {
  /* three pairs, each stamped with its arrival number */
  const pairs = [
    { k: "الاسم", v: '"سارة"', n: 1 },
    { k: "المدينة", v: '"الرياض"', n: 2 },
    { k: "العمر", v: "27", n: 3 },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s4Hint}
      </Lbl>

      {/* the code: insertion order visible in the literal */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={220} y={146} width={520} height={46} rx={10} fill="var(--panel)" />
        <text x={246} y={170} className="svg-lbl" fontSize={12.5} dominantBaseline="middle" fill="var(--stage-ink)" data-dw-code="true">
          <tspan fill={VIOLET}>user</tspan>
          <tspan fill="var(--ink-2)"> = {`{`} </tspan>
          <tspan fill={GREEN}>&quot;الاسم&quot;</tspan>
          <tspan fill="var(--ink-2)">: …, </tspan>
          <tspan fill={GREEN}>&quot;المدينة&quot;</tspan>
          <tspan fill="var(--ink-2)">: …, </tspan>
          <tspan fill={GREEN}>&quot;العمر&quot;</tspan>
          <tspan fill="var(--ink-2)">: … {`}`}</tspan>
        </text>
      </motion.g>

      {/* the ordered cabinet with arrival stamps */}
      {pairs.map((p, i) => (
        <motion.g key={p.k} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.28, ...EASE }}>
          <Drawer x={350} y={230 + i * 84} k={p.k} v={p.v} w={260} />
          {/* the arrival stamp */}
          <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.85 + i * 0.28, duration: 0.3 }} style={{ transformOrigin: `${660}px ${259 + i * 84}px` }}>
            <circle cx={660} cy={259 + i * 84} r={15} fill={AMBER} opacity={0.85} />
            <text x={660} y={260 + i * 84} className="svg-lbl" fontSize={13} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill="var(--card)">
              {p.n}
            </text>
            <Lbl x={660} y={290 + i * 84} size={9} fill={AMBER}>
              arrived
            </Lbl>
          </motion.g>
        </motion.g>
      ))}

      <Chip x={480} y={496} label={L.insertionOrder} color={AMBER} fontSize={11.5} h={26} w={230} />
    </motion.g>
  );
}

/* ---------- Step 5: a dict born in one line ---------- */

function StepComprehension({ labels: L }: { labels: PyDictsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {L.s5Hint}
      </Lbl>

      {/* the code */}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <rect x={230} y={150} width={500} height={46} rx={10} fill="var(--panel)" />
        <text x={256} y={174} className="svg-lbl" fontSize={13} dominantBaseline="middle" fill="var(--stage-ink)">
          <tspan fill={VIOLET}>squares</tspan>
          <tspan fill="var(--ink-2)"> = {`{`}</tspan>
          <tspan fill={VIOLET}>n</tspan>
          <tspan fill="var(--ink-2)">: </tspan>
          <tspan fill={CYAN}>n**2</tspan>
          <tspan fill={AMBER}> for</tspan>
          <tspan fill={VIOLET}> n</tspan>
          <tspan fill={AMBER}> in</tspan>
          <tspan fill={CYAN}> (1, 2, 3)</tspan>
          <tspan fill="var(--ink-2)">{`}`}</tspan>
        </text>
      </motion.g>

      {/* source → machine → cabinet */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, ...EASE }}>
        {/* source beads */}
        {[1, 2, 3].map((n, i) => (
          <motion.g key={n} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + i * 0.2, ...EASE }}>
            <circle cx={210 + i * 56} cy={330} r={18} fill="var(--card)" stroke={CYAN} strokeWidth={1.8} />
            <text x={210 + i * 56} y={331} className="svg-lbl" fontSize={13} fontWeight={700} textAnchor="middle" dominantBaseline="middle" fill={CYAN}>
              {n}
            </text>
          </motion.g>
        ))}
        <path d="M 326 330 L 376 330" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" />
        {/* the machine */}
        <motion.g initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, ...EASE }} style={{ transformOrigin: "430px 330px" }}>
          <rect x={382} y={296} width={96} height={68} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.2} />
          <text x={430} y={322} className="svg-lbl" fontSize={12.5} fontWeight={800} textAnchor="middle" dominantBaseline="middle" fill={ACC}>
            n : n**2
          </text>
          <text x={430} y={344} className="svg-lbl" fontSize={9} textAnchor="middle" dominantBaseline="middle" fill="var(--ink-2)">
            for n in (1,2,3)
          </text>
        </motion.g>
        <path d="M 486 330 L 536 330" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 5" />
        {/* the born cabinet */}
        {[
          { y: 240, k: "1", v: "1" },
          { y: 320, k: "2", v: "4" },
          { y: 400, k: "3", v: "9" },
        ].map((d, i) => (
          <motion.g key={d.k} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5 + i * 0.25, ...EASE }}>
            <Drawer x={544} y={d.y} k={d.k} v={d.v} w={190} />
          </motion.g>
        ))}
      </motion.g>

      <Chip x={330} y={470} label={L.comprehension} color={ACC} fontSize={11} h={26} w={170} />
    </motion.g>
  );
}
