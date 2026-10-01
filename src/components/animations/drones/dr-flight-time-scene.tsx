"use client";

/* ============================================================
   DR-FLIGHT-TIME — guided scene (960×540, VIEW: SYSTEM)
   The course's one law: minutes = 60 × (mAh ÷ 1000) ÷ amps.
   Worked example (10000mAh, 21A → ≈28.6 min), the safety
   factor (÷2 → 14.3 min), and a live calculator: capacity and
   current sliders drive both raw and safety-halved minutes.
   ============================================================ */

export { DR_FLIGHT_TIME_SCENE_LABELS } from "./dr-flight-time-labels";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { enduranceMinutes, ENDURANCE_SAFETY_FACTOR } from "@/lib/course-constants";
import { Lbl, Note, Chip } from "../shared";
import {
  Sheet,
  BatteryGlyph,
  SliderRail,
  Readout,
  DR_ACCENT,
  DR_EASE,
  DR_INTRO,
  DR_VISIBLE,
  type GuidedSceneProps,
} from "./kit";

export function DrFlightTimeScene({ step, labels }: GuidedSceneProps) {
  const [mah, setMah] = useState(10000);
  const [amps, setAmps] = useState(21);
  /* S092: the numbers come from the course-constants law — one source of truth */
  const raw = enduranceMinutes(mah / 1000, amps);
  const safe = raw / ENDURANCE_SAFETY_FACTOR;

  return (
    <Sheet
      title={labels.title}
      dwg="DR-10 · FLIGHT TIME"
      view="SYSTEM"
      telemetry={[
        { label: labels.telCapacity, value: step === 4 ? `${mah}` : "10000" },
        { label: labels.telCurrent, value: step === 4 ? `${amps}A` : "21A" },
      ]}
    >
      {step === 0 ? <StepLaw labels={labels} /> : null}
      {step === 1 ? <StepExample labels={labels} /> : null}
      {step === 2 ? <StepSafety labels={labels} /> : null}
      {step === 3 ? <StepAmps labels={labels} /> : null}
      {step === 4 ? <StepLab labels={labels} mah={mah} amps={amps} onMah={setMah} onAmps={setAmps} raw={raw} safe={safe} /> : null}
    </Sheet>
  );
}

/* ---------- Step 1: the law ---------- */

function StepLaw({ labels }: { labels: Record<string, string> }) {
  /* P03-B1 — the three cards sit on a non-overlapping symmetric grid
     (was: notes at x=62/x=646 w=250 under a 480-wide card — both
     notes cut ~73px into the law card, the VLM-flagged collision).
     Columns: 32..272 · 296..664 · 688..928 — 24px gutters, the group
     centered on 480, all inside 960×540; note bodies bumped to the
     14px label floor. Heights grow downward and can never re-reach
     the card (horizontal separation is total). */
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <rect x={296} y={150} width={368} height={120} rx={16} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={2} className="dw-elev" />
      <rect x={296} y={150} width={5} height={120} rx={2.5} fill={DR_ACCENT} />
      <Lbl x={480} y={190} size={17} weight={700} fill="var(--mod-drones-text)">
        {labels.lawName}
      </Lbl>
      <Lbl x={480} y={230} size={30} weight={700} fill="var(--mod-drones-text)" >
        {"min = 60 × Ah ÷ A"}
      </Lbl>
      <Chip x={480} y={320} label="60 × (mAh ÷ 1000) ÷ A" color="var(--net-amber)" fontSize={14} h={32} />
      <Note x={32} y={150} w={240} title={labels.lawTitle} lines={[labels.lawLine1, labels.lawLine2]} color={DR_ACCENT} size={14} />
      <Note x={688} y={150} w={240} title={labels.lawVarsTitle} lines={[labels.lawVarsLine1, labels.lawVarsLine2]} color="var(--net-amber)" size={14} />
    </motion.g>
  );
}

/* ---------- Step 2: worked example ---------- */

