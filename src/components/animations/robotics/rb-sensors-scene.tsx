"use client";

/* ============================================================
   Rb-sensors guided scene (960×540) — DWG RBT-06 · SENSOR SUITE
   The through-line: before a robot thinks or moves, it has to sense.
   1. inside out — the rover at center; four sensor cards orbit it
      (encoder, IMU, camera, LiDAR) and spokes wire each to the body;
      the two families badge themselves: body senses, world senses
   2. the encoder — a 12-tick wheel spins with stepT; ticks ride the
      wire into a 24-cell register that fills as the counter climbs
   3. the IMU — the board rocks ±12° on a world-fixed plumb line;
      gravity stays down while the board tilts; the readout follows
   4. the camera — 6×4 pixels behind one frame; a shutter flash,
      then the cells near the ball register violet, staggered
   5. LiDAR — two walls and a corner; the ray fan sweeps with holds,
      each hold paints a beam, a wall dot, and a distance chip
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Aura } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbSensorsLabels } from "./rb-sensors-scene-labels";
import { CardGlyph, LIDAR_HITS, rayAngles } from "./rb-sensors-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";

/* small filled triangle pointing along `angleDeg` (0 = +x, y down) */
function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 9) {
  const a = (angleDeg * Math.PI) / 180;
  const b1 = a - 2.65;
  const b2 = a + 2.65;
  /* q2: Node/browser trig differ in the last ULP (hydration law) */
  const q2 = (v: number) => Math.round(v * 100) / 100;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

export function RbSensorsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbSensorsLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-06 · SENSOR SUITE" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepSuite labels={L} /> : null}
      {step === 1 ? <StepEncoder labels={L} stepT={stepT} /> : null}
      {step === 2 ? <StepImu labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepCamera labels={L} /> : null}
      {step === 4 ? <StepLidar labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: inside out — four senses orbit the body ---------- */

const CARDS = [
  { x: 95, y: 140, kind: "enc", color: CYAN },
  { x: 95, y: 368, kind: "imu", color: GREEN },
  { x: 655, y: 140, kind: "cam", color: VIOLET },
  { x: 655, y: 368, kind: "lid", color: AMBER },
];

function StepSuite({ labels: L }: { labels: RbSensorsLabels }) {
  const names = [L.stEncoder, L.stImu, L.stCamera, L.stLidar];
  const qs = [L.qEncoder, L.qImu, L.qCamera, L.qLidar];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the rover first — the body the senses hang on */}
      <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05, ...EASE }} style={{ transformOrigin: "480px 300px" }}>
        <Aura x={480} y={299} r={56} color={ACC} pulse={false} />
        <rect x={432} y={276} width={96} height={46} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2.2} className="dw-glow-robotics" />
        <circle cx={458} cy={324} r={9} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={502} cy={324} r={9} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.6} />
        <circle cx={509} cy={293} r={3} fill={CYAN} />
        <circle cx={497} cy={293} r={3} fill={CYAN} opacity={0.55} />
        <Lbl x={480} y={356} size={13} weight={700} fill={ACC}>{L.stRover}</Lbl>
      </motion.g>

      {/* four sensor cards pop inside→out, encoder first (STAGGER) */}
      {CARDS.map((c, i) => (
        <motion.g key={c.kind} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.25, ...EASE }}>
          <rect x={c.x} y={c.y} width={210} height={88} rx={12} fill="var(--card)" stroke={c.color} strokeWidth={2} />
          <CardGlyph kind={c.kind} cx={c.x + 34} cy={c.y + 44} color={c.color} />
          <Lbl x={c.x + 133} y={c.y + 34} size={14} weight={700} fill={c.color}>{names[i]}</Lbl>
          <Lbl x={c.x + 133} y={c.y + 62} size={12.5} fill="var(--ink-2)">{qs[i]}</Lbl>
        </motion.g>
      ))}

      {/* spokes wire every card to the body */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.5 }}>
        <g strokeWidth={1.6} opacity={0.7}>
          <line x1={305} y1={228} x2={450} y2={280} stroke={CYAN} />
          <line x1={305} y1={368} x2={450} y2={322} stroke={GREEN} />
          <line x1={655} y1={228} x2={510} y2={280} stroke={VIOLET} />
          <line x1={655} y1={368} x2={510} y2={322} stroke={AMBER} />
        </g>
      </motion.g>

      {/* a glowing sense point lands on the body per card, same order */}
      {([[450, 280, CYAN, 0.2], [450, 322, GREEN, 0.45], [510, 280, VIOLET, 0.7], [510, 322, AMBER, 0.95]] as Array<[number, number, string, number]>).map(([dx, dy, dc, dl]) => (
        <motion.circle key={dl} cx={dx} cy={dy} r={4.5} fill={dc} className="dw-glow-robotics"
          initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: dl, duration: 0.3 }}
          style={{ transformOrigin: `${dx}px ${dy}px` }} />
      ))}

      {/* the two families */}
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, duration: 0.5 }}>
        <Chip x={200} y={112} label={L.chipProprio} color={ACC} fontSize={12} h={26} />
        <Chip x={760} y={112} label={L.chipExtero} color={ACC} fontSize={12} h={26} />
      </motion.g>

      <Lbl x={480} y={486} size={12.5} fill="var(--ink-2)">{L.suiteNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: the encoder counts ---------- */

function StepEncoder({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
  const n = Math.floor(stepT * 24);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* the wheel: static rim, 12 ticks rotated by stepT (two turns) */}
      <Aura x={250} y={300} r={104} color={CYAN} pulse={false} />
      <circle cx={250} cy={300} r={88} fill="var(--panel)" stroke={CYAN} strokeWidth={2.5} />
      <g transform={`rotate(${(stepT * 720).toFixed(2)} 250 300)`}>
        {Array.from({ length: 12 }).map((_, k) => {
          const a = (k * 30 * Math.PI) / 180;
          /* q2: Node/browser trig differ in the last ULP (hydration law) */
          const q2 = (v: number) => Math.round(v * 100) / 100;
          return (
            <line key={k}
              x1={q2(250 + 74 * Math.cos(a))} y1={q2(300 + 74 * Math.sin(a))}
              x2={q2(250 + 88 * Math.cos(a))} y2={q2(300 + 88 * Math.sin(a))}
              stroke={k === 0 ? AMBER : CYAN} strokeWidth={k === 0 ? 3.5 : 2} strokeLinecap="round" />
          );
        })}
      </g>
      <circle cx={250} cy={300} r={12} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
      <Chip x={250} y={170} label={L.chipProprio} color={CYAN} fontSize={12.5} h={27} />
      <Lbl x={250} y={416} size={13} weight={700} fill={CYAN}>{L.stEncoder}</Lbl>

      {/* each tick rides the wire into the register */}
      <line x1={352} y1={300} x2={502} y2={300} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="3 6" />
      {arrowHead(508, 300, 0, "var(--ink-3)", 8)}
      {[0.9, 1.25, 1.6].map((d, k) => (
        <motion.g key={k} initial={{ opacity: 0, x: 352 }} animate={{ opacity: [0, 1, 1, 0], x: [352, 424, 476, 504] }}
          transition={{ duration: 0.8, delay: d, times: [0, 0.3, 0.75, 1], ease: "linear" }}>
          <circle cy={300} r={4.5} fill={CYAN} className="dw-glow-robotics" />
        </motion.g>
      ))}

      {/* the 24-cell register fills with stepT; the counter climbs */}
      <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={520} y={214} width={330} height={178} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={685} y={240} size={13} weight={700} fill={ACC}>{L.regTitle}</Lbl>
        {Array.from({ length: 24 }).map((_, i) => {
          const on = i < n;
          return (
            <rect key={i} x={537 + (i % 12) * 25} y={256 + Math.floor(i / 12) * 26} width={20} height={20} rx={4}
              fill={on ? CYAN : "var(--panel)"} stroke={on ? CYAN : "var(--ink-3)"} strokeWidth={1.4} opacity={on ? 0.85 : 0.9} />
          );
        })}
        <Lbl x={685} y={340} size={26} weight={800} fill={CYAN}>{`${n}`}</Lbl>
        <Lbl x={685} y={370} size={12} fill="var(--ink-2)">{L.tickUnit}</Lbl>
      </motion.g>

      <Lbl x={480} y={478} size={12.5} fill="var(--ink-2)">{L.encNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: the IMU keeps balance ---------- */

function StepImu({ labels: L, stepT }: { labels: RbSensorsLabels; stepT: number }) {
  const deg = Math.round(12 * Math.sin(stepT * Math.PI * 2));
  const fx = 770 + (deg / 12) * 66;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>
      <Chip x={480} y={168} label={L.balanceChip} color={GREEN} fontSize={12.5} h={27} />

      {/* the world-fixed plumb line + gravity arrow: they never tilt */}
      <line x1={430} y1={196} x2={430} y2={396} stroke="var(--ink-3)" strokeWidth={1.4} strokeDasharray="5 6" />
      <line x1={430} y1={378} x2={430} y2={420} stroke={AMBER} strokeWidth={2.5} strokeLinecap="round" />
      {arrowHead(430, 428, 90, AMBER)}
      <Lbl x={452} y={404} size={15} weight={700} fill={AMBER} anchor="start">g</Lbl>
      <Lbl x={430} y={446} size={12} fill="var(--ink-2)">{L.gravityNote}</Lbl>

      {/* the board rocks ±12° around the plumb line */}
      <motion.g animate={{ rotate: [0, -12, 12, -8, 8, 0] }} transition={{ duration: 3.6, times: [0, 0.22, 0.5, 0.7, 0.86, 1], ease: "easeInOut" }} style={{ transformOrigin: "430px 300px" }}>
        <rect x={320} y={230} width={220} height={140} rx={12} fill="var(--panel)" stroke={GREEN} strokeWidth={2.4} className="dw-glow-robotics" />
        <Lbl x={430} y={254} size={13} weight={700} fill={GREEN}>IMU</Lbl>
        {/* gyroscope ring + orbiting sense dots */}
        <circle cx={380} cy={316} r={28} fill="none" stroke={GREEN} strokeWidth={2} opacity={0.9} />
        <motion.g animate={{ rotate: 360 }} transition={{ duration: 2.6, ease: "linear", repeat: Infinity }} style={{ transformOrigin: "380px 316px" }}>
          <circle cx={380} cy={296} r={3.2} fill={GREEN} />
          <circle cx={397} cy={326} r={3.2} fill={GREEN} opacity={0.7} />
          <circle cx={363} cy={326} r={3.2} fill={GREEN} opacity={0.7} />
        </motion.g>
        <circle cx={380} cy={316} r={3.5} fill="var(--card)" stroke={GREEN} strokeWidth={1.6} />
        {/* accelerometer mini-glyph */}
        <rect x={470} y={294} width={44} height={44} rx={8} fill="none" stroke={GREEN} strokeWidth={2} />
        <path d="M 492 302 L 492 330 M 478 316 L 506 316" stroke={GREEN} strokeWidth={1.4} opacity={0.6} />
        <circle cx={492} cy={316} r={4} fill={GREEN} />
      </motion.g>

      {/* tilt readout follows stepT */}
      <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
        <rect x={660} y={216} width={220} height={168} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
        <Lbl x={770} y={244} size={13} weight={700} fill={ACC}>{L.tiltLabel}</Lbl>
        <Lbl x={770} y={298} size={30} weight={800} fill={GREEN}>{`${deg}°`}</Lbl>
        <line x1={704} y1={326} x2={836} y2={326} stroke="var(--hairline)" strokeWidth={3} strokeLinecap="round" />
        <rect x={Math.min(770, fx)} y={322} width={Math.abs(fx - 770)} height={8} rx={4} fill={GREEN} />
        <Lbl x={704} y={348} size={12} fill="var(--ink-3)">-12°</Lbl>
        <Lbl x={836} y={348} size={12} fill="var(--ink-3)">+12°</Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: the camera eye ---------- */

const CAM = { x0: 350, y0: 190, cell: 40, gap: 4, cols: 6, rows: 4 };
const BALL = { x: CAM.x0 + 4 * 44 + 20, y: CAM.y0 + 44 + 20 };

function StepCamera({ labels: L }: { labels: RbSensorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the frame and its 6×4 pixel grid */}
      <rect x={336} y={176} width={288} height={200} rx={10} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {Array.from({ length: CAM.rows * CAM.cols }).map((_, i) => {
        const x = CAM.x0 + (i % CAM.cols) * 44;
        const y = CAM.y0 + Math.floor(i / CAM.cols) * 44;
        const d = Math.hypot(x + 20 - BALL.x, y + 20 - BALL.y);
        return (
          <g key={i}>
            <rect x={x} y={y} width={CAM.cell} height={CAM.cell} rx={5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.2} />
            {d <= 105 ? (
              <motion.rect x={x} y={y} width={CAM.cell} height={CAM.cell} rx={5} fill={VIOLET}
                initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ delay: 0.55 + (d / 105) * 0.9, duration: 0.3 }} />
            ) : null}
          </g>
        );
      })}
      <Aura x={BALL.x} y={BALL.y} r={30} color={VIOLET} pulse={false} />
      <circle cx={BALL.x} cy={BALL.y} r={15} fill={VIOLET} />

      {/* shutter flash, then the cells near the ball register violet */}
      <motion.rect x={336} y={176} width={288} height={200} rx={10} fill="var(--card)"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0] }} transition={{ duration: 1.2, times: [0, 0.08, 0.35] }} />

      <Lbl x={480} y={398} size={12} fill="var(--ink-3)">6 × 4 px</Lbl>
      <Lbl x={480} y={422} size={12.5} fill="var(--ink-2)">{L.cameraNote}</Lbl>
      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.5 }}>
        <Chip x={480} y={472} label={L.eyeChip} color={VIOLET} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: LiDAR measures ---------- */

