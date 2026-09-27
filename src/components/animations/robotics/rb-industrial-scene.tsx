"use client";

/* ============================================================
   M48 — rb-industrial guided scene (960×540)
   The Unimate FK arm. Poses are IK-verified 2-link math:
   S=(480,210) · L1=120 · L2=95
   Pickup P=(330,300): θ1=180°, θ2=−71.6°  (law of cosines)
   Drop  D=(640,300): θ1=1.9°,  θ2=63.1°
   The cycle is driven by the player clock (stepT) so scrubbing
   scrubs the arm. Bearings are static siblings ABOVE links.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Note, Bearing, DimLine, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";

const INTRO = { opacity: 0, y: 14 };
const VISIBLE = { opacity: 1, y: 0 };
const EASE = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const };

/* ---------- IK-verified pose table (t → pose) ---------- */

interface Pose {
  t: number;
  th1: number;
  th2: number;
  th3: number;
  grip: number; // 0 closed · 1 open
  payload: boolean;
}

const CYCLE: Pose[] = [
  { t: 0.0, th1: -80, th2: 100, th3: -40, grip: 0.5, payload: false }, // home
  { t: 0.12, th1: 180, th2: -71.6, th3: 161.6, grip: 1, payload: false }, // reach pickup (IK)
  { t: 0.18, th1: 180, th2: -71.6, th3: 161.6, grip: 0, payload: true }, // close
  { t: 0.32, th1: 130, th2: -30, th3: 60, grip: 0, payload: true }, // carry
  { t: 0.55, th1: 1.9, th2: 63.1, th3: -155, grip: 0, payload: true }, // above drop (IK)
  { t: 0.62, th1: 1.9, th2: 63.1, th3: -155, grip: 1, payload: false }, // open / release
  { t: 0.78, th1: -40, th2: 70, th3: -30, grip: 1, payload: false }, // retract
  { t: 1.0, th1: -80, th2: 100, th3: -40, grip: 0.5, payload: false }, // home
];

function poseAt(t: number): Pose {
  const tt = Math.max(0, Math.min(1, t));
  for (let i = 0; i < CYCLE.length - 1; i++) {
    const a = CYCLE[i];
    const b = CYCLE[i + 1];
    if (tt >= a.t && tt <= b.t) {
      const f = (tt - a.t) / Math.max(0.0001, b.t - a.t);
      // smoothstep for organic motion
      const s = f * f * (3 - 2 * f);
      const lerp = (x: number, y: number) => x + (y - x) * s;
      return {
        t: tt,
        th1: lerp(a.th1, b.th1),
        th2: lerp(a.th2, b.th2),
        th3: lerp(a.th3, b.th3),
        grip: lerp(a.grip, b.grip),
        payload: f > 0.5 ? b.payload : a.payload,
      };
    }
  }
  return CYCLE[CYCLE.length - 1];
}

/* ---------- the arm ---------- */

function Arm({ pose, showTags }: { pose: Pose; showTags: boolean }) {
  const { th1, th2, th3, grip, payload } = pose;
  const fingerSplay = 6 + grip * 10;
  return (
    <g>
      {/* base plate + column (static) */}
      <rect x={440} y={400} width={80} height={14} rx={5} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2} />
      <rect x={468} y={210} width={24} height={192} rx={8} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2} />
      <DimLine x1={440} y1={428} x2={520} y2={428} label="BASE" color="var(--ink-3)" />

      {/* shoulder group — rotates θ1 about (480,210) */}
      <g transform="translate(480 210)">
        <g transform={`rotate(${th1})`}>
          {/* upper arm */}
          <rect x={-7} y={-7} width={120 + 7} height={14} rx={7} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2} />
          {/* elbow group at tip */}
          <g transform="translate(120 0)">
            <g transform={`rotate(${th2})`}>
              <rect x={-6} y={-6} width={95 + 6} height={12} rx={6} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2} />
              {/* wrist group at forearm tip */}
              <g transform="translate(95 0)">
                <g transform={`rotate(${th3})`}>
                  <rect x={-5} y={-5} width={26} height={10} rx={4} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={2} />
                  {/* gripper fingers */}
                  <g transform="translate(26 0)">
                    <rect x={0} y={-fingerSplay - 4} width={16} height={5} rx={2.5} fill="var(--mod-robotics)" />
                    <rect x={0} y={fingerSplay - 1} width={16} height={5} rx={2.5} fill="var(--mod-robotics)" />
                    {/* payload rides the chain (FK law) */}
                    {payload ? (
                      <rect x={14} y={-7} width={22} height={14} rx={3} fill="var(--net-amber)" stroke="var(--stage-ink)" strokeWidth={1} />
                    ) : null}
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* static bearings ABOVE the rotating links — pivots visibly fixed */}
      <Bearing x={480} y={210} n={showTags ? 1 : undefined} r={11} active />
      <g transform="translate(480 210)">
        <g transform={`rotate(${th1})`}>
          <Bearing x={120} y={0} n={showTags ? 2 : undefined} r={9} active />
          <g transform="translate(120 0)">
            <g transform={`rotate(${th2})`}>
              <Bearing x={95} y={0} n={showTags ? 3 : undefined} r={8} active />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}

