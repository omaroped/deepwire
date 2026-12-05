/* ============================================================
   Py-conditions scene labels (bilingual contract)
   ============================================================ */

export interface PyConditionsLabels {
  title: string;
  s1Hint: string;
  s1Question: string;
  s2Hint: string;
  ifBranch: string;
  elseBranch: string;
  executed: string;
  skipped: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  indentation: string;
  deeper: string;
  ternaryLine: string;
  trueChip: string;
  falseChip: string;
  s1Verdict: string;
  notRead: string;
  firstTrue: string;
  s4Return: string;
  varsTitle: string;
}

export const PY_CONDITIONS_SCENE_LABELS: Record<"ar" | "en", PyConditionsLabels> = {
  ar: {
    title: "الشروط في بايثون",
    s1Hint: "مفترق السؤال: المصباح يُقيَّم — صادق أم كاذب؟",
    s1Question: "score >= 90",
    s2Hint: "فرعان لا ثالث لهما: الكتلة المتزاحة تُنفَّذ والأخرى تُقفز فوقها",
    ifBranch: "فرع if",
    elseBranch: "فرع else",
    executed: "نُفِّذ",
    skipped: "قُفز فوقه",
    s3Hint: "سلسلة الفحوص: if ثم elif ثم else — الأول يفشل فالثاني يصدق",
    s4Hint: "شرط داخل شرط: الإزاحة الأعمق تفتح كتلة أعمق",
    /* the code rides one LTR isolate with no-break spaces, so the greedy wrap keeps it whole on line 2 (split across lines, the RTL bidi reordered its tokens) */
    s5Hint: "اختيار في سطر واحد: \u2066label\u00a0=\u00a0\"ناجح\"\u00a0if\u00a0score\u00a0>=\u00a060\u00a0else\u00a0\"راسب\"\u2069",
    indentation: "الإزاحة",
    deeper: "أعمق",
    ternaryLine: "السطر الثلاثي",
    trueChip: "True",
    falseChip: "False",
    s1Verdict: "الجواب bool — لا ثالث له",
    notRead: "ما بعدها لا يُقرأ أصلًا",
    firstTrue: "أول شرط يصدق وحده يُنفَّذ",
    s4Return: "عاد صعودًا: الكتلة أُغلقت",
    varsTitle: "المتغيرات",
  },
  en: {
    title: "Conditions in Python",
    s1Hint: "the question fork: the lamp is evaluated — true or false?",
    s1Question: "score >= 90",
    s2Hint: "two branches, no third: one indented block runs, the other is leapt over",
    ifBranch: "the if branch",
    elseBranch: "the else branch",
    executed: "executed",
    skipped: "skipped",
    s3Hint: "the chain of checks: if, elif, else — the first fails, the second passes",
    s4Hint: "a condition within a condition: deeper indentation opens a deeper block",
    s5Hint: "choosing in one line: label = \"pass\" if score >= 60 else \"fail\"",
    indentation: "indentation",
    deeper: "deeper",
    ternaryLine: "the one-line ternary",
    trueChip: "True",
    falseChip: "False",
    s1Verdict: "the answer is bool — no third",
    notRead: "nothing past it is even read",
    firstTrue: "the first true check alone runs",
    s4Return: "climbs back up: the block closed",
    varsTitle: "variables",
  },
};
