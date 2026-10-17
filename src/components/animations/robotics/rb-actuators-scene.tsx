"use client";

/* ============================================================
   Rb-actuators guided scene (960×540) — DWG RBT-05 · MOTORS
   The through-line: every command ends as electricity in coils
   and a turning shaft — three motor families, three personalities.
   1. the conversion — a "75%" PWM command rides the chain:
      chip → ESC → coil ring → shaft; three rotation arcs
      intensify (opacity 0.3 → 1, staggered) as the dot lands
   2. brushed — cross-section: the 6-segment commutator drum
      spins (rotate 360×2, linear, 3s) under two carbon brushes;
      3 amber sparks flicker at the contact; static WEAR 24/130
   3. brushless — six coils in three phase groups fire A→B→C
      (opacity pulses 1.2s apart) under the spinning 2-lobe
      magnet rotor; the air gap gets its DimLine
   4. servo — command an angle: the horn eases 0→90° while the
      internal feedback dot rides its arc; stepT picks the phase
      (A: hold 90°, B: ease back to 45°)
   5. choose — three columns with living header glyphs
      (continuous spin / fast spin / stepped snap) over rows of
      cost, strength, precision and one verdict chip
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, DimLine } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { RbActuatorsLabels } from "./rb-actuators-scene-labels";
import { arcPath, sectorPath, pt, rad, MiniBrushed, MiniBrushless, MiniServo } from "./rb-actuators-kit";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";

/* small filled triangle pointing along angleDeg (0 = +x) */
function arrowHead(x: number, y: number, angleDeg: number, color: string, s = 8) {
  const b1 = rad(angleDeg - 152);
  const b2 = rad(angleDeg + 152);
  /* q2: Node/browser trig differ in the last ULP (hydration law) */
  const q2 = (v: number) => Math.round(v * 100) / 100;
  const p = `${x} ${y} ${q2(x + s * Math.cos(b1))} ${q2(y + s * Math.sin(b1))} ${q2(x + s * Math.cos(b2))} ${q2(y + s * Math.sin(b2))}`;
  return <polygon points={p} fill={color} />;
}

