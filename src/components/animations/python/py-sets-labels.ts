/* ============================================================
   Py-sets scene labels (bilingual contract)
   ============================================================ */

export interface PySetsLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  duplicatesDissolve: string;
  secondCopy: string;
  memberChip: string;
  unionChip: string;
  intersectionChip: string;
  bothCircles: string;
  sharedOnly: string;
  hashTable: string;
  raceResult: string;
  inO1: string;
  /* — added in the PY2 rebuild (S0 walk-in / S1 slots / S2 flood /
     S3 dims / S4 race verdicts) — */
  walkIn: string;
  uniqueVerdict: string;
  varsTitle: string;
  slotGlows: string;
  emptiesQuiet: string;
  safeDelete: string;
  unionFlood: string;
  dimsOut: string;
  scanAll: string;
  instantJump: string;
}

export const PY_SETS_SCENE_LABELS: Record<"ar" | "en", PySetsLabels> = {
  ar: {
    title: "المجموعات في بايثون",
    s1Hint: "التكرار يذوب: المجموعة تستقبل 3 و 7 و 3 و 9 — فتذوب النسخة الثانية",
    s2Hint: "\u2066add()\u2069 يُدخل و \u2066discard()\u2069 يُخرج — بلا فهرس ولا ترتيب",
    s3Hint: "الاتحاد بالعامل |: عناصر المجموعتين كلها تُصبّ في دائرة واحدة",
    s4Hint: "التقاطع بالعامل &: لا يتوهج إلا الجزء المشترك بين الدائرتين",
    s5Hint: "سرّ السرعة: فحص العضوية in يقفز مباشرة عبر جدول التجزئة",
    duplicatesDissolve: "التكرار يذوب",
    secondCopy: "النسخة الثانية تذوب",
    memberChip: "العضوية",
    unionChip: "الاتحاد |",
    intersectionChip: "التقاطع &",
    bothCircles: "كلتا الدائرتين",
    sharedOnly: "المشترك فقط",
    hashTable: "جدول التجزئة",
    raceResult: "نتيجة السباق",
    inO1: "⁦O(1)⁩ ← in",
    walkIn: "العناصر تتجه إلى بوابة المجموعة",
    uniqueVerdict: "ثلاثة عناصر فريدة فقط",
    varsTitle: "المتغيرات",
    slotGlows: "الخانة الفارغة تتوهج ثم تُملأ",
    emptiesQuiet: "الخانة تفرغ بهدوء",
    safeDelete: "الحذف الآمن لا يغضب",
    unionFlood: "منطقة الاتحاد تغمر بالتلوين",
    dimsOut: "غير المشترك يخفت",
    scanAll: "⁦O(n)⁩ — يفحص كل عنصر",
    instantJump: "قفزة واحدة مباشرة",
  },
  en: {
    title: "Sets in Python",
    s1Hint: "duplicates dissolve: the set receives 3, 7, 3 and 9 — the second copy dissolves",
    s2Hint: "add() inserts and discard() removes — no index, no order",
    s3Hint: "union with |: both sets' elements pour into one circle",
    s4Hint: "intersection with &: only the shared region glows",
    s5Hint: "the speed secret: the in test jumps straight through the hash table",
    duplicatesDissolve: "duplicates dissolve",
    secondCopy: "the second copy dissolves",
    memberChip: "membership",
    unionChip: "union |",
    intersectionChip: "intersection &",
    bothCircles: "both circles",
    sharedOnly: "shared only",
    hashTable: "the hash table",
    raceResult: "the race result",
    inO1: "in → O(1)",
    walkIn: "the elements walk toward the set gate",
    uniqueVerdict: "three unique elements only",
    varsTitle: "variables",
    slotGlows: "the empty slot glows green, then fills",
    emptiesQuiet: "the slot empties quietly",
    safeDelete: "safe deletion gets angry at no one",
    unionFlood: "the union floods with tint",
    dimsOut: "everything else dims",
    scanAll: "O(n) — scans every element",
    instantJump: "one direct jump",
  },
};
