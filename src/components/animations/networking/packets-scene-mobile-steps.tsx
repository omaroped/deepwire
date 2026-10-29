"use client";

/* ============================================================
   Packets scene — MOBILE step views (L13; ORDERS 17:11
   phone-scenes lane, w2 slice — claim D14-net-phone-packets).
   See packets-scene-mobile.tsx for the contract. Five authored
   vertical compositions in the desktop 960×540 viewBox (rendered
   ≈ 340 px wide at 390 → in-SVG text ≥ 38 u ≥ 12.7 px at 390 /
   ≥ 12.3 px at 360). All prose from packets-labels.ts existing
   keys only (AR first); IPs, seq numbers and ports are
   direction-neutral tokens.

   Step truths carried from the desktop scene unchanged: the
   picture dissolving into 15 independent packets (the diagonal
   fragment per tile), the packet anatomy (header fields with
   real values + the payload), per-packet routing (three real
   polylines through the router cloud, linear keyframes), arrival
   out of order (#4,#1,#3,#5,#2) with sequence numbers shelving
   into slots in order, and loss → timeout → retransmit →
   completion. Phone omissions, documented: the desktop magnifier
   lens ring (s2 shows the two cards directly) and the desktop
   s1 Note card (the MHint carries it).
   ============================================================ */

import { motion } from "framer-motion";
import { Device, Wire, Lbl, Chip, Check, Cross } from "../shared";
import { MStage, StageBg, MPanel, MHint } from "../robotics/rb-mobile-stage";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import type { PacketsLabels } from "./packets-labels";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* the phone picture grid: 5 × 3 tiles at 96 u */
const GRID = { cols: 5, rows: 3, size: 96, gap: 8, x: 224, y: 118 };
function tileRect(i: number, j: number) {
  return { x: GRID.x + i * (GRID.size + GRID.gap), y: GRID.y + j * (GRID.size + GRID.gap) };
}
/* the picture's diagonal, clipped to a tile (Liang–Barsky, exact) */
const DIAG = { x1: 240, y1: 400, x2: 730, y2: 130 };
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

function MTile({ i, j, opacity = 1 }: { i: number; j: number; opacity?: number }) {
  const { x, y } = tileRect(i, j);
  const seg = clipToRect(DIAG.x1, DIAG.y1, DIAG.x2, DIAG.y2, x, y, GRID.size, GRID.size);
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={GRID.size} height={GRID.size} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      {seg ? <line x1={seg[0]} y1={seg[1]} x2={seg[2]} y2={seg[3]} stroke={ACC} strokeWidth={4.5} strokeLinecap="round" opacity={0.75} /> : null}
    </g>
  );
}

/* the phone packet glyph: header band + seq text at 38 u */
function MPacket({ x, y, seq, showSeq, color = CYAN, w = 64 }: { x: number; y: number; seq?: number; showSeq?: boolean; color?: string; w?: number }) {
  const h = 44;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <rect x={x} y={y} width={w} height={12} rx={4} fill={color} opacity={0.85} />
      {showSeq && seq !== undefined ? (
        <text x={x + w / 2} y={y + h / 2 + 13} fontSize={38} fontWeight={700} textAnchor="middle" fill={color} className="svg-lbl">
          {`#${seq}`}
        </text>
      ) : null}
    </g>
  );
}

/* ---------- Step 1: the picture dissolves into packets ---------- */

const SCATTER: Array<[number, number, number]> = [
  [80, 130, -5], [270, 118, 3], [460, 138, -3], [650, 120, 5], [840, 128, -4],
  [110, 280, 4], [300, 296, -5], [480, 274, 3], [660, 300, -4], [850, 282, 5],
  [140, 430, -3], [330, 444, 4], [520, 428, -5], [700, 444, 3], [880, 430, -4],
];

