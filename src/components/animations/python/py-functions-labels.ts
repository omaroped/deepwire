/* ============================================================
   M66 — py-functions scene labels (bilingual contract)
   ============================================================ */

export interface PyFunctionsLabels {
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
  result: string;
  returnEnds: string;
  linesAfter: string;
  defaultValue: string;
  localScope: string;
  globalScope: string;
  docstring: string;
}

export const PY_FUNCTIONS_SCENE_LABELS: Record<"ar" | "en", PyFunctionsLabels> = {
  ar: {
    title: "الدوال في بايثون",
    s1Hint: "آلة تحمل اسمًا: def يبنيها ولا ينفّذها بعد",
    s2Hint: "النداء وتمرير الوسيطة: القيمة تدخل المعامل في إطار جديد",
    s3Hint: "الإرجاع ينهي التنفيذ: القيمة تخرج وما بعد return لا يعمل",
    s4Hint: "قيمة افتراضية ونطاق محلي: النداء بوسيطة واحدة يكفي",
    s5Hint: "سطر يوثق الآلة: docstring أول ما يقرأه الإنسان والمحرر",
    machineName: "greet",
    param: "name",
    callNow: "النداء",
    argument: "الوسيطة",
    frame: "الإطار المحلي",
    result: "النتيجة",
    returnEnds: "return ينهي",
    linesAfter: "ما بعده لا يعمل",
    defaultValue: "قيمة افتراضية",
    localScope: "النطاق المحلي",
    globalScope: "النطاق العام",
    docstring: "docstring",
  },
  en: {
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
    result: "the result",
    returnEnds: "return ends it",
    linesAfter: "nothing after runs",
    defaultValue: "default value",
    localScope: "local scope",
    globalScope: "global scope",
    docstring: "docstring",
  },
};