/* ---------- the scene ---------- */

export function RbIndustrialScene({ step, stepT = 0, labels }: GuidedSceneProps<RbIndustrialLabels>) {
  const t = step === 2 ? stepT : 0.14; // step 3 follows the player clock
  const pose = poseAt(t);
  return (
    <Scene title={labels.title} dwg="DWG RBT-03 · UNIMATE 1961" accentVar="var(--mod-robotics)">
      <Lbl x={480} y={54} size={20} weight={700}>
        {labels.title}
      </Lbl>

      {/* machine (pickup side) */}
      <DeviceBlock x={330} y={330} label={labels.dieCast} note={labels.dieCastNote} />
      {/* output belt (drop side) */}
      <BeltBlock x={640} y={330} label={labels.output} />
      {/* landed part appears once released */}
      {step === 2 && t > 0.62 ? (
        <rect x={626} y={292} width={22} height={14} rx={3} fill="var(--net-amber)" stroke="var(--stage-ink)" strokeWidth={1} />
      ) : null}

      <Arm pose={step === 0 ? poseAt(0) : pose} showTags={step === 1} />

      {step === 0 ? <StepContext labels={labels} /> : null}
      {step === 1 ? <StepAnatomy labels={labels} /> : null}
      {step === 2 ? <StepCycle labels={labels} pose={pose} /> : null}
      {step === 3 ? <StepWhy labels={labels} /> : null}
      {step === 4 ? <StepImpact labels={labels} /> : null}
    </Scene>
  );
}

/* ---------- furniture ---------- */

function DeviceBlock({ x, y, label, note }: { x: number; y: number; label: string; note: string }) {
  return (
    <g>
      <rect x={x - 55} y={y - 30} width={110} height={74} rx={10} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      <rect x={x - 38} y={y - 12} width={76} height={34} rx={5} fill="none" stroke="var(--ink-3)" strokeWidth={1.6} />
      <circle cx={x - 21} cy={y + 5} r={4} fill="var(--net-amber)" />
      <circle cx={x + 21} cy={y + 5} r={4} fill="var(--net-amber)" />
      <Lbl x={x} y={y + 62} size={14} fill="var(--ink-2)">
        {label}
      </Lbl>
      <Lbl x={x} y={y - 46} size={12.5} fill="var(--ink-2)">
        {note}
      </Lbl>
    </g>
  );
}

function BeltBlock({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x - 70} y={y + 6} width={140} height={12} rx={6} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
      {[...Array(5)].map((_, i) => (
        <circle key={i} cx={x - 52 + i * 26} cy={y + 22} r={5} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.6} />
      ))}
      <Lbl x={x} y={y + 62} size={14} fill="var(--ink-2)">
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- step 1: context ---------- */

