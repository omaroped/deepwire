/* ============================================================
   Py-operators scene labels (bilingual contract)
   ============================================================ */

export interface PyOperatorsLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  floorHint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  resultSlot: string;
  groupsOf: string;
  remainderLeft: string;
  climbRest: string;
  truthyNote: string;
  precedence: string;
  parenthesesWin: string;
  varsTitle: string;
}

export const PY_OPERATORS_SCENE_LABELS: Record<"ar" | "en", PyOperatorsLabels> = {
  ar: {
    title: "العمليات في بايثون",
    s1Hint: "عائلة الحساب: الجمع والطرح والضرب — والقسمة تُخرج عشريًا دائمًا",
    s2Hint: "القسمة الصحيحة والباقي: 7 // 2 تعطي 3، و 7 % 2 تعطي 1",
    floorHint: "سبع تفاحات في أطباق زوجية — ثلاثة أطباق وبقيت واحدة",
    s3Hint: "الأس والمقارنة: 2 ** 10 يعطي 1024، والمقارنات تعيد True أو False",
    s4Hint: "المنطق والصدقية: and و or و not تعالج البوابات",
    s5Hint: "الأقواس تحسم: \u20662 + 3 * 4\u2069 تعطي 14 — و \u2066(2 + 3) * 4\u2069 تعطي 20",
    resultSlot: "خانة النتيجة",
    groupsOf: "أطباق",
    remainderLeft: "الباقي",
    climbRest: "المتسلق يستريح عند 16 — والسلم يواصل النمو حتى 1024",
    truthyNote: "الصدقية: القيمة غير الصفرية وغير الفارغة تُعامَل كـ True",
    precedence: "الأسبقية",
    parenthesesWin: "الأقواس تغلب",
    varsTitle: "المتغيرات",
  },
  en: {
    title: "Operators in Python",
    s1Hint: "the arithmetic family — division alone always yields a decimal",
    s2Hint: "floor and remainder: 7 // 2 gives 3, and 7 % 2 gives 1",
    floorHint: "seven apples on pair-plates — three plates, one apple left",
    s3Hint: "power and comparison: 2 ** 10 gives 1024; comparisons return True or False",
    s4Hint: "logic and truthiness: and, or, not work the gates",
    s5Hint: "parentheses settle it: 2 + 3 * 4 gives 14 — and (2 + 3) * 4 gives 20",
    resultSlot: "the result slot",
    groupsOf: "plates",
    remainderLeft: "left over",
    climbRest: "the climber rests at 16 — the ladder keeps growing to 1024",
    truthyNote: "truthiness: a non-zero, non-empty value counts as True",
    precedence: "precedence",
    parenthesesWin: "parentheses win",
    varsTitle: "variables",
  },
};
