/* ============================================================
   Py-tuples scene labels (bilingual contract)
   ============================================================ */

export interface PyTuplesLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  varsTitle: string;
  frozen: string;
  iceLock: string;
  mutationRejected: string;
  staysUnchanged: string;
  readByIndex: string;
  packing: string;
  unpacking: string;
  swapChip: string;
  dictKeyChip: string;
  hashable: string;
}

export const PY_TUPLES_SCENE_LABELS: Record<"ar" | "en", PyTuplesLabels> = {
  ar: {
    title: "الصفوف في بايثون",
    s1Hint: "الصف يتجمّد: القوسان يحبسانه والتعديل يُصدّ",
    s2Hint: "القراءة بالفهرس تعمل كما في القوائم — لكن الكتابة ممنوعة",
    s3Hint: "التعبئة والتفريغ: قيم تصطف فتتوزع على أسماء",
    s4Hint: "التبادل بسطر واحد: a, b = b, a — التفريغ يقلب الصندوقين",
    s5Hint: "الصف مفتاحًا للقاموس: الثبات يجعله قابلًا للتجزئة",
    frozen: "مجمّد",
    iceLock: "قفل جليدي",
    mutationRejected: "TypeError!",
    staysUnchanged: "بقي كما هو",
    readByIndex: "القراءة بالفهرس",
    packing: "تعبئة",
    unpacking: "تفريغ",
    swapChip: "التبادل بسطر",
    dictKeyChip: "مفتاح قاموس",
    hashable: "قابل للتجزئة",
    varsTitle: "المتغيرات",
  },
  en: {
    title: "Tuples in Python",
    s1Hint: "the tuple freezes: parentheses seal it and mutation is rejected",
    s2Hint: "reading by index works like lists — but writing is forbidden",
    s3Hint: "packing and unpacking: values line up and spread onto names",
    s4Hint: "swapping in one line: a, b = b, a — unpacking flips both boxes",
    s5Hint: "a tuple as dictionary key: immutability makes it hashable",
    frozen: "frozen",
    iceLock: "the ice lock",
    mutationRejected: "TypeError!",
    staysUnchanged: "stays unchanged",
    readByIndex: "read by index",
    packing: "packing",
    unpacking: "unpacking",
    swapChip: "the one-line swap",
    dictKeyChip: "a dictionary key",
    hashable: "hashable",
    varsTitle: "variables",
  },
};