export function RbActuatorsScene({ step, stepT = 0, labels }: GuidedSceneProps<RbActuatorsLabels>) {
  const L = labels;
  return (
    <Scene title={L.title} dwg="DWG RBT-05 · MOTORS" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepConvert labels={L} /> : null}
      {step === 1 ? <StepBrushed labels={L} /> : null}
      {step === 2 ? <StepBrushless labels={L} /> : null}
      {step === 3 ? <StepServo labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepChoose labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: command → electricity → rotation ---------- */

function StepConvert({ labels: L }: { labels: RbActuatorsLabels }) {
  /* chain arrow: line + head, all on the y=250 run */
  const join = (x0: number, x1: number) => (
    <g>
      <line x1={x0} y1={250} x2={x1 - 7} y2={250} stroke="var(--ink-3)" strokeWidth={1.8} />
      {arrowHead(x1, 250, 0, "var(--ink-3)")}
    </g>
  );
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s1Hint}</Lbl>

      {/* the chain: PWM chip → ESC box → coil ring → shaft */}
      <Lbl x={140} y={212} size={13} weight={700} fill={VIOLET}>PWM</Lbl>
      <Chip x={140} y={250} label="75%" color={VIOLET} fontSize={15} h={30} />
      {join(176, 244)}
      <rect x={250} y={218} width={100} height={64} rx={10} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <Lbl x={300} y={250} size={15} weight={700} fill={ACC}>ESC</Lbl>
      {join(356, 420)}
      <circle cx={470} cy={250} r={44} fill="var(--card)" stroke={CYAN} strokeWidth={2.5} />
      <circle cx={470} cy={250} r={18} fill="none" stroke={CYAN} strokeWidth={1.2} strokeDasharray="3 4" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const [x0, y0] = pt(470, 250, 30, a);
        const [x1, y1] = pt(470, 250, 44, a);
        return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke={CYAN} strokeWidth={1.6} opacity={0.7} />;
      })}
      {join(522, 554)}
      <rect x={560} y={240} width={190} height={20} rx={5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
      <line x1={572} y1={250} x2={738} y2={250} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="5 5" />

      {/* the shaft's rotation arcs intensify as the dot lands */}
      {[34, 48, 62].map((r, i) => (
        <motion.path
          key={r}
          d={arcPath(785, 250, r, -55, 55)}
          fill="none" stroke={ACC} strokeWidth={3} strokeLinecap="round"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9 + i * 0.25, duration: 0.4 }}
        />
      ))}

      {/* the command dot rides the chain, linear */}
      <motion.g
        initial={{ opacity: 0, x: 140, y: 250 }}
        animate={{ opacity: [0, 1, 1, 1], x: [140, 300, 470, 655], y: [250, 250, 250, 250] }}
        transition={{ duration: 2.4, times: [0, 0.3, 0.65, 1], ease: "linear" }}
      >
        <circle r={5.5} fill={VIOLET} className="dw-glow-robotics" />
      </motion.g>

      {/* one caption band under the chain */}
      <Lbl x={140} y={318} size={12} fill="var(--ink-2)">{L.pwmCap}</Lbl>
      <Lbl x={300} y={318} size={12} fill="var(--ink-2)">{L.escCap}</Lbl>
      <Lbl x={470} y={318} size={12} fill="var(--ink-2)">{L.coilCap}</Lbl>
      <Lbl x={655} y={318} size={12} fill="var(--ink-2)">{L.shaftCap}</Lbl>
      <Lbl x={480} y={482} size={12.5} fill="var(--ink-2)">{L.convertNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 2: brushed cross-section ---------- */

const SPARKS: Array<[number, number, number, number]> = [
  [282, 282, 271, 275],
  [282, 292, 268, 292],
  [282, 302, 271, 309],
];

function StepBrushed({ labels: L }: { labels: RbActuatorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s2Hint}</Lbl>

      {/* case ring + the rotating 6-segment commutator drum (360×2, linear, 3s) */}
      <circle cx={360} cy={292} r={96} fill="none" stroke="var(--hairline)" strokeWidth={2} />
      <motion.g
        style={{ transformOrigin: "360px 292px" }}
        animate={{ rotate: [0, 720] }}
        transition={{ duration: 3, ease: "linear", repeat: Infinity }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={sectorPath(360, 292, 34, 78, i * 60 + 4, (i + 1) * 60 - 4)}
            fill={i % 2 ? "var(--panel)" : ACC}
            fillOpacity={i % 2 ? 1 : 0.22}
            stroke={ACC}
            strokeWidth={1.6}
          />
        ))}
        <circle cx={360} cy={292} r={34} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
        <line x1={342} y1={292} x2={378} y2={292} stroke="var(--ink-3)" strokeWidth={1.2} />
        <line x1={360} y1={274} x2={360} y2={310} stroke="var(--ink-3)" strokeWidth={1.2} />
      </motion.g>

      {/* two carbon brushes pressing + their supply wires */}
      <line x1={261} y1={276} x2={261} y2={238} stroke="var(--ink-3)" strokeWidth={1.6} />
      <circle cx={261} cy={234} r={3} fill={AMBER} />
      <line x1={455} y1={276} x2={455} y2={238} stroke="var(--ink-3)" strokeWidth={1.6} />
      <circle cx={455} cy={234} r={3} fill={AMBER} />
      <rect x={250} y={276} width={32} height={32} rx={4} fill="var(--ink-2)" stroke="var(--ink)" strokeWidth={1.2} />
      <rect x={438} y={276} width={32} height={32} rx={4} fill="var(--ink-2)" stroke="var(--ink)" strokeWidth={1.2} />

      {/* three amber sparks flicker at the contact, staggered */}
      {SPARKS.map(([x0, y0, x1, y1], i) => (
        <motion.line
          key={i}
          x1={x0} y1={y0} x2={x1} y2={y1}
          stroke={AMBER} strokeWidth={2} strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.15, 0] }}
          transition={{ duration: 0.8, times: [0, 0.25, 0.6, 1], repeat: Infinity, delay: i * 0.27, ease: "linear" }}
        />
      ))}

      {/* static WEAR gauge: 24 of 130 filled */}
      <Lbl x={758} y={196} size={13} weight={700} fill={DANGER}>WEAR</Lbl>
      <rect x={648} y={208} width={220} height={16} rx={8} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.4} />
      <rect x={648} y={208} width={41} height={16} rx={8} fill={DANGER} opacity={0.8} />
      <Lbl x={758} y={246} size={12.5} fill="var(--ink)">24 / 130</Lbl>
      <Lbl x={758} y={272} size={12} fill="var(--ink-2)">{L.wearCap}</Lbl>

      <Lbl x={360} y={414} size={13.5} weight={700} fill={ACC}>{L.nameBrushed}</Lbl>
      <Lbl x={360} y={438} size={12} fill="var(--ink-2)">{L.brushCap}</Lbl>
      <Lbl x={480} y={482} size={12.5} fill="var(--ink-2)">{L.brushNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: brushless — phases fire in sequence ---------- */

const PHASE_ANGLES = [-90, 30, 150]; /* the three group centers */
const PHASES = ["A", "B", "C"] as const;

function StepBrushless({ labels: L }: { labels: RbActuatorsLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s3Hint}</Lbl>

      {/* stator ring + air-gap boundary */}
      <circle cx={450} cy={300} r={116} fill="none" stroke={ACC} strokeWidth={2.5} />
      <circle cx={450} cy={300} r={87} fill="none" stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="5 6" opacity={0.7} />

      {/* six coils in three phase groups; groups pulse A then B then C (1.2s offsets) */}
      {PHASE_ANGLES.map((base, g) => (
        <motion.g
          key={base}
          initial={{ opacity: 0.25 }}
          animate={{ opacity: [0.25, 1, 1, 0.25] }}
          transition={{ duration: 3.6, times: [0, 0.05, 0.3, 0.34], repeat: Infinity, delay: g * 1.2, ease: "linear" }}
        >
          {[base - 16, base + 16].map((a) => {
            const [x, y] = pt(450, 300, 102, a);
            return (
              <g key={a}>
                <circle cx={x} cy={y} r={15} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
                <circle cx={x} cy={y} r={4.5} fill={CYAN} />
              </g>
            );
          })}
        </motion.g>
      ))}

      {/* A / B / C chips at the group angles */}
      {PHASE_ANGLES.map((a, i) => {
        const [x, y] = pt(450, 300, 152, a);
        return <Chip key={a} x={x} y={y} label={PHASES[i]} color={CYAN} filled={false} fontSize={13} h={26} />;
      })}

      {/* the 2-lobe magnet rotor spins */}
      <motion.g
        style={{ transformOrigin: "450px 300px" }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 2.4, ease: "linear", repeat: Infinity }}
      >
        <rect x={428} y={236} width={44} height={62} rx={20} fill={VIOLET} opacity={0.85} />
        <rect x={428} y={302} width={44} height={62} rx={20} fill={CYAN} opacity={0.85} />
        <circle cx={450} cy={300} r={16} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      </motion.g>

      {/* the air gap, dimensioned; the ESC that switches the coils */}
      <DimLine x1={388.5} y1={238.5} x2={403.3} y2={253.3} color="var(--ink-3)" />
      <Chip x={300} y={180} label={L.gapLabel} color="var(--ink-3)" filled={false} fontSize={12} h={26} />
      <line x1={345} y1={190} x2={390} y2={240} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" />
      <Chip x={195} y={280} label="ESC" color={AMBER} fontSize={13} h={26} />
      <line x1={228} y1={282} x2={330} y2={296} stroke="var(--ink-3)" strokeWidth={1} strokeDasharray="3 4" />

      <Lbl x={450} y={444} size={13.5} weight={700} fill={ACC}>{L.nameBrushless}</Lbl>
      <Lbl x={480} y={482} size={12.5} fill="var(--ink-2)">{L.brushlessNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 4: servo — command an angle ---------- */

function StepServo({ labels: L, stepT }: { labels: RbActuatorsLabels; stepT: number }) {
  /* deterministic phase gate: A holds 90°, B eases back to 45° */
  const angle = stepT < 0.5 ? 90 : 45;
  const move = { ...EASE, duration: 1.2 };
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s4Hint}</Lbl>

      {/* the commanded-angle chip drives the box */}
      <Lbl x={170} y={216} size={12.5} fill="var(--ink-2)">{L.cmdLabel}</Lbl>
      <Chip x={170} y={250} label={`${angle}°`} color={VIOLET} fontSize={16} h={32} />
      <line x1={212} y1={254} x2={286} y2={282} stroke={VIOLET} strokeWidth={1.6} strokeDasharray="5 5" />
      {arrowHead(292, 284, 20, VIOLET)}

      {/* servo box + internal feedback arc with its glowing sensor dot */}
      <rect x={300} y={262} width={190} height={118} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <circle cx={330} cy={356} r={8} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      <circle cx={352} cy={364} r={6} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      <Lbl x={350} y={292} size={14} weight={700} fill={ACC}>{L.nameServo}</Lbl>
      <path d={arcPath(395, 321, 24, 0, 90)} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      <motion.g style={{ transformOrigin: "395px 321px" }} animate={{ rotate: angle }} transition={move}>
        <circle cx={419} cy={321} r={5} fill={CYAN} className="dw-glow-robotics" />
      </motion.g>

      {/* the dial the horn sweeps (ticks at 0°, 45°, 90°) */}
      <path d={arcPath(395, 262, 150, 0, 90)} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={545} y1={262} x2={557} y2={262} stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={501.1} y1={368.1} x2={509.5} y2={374.1} stroke="var(--ink-3)" strokeWidth={1.4} />
      <line x1={395} y1={412} x2={395} y2={424} stroke="var(--ink-3)" strokeWidth={1.4} />

      {/* the horn: 0 → 90 (phase A), ease back to 45 (phase B) */}
      <circle cx={395} cy={262} r={11} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <motion.g style={{ transformOrigin: "395px 262px" }} animate={{ rotate: angle }} transition={move}>
        <rect x={399} y={256} width={70} height={12} rx={6} fill={ACC} opacity={0.9} className="dw-glow-robotics" />
      </motion.g>
      <circle cx={395} cy={262} r={5} fill={ACC} />

      {/* the loop closes inside the box */}
      <Lbl x={710} y={236} size={13.5} weight={600} fill={ACC}>{L.feedbackLabel}</Lbl>
      <Lbl x={710} y={262} size={12} fill="var(--ink-2)">{L.feedbackNote}</Lbl>
      <Lbl x={480} y={482} size={12.5} fill="var(--ink-2)">{L.servoNote}</Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: choose your family ---------- */

function StepChoose({ labels: L }: { labels: RbActuatorsLabels }) {
  const rows: Array<{ lab: string; vals: [string, string, string] }> = [
    { lab: L.rowCost, vals: [L.vCostBrushed, L.vCostBrushless, L.vCostServo] },
    { lab: L.rowStrength, vals: [L.vStrBrushed, L.vStrBrushless, L.vStrServo] },
    { lab: L.rowPrecision, vals: [L.vPreBrushed, L.vPreBrushless, L.vPreServo] },
  ];
  const cols = [
    { x: 95, color: AMBER, glyph: MiniBrushed },
    { x: 365, color: CYAN, glyph: MiniBrushless },
    { x: 635, color: VIOLET, glyph: MiniServo },
  ];
  const names = [L.nameBrushed, L.nameBrushless, L.nameServo];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">{L.s5Hint}</Lbl>
      {cols.map((c, i) => {
        const cx = c.x + 115;
        const Glyph = c.glyph;
        return (
          <motion.g key={c.x} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.25, ...EASE }}>
            <rect x={c.x} y={148} width={230} height={292} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
            <Glyph cx={cx} cy={198} color={c.color} />
            <Lbl x={cx} y={262} size={14} weight={700} fill={c.color}>{names[i]}</Lbl>
            <line x1={cx - 95} y1={278} x2={cx + 95} y2={278} stroke="var(--hairline)" strokeWidth={1.2} />
            {rows.map((r, k) => (
              <g key={k}>
                <Lbl x={cx} y={302 + k * 48} size={12} fill="var(--ink-3)">{r.lab}</Lbl>
                <Lbl x={cx} y={324 + k * 48} size={12.5} weight={500} fill="var(--ink)">{r.vals[i]}</Lbl>
              </g>
            ))}
          </motion.g>
        );
      })}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, ...EASE }}>
        <Chip x={480} y={480} label={L.verdict} color={ACC} fontSize={12.5} h={30} />
      </motion.g>
    </motion.g>
  );
}