export function MStepDissolve({ labels: L }: { labels: PacketsLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* state A: the assembled picture */}
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 1.6, times: [0, 0.45, 0.62, 1] }}>
          <Lbl x={480} y={92} size={38} fill="var(--ink-2)" anchor="middle">
            {L.onePicture}
          </Lbl>
          {Array.from({ length: GRID.rows }).flatMap((_, j) =>
            Array.from({ length: GRID.cols }).map((_, i) => <MTile key={`${i}-${j}`} i={i} j={j} />)
          )}
        </motion.g>
        {/* state B: 15 independent packets */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 1.6, times: [0, 0.5, 0.7, 1] }}>
          {SCATTER.map(([x, y, rot], k) => (
            <g key={k} transform={`rotate(${rot} ${x + 32} ${y + 22})`}>
              <MPacket x={x} y={y} color={k % 3 === 0 ? CYAN : k % 3 === 1 ? GREEN : VIOLET} />
            </g>
          ))}
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.dissolveHint} />
        <MHint text={L.dozensNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 2: anatomy — header + payload ---------- */

export function MStepAnatomy({ labels: L }: { labels: PacketsLabels }) {
  const fields = [
    { y: 268, label: L.srcLabel, value: "192.168.1.10" },
    { y: 358, label: L.dstLabel, value: "93.184.216.34" },
    { y: 448, label: L.seqLabel, value: "#7" },
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        {/* the header — label above value, never colliding */}
        <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, ...EASE }}>
          <Lbl x={250} y={140} size={38} weight={700} fill={CYAN} anchor="middle">
            {L.headerLabel}
          </Lbl>
          <rect x={40} y={158} width={420} height={360} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2.2} />
          {fields.map((f) => (
            <g key={f.label}>
              <Lbl x={64} y={f.y - 14} size={38} anchor="start" fill="var(--ink-2)">
                {f.label}
              </Lbl>
              <Lbl x={64} y={f.y + 32} size={38} weight={700} anchor="start" fill="var(--ink)">
                {f.value}
              </Lbl>
            </g>
          ))}
        </motion.g>
        {/* the payload */}
        <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, ...EASE }}>
          <Lbl x={710} y={140} size={38} weight={700} fill={AMBER} anchor="middle">
            {L.payloadLabel}
          </Lbl>
          <rect x={500} y={158} width={420} height={360} rx={12} fill={`color-mix(in srgb, ${AMBER} 12%, var(--card))`} stroke={AMBER} strokeWidth={2.2} />
          {[0, 1, 2].map((k) => (
            <rect key={k} x={530} y={210 + k * 62} width={360 - k * 90} height={30} rx={8} fill={AMBER} opacity={0.5 - k * 0.12} />
          ))}
          <Lbl x={710} y={440} size={38} fill="var(--ink-2)" anchor="middle">
            {L.payloadContent}
          </Lbl>
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.envelopeNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 3: every packet picks its own path ---------- */

const PATHS = [
  { pts: [[150, 232], [390, 168], [610, 192], [800, 200]] as Array<[number, number]>, color: CYAN, delay: 0.2 },
  { pts: [[150, 272], [480, 272], [800, 272]] as Array<[number, number]>, color: GREEN, delay: 0.75 },
  { pts: [[150, 312], [390, 366], [610, 344], [800, 344]] as Array<[number, number]>, color: VIOLET, delay: 1.3 },
];

function pathD(pts: Array<[number, number]>): string {
  return `M ${pts[0][0]} ${pts[0][1]}` + pts.slice(1).map((p) => ` L ${p[0]} ${p[1]}`).join("");
}

