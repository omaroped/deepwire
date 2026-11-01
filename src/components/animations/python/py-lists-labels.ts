/* ============================================================
   Py-lists scene labels (bilingual contract)
   ============================================================ */

export interface PyListsLabels {
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  indexFromZero: string;
  positiveIndex: string;
  negativeIndex: string;
  directJump: string;
  reverseJump: string;
  appendChip: string;
  popChip: string;
  sliceSyntax: string;
  excluded: string;
  s4CardLine: string;
  gateIn: string;
  gateOut: string;
  inPlace: string;
  originalStays: string;
  comprehension: string;
  bornInOneLine: string;
  varsTitle: string;
}

export const PY_LISTS_SCENE_LABELS: Record<"ar" | "en", PyListsLabels> = {
  ar: {
    lang: "ar",
    title: "القوائم في بايثون",
    s1Hint: "رف يرقم من الصفر: الترتيب محفوظ وكل عنصر له فهرسه",
    s2Hint: "العنوان المباشر والسالب: [0] من البداية و[-1] من النهاية",
    s3Hint: "تنمو وتنكمش في مكانها: append تضيف والنهاية و pop تنزع",
    s4Hint: "شريحة بحد مستثنى: [1:3] تأخذ الفهرسين 1 و 2 فقط",
    s5Hint: "قائمة تولد في سطر: الفهم بالقوائم يبني الرف كاملًا بعبارة واحدة",
    indexFromZero: "الترقيم من الصفر",
    positiveIndex: "فهرس موجب",
    negativeIndex: "فهرس سالب",
    directJump: "قفزة مباشرة",
    reverseJump: "قفزة معكوسة",
    appendChip: "append",
    popChip: "pop",
    sliceSyntax: "[1:3]",
    excluded: "مستثنى",
    /* ORDERS 23:50: the s4 card must SAY the fact in full — the bare
       «مستثنى» alone read as «the slice is excluded». The subject
       [1:3] stays in the card title; the line carries the predicate. */
    s4CardLine: "تأخذ الفهرسين 1 و 2 وتتوقف قبل 3",
    /* ORDERS 01:16 follow-up: the gate labels are per-locale now — the AR
       page keeps the pure-Arabic form (the AR-first law: no English inside
       AR pages), the EN page gets the bilingual gloss (the shared
       Arabic-only constants rendered Arabic-only on EN — flagged in
       VIEWED round 1, then ordered bilingual). The EN strings carry an
       LRE…PDF embedding: the stage svg text base is RTL on BOTH locales
       (measured r4), which shuffled the digit to the right edge; the
       embedding pins the digit-first pixel order the accepted form had. */
    gateIn: "1 · ضمن",
    gateOut: "3 · خارج",
    inPlace: "تتغير في مكانها: لا نسخ ولا استبدال",
    originalStays: "الأصل بقى كاملًا في مكانه",
    comprehension: "فهم بالقوائم",
    bornInOneLine: "تولد في سطر",
    varsTitle: "المتغيرات",
  },
  en: {
    lang: "en",
    title: "Lists in Python",
    s1Hint: "a shelf numbered from zero: order preserved, every item indexed",
    s2Hint: "direct and negative addressing: [0] from the front, [-1] from the back",
    s3Hint: "growing and shrinking in place: append adds at the end, pop removes",
    s4Hint: "a slice with an excluded bound: [1:3] takes indexes 1 and 2 only",
    s5Hint: "a list born in one line: a comprehension builds the whole shelf in one expression",
    indexFromZero: "numbered from zero",
    positiveIndex: "positive index",
    negativeIndex: "negative index",
    directJump: "direct jump",
    reverseJump: "reverse jump",
    appendChip: "append",
    popChip: "pop",
    sliceSyntax: "[1:3]",
    excluded: "excluded",
    s4CardLine: "takes indexes 1 and 2, stops before 3",
    gateIn: "\u202A1 · ضمن · in\u202C",
    gateOut: "\u202A3 · خارج · out\u202C",
    inPlace: "changes in place: no copy, no replacement",
    originalStays: "the original stays whole in place",
    comprehension: "comprehension",
    bornInOneLine: "born in one line",
    varsTitle: "variables",
  },
};
