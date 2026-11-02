/* ============================================================
   Py-loops scene labels (bilingual contract)
   ============================================================ */

export interface PyLoopsLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  item: string;
  loopVar: string;
  rangeChip: string;
  exclusive: string;
  condLamp: string;
  bodyRuns: string;
  checkedFirst: string;
  continueChip: string;
  breakChip: string;
  elseRuns: string;
  noBreak: string;
  current: string;
  varsTitle: string;
  rangeYields: string;
  exitLoop: string;
  kept: string;
  skipped: string;
  neverReached: string;
}

export const PY_LOOPS_SCENE_LABELS: Record<"ar" | "en", PyLoopsLabels> = {
  ar: {
    title: "الحلقات في بايثون",
    s1Hint: "المسح حبةً حبة: المتغير item يمسك كلمة جديدة في كل دورة",
    s2Hint: "مصنع الأرقام: ⁦range(5)⁩ يفتح الصنبور — 0، 1، 2، 3، 4 ثم يُغلق",
    s3Hint: "ما دام الشرط صادقًا: المصباح يُفحص قبل كل دورة",
    s4Hint: "مسرّيا التحكم: continue تقفز و break توقف",
    s5Hint: "فرع الفشل الآمن: اكتملت الحلقة بلا break — فيعمل else",
    item: "العنصر",
    loopVar: "item",
    rangeChip: "⁦range(5)⁩",
    exclusive: "الحد مستثنى",
    condLamp: "مصباح الشرط",
    bodyRuns: "الجسم يعمل",
    checkedFirst: "يُفحص أولًا",
    continueChip: "continue",
    breakChip: "break",
    elseRuns: "else يعمل",
    noBreak: "لم يُطلق break",
    current: "الحالي",
    varsTitle: "المتغيرات",
    rangeYields: "⁦range(5)⁩ يولّد من 0 إلى 4 فقط — خمسة أرقام",
    exitLoop: "عند الصفر: خروج من الحلقة",
    kept: "أُبقي",
    skipped: "قُفز فوقه",
    neverReached: "لم يُصل إليه أبدًا",
  },
  en: {
    title: "Loops in Python",
    s1Hint: "walking bead by bead: item holds a new word on every turn",
    s2Hint: "the number factory: range(5) opens the faucet — 0, 1, 2, 3, 4 then shuts",
    s3Hint: "as long as the condition holds: the lamp is checked before every turn",
    s4Hint: "the two control levers: continue leaps, break halts",
    s5Hint: "the safe-failure branch: the loop finished without break — so else runs",
    item: "the item",
    loopVar: "item",
    rangeChip: "range(5)",
    exclusive: "the bound is excluded",
    condLamp: "the condition lamp",
    bodyRuns: "the body runs",
    checkedFirst: "checked first",
    continueChip: "continue",
    breakChip: "break",
    elseRuns: "else runs",
    noBreak: "no break fired",
    current: "current",
    varsTitle: "variables",
    rangeYields: "range(5) yields 0 through 4 only — five numbers",
    exitLoop: "at zero: exit the loop",
    kept: "kept",
    skipped: "skipped",
    neverReached: "never reached",
  },
};
