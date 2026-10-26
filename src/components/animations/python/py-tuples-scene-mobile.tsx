"use client";

/* ============================================================
   Py-tuples scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject. Authored AT the phone
   width (viewBox 390×680): title, a ≤3-line hint lane, the
   step's geometry in y 110..430, a readout card at y 446..636.
   Nothing under 16 u (≈ 13.5 px @360 — the ≥12 px law at BOTH
   widths). Same truth, zero copied data (TEAM §12): the desktop
   steps re-stacked; the SAME typed labels (PyTuplesLabels) plus
   the texts module's Arabic city literals (T1..T7) ride through
   — Arabic-bearing code rows stay inside data-dw-code LTR
   islands (Q3.5); code rows space tokens at ≈ 0.52 × fontSize ×
   glyphs (≥ 10 u clearance). One importer: py-tuples-scene.tsx
   (the SSR-safe useNarrowViewport(640) D4l flip).
   ============================================================ */
import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Cross, Aura } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyTuplesLabels } from "./py-tuples-labels";
import { PY_TUPLES_SCENE_T1, PY_TUPLES_SCENE_T2, PY_TUPLES_SCENE_T3, PY_TUPLES_SCENE_T4, PY_TUPLES_SCENE_T5, PY_TUPLES_SCENE_T6, PY_TUPLES_SCENE_T7 } from "./py-tuples-scene-texts";
import { TupleColumn, WaxSeal, TupleCell, Fade, Flight, Stamp, SwapValue, arrowHead } from "./py-tuples-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";

const ACC = "var(--mod-python)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";
const STAGE = "var(--stage-ink)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const q2 = (v: number) => Math.round(v * 100) / 100;

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  const ys = lines.length >= 3 ? [54, 76, 98] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* a code row band: full width, LTR island under data-dw-code (Q3.5) */
function MCode({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.3 }}>
      <rect x={16} y={118} width={358} height={48} rx={10} fill="var(--panel)" />
      <g data-dw-code="true">{children}</g>
    </motion.g>
  );
}

/* glowing value dot, origin-centered (rides flights) */
function MDot({ label, color }: { label: string; color: string }) {
  return (
    <g>
      <circle r={16} fill="var(--card)" stroke={color} strokeWidth={2.2} className="dw-glow-python" />
      <Lbl x={0} y={0.5} size={16} weight={700} fill={STAGE}>{label}</Lbl>
    </g>
  );
}

/* one unpacking slot: name tag + empty value bay (the copy stamps in later) */
function MSlot({ x, y, name }: { x: number; y: number; name: string }) {
  return (
    <g>
      <rect x={x - 30} y={y - 24} width={60} height={48} rx={9} fill="var(--card)" stroke={VIOLET} strokeWidth={1.7} />
      <Lbl x={x} y={y - 10} size={16} weight={700} fill={VIOLET}>{name}</Lbl>
    </g>
  );
}

/* horizontal tuple strip whose walls HUG the cells (the kit's right wall
   rides +w past the last cell — unaffordable at 390 u) */
function MStrip({ x, y, items, w = 76, gap = 8, h = 52, glazed = false, color = ACC }: {
  x: number; y: number; items: string[]; w?: number; gap?: number; h?: number; glazed?: boolean; color?: string;
}) {
  const total = items.length * w + (items.length - 1) * gap;
  const lx = x - total / 2;
  const rx = lx + total;
  return (
    <g>
      <path d={`M ${lx - 8} ${y - h / 2 - 12} C ${lx - 22} ${y - h / 2 + 4} ${lx - 22} ${y + h / 2 - 4} ${lx - 8} ${y + h / 2 + 12}`} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      <path d={`M ${rx + 8} ${y - h / 2 - 12} C ${rx + 22} ${y - h / 2 + 4} ${rx + 22} ${y + h / 2 - 4} ${rx + 8} ${y + h / 2 + 12}`} fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      {items.map((it, i) => (
        <g key={i}>
          <rect x={lx + i * (w + gap)} y={y - h / 2} width={w} height={h} rx={8} fill="var(--card)" stroke={color} strokeWidth={1.8} />
          {glazed ? <line x1={lx + i * (w + gap) + 5} y1={y - h / 2 + 7} x2={lx + i * (w + gap) + w - 9} y2={y - h / 2 + 7} stroke={CYAN} strokeWidth={1.5} opacity={0.6} /> : null}
          <Lbl x={lx + i * (w + gap) + w / 2} y={y + 0.5} size={16} weight={700} fill={STAGE}>{it}</Lbl>
        </g>
      ))}
    </g>
  );
}

