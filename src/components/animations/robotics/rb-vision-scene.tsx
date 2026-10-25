"use client";

/* ============================================================
   Rb-vision guided scene (960×540) — DWG RBT-12 · VISION
   The through-line: the camera sees numbers; the robot sees a cup.
   1. pixels — the mug outline draws itself, then dissolves into
      a 10×7 grid of sampled brightness cells (gray ramp, violet
      highs, explicit per-cell fills); "raw numbers" chip
   2. edges — an illumination gradient sweeps the same grid; the
      mug's outline relights as a glowing contour where brightness
      jumps (pathLength draw); edge-detector chip + dark→light legend
   3. features — violet corner crosses pop at rim/handle/base;
      a second mini-frame (model memory) slides in; dotted cyan
      match lines draw between corresponding features
   4. detect — a bounding box COMPUTED from the image (the mug
      cluster's bbox — kit detectBox over PIX, §5) snaps onto the
      mug with corner handles; "mug · 0.94" chip + confidence bar
      filling on the player clock (stepT); the low-confidence ghost
      box on the jar fades out — keep searching
   5. decide — the detection flies to the decision node; the chain
      see → decide → act lights up; a 2-link mini arm sweeps from
      rest to reach on the player clock (stepT-driven FK — both
      joints are the two rotate keyframes) and the gripper closes
      on the mug wall
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura, Check, Bearing } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbVisionLabels } from "./rb-vision-scene-labels";

import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { RbVisionMobileScene } from "./rb-vision-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import {
  CELL, EDGE, GCX, GCY, KEYPOINTS, MUG_BODY, MUG_HANDLE_D, PIX, PIX_COLS, PIX_ROWS, sobelEdges,
  cellX, cellY, detectBox, KeyCross, levelFill, MugGlyph,
} from "./rb-vision-kit";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
};
const RAD = Math.PI / 180;

/* small filled triangle pointing along angleDeg (0 = +x, y down) */
function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const a = angleDeg * RAD;
  const b1 = (angleDeg - 152) * RAD;
  const b2 = (angleDeg + 152) * RAD;
  const p = `${x} ${y} ${x + s * Math.cos(b1)} ${y + s * Math.sin(b1)} ${x + s * Math.cos(b2)} ${y + s * Math.sin(b2)}`;
  return <polygon points={p} fill={color} />;
}