export function MStepPaths({ labels: L }: { labels: PacketsLabels }) {
  const routers: Array<[number, number]> = [
    [390, 168],
    [480, 272],
    [390, 366],
  ];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={480} y={80} size={38} fill="var(--ink-2)" anchor="middle">
          {L.routerReads}
        </Lbl>
        {/* the router cloud */}
        <ellipse cx={480} cy={272} rx={260} ry={140} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="7 7" />
        <Device x={95} y={272} kind="laptop" color={ACC} scale={1.2} keyGlyph />
        <Device x={865} y={272} kind="server" color={ACC} scale={1.2} />
        {PATHS.map((p, i) => (
          <path key={i} d={pathD(p.pts)} fill="none" stroke={p.color} strokeWidth={2} strokeDasharray="4 7" opacity={0.7} />
        ))}
        {/* routers at the waypoints */}
        {routers.map((r, i) => (
          <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 + i * 0.12, duration: 0.35 }}>
            <circle cx={r[0]} cy={r[1]} r={17} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
            <circle cx={r[0]} cy={r[1]} r={6} fill={ACC} />
          </motion.g>
        ))}
        {/* the three packets — polyline keyframe travel, linear */}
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
              <MPacket x={-32} y={-22} color={p.color} />
            </motion.g>
          );
        })}
      </MStage>
      <MPanel>
        <MHint text={L.pathsHint} />
        <MHint text={L.noGroupTrip} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 4: arrival out of order, shelved in order ---------- */

/* queue positions are ARRIVAL order: #4, #1, #3, #5, #2 (the desktop law) */
const ARRIVALS = [
  { seq: 4, t: 0.35 },
  { seq: 1, t: 0.65 },
  { seq: 3, t: 0.95 },
  { seq: 5, t: 1.25 },
  { seq: 2, t: 1.6 },
];
const SLOT_T = [2.0, 2.25, 2.5, 2.75, 3.0];
const DUR4 = 3.4;

export function MStepReorder({ labels: L }: { labels: PacketsLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Lbl x={265} y={110} size={38} fill="var(--ink-2)" anchor="middle">
          {L.arrivalOrder}
        </Lbl>
        <Lbl x={725} y={110} size={38} fill="var(--ink-2)" anchor="middle">
          {L.slotLabel}
        </Lbl>
        {/* arrival queue (left) */}
        {ARRIVALS.map((a, q) => {
          const qx = 40 + q * 90;
          const gone = SLOT_T[a.seq - 1];
          const times = [0, a.t / DUR4, (a.t + 0.25) / DUR4, (gone + 0.1) / DUR4, (gone + 0.25) / DUR4];
          return (
            <g key={a.seq}>
              <motion.g
                initial={{ opacity: 0, y: -18 }}
                animate={{ opacity: [0, 0, 1, 1, 0], y: [-18, -18, 0, 0, 0] }}
                transition={{ duration: DUR4, times }}
              >
                <MPacket x={qx} y={220} seq={a.seq} showSeq color={a.seq % 2 ? CYAN : GREEN} />
              </motion.g>
            </g>
          );
        })}
        {/* assembly slots (right) */}
        {[1, 2, 3, 4, 5].map((n) => {
          const sx = 500 + (n - 1) * 90;
          return (
            <g key={n}>
              <rect x={sx} y={220} width={64} height={44} rx={5} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 5" />
              <Lbl x={sx + 32} y={300} size={38} fill="var(--ink-2)" anchor="middle">
                {`${n}`}
              </Lbl>
              <motion.g initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: SLOT_T[n - 1], duration: 0.3 }}>
                <MPacket x={sx} y={220} seq={n} showSeq color={n % 2 ? CYAN : GREEN} />
              </motion.g>
            </g>
          );
        })}
        {/* flow arrow queue → slots */}
        <path d="M 470 242 L 486 242" fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeDasharray="5 6" />
        <path d="M 480 235 L 492 242 L 480 249" fill="none" stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
        <Lbl x={480} y={400} size={38} fill="var(--ink-2)" anchor="middle">
          {L.seqShort}
        </Lbl>
      </MStage>
      <MPanel>
        <MHint text={L.reorderHint} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- Step 5: loss → timeout → retransmit → completion ---------- */

