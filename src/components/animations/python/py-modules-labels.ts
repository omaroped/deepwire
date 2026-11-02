/* ============================================================
   Py-modules scene labels (bilingual contract)
   ============================================================ */

export interface PyModulesLabels {
  flowArrow: string;
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  varsTitle: string;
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
  namespaceShelf: string;
  pullOut: string;
  directName: string;
  aliasChip: string;
  othersStay: string;
  mainGuard: string;
  directRun: string;
  runsMain: string;
  imported: string;
  skipped: string;
  staysShut: string;
  packageChip: string;
  initFile: string;
  importPath: string;
}

export const PY_MODULES_SCENE_LABELS: Record<"ar" | "en", PyModulesLabels> = {
  ar: {
    lang: "ar",
    title: "الوحدات في بايثون",
    s1Hint: "الملف يصير وحدة: mytools.py مجرد ملف — واستيراده يجعله وحدة",
    s2Hint: "import تجلب الوحدة كاملة: كل الأسماء تحت سقف اسمها",
    s3Hint: "⁦from ... import ... as⁩: الاسم وحده يُسحب ويُلقَّب",
    s4Hint: "حارس ⁦__main__⁩: الملف يعرف هل شُغِّل مباشرة أم استُورد",
    s5Hint: "الحِزم تجمع الوحدات: مجلد + __init__.py يصبح حزمة",
    fileChip: "mytools.py",
    moduleChip: "mytools",
    wholeModule: "الوحدة كاملة",
    namespaced: "الأسماء تحت سقف الوحدة",
    namespaceShelf: "رفّ مساحة الاسم",
    pullOut: "تُسحَب أداة من الوحدة",
    directName: "الاسم مباشرة",
    aliasChip: "لقّب",
    othersStay: "البقية تبقى داخل الوحدة",
    mainGuard: "حارس ⁦__main__⁩",
    directRun: "تشغيل مباشر",
    runsMain: "كتلة التشغيل تعمل",
    imported: "استيراد",
    skipped: "مُتخطَّى",
    staysShut: "الباب يبقى مغلقاً",
    packageChip: "⁦shop/⁩",
    initFile: "__init__.py",
    importPath: "مسار الاستيراد",
    varsTitle: "المتغيرات",
    flowArrow: " ← ",
  },
  en: {
    lang: "en",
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
    namespaceShelf: "the namespace shelf",
    pullOut: "a tool pulled from the module",
    directName: "the name directly",
    aliasChip: "alias",
    othersStay: "the rest stay inside the module",
    mainGuard: "the __main__ guard",
    directRun: "run directly",
    runsMain: "the launch block runs",
    imported: "imported",
    skipped: "skipped",
    staysShut: "the door stays shut",
    packageChip: "shop/",
    initFile: "__init__.py",
    importPath: "the import path",
    varsTitle: "variables",
    flowArrow: " → ",
  },
};
