/* ============================================================
   Py-types scene labels (bilingual contract)
   ============================================================ */

export interface PyTypesLabels {
  varsTitle: string;
  title: string;
  s1Hint: string;
  intValue: string;
  strValue: string;
  badgePart: string;
  s2Hint: string;
  doubling: string;
  noOverflow: string;
  noCeiling: string;
  digitsCount: string;
  s3Hint: string;
  floatMachine: string;
  unexpectedTail: string;
  bits64: string;
  s4Hint: string;
  sealed: string;
  rejection: string;
  immutable: string;
  s5Hint: string;
  nameFlips: string;
  typeFollowsValue: string;
  dynamicChip: string;
}

export const PY_TYPES_SCENE_LABELS: Record<"ar" | "en", PyTypesLabels> = {
  ar: {
    title: "الأنواع في بايثون",
    s1Hint: "الشارة جزء من القيمة نفسها — لا من الاسم",
    intValue: "قيمة رقمية",
    strValue: "قيمة نصية",
    badgePart: "الشارة على القيمة",
    s2Hint: "العدد الصحيح بلا سقف: المضاعفة تستمر ولا يظهر أي تحذير فيض",
    doubling: "المضاعفة تتواصل",
    noOverflow: "لا تحذير فيض",
    noCeiling: "بلا سقف",
    digitsCount: "عدد الأرقام",
    s3Hint: "العشري بدقة 64 بت: 0.1 + 0.2 يظهر بذيل غير متوقع",
    floatMachine: "آلة الجمع العشرية",
    unexpectedTail: "ذيل غير متوقع",
    bits64: "IEEE 754 · 64 بت",
    s4Hint: "النص يونيكود محكم: التبديل يُصدّ فورًا — str غير قابل للتغيير",
    sealed: "محكم",
    rejection: "TypeError!",
    immutable: "غير قابل للتغيير",
    s5Hint: "الاسم يتحول والقيمة تصفّ: النوع صفة القيمة لا الاسم",
    nameFlips: "الاسم يتحول",
    typeFollowsValue: "النوع يتبع القيمة",
    dynamicChip: "كتابة ديناميكية",
    varsTitle: "المتغيرات",
  },
  en: {
    title: "Types in Python",
    s1Hint: "the badge belongs to the value itself — never to the name",
    intValue: "a number value",
    strValue: "a text value",
    badgePart: "the badge rides the value",
    s2Hint: "the integer has no ceiling: doubling continues and no overflow warning ever appears",
    doubling: "doubling goes on",
    noOverflow: "no overflow warning",
    noCeiling: "no ceiling",
    digitsCount: "digit count",
    s3Hint: "the 64-bit decimal: 0.1 + 0.2 shows an unexpected tail",
    floatMachine: "the decimal adding machine",
    unexpectedTail: "an unexpected tail",
    bits64: "IEEE 754 · 64-bit",
    s4Hint: "the sealed Unicode text: mutation is rejected at once — str is immutable",
    sealed: "sealed",
    rejection: "TypeError!",
    immutable: "immutable",
    s5Hint: "the name flips; the value declares: type is a property of the value, not the name",
    nameFlips: "the name flips",
    typeFollowsValue: "type follows the value",
    dynamicChip: "dynamic typing",
    varsTitle: "variables",
  },
};
