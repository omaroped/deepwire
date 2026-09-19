/* ============================================================
   M72 — py-modules scene labels (bilingual contract)
   ============================================================ */

export interface PyModulesLabels {
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  fileChip: string;
  moduleChip: string;
  wholeModule: string;
  namespaced: string;
  directName: string;
  aliasChip: string;
  mainGuard: string;
  directRun: string;
  imported: string;
  packageChip: string;
  initFile: string;
}

export const PY_MODULES_SCENE_LABELS: Record<"ar" | "en", PyModulesLabels> = {
  ar: {
    title: "الوحدات في بايثون",
    s1Hint: "الملف يصير وحدة: mytools.py مجرد ملف — واستيراده يجعله وحدة",
    s2Hint: "import تجلب الوحدة كاملة: كل الأسماء تحت سقف اسمها",
    s3Hint: "from … import … as: الاسم وحده يُسحب ويُلقَّب",
    s4Hint: "حارس __main__: الملف يعرف هل شُغِّل مباشرة أم استُورد",
    s5Hint: "الحِزم تجمع الوحدات: مجلد + __init__.py يصبح حزمة",
    fileChip: "mytools.py",
    moduleChip: "mytools",
    wholeModule: "الوحدة كاملة",
    namespaced: "الأسماء تحت سقف الوحدة",
    directName: "الاسم مباشرة",
    aliasChip: "لقّب",
    mainGuard: "حارس __main__",
    directRun: "تشغيل مباشر",
    imported: "استيراد",
    packageChip: "shop/",
    initFile: "__init__.py",
  },
  en: {
    title: "Modules in Python",
    s1Hint: "the file becomes a module: mytools.py is just a file — importing makes it a module",
    s2Hint: "import fetches the whole module: every name under its namespace roof",
    s3Hint: "from … import … as: the name alone is pulled and nicknamed",
    s4Hint: "the __main__ guard: the file knows whether it was run directly or imported",
    s5Hint: "packages gather modules: a folder + __init__.py becomes a package",
    fileChip: "mytools.py",
    moduleChip: "mytools",
    wholeModule: "the whole module",
    namespaced: "names under the module roof",
    directName: "the name directly",
    aliasChip: "alias",
    mainGuard: "the __main__ guard",
    directRun: "run directly",
    imported: "imported",
    packageChip: "shop/",
    initFile: "__init__.py",
  },
};
