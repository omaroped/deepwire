"use client";

/* ============================================================
   Packets guided scene (960×540)
   The through-line: a picture is not one thing on the network.
   1. the image dissolves into packets (per-tile diagonal fragments via exact Liang–Barsky clipping — no guessing)
   2. anatomy under the magnifier — header fields + payload
   3. every packet picks its own path through the router cloud
      (routers at path waypoints; each packet travels its polyline with linear keyframes and parks by the server)
   4. arrival is scattered (queue = arrival order #4,#1,#3,#5,#2);
      sequence numbers shelve packets into slots in order
   5. loss → visible timeout silence → retransmit request →
      replacement on a fresh route → completion
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check, Cross } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { PacketsLabels } from "./packets-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MPacketsStage, MStepDissolve, MStepAnatomy, MStepPaths, MStepReorder, MStepLoss } from "./packets-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const ACC = "var(--mod-networking)";

/* ---------- exact Liang–Barsky clip of a segment to a rect ---------- */
function clipToRect(x1: number, y1: number, x2: number, y2: number, rx: number, ry: number, rw: number, rh: number): [number, number, number, number] | null {
  let t0 = 0;
  let t1 = 1;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const p = [-dx, dx, -dy, dy];
  const q = [x1 - rx, rx + rw - x1, y1 - ry, ry + rh - y1];
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) {
      if (q[i] < 0) return null;
    } else {
      const r = q[i] / p[i];
      if (p[i] < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
  }
  return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
}

/* the picture grid: 5 × 3 tiles assembled at (293,150), 70px */
const GRID = { cols: 5, rows: 3, size: 70, gap: 6, x: 293, y: 150 };
function tileRect(i: number, j: number) {
  return { x: GRID.x + i * (GRID.size + GRID.gap), y: GRID.y + j * (GRID.size + GRID.gap) };
}
/* the picture's diagonal stroke across the grid */
const DIAG = { x1: 310, y1: 372, x2: 655, y2: 162 };

/* scattered packet positions — explicit index law */
const SCATTER: Array<[number, number, number]> = [
  /* [x, y, rotationDeg] */
  [110, 138, -5], [280, 126, 3], [455, 148, -3], [625, 124, 5], [800, 142, -4],
  [128, 266, 4], [300, 280, -5], [470, 260, 3], [640, 284, -4], [810, 266, 5],
  [140, 390, -3], [310, 404, 4], [480, 386, -5], [650, 402, 3], [818, 388, -4],
];

export function PacketsScene({ step, labels }: GuidedSceneProps<PacketsLabels>) {
  const L = labels;
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MPacketsStage labels={L}>
        {step === 0 ? <MStepDissolve labels={L} /> : null}
        {step === 1 ? <MStepAnatomy labels={L} /> : null}
        {step === 2 ? <MStepPaths labels={L} /> : null}
        {step === 3 ? <MStepReorder labels={L} /> : null}
        {step === 4 ? <MStepLoss labels={L} /> : null}
      </MPacketsStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-05 · PACKETS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepDissolve labels={L} /> : null}
      {step === 1 ? <StepAnatomy labels={L} /> : null}
      {step === 2 ? <StepPaths labels={L} /> : null}
      {step === 3 ? <StepReorder labels={L} /> : null}
      {step === 4 ? <StepLoss labels={L} /> : null}
    </Scene>
  );
}

/* ---------- shared glyphs ---------- */

function TileFragment({ i, j, color = ACC }: { i: number; j: number; color?: string }) {
  const { x, y } = tileRect(i, j);
  const seg = clipToRect(DIAG.x1, DIAG.y1, DIAG.x2, DIAG.y2, x, y, GRID.size, GRID.size);
  return (
    <g>
      <rect x={x} y={y} width={GRID.size} height={GRID.size} rx={6} fill="var(--card)" stroke={color} strokeWidth={1.5} />
      {seg ? (
        <line x1={seg[0]} y1={seg[1]} x2={seg[2]} y2={seg[3]} stroke={color} strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />
      ) : null}
    </g>
  );
}

function PacketGlyph({ x, y, seq, showSeq, color = CYAN, w = 34 }: {
  x: number; y: number; seq?: number; showSeq?: boolean; color?: string; w?: number;
}) {
  const h = 26;
  /* Step 8 — every packet glyph glows in its own accent while it
     travels (rect + header band; the seq text stays clean) */
  const packetClass = color.includes("green")
    ? "dw-glow-green"
    : color.includes("violet")
      ? "dw-glow-violet"
      : "dw-glow-networking";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill="var(--card)" stroke={color} strokeWidth={1.4} className={packetClass} />
      <rect x={x} y={y} width={w} height={8} rx={3} fill={color} opacity={0.85} />
      {showSeq && seq !== undefined ? (
        <Lbl x={x + w / 2} y={y + h / 2 + 5} size={12} weight={700} anchor="middle" baseline="alphabetic" fill="var(--ink-2)">
          {`#${seq}`}
        </Lbl>
      ) : null}
    </g>
  );
}

