/* ============================================================
   Rb-kinematics scene labels (bilingual contract)
   AR truth grounded in courses/robotics/concepts/rb-kinematics/
   content.yaml (joint chain, DOF = 3, angles in / position out,
   workspace ring, why six joints); EN mirrors it. One key per
   Lbl usage — the .tsx carries geometry only, zero text literals.
   ============================================================ */

export interface RbKinematicsLabels {
  title: string;
  /* step 1 — meet the chain: joints + stiff links */
  s1Hint: string;
  joint: string;
  link: string;
  gripper: string;
  basePlate: string;
  /* step 2 — count DOF: one arc per joint */
  s2Hint: string;
  dofCount: string;
  oneArc: string;
  /* step 3 — angles in, position out */
  s3Hint: string;
  anglesIn: string;
  positionOut: string;
  oneAnswer: string;
  /* step 4 — the workspace ring */
  s4Hint: string;
  reachRing: string;
  insideReach: string;
  beyond: string;
  /* step 5 — why six joints */
  s5Hint: string;
  verdict: string;
}

export const RB_KINEMATICS_SCENE_LABELS: Record<"ar" | "en", RbKinematicsLabels> = {
  ar: {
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
    s4Hint: "الطرف يتأرجح فيرسم حلقة الوصول: داخلها ممكن، وخارجها مستحيل",
    reachRing: "نطاق الوصول",
    insideReach: "داخلها: كل ما يمكن بلوغه",
    beyond: "خارجها: مستحيل مهما جهدت",
    s5Hint: "الموضع يحتاج ثلاثة أرقام والاتجاه ثلاثة — ست درجات تكفي تمامًا",
    verdict: "ستة مفاصل تمنح موضعًا واتجاهًا معًا",
  },
  en: {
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
    s4Hint: "the swaying tip paints the reach ring: reachable inside, never outside",
    reachRing: "the workspace",
    insideReach: "inside: everything reachable",
    beyond: "beyond: impossible however hard you try",
    s5Hint: "position needs three numbers, orientation three more — six suffice",
    verdict: "six joints give position and orientation",
  },
};
