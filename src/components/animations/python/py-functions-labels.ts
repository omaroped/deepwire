/* ============================================================
   Py-functions scene labels (bilingual contract)
   ============================================================ */

export interface PyFunctionsLabels {
  flowArrow: string;
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  machineName: string;
  param: string;
  callNow: string;
  argument: string;
  frame: string;
  varsTitle: string;
  result: string;
  returnEnds: string;
  linesAfter: string;
  defaultValue: string;
  localScope: string;
  globalScope: string;
  docstring: string;
  idleCaption: string;
  defBadge: string;
  frameOpens: string;
  gapEmpty: string;
  diesWithFrame: string;
  helpReads: string;
  docFace: string;
}

export const PY_FUNCTIONS_SCENE_LABELS: Record<"ar" | "en", PyFunctionsLabels> = {
  ar: {
    lang: "ar",
    title: "الدوال في بايثون",
    s1Hint: "آلة تحمل اسمًا: def يبنيها ولا ينفّذها بعد",
    s2Hint: "النداء وتمرير الوسيطة: القيمة تدخل المعامل في إطار جديد",
    s3Hint: "الإرجاع ينهي التنفيذ: القيمة تخرج وما بعد return لا يعمل",
    s4Hint: "قيمة افتراضية ونطاق محلي: النداء بوسيطة واحدة يكفي",
    s5Hint: "سطر يوثق الآلة: نص التوثيق أول ما يقرأه الإنسان والمحرر",
    machineName: "greet",
    param: "name",
    callNow: "النداء",
    argument: "الوسيطة",
    frame: "الإطار المحلي",
    varsTitle: "المتغيرات",
    result: "النتيجة",
    returnEnds: "return ينهي",
    linesAfter: "ما بعده لا يعمل",
    defaultValue: "قيمة افتراضية",
    localScope: "النطاق المحلي",
    globalScope: "النطاق العام",
    docstring: "نص التوثيق",
    idleCaption: "الآلة جاهزة… لا تعمل بعد",
    defBadge: "عُرِّفت ولم تُنفَّذ",
    frameOpens: "إطار جديد يُفتح لكل نداء",
    gapEmpty: "فراغ بلا وسيطة",
    diesWithFrame: "ما يولد في الدالة يموت بانتهائها",
    helpReads: "\u2066help()\u2069 يقرأه",
    docFace: "واجهة الدالة أمام العالم",
    flowArrow: " ← ",
  },
  en: {
    lang: "en",
    title: "Functions in Python",
    s1Hint: "a machine with a name: def builds it and runs nothing yet",
    s2Hint: "the call and the argument: the value enters the parameter inside a fresh frame",
    s3Hint: "return ends execution: the value exits, and nothing after return runs",
    s4Hint: "a default and a local scope: one argument is enough",
    s5Hint: "the line that documents: the docstring is what humans and editors read first",
    machineName: "greet",
    param: "name",
    callNow: "the call",
    argument: "the argument",
    frame: "the local frame",
    varsTitle: "variables",
    result: "the result",
    returnEnds: "return ends it",
    linesAfter: "nothing after runs",
    defaultValue: "default value",
    localScope: "local scope",
    globalScope: "global scope",
    docstring: "docstring",
    idleCaption: "the machine is ready — nothing runs yet",
    defBadge: "defined, not executed",
    frameOpens: "a fresh frame opens for every call",
    gapEmpty: "a gap with no argument",
    diesWithFrame: "what is born in the function dies with it",
    helpReads: "help() reads it",
    docFace: "the function's interface to the world",
    flowArrow: " → ",
  },
};