/* ---------- Step 1: the dissolve ---------- */

function StepDissolve({ labels }: { labels: PacketsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={96} size={14} fill="var(--ink-2)">
        {labels.dissolveHint}
      </Lbl>

      {/* state A: the assembled picture */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1.6, times: [0, 0.45, 0.62, 1] }}>
        <Lbl x={480} y={136} size={12.5} fill="var(--ink-2)">
          {labels.onePicture}
        </Lbl>
        {Array.from({ length: GRID.rows }).flatMap((_, j) =>
          Array.from({ length: GRID.cols }).map((_, i) => <TileFragment key={`${i}-${j}`} i={i} j={j} />)
        )}
      </motion.g>

      {/* state B: dissolved into 15 independent packets */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.6, times: [0, 0.5, 0.7, 1] }}>
        {SCATTER.map(([x, y, rot], k) => (
          <g key={k} transform={`rotate(${rot} ${x + 17} ${y + 13})`}>
            <PacketGlyph x={x} y={y} color={k % 3 === 0 ? CYAN : k % 3 === 1 ? GREEN : VIOLET} />
          </g>
        ))}
      </motion.g>

      <Note x={300} y={430} w={360} title={labels.onePicture} lines={[labels.dozensNote]} color={ACC} lineH={18} />
    </motion.g>
  );
}

/* ---------- Step 2: anatomy under the magnifier ---------- */

function StepAnatomy({ labels }: { labels: PacketsLabels }) {
  const fields = [
    { y: 228, label: labels.srcLabel, value: "192.168.1.10" },
    { y: 264, label: labels.dstLabel, value: "93.184.216.34" },
    { y: 300, label: labels.seqLabel, value: "#7" },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* the magnifier lens */}
      <motion.g initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, ...EASE }} style={{ transformOrigin: "480px 250px" }}>
        <circle cx={480} cy={250} r={178} fill="var(--accent-tint)" opacity={0.5} stroke={ACC} strokeWidth={2.4} />
        <line x1={604} y1={374} x2={660} y2={430} stroke={ACC} strokeWidth={9} strokeLinecap="round" opacity={0.8} />
      </motion.g>

      {/* header — fields are two-line (label above, value below)
          so long EN labels can never collide with their values */}
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
        <Lbl x={405} y={168} size={13.5} weight={700} fill={CYAN}>
          {labels.headerLabel}
        </Lbl>
        <rect x={300} y={186} width={210} height={150} rx={10} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
        {fields.map((f) => (
          <g key={f.label}>
            <rect x={314} y={f.y - 17} width={182} height={34} rx={6} fill="var(--panel)" />
            <Lbl x={324} y={f.y - 6} size={12} anchor="start" fill="var(--ink-2)">
              {f.label}
            </Lbl>
            <Lbl x={324} y={f.y + 9} size={11.5} anchor="start" fill="var(--ink-2)">
              {f.value}
            </Lbl>
          </g>
        ))}
      </motion.g>

      {/* payload */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
        <Lbl x={645} y={168} size={13.5} weight={700} fill={AMBER}>
          {labels.payloadLabel}
        </Lbl>
        <rect x={530} y={186} width={230} height={150} rx={10} fill={`color-mix(in srgb, ${AMBER} 12%, var(--card))`} stroke={AMBER} strokeWidth={2} />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={548} y={214 + k * 34} width={194 - k * 46} height={16} rx={5} fill={AMBER} opacity={0.5 - k * 0.12} />
        ))}
        <Lbl x={645} y={356} size={12} fill="var(--ink-2)">
          {labels.payloadContent}
        </Lbl>
      </motion.g>

      <Lbl x={480} y={462} size={14} fill="var(--ink-2)">
        {labels.envelopeNote}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: every packet picks its path ---------- */

const PATHS = [
  { pts: [[172, 232], [390, 178], [610, 198], [770, 205]] as Array<[number, number]>, color: CYAN, delay: 0.2 },
  { pts: [[172, 262], [480, 262], [770, 262]] as Array<[number, number]>, color: GREEN, delay: 0.75 },
  { pts: [[172, 294], [390, 344], [610, 322], [770, 320]] as Array<[number, number]>, color: VIOLET, delay: 1.3 },
];