export function PyTuplesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyTuplesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-10 · TUPLES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepFreeze labels={L} /> : null}
      {step === 1 ? <StepRead labels={L} /> : null}
      {step === 2 ? <StepPack labels={L} /> : null}
      {step === 3 ? <StepSwap labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepKey labels={L} /> : null}
    </Scene>
  );
}

/* ---------- step 1: the tuple freezes ---------- */
function StepFreeze({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s1Hint} />
      <MCode>
        <Lbl x={195} y={146} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan><tspan fill={INK2}> = (</tspan><tspan fill={CYAN} fontWeight={600}>10, 20, 30</tspan><tspan fill={INK2}>)</tspan></Lbl>
      </MCode>
      {/* the seal band wraps the row (draws itself); clasp + wax seal shut it */}
      <motion.rect x={44} y={198} width={302} height={88} rx={14} fill="var(--card)" stroke={CYAN} strokeWidth={2.6}
        initial={{ pathLength: 0, fillOpacity: 0 }} animate={{ pathLength: 1, fillOpacity: 1 }}
        transition={{ pathLength: { delay: 0.35, duration: 0.7, ease: "linear" }, fillOpacity: { delay: 0.6, duration: 0.4 } }} />
      {["10", "20", "30"].map((v, i) => (
        <Fade key={v} delay={0.25 + i * 0.25} dy={14}>
          <TupleCell x={111 + i * 84} y={240} value={v} w={76} h={52} size={16} />
        </Fade>
      ))}
      <Fade delay={1.2}><rect x={322} y={184} width={26} height={28} rx={6} fill="var(--panel)" stroke={CYAN} strokeWidth={1.6} /></Fade>
      <Stamp x={335} y={198} delay={1.35} from={1.6}><WaxSeal x={335} y={198} r={13} color={AMBER} /></Stamp>
      <Stamp x={335} y={198} delay={1.55}><Check x={335} y={198} size={16} color={GREEN} /></Stamp>
      {/* the mutation attempt — the chip BOUNCES off the sealed band */}
      <Flight xs={[225, 225, 237, 231]} ys={[396, 302, 316, 310]} times={[0, 0.42, 0.68, 1]} delay={1.9} dur={1.15} hold>
        <Chip x={0} y={0} label="t[0] = 99" color={DANGER} fontSize={16} h={28} />
      </Flight>
      <Stamp x={195} y={336} delay={2.55}><Cross x={195} y={336} size={16} color={DANGER} /></Stamp>
      <Fade delay={2.75}><Lbl x={262} y={336} size={16} weight={700} fill={DANGER}>{L.mutationRejected}</Lbl></Fade>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={CYAN}>{L.iceLock}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan><tspan fill={INK2}> = (</tspan><tspan fill={CYAN} fontWeight={600}>10, 20, 30</tspan><tspan fill={INK2}>)</tspan></Lbl></g>
        <Lbl x={195} y={566} size={16} weight={700} fill={GREEN}>{L.frozen} ✓</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 2: read by index — writes are rejected ---------- */
function StepRead({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s2Hint} />
      {/* the read: t[0] → (tokens spaced at ≈ 0.52 × 16 × glyphs) */}
      <MCode>
        <Lbl x={133} y={146} size={16} weight={700} fill={VIOLET}>t</Lbl>
        <Lbl x={161} y={146} size={16} weight={600} fill={CYAN}>[0]</Lbl>
        <Lbl x={205} y={146} size={16} fill="var(--ink-3)">→</Lbl>
        <Stamp x={241} y={146} delay={1.35} from={1.4}><Lbl x={241} y={146} size={16} weight={800} fill={GREEN}>10</Lbl></Stamp>
      </MCode>
      {/* the frozen strip + index rail — the group SHAKES on the write attempt */}
      <Fade delay={0.3} dy={12}>
        <motion.g animate={{ x: [0, -3, 3, -3, 3, 0] }}
          transition={{ delay: 2.05, duration: 0.66, times: [0, 0.18, 0.36, 0.54, 0.72, 1], ease: "linear" }}>
          <MStrip x={195} y={310} items={["10", "20", "30"]} glazed />
          {["0", "1", "2"].map((n, i) => (
            <Stamp key={n} x={111 + i * 84} y={364} delay={0.55 + i * 0.25}><Lbl x={111 + i * 84} y={364} size={16} weight={700} fill={CYAN}>{n}</Lbl></Stamp>
          ))}
        </motion.g>
      </Fade>
      {/* the read arrow draws down into cell 0; the cell flashes green */}
      <motion.path d="M 155 172 C 150 220 118 240 113 278" fill="none" stroke={GREEN} strokeWidth={2}
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.75, duration: 0.5, ease: "linear" }} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.15 }}>{arrowHead(113, 281, 98, GREEN)}</motion.g>
      <motion.rect x={73} y={284} width={76} height={52} rx={8} fill="none" stroke={GREEN} strokeWidth={2.4}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 1.3, duration: 0.9, times: [0, 0.25, 0.45, 0.75, 1] }} />
      {/* the write attempt: danger row (narrow, right) — shock ring + Cross */}
      <Fade delay={1.9} dy={12}>
        <rect x={214} y={176} width={160} height={48} rx={10} fill="var(--panel)" stroke={DANGER} strokeWidth={1.4} />
        <g data-dw-code="true">
          <Lbl x={256} y={204} size={16} weight={700} fill={VIOLET}>t</Lbl>
          <Lbl x={284} y={204} size={16} weight={600} fill={CYAN}>[0]</Lbl>
          <Lbl x={316} y={204} size={16} fill={INK2}>=</Lbl>
          <Lbl x={344} y={204} size={16} weight={800} fill={DANGER}>99</Lbl>
        </g>
      </Fade>
      <motion.circle cx={111} cy={310} r={20} fill="none" stroke={DANGER} strokeWidth={2}
        initial={{ opacity: 0.7, r: 20 }} animate={{ opacity: 0, r: 48 }} transition={{ delay: 2.15, duration: 0.6, ease: "linear" }} />
      <Stamp x={111} y={266} delay={2.4}><Cross x={111} y={266} size={17} color={DANGER} /></Stamp>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.readByIndex}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan><tspan fill={CYAN} fontWeight={600}>[0]</tspan><tspan fill="var(--ink-3)"> → </tspan><tspan fill={GREEN} fontWeight={800}>10</tspan></Lbl></g>
        <g data-dw-code="true"><Lbl x={195} y={554} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>t</tspan><tspan fill={CYAN} fontWeight={600}>[0]</tspan><tspan fill={INK2}> = </tspan><tspan fill={DANGER} fontWeight={800}>99</tspan><tspan fill={DANGER}> → {L.mutationRejected}</tspan></Lbl></g>
        <Lbl x={195} y={592} size={16} fill={INK2}>{L.staysUnchanged}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 3: packing and unpacking ---------- */
