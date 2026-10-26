/* (ADR-0015 D4): extracted from py-variables-scene.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* ---------- labels ---------- */

export interface PyVariablesLabels {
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
}

export const PY_VARIABLES_SCENE_LABELS: Record<"ar" | "en", PyVariablesLabels> = {
  ar: {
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
  },
  en: {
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
  },
};