export function RbVisionScene({ step, stepT = 0, labels }: GuidedSceneProps<RbVisionLabels>) {
  const L = labels;
  /* ---------- D13 phone (390): the stacked composition ----------
     Below 640 px the 960×540 stage fell under the 11-px law; the
     authored 390 composition (the accepted D8 pattern) takes over.
     SSR-safe: server and first client render stay desktop, then
     matchMedia flips (useNarrowViewport). */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return <RbVisionMobileScene step={step} stepT={stepT} labels={L} />;
  }
  return (
    <Scene title={L.title} dwg="DWG RBT-12 · VISION" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepPixels labels={L} /> : null}
      {step === 1 ? <StepEdges labels={L} /> : null}
      {step === 2 ? <StepFeatures labels={L} /> : null}
      {step === 3 ? <StepDetect labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepDecide labels={L} stepT={stepT} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: pixels — the mug dissolves into numbers ---------- */

/* three cells whose sampled value is printed where it was read —
   the printed number IS the cell's own brightness level in PIX
   (D13 §5: pixel values on focus), not an authored constant */
const SAMPLES: Array<[number, number]> = [[0, 0], [9, 3], [5, 6]];

function StepPixels({ labels: L }: { labels: RbVisionLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* state A: the drawn mug — what we see */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 2.4, times: [0, 0.42, 0.6, 1] }}>
        <Lbl x={GCX} y={134} size={12} fill="var(--ink-2)">{L.stateObject}</Lbl>
        <motion.rect x={GCX + MUG_BODY.x} y={GCY + MUG_BODY.y} width={MUG_BODY.w} height={MUG_BODY.h} rx={MUG_BODY.rx}
          fill="none" stroke="var(--ink-2)" strokeWidth={2.5}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: "linear" }} />
        <motion.path d={MUG_HANDLE_D} transform={`translate(${GCX} ${GCY})`} fill="none" stroke="var(--ink-2)" strokeWidth={5} strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.4, ease: "linear" }} />
      </motion.g>

      {/* state B: the sampled grid pops in cell by cell (diagonal wipe) */}
      <g>
        {PIX.map((v, k) => {
          const f = levelFill(v);
          return (
            <motion.rect key={k} x={cellX(k % PIX_COLS)} y={cellY(Math.floor(k / PIX_COLS))} width={CELL} height={CELL} rx={5}
              fill={f.fill} fillOpacity={f.op}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1.0 + ((k % 10) + Math.floor(k / 10)) * 0.042, duration: 0.32 }}>
              <title>{`${v}`}</title>
            </motion.rect>
          );
        })}
        {SAMPLES.map(([c, r], k) => (
          <motion.g key={`${c}-${r}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 + k * 0.12, duration: 0.3 }}>
            <Lbl x={cellX(c) + CELL / 2} y={cellY(r) + CELL / 2} size={12} weight={600} fill="var(--ink-2)">{`${PIX[r * PIX_COLS + c]}`}</Lbl>
          </motion.g>
        ))}
      </g>

      {/* what the pipeline starts from: raw numbers */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, ...EASE }}>
        <Chip x={795} y={205} label={L.rawNumbers} color={CYAN} fontSize={12.5} h={28} />
      </motion.g>

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.pixelNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: edges — the contour lights where brightness jumps ---------- */

function StepEdges({ labels: L }: { labels: RbVisionLabels }) {
  /* the REAL edge computation (§5): Sobel over the authored 10×7 image */
  const sob = sobelEdges();
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the computed edges: a real Sobel over PIX renders here (D13 §5) —
          each cell carries its magnitude as a hover title */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        {sob.map((v, k) => {
          const f = levelFill(v);
          return (
            <rect key={k} x={cellX(k % PIX_COLS)} y={cellY(Math.floor(k / PIX_COLS))} width={CELL} height={CELL} rx={5} fill={f.fill} fillOpacity={f.op}>
              <title>{`${v}`}</title>
            </rect>
          );
        })}
      </motion.g>

      {/* the outline relights exactly on the brightness jump */}
      <motion.rect x={GCX + MUG_BODY.x} y={GCY + MUG_BODY.y} width={MUG_BODY.w} height={MUG_BODY.h} rx={MUG_BODY.rx}
        fill="none" stroke={ACC} strokeWidth={3.5} className="dw-glow-robotics"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.7, duration: 0.75, ease: "linear" }} />
      <motion.path d={MUG_HANDLE_D} transform={`translate(${GCX} ${GCY})`} fill="none" stroke={ACC} strokeWidth={7} strokeLinecap="round" className="dw-glow-robotics"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.35, duration: 0.45, ease: "linear" }} />

      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, ...EASE }}>
        <Chip x={795} y={170} label={L.edgeChip} color={AMBER} fontSize={12.5} h={28} />
      </motion.g>

      {/* gradient legend: dark → light */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
        {[0, 1, 2, 3, 4].map((v) => {
          const f = levelFill(v);
          return <rect key={v} x={762 + v * 26} y={222} width={18} height={18} rx={3} fill={f.fill} fillOpacity={Math.min(1, f.op + 0.25)} stroke="var(--hairline)" strokeWidth={1} />;
        })}
        <Lbl x={771} y={262} size={12} fill="var(--ink-2)">{L.gradDark}</Lbl>
        <Lbl x={875} y={262} size={12} fill="var(--ink-2)">{L.gradLight}</Lbl>
      </motion.g>

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.edgeNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: features — corners match across two frames ---------- */

function StepFeatures({ labels: L }: { labels: RbVisionLabels }) {
  /* the learned mini-frame (right) + its scaled mug anchor */
  const MS = 0.42;
  const mo = { x: 812, y: 290 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* live frame: faint grid + mug */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        <rect x={318} y={148} width={380} height={266} rx={10} fill="none" stroke="var(--hairline)" strokeWidth={1.6} />
        <g opacity={0.32}>
          {PIX.map((v, k) => {
            const f = levelFill(v);
            return <rect key={k} x={cellX(k % 10)} y={cellY(Math.floor(k / 10))} width={CELL} height={CELL} rx={5} fill={f.fill} fillOpacity={f.op} />;
          })}
        </g>
        <MugGlyph x={GCX} y={GCY} lw={2.5} />
      </motion.g>

      {/* corner keypoints pop, staggered */}
      {KEYPOINTS.map((p, k) => (
        <motion.g key={`k${k}`} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 + k * 0.25, ...EASE }} style={{ transformOrigin: `${GCX + p[0]}px ${GCY + p[1]}px` }}>
          <KeyCross x={GCX + p[0]} y={GCY + p[1]} />
        </motion.g>
      ))}

      {/* the learned frame slides in with its own keypoints */}
      <motion.g initial={{ opacity: 0, x: 44 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0, ...EASE }}>
        <rect x={710} y={205} width={195} height={175} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <MugGlyph x={mo.x} y={mo.y} s={MS} lw={3.2} />
        {KEYPOINTS.map((p, k) => (
          <motion.g key={`m${k}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 + k * 0.15, duration: 0.3 }}>
            <KeyCross x={mo.x + p[0] * MS} y={mo.y + p[1] * MS} s={0.75} />
          </motion.g>
        ))}
        <Lbl x={807} y={400} size={12} fill="var(--ink-2)">{L.frameLearned}</Lbl>
      </motion.g>

      {/* dotted cyan match lines, drawn between corresponding features */}
      {KEYPOINTS.map((p, k) => (
        <motion.path key={k} d={`M ${GCX + p[0]} ${GCY + p[1]} L ${mo.x + p[0] * MS} ${mo.y + p[1] * MS}`}
          fill="none" stroke={CYAN} strokeWidth={1.8} strokeDasharray="3 6" opacity={0.85}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.9 + k * 0.25, duration: 0.5, ease: "linear" }} />
      ))}

      <Lbl x={508} y={436} size={12} fill="var(--ink-2)">{L.frameLive}</Lbl>
      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.matchNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: detect — box, name, confidence ---------- */

