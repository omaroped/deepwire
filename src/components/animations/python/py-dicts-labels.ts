/* ============================================================
   Py-dicts scene labels (bilingual contract)
   ============================================================ */

export interface PyDictsLabels {
  /* FL63 (w6d): the RTL-forward arrow between two label cells */
  flowArrow: string;
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  key: string;
  value: string;
  pairs: string;
  directJump: string;
  hashJump: string;
  getSafe: string;
  notFound: string;
  noCrash: string;
  insertionOrder: string;
  comprehension: string;
  varsTitle: string;
  /* raw dict keys (name, city, age) as the drawer data-attrs */
  rawKeys: [string, string, string];
}

export const PY_DICTS_SCENE_LABELS: Record<"ar" | "en", PyDictsLabels> = {
  ar: {
    lang: "ar",
    title: "القواميس في بايثون",
    s1Hint: "درج بكل ملصق: المفتاح عنوان القيمة — لا موقع رقمي",
    s2Hint: "القفزة المباشرة: المفتاح يقفز إلى قيمته بلا مسح",
    s3Hint: "جلب بلا انهيار: get يعيد بديلًا بدل KeyError",
    s4Hint: "الأزواج بترتيب الإدراج: بايثون يحفظ الترتيب الذي أضفتم به",
    s5Hint: "قاموس يولد في سطر: الفهم بالقواميس يبني الخزانة بعبارة واحدة",
    key: "المفتاح",
    value: "القيمة",
    pairs: "أزواج مفتاح:قيمة",
    directJump: "قفزة مباشرة",
    hashJump: "قفزة التجزئة",
    getSafe: "get الآمن",
    notFound: "غير موجود ← بديل",
    noCrash: "بلا انهيار",
    insertionOrder: "ترتيب الإدراج محفوظ",
    comprehension: "فهم بالقواميس",
    varsTitle: "المتغيرات",
    flowArrow: " ← ",
    rawKeys: ["الاسم", "المدينة", "العمر"],
  },
  en: {
    lang: "en",
    title: "Dictionaries in Python",
    s1Hint: "a label on every drawer: the key is the value's address — not a number",
    s2Hint: "the direct jump: the key leaps to its value with no scanning",
    s3Hint: "fetching without crashing: get returns a fallback instead of KeyError",
    s4Hint: "pairs in insertion order: Python remembers the order you added them",
    s5Hint: "a dictionary born in one line: a comprehension builds the cabinet in one expression",
    key: "key",
    value: "value",
    pairs: "key:value pairs",
    directJump: "the direct jump",
    hashJump: "the hash jump",
    getSafe: "safe get",
    notFound: "missing → fallback",
    noCrash: "no crash",
    insertionOrder: "insertion order preserved",
    comprehension: "dict comprehension",
    varsTitle: "variables",
    flowArrow: " → ",
    rawKeys: ["name", "city", "age"],
  },
};
