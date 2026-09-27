/* Q5.4 (ADR-0015 D4): extracted from layout-specimen.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const L = {
  ar: {
    dwg: "DWG Q4-02 · LAYOUT",
    title: "عائلة التخطيط — العينة",
    s0Cap: "المناطق: العنوان · المسرح · الشريط · شريط الأدوات",
    s0Para:
      "صندوق بعرض ثابت ينمو عموديًا مع النص المقيس: الحشوة منطقية من جهة القراءة، والإطار يحمل شريط التمييز على ذات الحافة. النص يقاس بعد تحميل الخطوط ثم يعاد قياسه.",
    s0Pill: "حبة تتضغط على النص",
    s1Cap: "صف: الترتيب يتبع القراءة — الأول يمينًا في العربية",
    s1Chips: ["قوائم", "rows", "دوال"],
    s1Stack: ["عمود أول", "عمود ثان", "عمود ثالث"],
    s2Cap: "شبكة ٢×٢ بخلايا بترتيب القراءة",
    s2Cards: ["البطاقة أ", "البطاقة ب", "البطاقة ج", "البطاقة د"],
    s2Body: "نص متدفق داخل البطاقة",
    s3Cap: "مرساة: اختيار الجهة تلقائيًا حسب الازدحام",
    shapeA: "الشكل أ",
    shapeB: "الشكل ب",
    blocker: "حاجز",
  },
  en: {
    dwg: "DWG Q4-02 · LAYOUT",
    title: "Layout family — specimen",
    s0Cap: "zones: title · stage · caption · toolbar",
    s0Para:
      "A fixed-width box grows downward with measured text: padding is logical from the reading start, and the frame carries the accent bar on that same edge. Text is measured after fonts load, then re-measured once the webfonts swap in.",
    s0Pill: "a pill hugging its text",
    s1Cap: "row: order follows reading — first item left in English",
    s1Chips: ["lists", "rows", "fns"],
    s1Stack: ["first bar", "second bar", "third bar"],
    s2Cap: "a 2×2 grid with reading-order cells",
    s2Cards: ["Card A", "Card B", "Card C", "Card D"],
    s2Body: "flowing body text inside the card",
    s3Cap: "anchor: automatic side choice against crowding",
    shapeA: "shape A",
    shapeB: "shape B",
    blocker: "blocker",
  },
} as const;