function pathD(pts: Array<[number, number]>): string {
  return `M ${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map((p) => ` L ${p[0]} ${p[1]}`).join("");
}

function StepPaths({ labels }: { labels: PacketsLabels }) {
  const routers: Array<[number, number]> = [
    [390, 178],
    [480, 262],
    [390, 344],
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.pathsHint}
      </Lbl>

      {/* the router cloud */}
      <ellipse cx={480} cy={262} rx={230} ry={128} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="7 7" />
      <Lbl x={480} y={158} size={12} fill="var(--ink-2)">
        {labels.routerReads}
      </Lbl>

      <Device x={120} y={262} kind="laptop" color={ACC} scale={1.2} keyGlyph />
      <Device x={846} y={262} kind="server" color={ACC} scale={1.2} />

      {PATHS.map((p, i) => (
        <path key={i} d={pathD(p.pts)} fill="none" stroke={p.color} strokeWidth={1.6} strokeDasharray="3 6" opacity={0.7} />
      ))}

      {/* routers at the waypoints */}
      {routers.map((r, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 + i * 0.12, duration: 0.35 }}>
          <circle cx={r[0]} cy={r[1]} r={13} fill="var(--card)" stroke={ACC} strokeWidth={2} />
          <circle cx={r[0]} cy={r[1]} r={4} fill={ACC} />
        </motion.g>
      ))}

      {/* the three packets — polyline keyframe travel, linear, park by the server */}
      {PATHS.map((p, pi) => {
        const xs = p.pts.map((pt) => pt[0]);
        const ys = p.pts.map((pt) => pt[1]);
        const n = p.pts.length;
        const times = p.pts.map((_, k) => k / (n - 1));
        return (
          <motion.g
            key={pi}
            initial={{ opacity: 0, x: xs[0], y: ys[0] }}
            animate={{ opacity: 1, x: xs, y: ys }}
            transition={{ duration: 1.7, delay: p.delay, times, ease: "linear", opacity: { duration: 0.15, delay: p.delay } }}
          >
            <PacketGlyph x={-17} y={-13} color={p.color} />
          </motion.g>
        );
      })}

      <Lbl x={480} y={470} size={13} fill="var(--ink-2)">
        {labels.noGroupTrip}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: arrival and reordering ---------- */

/* queue positions are ARRIVAL order: #4, #1, #3, #5, #2 (narration truth) */
const ARRIVALS = [
  { seq: 4, t: 0.35 },
  { seq: 1, t: 0.65 },
  { seq: 3, t: 0.95 },
  { seq: 5, t: 1.25 },
  { seq: 2, t: 1.6 },
];
const SLOT_T = [2.0, 2.25, 2.5, 2.75, 3.0];
const DUR4 = 3.4;

function StepReorder({ labels }: { labels: PacketsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.reorderHint}
      </Lbl>

      {/* arrival queue (left) */}
      <Lbl x={230} y={152} size={12} fill="var(--ink-2)">
        {labels.arrivalOrder}
      </Lbl>
      {ARRIVALS.map((a, q) => {
        const qx = 130 + q * 52;
        const gone = SLOT_T[a.seq - 1];
        const times = [0, a.t / DUR4, (a.t + 0.25) / DUR4, (gone + 0.1) / DUR4, (gone + 0.25) / DUR4];
        return (
          <g key={a.seq}>
            <motion.g
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: [0, 0, 1, 1, 0], y: [-18, -18, 0, 0, 0] }}
              transition={{ duration: DUR4, times }}
            >
              <PacketGlyph x={qx} y={196} seq={a.seq} showSeq color={a.seq % 2 ? CYAN : GREEN} />
            </motion.g>
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ duration: DUR4, times }}>
              <Lbl x={qx + 17} y={178} size={11.5} fill="var(--ink-2)">
                {`#${a.seq}`}
              </Lbl>
            </motion.g>
          </g>
        );
      })}

      {/* assembly slots (right) */}
      <Lbl x={716} y={152} size={12} fill="var(--ink-2)">
        {labels.slotLabel}
      </Lbl>
      {[1, 2, 3, 4, 5].map((n) => {
        const sx = 596 + (n - 1) * 52;
        return (
          <g key={n}>
            <rect x={sx} y={196} width={44} height={26} rx={4} fill="none" stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="4 4" />
            <Lbl x={sx + 22} y={246} size={11.5} fill="var(--ink-2)">
              {`${n}`}
            </Lbl>
            <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: SLOT_T[n - 1], duration: 0.3 }}>
              <PacketGlyph x={sx} y={196} seq={n} showSeq color={n % 2 ? CYAN : GREEN} w={44} />
            </motion.g>
          </g>
        );
      })}

      {/* flow arrow queue → slots */}
      <path d="M 420 209 C 480 209 520 209 566 209" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="5 6" />
      <path d="M 558 202 L 570 209 L 558 216" fill="none" stroke="var(--ink-3)" strokeWidth={1.6} strokeLinecap="round" />

      <Lbl x={480} y={320} size={13} fill="var(--ink-2)">
        {labels.seqShort}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: loss → timeout → retransmission ---------- */