export function MStepLoss({ labels: L }: { labels: PacketsLabels }) {
  const slots = [1, 2, 4, 5, 6];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <Device x={95} y={300} kind="laptop" color={ACC} scale={1.2} />
        <Device x={865} y={300} kind="server" color={ACC} scale={1.2} />
        {/* the cloud + the two routes */}
        <ellipse cx={480} cy={280} rx={230} ry={120} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="7 7" />
        <Wire d="M 140 260 C 320 220 640 220 820 262" color="var(--ink-3)" width={2} />
        <Wire d="M 140 340 C 300 400 660 396 820 330" color={AMBER} width={2} dash="5 6" />
        {/* arrived strip — #3 missing */}
        {slots.map((n, k) => (
          <motion.g key={n} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 + k * 0.12, duration: 0.3 }}>
            <MPacket x={500 + k * 76} y={96} seq={n} showSeq color={CYAN} w={60} />
          </motion.g>
        ))}
        <rect x={880} y={96} width={60} height={44} rx={5} fill="none" stroke={DANGER} strokeWidth={1.6} strokeDasharray="5 5" />
        {/* the loss moment — the packet fades mid-cloud, the cross stays */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0, 0] }} transition={{ duration: 1.5, times: [0, 0.2, 0.5, 0.72, 1] }}>
          <MPacket x={430} y={230} seq={3} showSeq color={DANGER} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.3 }}>
          <Cross x={510} y={252} size={38} color={DANGER} />
          <Lbl x={430} y={330} size={38} fill={DANGER} anchor="middle">
            {L.lostPacket}
          </Lbl>
        </motion.g>
        {/* the timeout — a visible silence card, TEXT ONLY: the bare timer
            arc read as a stray dot sitting on the card (ORDERS 16:44 Oct 29
            reject) and the EN label ran into it — removed; the «…» carry
            the waiting. Label centred in the card (x 715). */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.35 }}>
          <rect x={480} y={420} width={470} height={76} rx={14} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.6} />
          <Lbl x={715} y={452} size={38} fill="var(--ink-2)" anchor="middle">
            {L.timeoutWait}
          </Lbl>
        </motion.g>
        {/* the retransmit request (reverse dashed arrow) — the chip stays
            left of the timeout card; explicit w from the calibration
            tables (EN label 372.0 u + 22 u Chip padding = 394 ⇒ w=396;
            the measure hook does not fire in the guided step view — the
            nat s1 defect class) and y=438 opens a 16 u gap above the
            replacement pill (the pill-on-pill touch the 16:44 review
            rejected) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.35 }}>
          <path d="M 740 372 C 540 400 300 400 170 342" fill="none" stroke={VIOLET} strokeWidth={2.2} strokeDasharray="7 7" />
          <path d="M 180 352 L 168 338 L 184 334" fill="none" stroke={VIOLET} strokeWidth={2.2} strokeLinecap="round" />
          <Chip x={250} y={438} label={L.retransmitAsk} color={VIOLET} fontSize={38} h={54} w={396} />
        </motion.g>
        {/* the replacement packet on the fresh route */}
        <motion.g
          initial={{ opacity: 0, x: 140, y: 340 }}
          animate={{ opacity: [0, 1, 1, 1], x: [140, 260, 480, 700], y: [340, 372, 374, 330] }}
          transition={{ duration: 1.6, delay: 2.75, times: [0, 0.15, 0.6, 1], ease: "linear", opacity: { duration: 0.2, delay: 2.75 } }}
        >
          <MPacket x={-30} y={-22} seq={3} showSeq color={AMBER} w={60} />
        </motion.g>
        {/* completion — #3 lands in its slot */}
        <motion.g
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 4.3, ...EASE }} style={{ transformOrigin: "910px 118px" }}
        >
          <MPacket x={880} y={96} seq={3} showSeq color={AMBER} w={60} />
          <Check x={910} y={60} size={38} color={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5, duration: 0.4 }}>
          {/* explicit w from the calibration tables (EN label 340.9 u +
              22 u = 362.9 ⇒ w=364); the label drops the «fresh route»
              tail — the amber dashed path IS the fresh route, drawn on
              stage */}
          <Chip x={270} y={508} label={L.replacement} color={AMBER} fontSize={38} h={54} w={364} />
        </motion.g>
      </MStage>
      <MPanel>
        <MHint text={L.completeHint} />
      </MPanel>
    </motion.div>
  );
}