function StepDetect({ labels: L, stepT }: { labels: RbVisionLabels; stepT: number }) {
  const conf = 0.94 * smooth(stepT / 0.6);
  /* the box is COMPUTED (D13 §5): the mug cluster's bbox from PIX, mapped
     into this frame — the glyph renders the same object at the same
     scale, so the mapping is the pure translation (560−GCX, 292−GCY) */
  const box = detectBox();
  const bx = box.x + 560 - GCX;
  const by = box.y + 292 - GCY;
  const handles: Array<[number, number]> = [
    [bx, by],
    [bx + box.w, by],
    [bx, by + box.h],
    [bx + box.w, by + box.h],
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the photo frame: mug + an unnamed second object */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, ...EASE }}>
        <rect x={240} y={135} width={490} height={300} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <line x1={262} y1={384} x2={700} y2={384} stroke="var(--ink-3)" strokeWidth={1.6} />
        <MugGlyph x={560} y={292} lw={2.6} fill="var(--panel)" />
        <rect x={300} y={306} width={72} height={78} rx={8} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={300} y1={320} x2={372} y2={320} stroke="var(--ink-3)" strokeWidth={1.4} />
      </motion.g>

      {/* the low-confidence ghost box — searched, then released */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0.85, 0.85, 0] }} transition={{ duration: 2.2, times: [0, 0.18, 0.55, 0.85] }}>
        <rect x={288} y={288} width={102} height={108} fill="none" stroke={AMBER} strokeWidth={1.8} strokeDasharray="6 5" />
        <Lbl x={339} y={272} size={13} weight={700} fill={AMBER}>{L.ghostLabel}</Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.4 }}>
        <Lbl x={339} y={418} size={12} fill={AMBER}>{L.keepSearching}</Lbl>
      </motion.g>

      {/* the computed detection box (detectBox: cluster bbox from PIX) snaps onto the mug */}
      <motion.rect x={bx} y={by} width={box.w} height={box.h} fill="none" stroke={ACC} strokeWidth={2.5} className="dw-glow-robotics"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.55, duration: 0.55, ease: "linear" }} />
      {handles.map(([hx, hy], k) => (
        <motion.rect key={k} x={hx - 4} y={hy - 4} width={8} height={8} fill="var(--card)" stroke={ACC} strokeWidth={1.8}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 + k * 0.08, duration: 0.2 }} />
      ))}
      <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, ...EASE }}>
        <Chip x={539} y={164} label={L.detectChip} color={ACC} fontSize={13} h={28} />
      </motion.g>

      {/* confidence fills on the player clock (stepT) */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, ...EASE }}>
        <Lbl x={830} y={196} size={12.5} fill="var(--ink-2)">{L.confLabel}</Lbl>
        <rect x={760} y={214} width={140} height={14} rx={7} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <rect x={762} y={216} width={140 * conf} height={10} rx={5} fill={GREEN} />
        <Lbl x={830} y={254} size={17} weight={800} fill={GREEN}>{conf.toFixed(2)}</Lbl>
      </motion.g>

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.detectNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: decide — see → decide → act ---------- */

/* planar 2R arm, pure deterministic FK (kinematics exemplar pattern) */
const BASE = { x: 560, y: 404 };
const LINK1 = 120;
const LINK2 = 104;
const REST: [number, number] = [-55, -20];
const REACH: [number, number] = [-105.4, -79.2];

function fk2(a1: number, a2: number) {
  const j = { x: BASE.x + LINK1 * Math.cos(a1 * RAD), y: BASE.y + LINK1 * Math.sin(a1 * RAD) };
  const aa = (a1 + a2) * RAD;
  return {
    j,
    w: { x: j.x + LINK2 * Math.cos(aa), y: j.y + LINK2 * Math.sin(aa) },
    dx: Math.cos(aa),
    dy: Math.sin(aa),
  };
}