const PACK = [{ y: 200, val: "10", name: "x" }, { y: 252, val: "20", name: "y" }, { y: 304, val: "30", name: "z" }];

function StepPack({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* both directions labeled */}
      <Fade delay={0.5} dy={-8}><Chip x={85} y={132} label={L.packing} color={AMBER} fontSize={16} h={28} /></Fade>
      <Fade delay={2.25} dy={-8}><Chip x={295} y={132} label={L.unpacking} color={GREEN} fontSize={16} h={28} /></Fade>
      {/* the packed tuple glows once all three values land */}
      <Fade delay={2.15}><Aura x={150} y={252} r={78} color={ACC} pulse={false} /></Fade>
      {/* the tuple column: parenthesis walls + empty cells */}
      <Fade delay={0.35}><TupleColumn x={150} ys={PACK.map((r) => r.y)} w={96} h={44} /></Fade>
      {/* packing: the values slide ONTO the cells (the chip names the direction) */}
      {PACK.map((r, i) => (
        <Flight key={`dot-${r.y}`} xs={[40, 150]} ys={[r.y, r.y]} times={[0, 1]} delay={1.1 + i * 0.25} dur={0.75}><MDot label={r.val} color={CYAN} /></Flight>
      ))}
      {PACK.map((r, i) => (
        <Stamp key={`val-${r.y}`} x={150} y={r.y + 0.5} delay={1.85 + i * 0.25} from={1.5}><Lbl x={150} y={r.y + 0.5} size={16} weight={700} fill={STAGE}>{r.val}</Lbl></Stamp>
      ))}
      {/* unpacking: the arrows REVERSE — names pull value copies off */}
      <Fade delay={2.3}>
        {PACK.map((r, i) => (
          <g key={r.y}>
            <motion.path d={`M 254 ${r.y} L 284 ${r.y}`} fill="none" stroke={GREEN} strokeWidth={1.8}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.4 + i * 0.15, duration: 0.3, ease: "linear" }} />
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.62 + i * 0.15, duration: 0.12 }}>
              {arrowHead(288, r.y, 0, GREEN)}
            </motion.g>
          </g>
        ))}
      </Fade>
      {PACK.map((r, i) => (
        <Fade key={`slot-${r.y}`} delay={2.3 + i * 0.12} dy={12}><MSlot x={336} y={r.y} name={r.name} /></Fade>
      ))}
      {PACK.map((r, i) => (
        <Flight key={`pull-${r.y}`} xs={[150, 336]} ys={[r.y, r.y]} times={[0, 1]} delay={2.8 + i * 0.15} dur={0.6}><MDot label={r.val} color={GREEN} /></Flight>
      ))}
      {PACK.map((r, i) => (
        <Stamp key={`sv-${r.y}`} x={336} y={r.y + 14} delay={3.4 + i * 0.15} from={1.5}><Lbl x={336} y={r.y + 14} size={16} weight={800} fill={STAGE}>{r.val}</Lbl></Stamp>
      ))}
      {/* the two one-line truths + verdict */}
      <Fade delay={2.05}><g data-dw-code="true">
        <Lbl x={100} y={384} size={16} fill={INK2}><tspan fill={VIOLET}>point</tspan><tspan> = </tspan><tspan fill={CYAN}>10, 20, 30</tspan></Lbl>
      </g></Fade>
      <Fade delay={3.45}><g data-dw-code="true">
        <Lbl x={295} y={384} size={16} fill={INK2}><tspan fill={VIOLET}>x, y, z</tspan><tspan> = </tspan><tspan fill={CYAN}>point</tspan></Lbl>
      </g></Fade>
      <Stamp x={195} y={384} delay={3.85}><Check x={195} y={384} size={17} color={GREEN} /></Stamp>
      <MCard>
        <g data-dw-code="true">
          <Lbl x={36} y={478} size={16} anchor="start" fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>point</tspan><tspan fill={INK2}> = (</tspan><tspan fill={CYAN} fontWeight={600}>10, 20, 30</tspan><tspan fill={INK2}>)</tspan></Lbl>
        </g>
        <Lbl x={36} y={516} size={16} weight={700} anchor="start" fill={AMBER}>{L.packing}</Lbl>
        <g data-dw-code="true">
          <Lbl x={36} y={554} size={16} anchor="start" fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>x, y, z</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={600}>point</tspan></Lbl>
        </g>
        <Lbl x={36} y={592} size={16} weight={700} anchor="start" fill={GREEN}>{L.unpacking}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: the one-line swap (stepT-driven crossing) ---------- */