function StepContext({ labels }: { labels: RbIndustrialLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Chip x={810} y={140} label="1961" color="var(--mod-robotics)" fontSize={16} h={34} />
      <Note x={700} y={170} w={210} title={labels.contextTitle} lines={[labels.contextText]} color="var(--mod-robotics)" />
      <Lbl x={480} y={486} size={15} fill="var(--ink-2)">
        {labels.contextHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- step 2: anatomy ---------- */

function StepAnatomy({ labels }: { labels: RbIndustrialLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Note x={92} y={120} w={240} title={labels.chainTitle} lines={[labels.chain1, labels.chain2, labels.chain3]} color="var(--mod-robotics)" />
      {/* θ labels near joints */}
      <Lbl x={516} y={196} size={14} fill="var(--mod-robotics-text)">
        θ1
      </Lbl>
      <Lbl x={470} y={80} size={14} fill="var(--mod-robotics-text)">
        θ2
      </Lbl>
      <Lbl x={620} y={90} size={14} fill="var(--mod-robotics-text)">
        θ3
      </Lbl>
      <Lbl x={480} y={486} size={15} fill="var(--ink-2)">
        {labels.anatomyHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- step 3: the cycle (player-clock driven) ---------- */

function StepCycle({ labels, pose }: { labels: RbIndustrialLabels; pose: Pose }) {
  /* state-sync rulebook: phase badge follows the pose */
  const t = pose.t;
  let phase = labels.phaseHome;
  if (t >= 0.12 && t < 0.18) phase = labels.phaseReach;
  else if (t >= 0.18 && t < 0.32) phase = labels.phaseGrip;
  else if (t >= 0.32 && t < 0.62) phase = labels.phaseSwing;
  else if (t >= 0.62 && t < 0.78) phase = labels.phaseRelease;
  else if (t >= 0.78) phase = labels.phaseHome;
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <rect x={680} y={110} width={230} height={58} rx={12} fill="var(--card)" stroke="var(--mod-robotics)" strokeWidth={1.6} />
      <Lbl x={795} y={132} size={12.5} fill="var(--ink-2)">
        {labels.phaseLabel}
      </Lbl>
      <Lbl x={795} y={154} size={15} fill="var(--mod-robotics-text)" weight={700}>
        {phase}
      </Lbl>
      <Lbl x={480} y={486} size={15} fill="var(--ink-2)">
        {labels.cycleHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- step 4: why it worked ---------- */

function StepWhy({ labels }: { labels: RbIndustrialLabels }) {
  const stats = [
    { y: 120, v: "±0.05", unit: "inch", label: labels.statRepeatability },
    { y: 196, v: "24/7", unit: "hours", label: labels.statUptime },
    { y: 272, v: "0", unit: labels.statInjuriesUnit, label: labels.statSafety },
  ];
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {stats.map((s, i) => (
        <motion.g key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.15, ...EASE }}>
          <rect x={700} y={s.y} width={230} height={64} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.4} />
          {/* value top-left, unit top-right (M15: value and label never share a band) */}
          <Lbl x={716} y={s.y + 30} size={26} weight={700} anchor="start" baseline="alphabetic" fill="var(--mod-robotics-text)">
            {s.v}
          
            </Lbl>
          <Lbl x={914} y={s.y + 26} size={12.5} fill="var(--ink-2)" anchor="end">
            {s.unit}
          </Lbl>
          {/* label spans the full card width below the value */}
          <Lbl x={716} y={s.y + 49} size={13.5} fill="var(--ink-2)" anchor="start">
            {s.label}
          </Lbl>
        </motion.g>
      ))}
      <Check x={676} y={272} size={20} color="var(--net-green)" />
      <Lbl x={480} y={486} size={15} fill="var(--ink-2)">
        {labels.whyHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- step 5: economic impact ---------- */

function StepImpact({ labels }: { labels: RbIndustrialLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      {/* M15: sized so the longest locale (EN) wraps to ≤5 rows of 20px —
          bottom edge clears the persistent "hazardous job" stage label band */}
      <Note x={92} y={112} w={340} lineH={20} title={labels.impactTitle} lines={[labels.impact1, labels.impact2, labels.impact3]} color="var(--mod-robotics)" />
      {/* rising adoption ticks */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.rect
          key={i}
          x={660 + i * 42}
          y={400 - (i + 1) * 42}
          width={28}
          height={(i + 1) * 42}
          rx={5}
          fill="var(--mod-robotics)"
          opacity={0.28 + i * 0.12}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 0.28 + i * 0.12, scaleY: 1 }}
          transition={{ delay: 0.2 + i * 0.1, duration: 0.35 }}
          style={{ transformOrigin: `660px 400px` }}
        />
      ))}
      <line x1={650} y1={400} x2={930} y2={400} stroke="var(--ink-3)" strokeWidth={1.6} />
      <Lbl x={790} y={424} size={13} fill="var(--ink-2)">
        {labels.adoptionAxis}
      </Lbl>
      <Lbl x={480} y={486} size={15} fill="var(--ink-2)">
        {labels.impactHint}
      </Lbl>
    </motion.g>
  );
}

/* ---------- labels ---------- */

export interface RbIndustrialLabels {
  title: string;
  dieCast: string;
  dieCastNote: string;
  output: string;
  contextTitle: string;
  contextText: string;
  contextHint: string;
  chainTitle: string;
  chain1: string;
  chain2: string;
  chain3: string;
  anatomyHint: string;
  phaseLabel: string;
  phaseHome: string;
  phaseReach: string;
  phaseGrip: string;
  phaseSwing: string;
  phaseRelease: string;
  cycleHint: string;
  statRepeatability: string;
  statUptime: string;
  statSafety: string;
  statInjuriesUnit: string;
  whyHint: string;
  impactTitle: string;
  impact1: string;
  impact2: string;
  impact3: string;
  adoptionAxis: string;
  impactHint: string;
}

export const RB_INDUSTRIAL_SCENE_LABELS: Record<"ar" | "en", RbIndustrialLabels> = {
  ar: {
    title: "الروبوت الصناعي — Unimate",
    dieCast: "ماكينة السباكة",
    dieCastNote: "مهمة خطيرة",
    output: "حزام الإخراج",
    contextTitle: "خط الإنتاج، 1961",
    contextText: "مصنع Ternstedt التابع لجنرال موتورز: أول ذراع صناعية تعمل بين البشر على خط حقيقي.",
    contextHint: "الذراع تنقل قطعًا معدنية ساخنة من ماكينة السباكة إلى حزام الإخراج",
    chainTitle: "سلسلة الحركة",
    chain1: "1 الكتف θ1 — يلف الذراع كلها",
    chain2: "2 المرفق θ2 — يمدّ الوصول ويقرّبه",
    chain3: "3 الرسغ θ3 — يوجّه القابض بدقة",
    anatomyHint: "ثلاثة مفاصل دوّارة مترابطة: كل مفصل يدور في إطار المفصل الذي قبله",
    phaseLabel: "مرحلة الدورة",
    phaseHome: "وضع الاستعداد",
    phaseReach: "الوصول إلى القطعة",
    phaseGrip: "إغلاق القابض",
    phaseSwing: "النقل عبر القوس",
    phaseRelease: "الفتح والإفلات",
    cycleHint: "دورة كاملة: استعداد ← وصول ← إمساك ← نقل ← إفلات ← عودة — اسحبوا شريط التقدم للتحكم بالذراع",
    statRepeatability: "تكرار الموضع",
    statUptime: "تشغيل متواصل",
    statSafety: "إصابات عمال",
    statInjuriesUnit: "إصابة",
    whyHint: "دقة لا تتعب ولا تخاف: لهذا استُبدلت بها أخطر وظيفة في المصنع",
    impactTitle: "الأثر الاقتصادي",
    impact1: "ذراع واحدة عملت بدل ثلاث ورديات كاملة.",
    impact2: "استرد المصنع ثمنها خلال عامين فقط.",
    impact3: "ثم انتشرت الأذرع في كل مصنع تقريبًا.",
    adoptionAxis: "أعداد الروبوتات الصناعية عبر الزمن",
    impactHint: "من ذراع واحدة عام 1961 إلى ملايين الأذرع في مصانع العالم اليوم",
  },
  en: {
    title: "The Industrial Robot — Unimate",
    dieCast: "Die-cast machine",
    dieCastNote: "hazardous job",
    output: "Output belt",
    contextTitle: "The production line, 1961",
    contextText: "GM's Ternstedt plant: the first industrial arm working among humans on a real line.",
    contextHint: "The arm moves hot metal castings from the die-cast machine to the output belt",
    chainTitle: "The kinematic chain",
    chain1: "1 Shoulder θ1 — rotates the whole arm",
    chain2: "2 Elbow θ2 — extends and folds reach",
    chain3: "3 Wrist θ3 — aims the gripper precisely",
    anatomyHint: "Three linked revolute joints: each rotates inside its parent's frame",
    phaseLabel: "Cycle phase",
    phaseHome: "Home",
    phaseReach: "Reach the part",
    phaseGrip: "Close gripper",
    phaseSwing: "Swing across",
    phaseRelease: "Open & release",
    cycleHint: "Full cycle: home → reach → grip → swing → release → return — drag the progress bar to drive the arm",
    statRepeatability: "Positional repeatability",
    statUptime: "Continuous operation",
    statSafety: "Worker injuries",
    statInjuriesUnit: "injuries",
    whyHint: "Precision that never tires and never fears: that's why it replaced the plant's most dangerous job",
    impactTitle: "Economic impact",
    impact1: "One arm replaced three full shifts.",
    impact2: "The plant recouped its cost within two years.",
    impact3: "Arms then spread to virtually every factory.",
    adoptionAxis: "Industrial robots over time",
    impactHint: "From one arm in 1961 to millions across the world's factories today",
  },
};
