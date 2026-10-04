"use client";

/* ============================================================
   DR-BATTERY — guided scene (960×540, VIEW: SYSTEM)
   The battery decision: four factors (mAh · C · S · weight),
   the capacity↔weight loop, the C-rate trade with no absolute
   best, a live S-selector (3S / 4S / 6S → 11.1 / 14.8 / 22.2 V,
   every cell 3.7 V), and the two chemistries with their brands
   (course p4).
   ============================================================ */

export { DR_BATTERY_SCENE_LABELS } from "./dr-battery-labels";

import React, { useState } from "react";
import { CELL_VOLTAGE_V, seriesVoltageLabel, maxDischargeA, WORKED_C_RATING, type CellCount } from "@/lib/course-constants";
import { motion } from "framer-motion";
import { Lbl, Note, Chip } from "../shared";
import {
  Sheet,
  BatteryGlyph,
  ModeButton,
  Readout,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";
/* W8-P8.1 reconcile — the Rotor import rides the SIBLING module, not the
   kit barrel: the motion-map gate resolves capability through REGISTRY_FILES
   (kit-rotor.tsx holds the body), and this scene's `brand-rotor:chemistry-choice`
   claim was tombstoning purely because the barrel import was unresolvable.
   Runtime behavior is identical (the barrel re-exports the same symbol). */
import { Rotor } from "./kit-rotor";

const VOLT: Record<CellCount, string> = { 3: seriesVoltageLabel(3), 4: seriesVoltageLabel(4), 6: seriesVoltageLabel(6) };

export function DrBatteryScene({ step, stepT, labels }: GuidedSceneProps) {
  const [cells, setCells] = useState<CellCount>(6);

  const telemetry =
    step === 0
      ? [
          { label: labels.telCap, value: "mAh" },
          { label: labels.telC, value: "C" },
          { label: labels.telS, value: `${cells}` },
          { label: labels.telV, value: VOLT[cells] },
        ]
      : step === 1
        ? [
            { label: labels.telCap, value: "22000" },
            { label: labels.telS, value: "6" },
          ]
        : step === 2
          ? [
              { label: labels.telC, value: "25–200" },
              { label: labels.telCap, value: "10000" },
            ]
          : step === 3
            ? [
                { label: labels.telS, value: `${cells}` },
                { label: labels.telV, value: VOLT[cells] },
              ]
            : [
                { label: labels.telS, value: "6" },
                { label: labels.telCap, value: "22000" },
              ];

  return (
    <Sheet title={labels.title} dwg="DR-09 · BATTERY" view="SYSTEM" telemetry={telemetry}>
      {step === 0 ? <StepFactors labels={labels} /> : null}
      {step === 1 ? <StepCapacityWeight labels={labels} stepT={stepT} /> : null}
      {step === 2 ? <StepCRate labels={labels} /> : null}
      {step === 3 ? <StepVoltage labels={labels} cells={cells} onCells={setCells} /> : null}
      {step === 4 ? <StepTypes labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the four factors ---------- */

function StepFactors({ labels }: { labels: Record<string, string> }) {
  const cards = [
    { x: 168, title: labels.cardMah, val: "2500–22000", color: "var(--net-green)" },
    { x: 392, title: labels.cardC, val: "25–200", color: "var(--net-amber)" },
    { x: 616, title: labels.cardS, val: "2–6", color: "var(--net-violet)" },
    { x: 840, title: labels.cardW, val: "g", color: "var(--danger)" },
  ];
  return (
    <motion.g data-motion-map="step1-enter:factors-overview" initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.factorsHint}
      </Lbl>
      <BatteryGlyph x={480} y={218} cells={6} level={0.85} label={labels.battLabel} />
      {/* the four factor cards — one row under the pack */}
      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x - 96} y={330} width={192} height={72} rx={12} fill="var(--card)" stroke={c.color} strokeWidth={1.8} className="dw-elev" />
          <rect x={c.x - 96} y={330} width={4} height={72} rx={2} fill={c.color} />
          <Lbl x={c.x} y={352} size={13.5} weight={700} fill="var(--stage-ink)">
            {c.title}
          </Lbl>
          <Lbl x={c.x} y={380} size={15} weight={700} fill="var(--ink-2)">
            {c.val}
          </Lbl>
        </g>
      ))}
      <Note x={62} y={150} w={250} title={labels.factorsTitle} lines={[labels.factorsLine1, labels.factorsLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.factors2Title} lines={[labels.factors2Line1, labels.factors2Line2]} color="var(--net-violet)" />
    </motion.g>
  );
}

