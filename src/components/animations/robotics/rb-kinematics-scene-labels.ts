/* ============================================================
   Rb-kinematics scene labels (bilingual contract) — D5 rebuild
   AR truth grounded in courses/robotics/concepts/rb-kinematics/
   content.yaml (joint chain, DOF = 3, angles in / position out,
   the FK chain of rotations, workspace ring, why six joints);
   EN mirrors it. One key per Lbl usage — the .tsx carries
   geometry and math tokens only, zero prose literals.

   Step map (six steps): 0 meet · 1 dof · 2 fk · 3 chain (new) ·
   4 workspace · 5 why. The s1..s5 Hint keys keep their historic
   step names (s3 = fk); the inserted chain step owns chainHint.
   Arabic keeps the technical tokens Latin (FK, x, y, sin — R6).
   ============================================================ */

export interface RbKinematicsLabels {
  title: string;
  /** the labels tree knows its own language — the formatters need it */
  lang: "ar" | "en";
  /** the metre unit word — coordinate readouts stay in metres */
  unitM: string;
  /* step 0 — meet the chain: joints + stiff links */
  s1Hint: string;
  joint: string;
  link: string;
  gripper: string;
  basePlate: string;
  /* step 1 — count DOF: one arc per joint */
  s2Hint: string;
  dofCount: string;
  oneArc: string;
  /* step 2 — angles in, position out (the metre readout) */
  s3Hint: string;
  anglesIn: string;
  positionOut: string;
  oneAnswer: string;
  toolXy: string;
  toolPosM: string;
  /* step 3 — FK is a chain of rotations (new) */
  chainHint: string;
  chainLedger: string;
  chainYNote: string;
  chainDone: string;
  /* step 4 — the workspace ring */
  s4Hint: string;
  reachRing: string;
  insideReach: string;
  beyond: string;
  /* step 5 — why six joints */
  s5Hint: string;
  /* FL63 (w5c): the DOF readout under the counter — the arrow flips
     per lang (the one-glyph class, vpn/tcp-udp precedent). */
  dofFromTo: string;
  verdict: string;
}

export const RB_KINEMATICS_SCENE_LABELS: Record<"ar" | "en", RbKinematicsLabels> = {
  ar: {
    lang: "ar",
    unitM: "م",
    title: "درجات الحرية والحركة الأمامية",
    s1Hint: "من الكتف إلى اليد: وصلة صلبة، فمفصل، فوصلة، فمفصل — سلسلة واحدة",
    joint: "المفصل — هنا تولد الحركة",
    link: "الوصلة — عمود صلب لا ينثني",
    gripper: "المقبض — الطرف الذي نحسبه",
    basePlate: "القاعدة الثابتة",
    s2Hint: "جمّد الكل وحرّك مفصلًا واحدًا: قوس واحد — ثلاثة أقواس، إذن ثلاث درجات",
    dofCount: "ثلاث حركات مستقلة = ثلاث درجات حرية",
    oneArc: "قوس واحد لكل مفصل",
    s3Hint: "الحركة الأمامية: زوايا تدخل، فموضع حتمي يخرج",
    anglesIn: "الزوايا تدخل",
    positionOut: "الموضع يخرج",
    oneAnswer: "زوايا واحدة، وجواب واحد لا يتغير",
    toolXy: "موضع الطرف x , y",
    toolPosM: "من الإطار الأساسي، بالمتر",
    chainHint: "الحركة الأمامية FK سلسلة دوران: كل مفصل يدير الوصلات التي بعده — نجمع الحدود واحدًا واحدًا حتى موضع الطرف",
    chainLedger: "سجل الحدود — المجاميع الجارية (م)",
    chainYNote: "y كذلك بـ sin",
    chainDone: "ثلاثة حدود، وموضع واحد حتمي",
    s4Hint: "الطرف يتأرجح فيرسم حلقة الوصول: داخلها ممكن، وخارجها مستحيل",
    reachRing: "نطاق الوصول",
    insideReach: "داخلها: كل ما يمكن بلوغه",
    beyond: "خارجها: مستحيل مهما جهدت",
    s5Hint: "الموضع يحتاج ثلاثة أرقام والاتجاه ثلاثة — ست درجات تكفي تمامًا",
    /* R6 one digit system: Arabic-Indic, and the source is the TRUE READING
       order ("٣" first, the dns questionsValue RTL-forward convention). Arabic-Indic
       digits + the arrow resolve as ONE RTL run, so the SVG label renders the
       run REVERSED: ٦ leftmost, ٣ first-read rightmost, ← pointing forward.
       Do NOT token-reverse this string and do NOT re-Latinize the digits —
       the ar-digits law L4 pins it exactly (docs/evidence/D/FL63/r2). */
    dofFromTo: "٣ ← ٦",
    verdict: "ستة مفاصل تمنح موضعًا واتجاهًا معًا",
  },
  en: {
    lang: "en",
    unitM: "m",
    title: "DOF & Forward Kinematics",
    s1Hint: "from shoulder to hand: link, joint, link, joint — one stiff chain",
    joint: "joint — where motion is born",
    link: "link — a stiff rod, it never bends",
    gripper: "the gripper — the tip we compute",
    basePlate: "the fixed base",
    s2Hint: "freeze all, move one joint: one arc — three arcs, so three DOF",
    dofCount: "three independent motions = three DOF",
    oneArc: "one arc per joint",
    s3Hint: "forward kinematics: angles go in, one certain position comes out",
    anglesIn: "angles go in",
    positionOut: "position comes out",
    oneAnswer: "one set of angles, one certain answer",
    toolXy: "tool position x , y",
    toolPosM: "from the base frame, in metres",
    chainHint: "forward kinematics FK is a chain of rotations: each joint turns every link after it — we sum the terms one by one up to the tool position",
    chainLedger: "the term ledger — running sums (m)",
    chainYNote: "y likewise, with sin",
    chainDone: "three terms, one certain position",
    s4Hint: "the swaying tip paints the reach ring: reachable inside, never outside",
    reachRing: "the workspace",
    insideReach: "inside: everything reachable",
    beyond: "beyond: impossible however hard you try",
    s5Hint: "position needs three numbers, orientation three more — six suffice",
    dofFromTo: "3 → 6",
    verdict: "six joints give position and orientation",
  },
};
