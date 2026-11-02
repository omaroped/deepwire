/* ============================================================
   Py-oop scene labels (bilingual contract)
   ============================================================ */

export interface PyOopLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  blueprint: string;
  className: string;
  birth: string;
  initChip: string;
  attributes: string;
  methods: string;
  inheritance: string;
  childClass: string;
  superChip: string;
  parentRuns: string;
  thenChild: string;
  noInstances: string;
  moveResult: string;
  privateNote: string;
  inheritedKit: string;
  ownAdd: string;
  droneInherits: string;
  /** D15 §8 variables-table caption */
  varsTitle: string;
}

export const PY_OOP_SCENE_LABELS: Record<"ar" | "en", PyOopLabels> = {
  ar: {
    title: "الكائنات في بايثون",
    s1Hint: "الصنف مخطط: دوال وخصائص مرسومة على الورق — لا شيء يعمل بعد",
    s2Hint: "الميلاد عبر __init__: الاستدعاء يفتح الإطار ويملأ البطاقة",
    s3Hint: "خصائص وأساليب: البيانات المحفوظة والأفعال التي تجري عليها",
    s4Hint: "الوراثة تمدّ الجسور: الصنف الابن يرث كل شيء ويضيف",
    s5Hint: "⁦super()⁩ ينادي الأب: بادئة الابن تنفّذ بادئة الأب أولًا",
    blueprint: "مخطط",
    className: "class Robot:",
    birth: "الميلاد",
    initChip: "__init__",
    attributes: "الخصائص",
    methods: "الأساليب",
    inheritance: "الوراثة",
    childClass: "⁦class Drone(Robot):⁩",
    superChip: "⁦super()⁩",
    parentRuns: "بادئة الأب تعمل",
    thenChild: "ثم يكمل الابن",
    noInstances: "لا كائنات بعد",
    moveResult: "تحرّك الروبوت",
    privateNote: "خاصة بالعرف — من الداخل فقط",
    inheritedKit: "تُنسخ بالوراثة",
    ownAdd: "زيادة دون هدم",
    droneInherits: "Drone يرث كل شيء من Robot ويضيف طيرانه",
    varsTitle: "المتغيرات",
  },
  en: {
    title: "Objects & Classes in Python",
    s1Hint: "the class is a blueprint: functions and attributes drawn on paper — nothing runs yet",
    s2Hint: "birth through __init__: the call opens the frame and fills the card",
    s3Hint: "attributes and methods: the stored data and the actions that run on it",
    s4Hint: "inheritance bridges across: the child class inherits everything and adds",
    s5Hint: "super() calls the parent: the child's init runs the parent's init first",
    blueprint: "blueprint",
    className: "class Robot:",
    birth: "birth",
    initChip: "__init__",
    attributes: "attributes",
    methods: "methods",
    inheritance: "inheritance",
    childClass: "class Drone(Robot):",
    superChip: "super()",
    parentRuns: "the parent init runs",
    thenChild: "then the child continues",
    noInstances: "no instances yet",
    moveResult: "the robot moves",
    privateNote: "private by convention — inside only",
    inheritedKit: "copied by inheritance",
    ownAdd: "addition without demolition",
    droneInherits: "Drone inherits everything from Robot and adds flight",
    varsTitle: "variables",
  },
};
