"use client";

/* ============================================================
   DR-POWER-GRID — guided scene (960×540, VIEW: SYSTEM)
   The miniature power grid: the battery's main line enters the
   PDB and fans out to the four ESCs; the PM taps the same line
   to feed and sense for the FC; the iMax charger cares for the
   pack (10–50% storage band); care rules stretch the lifespan
   to 1–1.5 years; and the two-axis compatibility check closes
   the grid — shared S across battery/ESC/motor plus the C math
   10Ah × 25C = 250A ≥ 40A.

   Q4.7b — worst-first primitive migration #2 (Q2 rank after the
   7a re-rank): every text floor 13.5 (≥12.3 px effective under
   the k=2.6 phone cap, ≥13.4 at 1440), care cards tightened to
   a 360-unit row with the lifespan readout pulled up, and each
   step frames a ≤360×200 core for the spring camera
   (focus-rects.ts → docs/adr/0013-phone-strategy.md).
   ============================================================ */

export { DR_POWER_GRID_SCENE_LABELS } from "./dr-power-grid-labels";

import React from "react";
import { motion } from "framer-motion";
import { seriesVoltageLabel } from "@/lib/course-constants";
import { Lbl, Note, Chip, Wire, Check, Cross } from "../shared";
import { FlowDot } from "../ambient/shared";
import {
  Sheet,
  BatteryGlyph,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrPowerGridScene({ step, labels }: GuidedSceneProps) {
  return (
    <Sheet
      title={labels.title}
      dwg="DR-11 · POWER GRID"
      view="SYSTEM"
      telemetry={[
        { label: labels.telS, value: "6S" },
        { label: labels.telA, value: "25A" },
        { label: labels.telBat, value: "12.6V" },
      ]}
    >
      {step === 0 ? <StepPdb labels={labels} /> : null}
      {step === 1 ? <StepPm labels={labels} /> : null}
      {step === 2 ? <StepCharger labels={labels} /> : null}
      {step === 3 ? <StepCare labels={labels} /> : null}
      {step === 4 ? <StepCompat labels={labels} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: PDB — the distribution tree ---------- */

function StepPdb({ labels }: { labels: Record<string, string> }) {
  const escX = [330, 435, 540, 645];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* battery feeding the main line */}
      <BatteryGlyph x={160} y={260} cells={6} level={0.85} />
      <Lbl x={160} y={308} size={13.5} weight={700} fill="var(--mod-drones-text)">
        LiPo · 6S
      </Lbl>
      {/* main line into the PDB */}
      <Wire d="M 224 260 C 262 260 300 260 348 260" color="var(--danger)" width={3.4} flow flowSpeed={4} glowClass="dw-glow-accent" />
      <FlowDot path="M 224 260 C 262 260 300 260 348 260" dur={2.2} index={0} count={2} color="var(--danger)" r={3.6} trail />
      <FlowDot path="M 224 260 C 262 260 300 260 348 260" dur={2.2} index={1} count={2} color="var(--danger)" r={3.6} trail />

      {/* PDB block */}
      <rect x={350} y={210} width={210} height={100} rx={14} fill="var(--card)" stroke="var(--danger)" strokeWidth={2.4} className="dw-elev" />
      <Lbl x={455} y={244} size={19} weight={700} fill="var(--danger)">
        PDB
      </Lbl>
      <Lbl x={455} y={272} size={13.5} fill="var(--ink-3)">
        {labels.pdbName}
      </Lbl>

      {/* electronics branches (FC + RC receiver) */}
      <Wire d="M 560 240 C 590 220 605 205 628 196" color="var(--ink-2)" width={1.8} />
      <Chip x={668} y={190} label="FC" color={DR_ACCENT} fontSize={13.5} h={26} />
      <Wire d="M 560 282 C 590 300 605 314 628 324" color="var(--ink-2)" width={1.8} />
      <Chip x={668} y={330} label="RC RX" color={DR_ACCENT} fontSize={13.5} h={26} />

      {/* four ESC branches with flowing dots */}
      {escX.map((x, i) => {
        const d = `M 400 310 C 385 348 ${x + 14} 348 ${x} 378`;
        return (
          <g key={x}>
            <Wire d={d} color="var(--danger)" width={2.4} flow flowSpeed={3.4} />
            <FlowDot path={d} dur={2.4} index={0} count={1} color="var(--danger)" r={3} trail />
            <Chip x={x} y={392} label={`ESC${i + 1}`} color="var(--net-amber)" fontSize={13.5} h={26} w={48} />
          </g>
        );
      })}
      <Chip x={760} y={392} label={labels.escTag} color="var(--net-amber)" fontSize={13.5} h={26} />

      <Lbl x={480} y={455} size={14} fill="var(--ink-2)">
        {labels.pdbHint}
      </Lbl>
      <Note x={62} y={128} w={250} title={labels.pdbTitle} lines={[labels.pdbLine1, labels.pdbLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 2: the PM tap toward the FC ---------- */

function StepPm({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* battery */}
      <BatteryGlyph x={170} y={270} cells={4} level={0.8} />
      <Lbl x={170} y={318} size={13.5} weight={700} fill="var(--mod-drones-text)">
        LiPo · 4S
      </Lbl>
      {/* battery → PM */}
      <Wire d="M 214 270 C 258 270 300 270 362 270" color="var(--danger)" width={3.2} flow flowSpeed={4} glowClass="dw-glow-accent" />
      <FlowDot path="M 214 270 C 258 270 300 270 362 270" dur={2} index={0} count={2} color="var(--danger)" r={3.4} trail />
      <FlowDot path="M 214 270 C 258 270 300 270 362 270" dur={2} index={1} count={2} color="var(--danger)" r={3.4} trail />

      {/* PM module */}
      <Chip x={400} y={270} label="PM" color="var(--danger)" fontSize={16} h={34} w={74} />
      {/* PM → FC */}
      <Wire d="M 438 270 C 480 270 515 270 560 270" color="var(--danger)" width={3.2} flow flowSpeed={4} glowClass="dw-glow-accent" />
      <FlowDot path="M 438 270 C 480 270 515 270 560 270" dur={2} index={0} count={2} color="var(--danger)" r={3.4} trail />
      <FlowDot path="M 438 270 C 480 270 515 270 560 270" dur={2} index={1} count={2} color="var(--danger)" r={3.4} trail />

      {/* FC block */}
      <rect x={560} y={230} width={180} height={80} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2.2} className="dw-elev" />
      <Lbl x={650} y={254} size={18} weight={700} fill="var(--mod-drones-text)">
        FC
      </Lbl>
      <Lbl x={650} y={282} size={13.5} fill="var(--ink-3)">
        {labels.fcName}
      </Lbl>

      {/* voltage-sensing arc above the power run */}
      <Wire d="M 400 253 C 400 168 560 168 620 230" color="var(--net-amber)" width={1.8} dash="5 5" />
      <Chip x={505} y={205} label={labels.senseTag} color="var(--net-amber)" fontSize={13.5} h={24} />

      {/* live voltage readout from the PM */}
      <g>
        <rect x={770} y={190} width={130} height={44} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.2} className="dw-elev" />
        <rect x={770} y={190} width={3.5} height={44} rx={2} fill="var(--net-amber)" />
        <Lbl x={784} y={205} size={13.5} fill="var(--ink-3)" anchor="start">
          PM · V
        </Lbl>
        {/* D-017 fixed: the PM reads the 6S pack — nominal from course-constants, no invented sag number */}
        <Lbl x={784} y={223} size={15} weight={700} fill="var(--net-amber)" anchor="start" className="pm-voltage-readout">
          {`${seriesVoltageLabel(6)}V`}
        </Lbl>
      </g>

      <Lbl x={480} y={380} size={14} fill="var(--ink-2)">
        {labels.pmHint}
      </Lbl>
      <Note x={62} y={128} w={250} title={labels.pmTitle} lines={[labels.pmLine1, labels.pmLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 3: the iMax charger + storage band ---------- */

function StepCharger({ labels }: { labels: Record<string, string> }) {
  const barX = 480;
  const barW = 400;
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* iMax charger body with channel bars */}
      <rect x={220} y={230} width={180} height={110} rx={12} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} className="dw-elev" />
      <rect x={240} y={250} width={140} height={44} rx={6} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1} />
      {[0, 1].map((i) => (
        /* P03-B2: the iMax channel bars were SMIL width 124;44;124
           dur=(4+i)s — same charge/drain sweep on framer loops (width
           animates from the fixed left edge x=248, exactly like the
           SMIL attribute animation) */
        <motion.rect
          key={i}
          x={248}
          y={258 + i * 20}
          width={124}
          height={9}
          rx={4}
          fill="var(--net-amber)"
          opacity={0.85}
          animate={{ width: [124, 44, 124] }}
          transition={{ repeat: Infinity, duration: 4 + i, ease: "linear" }}
        />
      ))}
      <Lbl x={310} y={322} size={15} weight={700} fill="var(--ink-2)">
        iMax B6
      </Lbl>

      {/* charge arrow (solid) and storage arrow (dashed) */}
      <line x1={408} y1={252} x2={506} y2={252} stroke="var(--net-amber)" strokeWidth={2.6} strokeLinecap="round" />
      <path d="M 506 252 l -10 -6 v 12 Z" fill="var(--net-amber)" />
      <Lbl x={456} y={238} size={13.5} fill="var(--net-amber)">
        {labels.chargeTag}
      </Lbl>
      <line x1={506} y1={320} x2={408} y2={320} stroke="var(--net-violet)" strokeWidth={2.2} strokeDasharray="6 5" strokeLinecap="round" />
      <path d="M 408 320 l 10 -6 v 12 Z" fill="var(--net-violet)" />
      <Lbl x={456} y={340} size={13.5} fill="var(--net-violet)">
        {labels.storageTag}
      </Lbl>

      {/* the pack resting inside the storage band */}
      <BatteryGlyph x={560} y={286} cells={4} level={0.4} color="var(--net-green)" />

      {/* battery bar with the 10–50% storage band */}
      <rect x={barX} y={400} width={barW} height={22} rx={6} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={1.6} />
      <rect x={barX + barW * 0.1} y={402} width={barW * 0.4} height={18} rx={4} fill="var(--net-green)" opacity={0.3} />
      <line x1={barX + barW * 0.1} y1={392} x2={barX + barW * 0.1} y2={430} stroke="var(--net-green)" strokeWidth={1.6} strokeDasharray="3 3" />
      <line x1={barX + barW * 0.5} y1={392} x2={barX + barW * 0.5} y2={430} stroke="var(--net-green)" strokeWidth={1.6} strokeDasharray="3 3" />
      {/* the pack's marker sits at 40% */}
      <circle cx={barX + barW * 0.4} cy={411} r={7} fill="var(--card)" stroke="var(--net-green)" strokeWidth={2.4} />
      <Lbl x={barX + barW * 0.3} y={380} size={13.5} fill="var(--net-green)">
        {labels.bandTitle} · 10–50%
      </Lbl>
      <Lbl x={barX} y={444} size={13.5} fill="var(--ink-3)">
        0%
      </Lbl>
      <Lbl x={barX + barW} y={444} size={13.5} fill="var(--ink-3)">
        100%
      </Lbl>
      <Wire d="M 400 285 C 440 285 470 286 516 286" color="var(--ink-2)" width={2.2} />

      <Note x={62} y={128} w={250} title={labels.chgTitle} lines={[labels.chgLine1, labels.chgLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 4: care rules + lifespan ---------- */

function StepCare({ labels }: { labels: Record<string, string> }) {
  const cards = [
    { x: 360, cap: labels.rule1, kind: "full" as const },
    { x: 480, cap: labels.rule2, kind: "empty" as const },
    { x: 600, cap: labels.rule3, kind: "check" as const },
  ];
  /* Q4.7b: cards tightened to a 360-unit row (300..660) and the
     lifespan readout pulled up 20 px so the whole beat fits the
     ≤360×200 camera core (focus-rects.ts s4) */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {cards.map((c, i) => (
        <motion.g key={c.kind} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.16, ...DR_EASE }}>
          <rect x={c.x - 60} y={165} width={120} height={130} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
          {c.kind === "full" ? (
            <g>
              <rect x={c.x - 30} y={196} width={56} height={26} rx={5} fill="none" stroke="var(--danger)" strokeWidth={2} />
              <rect x={c.x - 27} y={199} width={50} height={20} rx={3} fill="var(--danger)" opacity={0.75} />
              <rect x={c.x + 26} y={204} width={6} height={10} rx={2} fill="var(--danger)" />
              <Cross x={c.x + 24} y={190} size={18} />
            </g>
          ) : null}
          {c.kind === "empty" ? (
            <g>
              <rect x={c.x - 30} y={196} width={56} height={26} rx={5} fill="none" stroke="var(--danger)" strokeWidth={2} />
              <rect x={c.x - 27} y={199} width={4} height={20} rx={2} fill="var(--danger)" opacity={0.5} />
              <rect x={c.x + 26} y={204} width={6} height={10} rx={2} fill="var(--danger)" />
              <Cross x={c.x + 24} y={190} size={18} />
            </g>
          ) : null}
          {c.kind === "check" ? (
            <g>
              <circle cx={c.x - 8} cy={210} r={20} fill="none" stroke="var(--net-green)" strokeWidth={2.4} />
              <line x1={c.x + 6} y1={224} x2={c.x + 22} y2={240} stroke="var(--net-green)" strokeWidth={2.8} strokeLinecap="round" />
              <Check x={c.x - 8} y={210} size={20} />
            </g>
          ) : null}
          <Lbl x={c.x} y={268} size={13.5} weight={700} fill="var(--ink-2)">
            {c.cap}
          </Lbl>
        </motion.g>
      ))}

      {/* lifespan readout */}
      <g>
        <rect x={395} y={310} width={170} height={46} rx={8} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.2} className="dw-elev" />
        <rect x={395} y={310} width={3.5} height={46} rx={2} fill="var(--net-green)" />
        <Lbl x={409} y={325} size={13.5} fill="var(--ink-3)" anchor="start">
          {labels.lifeLabel}
        </Lbl>
        <Lbl x={409} y={343} size={15} weight={700} fill="var(--net-green)" anchor="start">
          {labels.lifeValue}
        </Lbl>
      </g>

      <Note x={62} y={360} w={250} title={labels.careTitle} lines={[labels.careLine1, labels.careLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}

/* ---------- Step 5: the two-axis compatibility check ---------- */

function StepCompat({ labels }: { labels: Record<string, string> }) {
  const cards = [
    { x: 250, name: labels.batName, lo: "3S" },
    { x: 470, name: "ESC", lo: "4S" },
    { x: 690, name: labels.motorName, lo: "4S" },
  ];
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {cards.map((c, i) => {
        const dot = c.x + 65;
        return (
          <motion.g key={c.name} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.15, ...DR_EASE }}>
            <rect x={c.x - 85} y={130} width={170} height={100} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
            <Lbl x={c.x} y={152} size={13.5} weight={700} fill="var(--ink-2)">
              {c.name}
            </Lbl>
            {/* S range bar with the shared 6S point */}
            <line x1={c.x - 60} y1={200} x2={c.x + 60} y2={200} stroke="var(--ink-3)" strokeWidth={2} strokeLinecap="round" />
            <line x1={c.x - 60} y1={192} x2={c.x - 60} y2={208} stroke="var(--ink-3)" strokeWidth={1.6} />
            <line x1={c.x + 60} y1={192} x2={c.x + 60} y2={208} stroke="var(--mod-drones)" strokeWidth={1.6} />
            <Lbl x={c.x - 60} y={178} size={13.5} fill="var(--ink-3)">
              {c.lo}
            </Lbl>
            <Lbl x={c.x + 60} y={178} size={13.5} weight={700} fill="var(--mod-drones-text)">
              6S
            </Lbl>
            {/* shared-S payoff dot — P03-B2: was SMIL r 7;9;7 dur=2.8s,
                same breathing period on a framer loop */}
            <motion.circle
              cx={dot}
              cy={200}
              r={7}
              fill="var(--card)"
              stroke="var(--mod-drones)"
              strokeWidth={2.6}
              animate={{ r: [7, 9, 7] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: "linear" }}
            />
            {/* shared-S connector joins the three dots below the cards */}
            {i < 2 ? <Wire d={`M ${dot} 210 C ${dot} 252 ${cards[i + 1].x + 65} 252 ${cards[i + 1].x + 65} 210`} color="var(--net-violet)" width={1.6} dash="5 5" /> : null}
          </motion.g>
        );
      })}
      <Chip x={770} y={258} label={labels.sCommon} color="var(--net-violet)" fontSize={13.5} h={24} />

      {/* the C math panel */}
      <rect x={280} y={300} width={340} height={100} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} className="dw-elev" />
      <Lbl x={450} y={322} size={13.5} fill="var(--ink-3)">
        {labels.mathTitle}
      </Lbl>
      <Lbl x={430} y={352} size={19} weight={700} fill="var(--net-amber)">
        10Ah × 25C = 250A
      </Lbl>
      <Lbl x={430} y={382} size={14} weight={700} fill="var(--ink-2)">
        ≥ 40A
      </Lbl>
      <Check x={545} y={381} size={20} />
      <Lbl x={460} y={430} size={13.5} weight={700} fill="var(--net-green)">
        {labels.okTag}
      </Lbl>

      <Note x={646} y={340} w={250} title={labels.compatTitle} lines={[labels.compatLine1, labels.compatLine2]} color={DR_ACCENT} size={13.5} />
    </motion.g>
  );
}
