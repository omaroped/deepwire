/* ============================================================
   M80 — Robotics playground labels (bilingual; AR source of truth)
   Math tokens (θ1, L1, c2, FK, IK, mm, °) stay LTR Latin by
   convention — the same law as the rb-industrial scene.
   ============================================================ */

import type { Lang } from "@/lib/i18n/dictionaries";

export interface RoboticsLabLabels {
  stageTitle: string;
  stageHint: string;
  base: string;
  link1: string;
  link2: string;
  wrist: string;
  gripper: string;
  target: string;
  wristPoint: string;
  reachMax: string;
  reachMin: string;
  angleAt: Record<"th1" | "th2" | "th3", string>;
  outOfReachStamp: string;
  deliveredStamp: string;
  oracleBadge: string;
  math: {
    target: string;
    wristFormula: string;
    cosinesFormula: string;
    theta2: string;
    theta1: string;
    theta3: string;
    fkCheck: string;
    reachable: string;
    unreachable: string;
    distanceShort: string;
    phiLabel: string;
    phiRadial: string;
    phiManual: string;
  };
}

export const ROBOTICS_LAB_LABELS: Record<Lang, RoboticsLabLabels> = {
  ar: {
    stageTitle: "ملعب الروبوتات — اسحبوا الهدف واحسبوا الزوايا",
    stageHint: "اسحبوا دائرة الهدف — الذراع تحسب زواياها في اللحظة نفسها",
    base: "القاعدة",
    link1: "الوصلة 1 — L1 = 110",
    link2: "الوصلة 2 — L2 = 85",
    wrist: "الرسغ — L3 = 40",
    gripper: "القابض",
    target: "الهدف",
    wristPoint: "نقطة الرسغ W",
    reachMax: "أقصى مدى 235",
    reachMin: "حد داخلي 25",
    angleAt: { th1: "θ1 الكتف", th2: "θ2 المرفق", th3: "θ3 الرسغ" },
    outOfReachStamp: "خارج المدى",
    deliveredStamp: "الوصول تام",
    oracleBadge: "مُطابِق لأوراكل Python (numpy) — 94 حالة",
    math: {
      target: "الهدف T = (x, y)",
      wristFormula: "W = T − L3·(cos φ, sin φ)",
      cosinesFormula: "c₂ = (r² − L1² − L2²) / (2·L1·L2)",
      theta2: "θ2 = ±acos(c₂)",
      theta1: "θ1 = atan2(Wy, Wx) − atan2(L2·sin θ2, L1 + L2·cos θ2)",
      theta3: "θ3 = φ − θ1 − θ2",
      fkCheck: "تحقّق FK: نهاية الذراع",
      reachable: "الهدف في متناول الذراع",
      unreachable: "الهدف خارج المدى — الذراع ممدودة بالكامل",
      distanceShort: "يبعد عن الحدود",
      phiLabel: "زاوية القابض φ",
      phiRadial: "تلقائية (شعاعية)",
      phiManual: "يدوية",
    },
  },
  en: {
    stageTitle: "Robotics playground — drag the target, read the angles",
    stageHint: "Drag the target circle — the arm solves its angles in the same instant",
    base: "Base",
    link1: "Link 1 — L1 = 110",
    link2: "Link 2 — L2 = 85",
    wrist: "Wrist — L3 = 40",
    gripper: "Gripper",
    target: "Target",
    wristPoint: "Wrist point W",
    reachMax: "Max reach 235",
    reachMin: "Inner limit 25",
    angleAt: { th1: "Shoulder θ1", th2: "Elbow θ2", th3: "Wrist θ3" },
    outOfReachStamp: "OUT OF REACH",
    deliveredStamp: "REACHED",
    oracleBadge: "Verified against the Python (numpy) oracle — 94 cases",
    math: {
      target: "Target T = (x, y)",
      wristFormula: "W = T − L3·(cos φ, sin φ)",
      cosinesFormula: "c₂ = (r² − L1² − L2²) / (2·L1·L2)",
      theta2: "θ2 = ±acos(c₂)",
      theta1: "θ1 = atan2(Wy, Wx) − atan2(L2·sin θ2, L1 + L2·cos θ2)",
      theta3: "θ3 = φ − θ1 − θ2",
      fkCheck: "FK check: end effector",
      reachable: "Target is within the arm's reach",
      unreachable: "Target is out of reach — arm fully stretched",
      distanceShort: "beyond the boundary by",
      phiLabel: "Gripper angle φ",
      phiRadial: "auto (radial)",
      phiManual: "manual",
    },
  },
};
