/* (ADR-0015 D4): extracted from py-variables-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* ---------- labels ---------- */

export interface PyVariablesLabels {
  lang: "ar" | "en";
  varsTitle: string;
  title: string;
  boxHint: string;
  boxNote: string;
  boxNoteText: string;
  assignHint: string;
  reassignNote: string;
  reassignNoteText: string;
  reassignHint: string;
  objectLabel: string;
  bindHint: string;
  consoleLabel: string;
  tryHint: string;
  /* FL63 line 77 steppers: the ± chrome labels ride the tree (the
     no-arabic-literals boundary). AR carries the Arabic-Indic ٥ — one
     digit system per language (R6); the ±1 labels are sign-only.
     stepOrder = the reading direction of the stepper row: the phone
     law keeps lang literals out of the .tsx files, so the RTL mirror
     rides the typed tree by reference like every lang-dependent truth. */
  stepDown: string;
  stepUp: string;
  stepDown5: string;
  stepUp5: string;
  stepOrder: "rtl" | "ltr";
}

export const PY_VARIABLES_SCENE_LABELS: Record<"ar" | "en", PyVariablesLabels> = {
  ar: {
    lang: "ar",
    title: "المتغيرات",
    boxHint: "المتغير: صندوق يحمل اسمًا، وفيه قيمة",
    boxNote: "الاسم على الملصق",
    boxNoteText: "تختارون الاسم (x مثلًا) ليصير العنوان الذي تخاطبون به القيمة داخل البرنامج.",
    assignHint: "علامة = تسند القيمة إلى الاسم: الرقم يسقط في صندوقه",
    reassignNote: "ماذا حدث للقيمة القديمة؟",
    reassignNoteText: "الإسناد الجديد يستبدل القيمة — والقيمة القديمة (5) تُنسى وتذهب.",
    reassignHint: "إعادة الإسناد لا تجمع ولا تعدِّل — تستبدل فقط",
    objectLabel: "الكائن 100",
    bindHint: "في بايثون، الأسماء ملصقات تُلصق على الكائنات — والاسمان a و b يشيران الآن إلى الكائن نفسه",
    consoleLabel: "المخرجات الحية",
    tryHint: "انقروا الأزرار لتغيير القيمتين وشاهدوا المجموع يتحدث فورًا",
    varsTitle: "المتغيرات",
    stepDown: "−",
    stepUp: "+",
    stepDown5: "−٥",
    stepUp5: "+٥",
    stepOrder: "rtl",
  },
  en: {
    lang: "en",
    title: "Variables",
    boxHint: "A variable: a box with a name, holding a value",
    boxNote: "The name on the tag",
    boxNoteText: "You choose the name (say x) — it becomes the address you use to reach the value inside your program.",
    assignHint: "The = sign assigns value to name: the number drops into its box",
    reassignNote: "What happened to the old value?",
    reassignNoteText: "New assignment replaces — the old value (5) is forgotten and discarded.",
    reassignHint: "Reassignment doesn't add or modify — it replaces",
    objectLabel: "the object 100",
    bindHint: "In Python, names are tags stuck on objects — both a and b now point at the very same object",
    consoleLabel: "Live output",
    tryHint: "Click the steppers to change both values and watch the sum update instantly",
    varsTitle: "variables",
    stepDown: "−",
    stepUp: "+",
    stepDown5: "−5",
    stepUp5: "+5",
    stepOrder: "ltr",
  },
};

