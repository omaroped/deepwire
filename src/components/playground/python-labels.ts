/* ============================================================
   M79 — Python playground labels (bilingual; AR source of truth)
   Code tokens (print, def, return, Module) stay LTR Latin.
   ============================================================ */

import type { Lang } from "@/lib/i18n/dictionaries";

export interface PythonLabLabels {
  stageTitle: string;
  structure: Record<StructureKind, string>;
  structureHint: string;
  memoryHint: string;
  frameModule: string;
  heapTitle: string;
  namesTitle: string;
  retArrow: string;
  kindColors?: never;
}

export type StructureKind =
  | "module"
  | "function"
  | "for"
  | "while"
  | "if"
  | "assign"
  | "print"
  | "call"
  | "return"
  | "other";

export const PYTHON_LAB_LABELS: Record<Lang, PythonLabLabels> = {
  ar: {
    stageTitle: "ملعب بايثون — تنفيذ حقيقي داخل المتصفح",
    structure: {
      module: "الوحدة Module",
      function: "دالة def",
      for: "حلقة for",
      while: "حلقة while",
      if: "شرط if",
      assign: "إسناد",
      print: "طباعة",
      call: "استدعاء",
      return: "إرجاع return",
      other: "أمر",
    },
    structureHint: "بنية الكود من محلل AST الحقيقي في بايثون نفسها — العقدة النشطة تُضاء مع خطوة التنفيذ",
    memoryHint: "الإطارات على المكدّس يسارًا، القيم في الكومة يمينًا — تحدّث مع كل سطر منفَّذ",
    frameModule: "الإطار العام",
    heapTitle: "الكومة",
    namesTitle: "الأسماء",
    retArrow: "أعاد",
  },
  en: {
    stageTitle: "Python playground — real execution in your browser",
    structure: {
      module: "Module",
      function: "def function",
      for: "for loop",
      while: "while loop",
      if: "if branch",
      assign: "assignment",
      print: "print",
      call: "call",
      return: "return",
      other: "statement",
    },
    structureHint: "Structure from Python's own AST parser — the active node lights up with the execution step",
    memoryHint: "Frames stack on the left, values live in the heap on the right — updating with every executed line",
    frameModule: "module frame",
    heapTitle: "Heap",
    namesTitle: "Names",
    retArrow: "returned",
  },
};
