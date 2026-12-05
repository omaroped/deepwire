/* ============================================================
   Py-files scene labels (bilingual contract)
   ============================================================ */

export interface PyFilesLabels {
  varsTitle: string;
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  readMode: string;
  writeMode: string;
  appendMode: string;
  doorRead: string;
  doorWrite: string;
  doorAppend: string;
  bufferToDisk: string;
  readAll: string;
  readLine: string;
  readLines: string;
  laneOk: string;
  laneErr: string;
  withCloses: string;
  evenOnError: string;
  utf8Chip: string;
  safeArabic: string;
  brokenText: string;
  agreeVsGuess: string;
}

export const PY_FILES_SCENE_LABELS: Record<"ar" | "en", PyFilesLabels> = {
  ar: {
    title: "الملفات في بايثون",
    s1Hint: "ثلاثة أبواب للملف: r للقراءة و w للكتابة و a للإلحاق",
    s2Hint: "الكتابة بـ \u2066write()\u2069: النص يعبر المخزن المؤقت ثم يستقر على القرص",
    s3Hint: "ثلاث درجات للقراءة: ⁦read()⁩ الكل، ⁦readline()⁩ سطر، ⁦readlines()⁩ قائمة",
    s4Hint: "with يغلق عنكم: الملف يُفتح عند الدخول ويُغلق عند الخروج — حتى مع الخطأ",
    s5Hint: "الترميز يحفظ العربية: من دونه يظهر النص مشوهًا",
    readMode: "r",
    writeMode: "w",
    appendMode: "a",
    doorRead: "قراءة فقط",
    doorWrite: "كتابة من الصفر",
    doorAppend: "إلحاق في النهاية",
    bufferToDisk: "المخزن ← القرص",
    readAll: "⁦read()⁩",
    readLine: "⁦readline()⁩",
    readLines: "⁦readlines()⁩",
    laneOk: "مسار سليم",
    laneErr: "مسار الخطأ",
    withCloses: "with يغلق عنكم",
    evenOnError: "حتى مع الخطأ",
    utf8Chip: "UTF-8",
    safeArabic: "العربية سليمة",
    brokenText: "نص مشوه",
    agreeVsGuess: "اتفاق صريح لا تخمين",
    varsTitle: "المتغيرات",
  },
  en: {
    title: "Files in Python",
    s1Hint: "three doors to a file: r to read, w to write, a to append",
    s2Hint: "writing with write(): text crosses the buffer then settles on disk",
    s3Hint: "three grades of reading: read() all, readline() one line, readlines() a list",
    s4Hint: "with closes for you: opened on entry, closed on exit — even on error",
    s5Hint: "encoding keeps Arabic safe: without it the text comes out mangled",
    readMode: "r",
    writeMode: "w",
    appendMode: "a",
    doorRead: "read only",
    doorWrite: "from scratch",
    doorAppend: "append at end",
    bufferToDisk: "buffer → disk",
    readAll: "read()",
    readLine: "readline()",
    readLines: "readlines()",
    laneOk: "smooth path",
    laneErr: "error path",
    withCloses: "with closes for you",
    evenOnError: "even on error",
    utf8Chip: "UTF-8",
    safeArabic: "Arabic intact",
    brokenText: "mangled text",
    agreeVsGuess: "an explicit agreement, not a guess",
    varsTitle: "variables",
  },
};