function StepDecide({ labels: L, stepT }: { labels: RbVisionLabels; stepT: number }) {
  /* the reach: both joints sweep rest → reach on the player clock */
  const u = smooth(stepT / 0.55);
  const a1 = REST[0] + (REACH[0] - REST[0]) * u;
  const a2 = REST[1] + (REACH[1] - REST[1]) * u;
  const { j, w, dx, dy } = fk2(a1, a2);
  const grip = smooth((stepT - 0.6) / 0.32);
  const gap = 30 - 16 * grip;
  const px = -dy;
  const py = dx;
  const gx = w.x + dx * 6;
  const gy = w.y + dy * 6;
  const done = grip > 0.85;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the chain: see → decide → act */}
      {[
        { x: 240, label: L.chainSee, color: CYAN },
        { x: 480, label: L.chainDecide, color: VIOLET },
        { x: 720, label: L.chainAct, color: GREEN },
      ].map((c, i) => (
        <motion.g key={c.label} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.25, ...EASE }}>
          <Chip x={c.x} y={140} label={c.label} color={c.color} fontSize={13} h={28} />
        </motion.g>
      ))}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.4 }}>
        <line x1={292} y1={140} x2={424} y2={140} stroke="var(--ink-3)" strokeWidth={1.8} />
        {arrowHead(432, 140, 0, "var(--ink-3)")}
        <line x1={536} y1={140} x2={668} y2={140} stroke="var(--ink-3)" strokeWidth={1.8} />
        {arrowHead(676, 140, 0, "var(--ink-3)")}
      </motion.g>

      {/* the mug on the floor + the mini arm (stepT-driven sweep) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
        <line x1={120} y1={404} x2={880} y2={404} stroke="var(--ink-3)" strokeWidth={1.8} />
        <MugGlyph x={330} y={327} s={0.85} lw={2.4} fill="var(--panel)" />
        <rect x={BASE.x - 35} y={BASE.y} width={70} height={14} rx={3} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <line x1={BASE.x} y1={BASE.y} x2={j.x} y2={j.y} stroke={ACC} strokeWidth={11} strokeLinecap="round" />
        <line x1={BASE.x} y1={BASE.y} x2={j.x} y2={j.y} stroke="var(--card)" strokeWidth={6} strokeLinecap="round" />
        <line x1={j.x} y1={j.y} x2={w.x} y2={w.y} stroke={ACC} strokeWidth={9} strokeLinecap="round" />
        <line x1={j.x} y1={j.y} x2={w.x} y2={w.y} stroke="var(--card)" strokeWidth={4.5} strokeLinecap="round" />
        <Bearing x={BASE.x} y={BASE.y} r={9} />
        <Bearing x={j.x} y={j.y} r={8} />
        {/* gripper: plate across the approach, fingers closing on the wall */}
        <line x1={w.x - px * 20} y1={w.y - py * 20} x2={w.x + px * 20} y2={w.y + py * 20} stroke={ACC} strokeWidth={5} strokeLinecap="round" />
        <line x1={gx + px * (gap / 2)} y1={gy + py * (gap / 2)} x2={gx + dx * 34 + px * (gap / 2)} y2={gy + dy * 34 + py * (gap / 2)} stroke="var(--ink-2)" strokeWidth={3.5} strokeLinecap="round" />
        <line x1={gx - px * (gap / 2)} y1={gy - py * (gap / 2)} x2={gx + dx * 34 - px * (gap / 2)} y2={gy + dy * 34 - py * (gap / 2)} stroke="var(--ink-2)" strokeWidth={3.5} strokeLinecap="round" />
      </motion.g>

      {/* the detection flows to the decision node, then to act */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [330, 474], y: [240, 160] }}
        transition={{ duration: 0.8, delay: 0.55, times: [0, 0.15, 0.85, 1], ease: "linear", x: { duration: 0.8, delay: 0.55, times: [0, 1], ease: "linear" }, y: { duration: 0.8, delay: 0.55, times: [0, 1], ease: "linear" } }}>
        <circle r={5} fill={CYAN} className="dw-glow-robotics" />
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [480, 690] }}
        transition={{ duration: 0.6, delay: 1.5, times: [0, 0.15, 0.85, 1], ease: "linear", x: { duration: 0.6, delay: 1.5, times: [0, 1], ease: "linear" } }}>
        <circle cy={164} r={5} fill={GREEN} className="dw-glow-robotics" />
      </motion.g>

      {/* gripped: the decision landed */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} transition={{ duration: 0.3 }}>
        <Aura x={400} y={298} r={28} color={GREEN} pulse={false} />
        <Check x={404} y={254} size={16} color={GREEN} />
        <Chip x={480} y={210} label={L.grabVerdict} color={GREEN} fontSize={12.5} h={27} />
      </motion.g>

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.decideNote}</Lbl>
    </motion.g>
  );
}