function StepLoss({ labels }: { labels: PacketsLabels }) {
  const slots = [1, 2, 4, 5, 6];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.completeHint}
      </Lbl>

      <Device x={120} y={270} kind="laptop" color={ACC} scale={1.2} />
      <Device x={846} y={270} kind="server" color={ACC} scale={1.2} />

      {/* the cloud + the two routes */}
      <ellipse cx={480} cy={252} rx={200} ry={110} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="7 7" />
      <Wire d="M 160 226 C 320 200 620 200 806 232" color="var(--ink-3)" width={1.8} />
      <Wire d="M 160 318 C 300 372 640 368 806 300" color={AMBER} width={1.8} dash="5 6" />

      {/* arrived packets strip — #3 missing */}
      {slots.map((n) => (
        <motion.g key={n} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 + n * 0.12, duration: 0.3 }}>
          <PacketGlyph x={596 + (n - 1) * 50} y={128} seq={n} showSeq color={CYAN} w={40} />
        </motion.g>
      ))}
      <rect x={696} y={128} width={40} height={26} rx={4} fill="none" stroke="var(--danger)" strokeWidth={1.4} strokeDasharray="4 4" />
      <Lbl x={716} y={170} size={11.5} fill="var(--danger)">
        #3
      </Lbl>

      {/* the loss moment — packet fades mid-cloud, cross stays */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }} transition={{ duration: 1.5, times: [0, 0.2, 0.5, 0.72, 1] }}>
        <PacketGlyph x={452} y={214} seq={3} showSeq color="var(--danger)" />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.3 }}>
        <Cross x={506} y={227} size={18} color="var(--danger)" />
        <Lbl x={452} y={254} size={11} fill="var(--danger)">
          {labels.lostPacket}
        </Lbl>
      </motion.g>

      {/* the timeout — a visible silence card with a timer arc */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.35 }}>
        <rect x={660} y={420} width={220} height={52} rx={12} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.4} />
        <Lbl x={762} y={440} size={12} fill="var(--ink-2)">
          {labels.timeoutWait}
        </Lbl>
        <motion.circle
          cx={762}
          cy={460}
          r={7}
          fill="none"
          stroke={AMBER}
          strokeWidth={2.4}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 1.15, duration: 1.0, ease: "linear" }}
          transform="rotate(-90 762 460)"
        />
      </motion.g>

      {/* the retransmit request (reverse dashed arrow) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.35 }}>
        <path d="M 760 372 C 560 400 300 400 180 340" fill="none" stroke={VIOLET} strokeWidth={1.8} strokeDasharray="6 6" />
        <path d="M 188 350 L 178 338 L 192 334" fill="none" stroke={VIOLET} strokeWidth={1.8} strokeLinecap="round" />
        <Chip x={480} y={408} label={labels.retransmitAsk} color={VIOLET} fontSize={12} h={27} />
      </motion.g>

      {/* the replacement packet on the fresh route */}
      <motion.g
        initial={{ opacity: 0, x: 160, y: 318 }}
        animate={{ opacity: [0, 1, 1, 1], x: [160, 260, 480, 700], y: [318, 350, 352, 300] }}
        transition={{ duration: 1.6, delay: 2.75, times: [0, 0.15, 0.6, 1], ease: "linear", opacity: { duration: 0.2, delay: 2.75 } }}
      >
        <PacketGlyph x={-20} y={-13} seq={3} showSeq color={AMBER} w={40} />
      </motion.g>

      {/* completion — #3 lands in its slot */}
      <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 4.3, ...EASE }} style={{ transformOrigin: "716px 141px" }}>
        <PacketGlyph x={696} y={128} seq={3} showSeq color={AMBER} w={40} />
        <Check x={716} y={98} size={16} color={GREEN} />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5, duration: 0.4 }}>
        <Chip x={430} y={452} label={labels.replacement} color={AMBER} fontSize={12} h={27} />
      </motion.g>
    </motion.g>
  );
}