function StepLidar({ labels: L }: { labels: RbSensorsLabels }) {
  const a = rayAngles();
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>

      {/* the room: two walls and a corner */}
      <path d="M 180 170 L 760 170 L 760 440" fill="none" stroke="var(--ink-2)" strokeWidth={2.6} strokeLinecap="round" />

      {/* beams paint first — the rover rides over them */}
      {LIDAR_HITS.map((h, k) => (
        <motion.line key={k} x1={480} y1={330} x2={h.x} y2={h.y} stroke={AMBER} strokeWidth={1.6}
          initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ delay: h.at, duration: 0.3 }} />
      ))}

      {/* rover + ray fan sweeping with holds at each reading */}
      <g>
        <rect x={452} y={316} width={56} height={26} rx={8} fill="var(--card)" stroke={ACC} strokeWidth={2} className="dw-glow-robotics" />
        <circle cx={466} cy={344} r={6.5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
        <circle cx={494} cy={344} r={6.5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.4} />
      </g>
      <motion.g animate={{ rotate: [0, a[0], a[0], a[1], a[1], a[2], a[2]] }}
        transition={{ duration: 3.2, times: [0, 0.16, 0.34, 0.5, 0.68, 0.83, 1], ease: "linear" }}
        style={{ transformOrigin: "480px 330px" }}>
        <g stroke={AMBER} strokeWidth={2} strokeLinecap="round">
          <line x1={496} y1={330} x2={540} y2={330} />
          <line x1={494.8} y1={336} x2={535.6} y2={352.5} />
          <line x1={494.8} y1={324} x2={535.6} y2={307.5} />
          <path d="M 512 308 A 34 34 0 0 1 512 352" fill="none" strokeWidth={1.4} opacity={0.5} />
        </g>
        <circle cx={480} cy={330} r={5} fill={AMBER} />
      </motion.g>

      {/* each hold: a dot on the wall + its distance chip */}
      {LIDAR_HITS.map((h) => (
        <g key={`${h.x}-${h.y}`}>
          <motion.circle cx={h.x} cy={h.y} r={4.5} fill={AMBER}
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: h.at + 0.15, duration: 0.3 }}
            style={{ transformOrigin: `${h.x}px ${h.y}px` }} />
          <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: h.at + 0.45, duration: 0.4 }}>
            <Chip x={h.cx} y={h.cy} label={h.dist} color={AMBER} fontSize={12} h={26} />
          </motion.g>
        </g>
      ))}

      <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.0, duration: 0.5 }}>
        <Chip x={330} y={472} label={L.meterChip} color={AMBER} fontSize={12.5} h={28} />
        <Chip x={630} y={472} label={L.fusionChip} color={ACC} fontSize={12.5} h={28} />
      </motion.g>
    </motion.g>
  );
}
