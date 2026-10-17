/* ============================================================
   Rb-ik scene labels (bilingual contract)
   AR truth grounded in courses/robotics/concepts/rb-ik/content.yaml
   ============================================================ */

export interface RbIkLabels {
  title: string;
  /* step 1 — flip: the question reverses */
  s1Hint: string;
  fkRow: string;
  ikRow: string;
  target: string;
  /* step 2 — two answers to one target */
  s2Hint: string;
  elbowUp: string;
  elbowDown: string;
  solverPicks: string;
  /* step 3 — when the solution vanishes */
  s3Hint: string;
  boundary: string;
  outOfReach: string;
  solved: string;
  /* step 4 — why harder than forward */
  s4Hint: string;
  fkOnePass: string;
  ikIterate: string;
  /* step 5 — everywhere */
  s5Hint: string;
  pen: string;
  foot: string;
  scalpel: string;
}

export const RB_IK_SCENE_LABELS: Record<"ar" | "en", RbIkLabels> = {
  ar: {
    title: "الحركة العكسية",
    s1Hint: "الأمامية: زوايا معلومة وموضع مجهول — هنا الهدف مثبّت والزوايا هي المجهول",
    fkRow: "الأمامية: الزوايا معلومة والموضع مجهول",
    ikRow: "العكسية: الهدف معلوم والزوايا مجهولة",
    target: "الهدف",
    s2Hint: "هدف واحد وحلّان: مرفق لأعلى أو مرفق لأسفل — والوصول نفسه بالتمام",
    elbowUp: "مرفق لأعلى",
    elbowDown: "مرفق لأسفل",
    solverPicks: "الحلّان متكافئان والاختيار قرار الحلّال",
    s3Hint: "ابتعد بالهدف عن أقصى امتداد: تبسط الذراع وتتوقف — لا حلّ خارج النطاق",
    boundary: "حد النطاق",
    outOfReach: "لا زوايا تبلغ هنا",
    solved: "وُصل الهدف",
    s4Hint: "الأمامية ضربة واحدة؛ العكسية تخمين فتخمين حتى تستقر على الحل",
    fkOnePass: "الأمامية: حساب مباشر بجواب واحد",
    ikIterate: "العكسية: معادلات تخمين فتخمين",
    s5Hint: "قلم إلى خط، وقدم إلى موضع خطوة، وأداة إلى نقطة — كلها أسئلة عكسية",
    pen: "قلم يرسم خطًا",
    foot: "قدم إلى خطوة",
    scalpel: "أداة جراحة",
  },
  en: {
    title: "Inverse Kinematics",
    s1Hint: "forward: angles known — here the target is pinned, the angles unknown",
    fkRow: "forward: angles known, position unknown",
    ikRow: "inverse: target known, angles unknown",
    target: "the target",
    s2Hint: "one target, two answers: elbow up or elbow down — the very same reach",
    elbowUp: "elbow up",
    elbowDown: "elbow down",
    solverPicks: "both answers equal — the solver picks",
    s3Hint: "push the target past full reach: the arm straightens and stops — no solution",
    boundary: "the reach boundary",
    outOfReach: "no angles reach here",
    solved: "target reached",
    s4Hint: "forward is one pass; inverse guesses again and again until it settles",
    fkOnePass: "forward: direct math, one answer",
    ikIterate: "inverse: guess after guess",
    s5Hint: "pen to line, foot to foothold, tool to point — all inverse questions",
    pen: "pen to a line",
    foot: "foot to a foothold",
    scalpel: "surgical tool",
  },
};