function StepSwap({ labels: L, stepT }: { labels: PyTuplesLabels; stepT: number }) {
  const u = clamp01(stepT);
  const draw = clamp01(u * 1.1);
  const dotOp = Math.min(clamp01((u - 0.05) * 14), clamp01((0.96 - u) * 14));
  /* the X-crossing: both dots airborne on one beat, paths mirrored */
  const x5 = q2(110 + 170 * u);
  const y5 = q2(242 - 30 * Math.sin(Math.PI * u));
  const x9 = q2(280 - 170 * u);
  const y9 = q2(242 + 30 * Math.sin(Math.PI * u));
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the one line */}
      <MCode>
        <Lbl x={195} y={146} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>a</tspan><tspan fill={INK2}>, </tspan><tspan fill={CYAN} fontWeight={700}>b</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>b</tspan><tspan fill={INK2}>, </tspan><tspan fill={VIOLET} fontWeight={700}>a</tspan></Lbl>
      </MCode>
      {/* the two slots (tags never move — only the values trade) */}
      <Fade delay={0.35} dy={14}>
        <rect x={45} y={206} width={130} height={72} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        <rect x={75} y={170} width={70} height={28} rx={8} fill="var(--panel)" stroke={CYAN} strokeWidth={1.4} />
        <Lbl x={110} y={184} size={16} weight={700} fill={CYAN}>a</Lbl>
      </Fade>
      <Fade delay={0.6} dy={14}>
        <rect x={215} y={206} width={130} height={72} rx={10} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <rect x={245} y={170} width={70} height={28} rx={8} fill="var(--panel)" stroke={AMBER} strokeWidth={1.4} />
        <Lbl x={280} y={184} size={16} weight={700} fill={AMBER}>b</Lbl>
      </Fade>
      {/* the swap arrows draw as the dots fly (pathLength on stepT) */}
      <motion.path d="M 110 206 C 150 170 240 170 280 206" fill="none" stroke={VIOLET} strokeWidth={2.2} pathLength={draw} opacity={draw > 0 ? 1 : 0} />
      <g opacity={clamp01((draw - 0.9) / 0.1)}>{arrowHead(280, 206, 49, VIOLET)}</g>
      <motion.path d="M 280 278 C 240 314 150 314 110 278" fill="none" stroke={VIOLET} strokeWidth={2.2} pathLength={draw} opacity={draw > 0 ? 1 : 0} />
      <g opacity={clamp01((draw - 0.9) / 0.1)}>{arrowHead(110, 278, 229, VIOLET)}</g>
      {/* two dots launch together and CROSS mid-air (X, one beat) */}
      <g opacity={dotOp} transform={`translate(${x5} ${y5})`}><MDot label="5" color={CYAN} /></g>
      <g opacity={dotOp} transform={`translate(${x9} ${y9})`}><MDot label="9" color={AMBER} /></g>
      {/* the boxes trade values (deterministic stepT gate) */}
      <SwapValue x={110} y={246} u={u} out="5" outColor={CYAN} inc="9" inColor={AMBER} size={18} />
      <SwapValue x={280} y={246} u={u} out="9" outColor={AMBER} inc="5" inColor={CYAN} size={18} />
      {u >= 0.97 ? (
        <motion.g key="verdict" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: CURVE.standard }} style={{ transformOrigin: "195px 242px" }}>
          <Check x={195} y={242} size={17} color={GREEN} />
        </motion.g>
      ) : null}
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.swapChip}</Lbl>
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>a, b</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>b, a</tspan></Lbl></g>
        <g data-dw-code="true"><Lbl x={195} y={554} size={16} fill={STAGE}><tspan fill={VIOLET} fontWeight={700}>a</tspan><tspan fill={INK2}> → </tspan><tspan fill={AMBER} fontWeight={800}>9</tspan><tspan fill="var(--ink-3)"> · </tspan><tspan fill={CYAN} fontWeight={700}>b</tspan><tspan fill={INK2}> → </tspan><tspan fill={VIOLET} fontWeight={800}>5</tspan></Lbl></g>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: a tuple as dict key ---------- */