function StepExample({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <BatteryGlyph x={170} y={250} cells={6} level={1} label="10000 mAh · 6S" />
      <Readout x={62} y={150} label={labels.stepCapacity} value="10 Ah" color={DR_ACCENT} w={150} />
      <Readout x={62} y={330} label={labels.stepCurrent} value="21 A" color="var(--danger)" w={150} />
      {/* the division chain — formula → substitution → result, top to bottom (S092 order law) */}
      <Lbl x={400} y={200} size={20} weight={700} fill="var(--mod-drones-text)">
        {"60 × 10 = 600"}
      </Lbl>
      <Lbl x={400} y={250} size={20} weight={700} fill="var(--mod-drones-text)">
        {`600 ÷ 21 ≈ ${enduranceMinutes(10, 21).toFixed(1)}`}
      </Lbl>
      <Chip x={640} y={290} label={`≈ ${enduranceMinutes(10, 21).toFixed(1)} min`} color="var(--net-green)" fontSize={15} h={36} w={140} />
      <Note x={620} y={330} w={280} title={labels.exampleTitle} lines={[labels.exampleLine1, labels.exampleLine2]} color="var(--net-green)" />
      <Lbl x={430} y={340} size={13} fill="var(--ink-3)">
        {labels.exampleHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 3: the safety factor ---------- */

function StepSafety({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      <Chip x={390} y={170} label={`${enduranceMinutes(10, 21).toFixed(1)} min`} color="var(--net-green)" fontSize={15} h={34} w={130} />
      <Lbl x={545} y={170} size={22} weight={700} fill="var(--mod-drones-text)">
        {"÷ 2"}
      </Lbl>
      <Chip x={690} y={170} label={`${(enduranceMinutes(10, 21) / ENDURANCE_SAFETY_FACTOR).toFixed(1)} min`} color="var(--net-amber)" fontSize={15} h={34} w={110} />
      {/* the guaranteed-minutes bar */}
      <rect x={240} y={250} width={480} height={26} rx={13} fill="var(--panel)" stroke="var(--hairline)" strokeWidth={1} />
      <rect x={240} y={250} width={240} height={26} rx={13} fill="var(--net-amber)" opacity={0.85} />
      <Lbl x={360} y={264} size={13} weight={700} fill="var(--card)">
        {labels.guaranteed}
      </Lbl>
      <Lbl x={600} y={264} size={13} fill="var(--ink-3)">
        {labels.marginal}
      </Lbl>
      <Note x={62} y={150} w={250} title={labels.safetyTitle} lines={[labels.safetyLine1, labels.safetyLine2]} color="var(--net-amber)" />
      <Note x={62} y={330} w={250} title={labels.safetyWhyTitle} lines={[labels.safetyWhyLine1, labels.safetyWhyLine2]} color="var(--danger)" />
    </motion.g>
  );
}

/* ---------- Step 4: where the amps come from ---------- */

function StepAmps({ labels }: { labels: Record<string, string> }) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* motor amps */}
      <rect x={150} y={160} width={240} height={80} rx={12} fill="var(--card)" stroke={DR_ACCENT} strokeWidth={1.8} className="dw-elev" />
      <Lbl x={270} y={190} size={15} weight={700} fill="var(--mod-drones-text)">
        {labels.motorsLabel}
      </Lbl>
      <Lbl x={270} y={218} size={20} weight={700} fill="var(--mod-drones-text)">
        {"≈ 15 A"}
      </Lbl>
      {/* avionics amps */}
      <rect x={570} y={160} width={240} height={80} rx={12} fill="var(--card)" stroke="var(--net-violet)" strokeWidth={1.8} className="dw-elev" />
      <Lbl x={690} y={190} size={15} weight={700} fill="var(--net-violet)">
        {labels.avionicsLabel}
      </Lbl>
      <Lbl x={690} y={218} size={20} weight={700} fill="var(--net-violet)">
        {"≈ 6 A"}
      </Lbl>
      {/* the sum */}
      <Lbl x={480} y={200} size={20} weight={700} fill="var(--ink-2)">
        {"+"}
      </Lbl>
      <path d="M 480 250 L 480 300" stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="4 5" />
      <Chip x={480} y={330} label="21 A" color="var(--danger)" fontSize={16} h={36} w={110} />
      <Note x={240} y={390} w={480} title={labels.ampsTitle} lines={[labels.ampsLine1, labels.ampsLine2]} color="var(--danger)" />
      <Lbl x={480} y={140} size={14} fill="var(--ink-2)">
        {labels.ampsHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- Step 5: the live calculator ---------- */

function StepLab({
  labels,
  mah,
  amps,
  onMah,
  onAmps,
  raw,
  safe,
}: {
  labels: Record<string, string>;
  mah: number;
  amps: number;
  onMah: (v: number) => void;
  onAmps: (v: number) => void;
  raw: number;
  safe: number;
}) {
  return (
    <motion.g initial={DR_INTRO} animate={DR_VISIBLE} transition={DR_EASE}>
      {/* capacity slider */}
      <Lbl x={200} y={168} size={13} fill="var(--ink-2)" anchor="start">
        {labels.capSlider}
      </Lbl>
      <SliderRail x={200} y={192} w={300} value={mah} min={2500} max={20000} step={500} onInput={onMah} ariaLabel={labels.capAria} />
      <Readout x={660} y={150} label={labels.telCapacity} value={`${mah}`} color={DR_ACCENT} w={150} />

      {/* current slider */}
      <Lbl x={200} y={248} size={13} fill="var(--ink-2)" anchor="start">
        {labels.ampSlider}
      </Lbl>
      <SliderRail x={200} y={272} w={300} value={amps} min={6} max={40} step={1} onInput={onAmps} ariaLabel={labels.ampAria} />
      <Readout x={660} y={208} label={labels.telCurrent} value={`${amps} A`} color="var(--danger)" w={150} />

      {/* results */}
      <Readout x={660} y={266} label={labels.rawLabel} value={`${raw.toFixed(1)} min`} color="var(--net-green)" w={150} />
      <Readout x={660} y={324} label={labels.safeLabel} value={`${safe.toFixed(1)} min`} color="var(--net-amber)" w={150} />

      {/* battery visual follows capacity */}
      <BatteryGlyph x={480} y={380} cells={Math.max(1, Math.round(mah / 3400))} level={0.9} />

      <Lbl x={480} y={440} size={12.5} fill="var(--ink-3)">
        {labels.labHint}
      </Lbl>
      <Note x={62} y={340} w={250} title={labels.labTitle} lines={[labels.labLine1, labels.labLine2]} color={DR_ACCENT} />
    </motion.g>
  );
}