/* ---------- Step 2: capacity vs weight — the full loop ---------- */

function StepCapacityWeight({ labels, stepT }: { labels: Record<string, string>; stepT?: number }) {
  /* the marker climbs 2500 → 22000 across the step */
  const t = stepT ?? 0;
  const capY = 380 - t * 220;
  const capVal = Math.round(2500 + t * 19500);
  return (
    <motion.g data-motion-map="step2-enter:capacity-weight-loop" initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.cwHint}
      </Lbl>
      {/* capacity ruler (left) */}
      <g>
        <line x1={330} y1={160} x2={330} y2={400} stroke="var(--ink-3)" strokeWidth={2} />
        {[0, 0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={324} y1={400 - f * 240} x2={336} y2={400 - f * 240} stroke="var(--ink-3)" strokeWidth={1.4} />
            <Lbl x={312} y={400 - f * 240} size={11} fill="var(--ink-3)" anchor="end">
              {Math.round(2500 + f * 19500)}
            </Lbl>
          </g>
        ))}
        <Lbl x={330} y={424} size={12} fill="var(--ink-3)">
          mAh
        </Lbl>
        {/* the moving capacity marker */}
        <Chip x={414} y={capY} label={`${capVal}`} color="var(--net-green)" fontSize={13} h={28} w={110} />
        <line x1={336} y1={capY} x2={358} y2={capY} stroke="var(--net-green)" strokeWidth={2} />
      </g>
      {/* the weight column rises with it (right) */}
      <g>
        <rect x={560} y={170} width={72} height={230} rx={10} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1.2} />
        <rect x={560} y={400 - t * 230} width={72} height={t * 230} rx={10} fill="var(--danger)" opacity={0.5} />
        <Lbl x={596} y={152} size={12.5} weight={700} fill="var(--danger)">
          {labels.weightUp}
        </Lbl>
      </g>
      {/* lift requirement arrow grows with the column */}
      <g>
        <line x1={684} y1={320 - t * 60} x2={684} y2={252} stroke="var(--net-amber)" strokeWidth={3} strokeLinecap="round" />
        <path d="M 684 244 L 678 256 L 690 256 Z" fill="var(--net-amber)" />
        <Lbl x={700} y={330} size={12.5} weight={700} fill="var(--net-amber)" anchor="start">
          {labels.liftUp}
        </Lbl>
      </g>
      {/* the loop caption */}
      <Lbl x={480} y={452} size={13} weight={700} fill="var(--ink-2)">
        {labels.capUp}
      </Lbl>
      {/* Q3.6: w=210 — the RTL note's reading edge (right) must clear the
          capacity-ruler tick numbers that reach left to x≈277 (R6: by
          layout, not nudges) */}
      <Note x={62} y={150} w={210} title={labels.cwTitle} lines={[labels.cwLine1, labels.cwLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.cw2Title} lines={[labels.cw2Line1, labels.cw2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}

/* ---------- Step 3: the C-rate — no absolute best ---------- */

function StepCRate({ labels }: { labels: Record<string, string> }) {
  /* C runway 25 → 200 with a marker; time bar vs speed wheel */
  return (
    <motion.g data-motion-map="step3-enter:c-rate-tradeoff" initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.cHint}
      </Lbl>
      {/* the C runway */}
      <line x1={200} y1={300} x2={760} y2={300} stroke="var(--ink-3)" strokeWidth={2} />
      {[25, 50, 75, 100, 125, 150, 175, 200].map((c, i) => (
        <g key={c}>
          <line x1={200 + i * 80} y1={294} x2={200 + i * 80} y2={306} stroke="var(--ink-3)" strokeWidth={1.4} />
          <Lbl x={200 + i * 80} y={326} size={11} fill="var(--ink-3)">
            {c}
          </Lbl>
        </g>
      ))}
      <Lbl x={480} y={274} size={12} fill="var(--ink-3)">
        C
      </Lbl>
      {/* S091: the C-rate discharge law, computed from course-constants */}
      <Lbl x={480} y={348} size={13} weight={700} fill="var(--mod-drones-text)" className="crate-law">
        {`${WORKED_C_RATING}C \u00d7 10Ah = ${maxDischargeA(WORKED_C_RATING, 10)} A`}
      </Lbl>
      {/* two stations on the runway: low C and high C */}
      <Chip x={240} y={300} label="25C" color="var(--net-green)" fontSize={13} h={30} w={70} />
      <Chip x={720} y={300} label="200C" color="var(--net-amber)" fontSize={13} h={30} w={78} />
      {/* low C: the time bar stretches */}
      <rect x={140} y={382} width={250} height={30} rx={15} fill="var(--panel)" stroke="var(--net-green)" strokeWidth={1.4} />
      <rect x={140} y={382} width={230} height={30} rx={15} fill="var(--net-green)" opacity={0.4} />
      <Lbl x={265} y={397} size={12.5} weight={700} fill="var(--stage-ink)">
        {labels.timeLong}
      </Lbl>
      {/* high C: the speed wheel spins fast — P03-B2: was SMIL rotate
          0;1080 dur=1.6s (675°/s, 3 full turns per loop = seamless); the
          framer loop keeps the exact period, and the data-motion-map
          claim stays on the mover it describes */}
      <g transform="translate(712 397)">
        <circle r={26} fill="var(--card)" stroke="var(--net-amber)" strokeWidth={2} className="dw-elev" />
        <motion.g
          data-motion-map="speed-wheel:c-rate-tradeoff"
          animate={{ rotate: 1080 }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
          style={{ transformOrigin: "0px 0px" }}
        >
          <line x1={-18} y1={0} x2={18} y2={0} stroke="var(--net-amber)" strokeWidth={2.6} strokeLinecap="round" />
          <line x1={0} y1={-18} x2={0} y2={18} stroke="var(--net-amber)" strokeWidth={2.6} strokeLinecap="round" opacity={0.6} />
        </motion.g>
        <circle r={4} fill="var(--net-amber)" />
      </g>
      <Lbl x={712} y={446} size={12.5} weight={700} fill="var(--net-amber)">
        {labels.speedFast}
      </Lbl>
      {/* the no-best verdict */}
      <Chip x={480} y={397} label={labels.chipNoBest} color="var(--danger)" fontSize={13} h={32} w={170} />
      <Note x={62} y={150} w={250} title={labels.cTitle} lines={[labels.cLine1, labels.cLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.c2Title} lines={[labels.c2Line1, labels.c2Line2]} color="var(--net-amber)" />
    </motion.g>
  );
}

/* ---------- Step 4: voltage and S — interactive cell selector ---------- */

function StepVoltage({
  labels,
  cells,
  onCells,
}: {
  labels: Record<string, string>;
  cells: CellCount;
  onCells: (v: CellCount) => void;
}) {
  const spacing = 52;
  const startX = 480 - ((cells - 1) * spacing) / 2;
  return (
    <motion.g data-motion-map="step4-enter:voltage-selector" initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.voltHint}
      </Lbl>
      {/* the cells in series — count follows the selector */}
      {Array.from({ length: cells }, (_, i) => (
        <g key={i}>
          <rect x={startX + i * spacing - 20} y={180} width={40} height={64} rx={7} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
          <Lbl x={startX + i * spacing} y={212} size={12} weight={700} fill="var(--mod-drones-text)">
            {CELL_VOLTAGE_V.toFixed(1)}
          </Lbl>
          {i < cells - 1 ? <line x1={startX + i * spacing + 20} y1={212} x2={startX + (i + 1) * spacing - 20} y2={212} stroke="var(--ink-2)" strokeWidth={2.4} /> : null}
        </g>
      ))}
      <Lbl x={480} y={166} size={12} fill="var(--ink-3)">
        {`${labels.cellCount} · ${cells}`}
      </Lbl>
      {/* S091: the full S→V ladder — more cells ⇒ higher voltage, all three states visible and classed */}
      <g>
        <Lbl x={330} y={258} size={12} fill="var(--ink-2)" className="volt-3s">
          {`3S = ${seriesVoltageLabel(3)} V`}
        </Lbl>
        <Lbl x={480} y={258} size={12} fill="var(--ink-2)" className="volt-4s">
          {`4S = ${seriesVoltageLabel(4)} V`}
        </Lbl>
        <Lbl x={630} y={258} size={12} fill="var(--ink-2)" className="volt-6s">
          {`6S = ${seriesVoltageLabel(6)} V`}
        </Lbl>
      </g>
      {/* the voltage equation */}
      <Lbl x={480} y={286} size={20} weight={700} fill="var(--mod-drones-text)">
        {`${cells} × 3.7 = ${VOLT[cells]} V`}
      </Lbl>
      {/* selector buttons */}
      <ModeButton x={330} y={330} w={90} label={labels.btn3} active={cells === 3} onSelect={() => onCells(3)} index={0} />
      <ModeButton x={435} y={330} w={90} label={labels.btn4} active={cells === 4} onSelect={() => onCells(4)} index={1} />
      <ModeButton x={540} y={330} w={90} label={labels.btn6} active={cells === 6} onSelect={() => onCells(6)} index={2} />
      <Readout x={646} y={330} label={labels.voltLabel} value={`${VOLT[cells]} V`} color="var(--net-amber)" w={160} />
      <Lbl x={480} y={382} size={12.5} fill="var(--ink-3)">
        {labels.tryHint}
      </Lbl>
      {/* the pack that follows the selection */}
      <BatteryGlyph x={480} y={430} cells={cells} level={0.85} label={`${cells}S · ${VOLT[cells]}V`} />
      <Note x={62} y={150} w={250} title={labels.voltTitle} lines={[labels.voltLine1, labels.voltLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.volt2Title} lines={[labels.volt2Line1, labels.volt2Line2]} color="var(--net-violet)" />
    </motion.g>
  );
}

/* ---------- Step 5: the two chemistries and the brands ---------- */

function StepTypes({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g data-motion-map="step5-enter:chemistry-choice" initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Lbl x={480} y={124} size={15} fill="var(--ink-2)">
        {labels.typesHint}
      </Lbl>
      {/* LiPo card */}
      <g>
        <rect x={150} y={280} width={300} height={124} rx={14} fill="var(--card)" stroke="var(--net-green)" strokeWidth={2} className="dw-elev" />
        <rect x={150} y={280} width={4} height={124} rx={2} fill="var(--net-green)" />
        <Lbl x={300} y={306} size={17} weight={700} fill="var(--net-green)">
          {"LiPo"}
        </Lbl>
        <Lbl x={300} y={336} size={12.5} fill="var(--ink-2)">
          {labels.lipoLine1}
        </Lbl>
        <Lbl x={300} y={364} size={12.5} fill="var(--ink-2)">
          {labels.lipoLine2}
        </Lbl>
        <Lbl x={300} y={390} size={11.5} fill="var(--ink-3)">
          {"Lithium Polymer"}
        </Lbl>
      </g>
      {/* LiIon card */}
      <g>
        <rect x={510} y={280} width={300} height={124} rx={14} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={2} className="dw-elev" />
        <rect x={510} y={280} width={4} height={124} rx={2} fill="var(--net-violet)" />
        <Lbl x={660} y={306} size={17} weight={700} fill="var(--net-violet)">
          {"LiIon"}
        </Lbl>
        <Lbl x={660} y={336} size={12.5} fill="var(--ink-2)">
          {labels.liionLine1}
        </Lbl>
        <Lbl x={660} y={364} size={12.5} fill="var(--ink-2)">
          {labels.liionLine2}
        </Lbl>
        <Lbl x={660} y={390} size={11.5} fill="var(--ink-3)">
          {"Lithium Ion"}
        </Lbl>
      </g>
      {/* brands strip */}
      <Lbl x={480} y={252} size={12.5} weight={700} fill="var(--ink-2)">
        {labels.brandsLabel}
      </Lbl>
      <Chip x={240} y={444} label={labels.chipCnhl} color="var(--net-amber)" fontSize={13} h={32} w={100} />
      <Chip x={480} y={444} label={labels.chipTattu} color="var(--net-green)" fontSize={13} h={32} w={190} />
      <Chip x={710} y={444} label={labels.chipLeopard} color="var(--net-amber)" fontSize={13} h={32} w={110} />
      {/* second chip row lifted clear of the DWG title-block zone (Q3.7d) */}
      <Chip x={240} y={482} label={labels.chipTurnigy} color="var(--net-amber)" fontSize={13} h={32} w={110} />
      {/* a small rotor: the mission pulls the choice */}
      <Rotor x={710} y={482} r={20} dir={1} dur={2.2} data-motion-map="brand-rotor:chemistry-choice" />
      <Note x={62} y={150} w={250} title={labels.typesTitle} lines={[labels.typesLine1, labels.typesLine2]} color={DR_ACCENT} />
      <Note x={646} y={150} w={250} title={labels.types2Title} lines={[labels.types2Line1, labels.types2Line2]} color="var(--net-green)" />
    </motion.g>
  );
}