function StepKey({ labels: L }: { labels: PyTuplesLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* the dict literal — Arabic city keys stay isolated LTR islands (Q3.5) */}
      <MCode>
        <Lbl x={195} y={146} size={16} fill={STAGE}>
          <tspan fill={VIOLET}>distances</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={CYAN}>(</tspan>
          <CodeTspan text={PY_TUPLES_SCENE_T1} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T2} fill={GREEN} />
          <tspan fill={CYAN}>)</tspan><tspan fill={INK2}>: </tspan><tspan fill={CYAN}>79</tspan><tspan fill={INK2}>{"}"}</tspan>
        </Lbl>
      </MCode>
      {/* the hash gate + the wax stamp that fires as the tuple crosses */}
      <Fade delay={0.5}>
        <rect x={150} y={196} width={90} height={56} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
        <Lbl x={195} y={228} size={16} weight={800} fill={AMBER}>hash()</Lbl>
      </Fade>
      <motion.rect x={150} y={196} width={90} height={56} rx={12} fill="none" stroke={AMBER} strokeWidth={3}
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ delay: 1.5, duration: 0.55, times: [0, 0.2, 0.45, 0.75, 1] }} />
      <Stamp x={195} y={196} delay={1.6} from={1.6}><WaxSeal x={195} y={196} r={13} color={AMBER} /></Stamp>
      {/* the tuple chip flies through the gate and docks into the drawer */}
      {/* D14-py vt fix: NO hold — the strip fades over its last 15 % so the
          docked pill (Stamp 2.5 s) takes over as a discrete swap; holding
          painted the strip under the pill forever (stable 0.85–0.95 overlap). */}
      <Flight xs={[100, 195, 240, 288]} ys={[224, 224, 262, 306]} times={[0, 0.45, 0.7, 1]} delay={0.9} dur={1.6}>
        <MStrip x={0} y={0} items={PY_TUPLES_SCENE_T3} w={60} gap={6} h={44} />
      </Flight>
      <Fade delay={0.4}><Lbl x={95} y={258} size={16} weight={700} fill={GREEN}>{L.frozen} ✓</Lbl></Fade>
      {/* the dict drawer receives the key */}
      <Fade delay={0.6} dx={24}><rect x={202} y={280} width={174} height={64} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2.2} /></Fade>
      <Stamp x={289} y={304} delay={2.5} from={1.4}><rect x={206} y={292} width={166} height={24} rx={8} fill={VIOLET} />
        <g data-dw-code="true"><Lbl x={289} y={304} size={16} weight={700} fill="var(--card)">(<CodeTspan text={PY_TUPLES_SCENE_T4} />, <CodeTspan text={PY_TUPLES_SCENE_T5} />)</Lbl></g>
      </Stamp>
      <Stamp x={289} y={332} delay={2.75} from={1.4}><Lbl x={289} y={332} size={18} weight={800} fill={GREEN}>79 km</Lbl></Stamp>
      <Stamp x={289} y={266} delay={2.95}><Check x={289} y={266} size={16} color={GREEN} /></Stamp>
      {/* the list chip tries the gate — REJECTED (Cross + bounce) */}
      <Flight xs={[60, 118, 118, 96, 60]} ys={[300, 272, 272, 296, 330]} times={[0, 0.3, 0.5, 0.72, 1]} delay={2.85} dur={1.15} hold>
        <Chip x={0} y={0} label="list" color={DANGER} fontSize={16} h={28} />
      </Flight>
      <Stamp x={118} y={242} delay={3.6}><Cross x={118} y={242} size={17} color={DANGER} /></Stamp>
      <Fade delay={3.8}><Lbl x={60} y={368} size={16} weight={700} fill={DANGER}>unhashable</Lbl></Fade>
      <MCard>
        <Lbl x={36} y={478} size={16} weight={700} anchor="start" fill={GREEN}>{L.dictKeyChip}</Lbl>
        <Check x={330} y={511} size={16} color={GREEN} />
        <Lbl x={36} y={516} size={16} weight={700} anchor="start" fill={GREEN}>{L.hashable}</Lbl>
        <g data-dw-code="true">
          <Lbl x={36} y={554} size={16} anchor="start" fill={STAGE}>
            <tspan fill={VIOLET}>distances</tspan><tspan fill={INK2}>{" = {"}</tspan><tspan fill={DANGER}>[</tspan>
            <CodeTspan text={PY_TUPLES_SCENE_T6} fill={GREEN} />, <CodeTspan text={PY_TUPLES_SCENE_T7} fill={GREEN} />
            <tspan fill={DANGER}>]</tspan><tspan fill={INK2}>: …{"}"}</tspan>
          </Lbl>
        </g>
        <Lbl x={36} y={592} size={16} weight={700} anchor="start" fill={DANGER}>unhashable</Lbl>
        <Cross x={330} y={587} size={16} color={DANGER} />
      </MCard>
    </motion.g>
  );
}
