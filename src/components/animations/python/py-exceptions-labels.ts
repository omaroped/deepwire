/* ============================================================
   Py-exceptions scene labels (bilingual contract)
   ============================================================ */

export interface PyExceptionsLabels {
  flowArrow: string;
  /* FL63 (w6d): the lang key rides the labels tree — the scenes branch the arrow direction per lang (the vpn/tcp-udp precedent). */
  lang: "ar" | "en";
  title: string;
  s1Hint: string;
  s2Hint: string;
  s3Hint: string;
  s4Hint: string;
  s5Hint: string;
  haltEverything: string;
  traceback: string;
  theNet: string;
  caught: string;
  programContinues: string;
  specificType: string;
  elseChip: string;
  finallyChip: string;
  raiseChip: string;
  yourError: string;
  valueError: string;
  noNet: string;
  riskyWork: string;
  elseRuns: string;
  exceptHandles: string;
  successLane: string;
  errorLane: string;
  alwaysRuns: string;
  handler: string;
  varsTitle: string;
}

export const PY_EXCEPTIONS_SCENE_LABELS: Record<"ar" | "en", PyExceptionsLabels> = {
  ar: {
    lang: "ar",
    title: "الاستثناءات في بايثون",
    s1Hint: "الخطأ يوقف كل شيء: \u2066int(\"\")\u2069 يطلق ValueError فيتوقف البرنامج كاملًا",
    s2Hint: "شبكة try / except: الخطير محتمٍ والخطأ يقع في الشبكة فيكمل البرنامج",
    s3Hint: "التقطوا النوع المحدد: كل خطأ يحمل اسمه — ValueError و KeyError وغيرها",
    s4Hint: "else و finally: مسار النجاح ومسار الخروج دائمًا",
    s5Hint: "raise تبثّ خطأكم: الشرط اكتشف المستحيل فأطلق الاستثناء عمدًا",
    haltEverything: "توقف كل شيء",
    traceback: "Traceback",
    theNet: "الشبكة",
    caught: "أُلتقط",
    programContinues: "البرنامج يكمل",
    specificType: "النوع المحدد",
    elseChip: "else",
    finallyChip: "finally",
    raiseChip: "raise",
    yourError: "خطأكم",
    valueError: "ValueError",
    noNet: "لا شبكة",
    riskyWork: "الشيفرة الخطرة",
    elseRuns: "تُنفَّذ حين لا يقع خطأ",
    exceptHandles: "يعالج الخطأ",
    successLane: "مسار النجاح",
    errorLane: "مسار الخطأ",
    alwaysRuns: "تُنفَّذ دائمًا",
    handler: "المعالج",
    varsTitle: "المتغيرات",
    flowArrow: " ← ",
  },
  en: {
    lang: "en",
    title: "Exceptions in Python",
    s1Hint: "the error halts everything: int(\"\") raises ValueError and the whole program stops",
    s2Hint: "the try / except net: the dangerous line is sheltered, the error lands in the net, the program continues",
    /* the 0257 reopen: the EN hints must render FULLY in the two hint
       lines (the AR always did). s1 fits at the 44 wrap as-is; s3's
       rendering tightened — the old line 2 («its name — ValueError,
       KeyError and friends», 43 wide glyphs) crossed the right corner
       bracket at 360 (dx −2.3 px, the title-card-air law); the same
       claims (every error carries its name · ValueError · KeyError ·
       and friends) in a bracket-safe two-line rendering: */
    s3Hint: "catch the specific type: every error carries its own name (ValueError, KeyError…)",
    s4Hint: "else and finally: the success path and the always-exit path",
    s5Hint: "raise broadcasts your error: the condition caught the impossible and fires the exception on purpose",
    haltEverything: "everything halted",
    traceback: "Traceback",
    theNet: "the net",
    caught: "caught",
    programContinues: "the program continues",
    specificType: "the specific type",
    elseChip: "else",
    finallyChip: "finally",
    raiseChip: "raise",
    yourError: "your error",
    valueError: "ValueError",
    noNet: "no net",
    riskyWork: "the risky code",
    elseRuns: "runs when no error",
    exceptHandles: "handles the error",
    successLane: "success lane",
    errorLane: "error lane",
    alwaysRuns: "always runs",
    handler: "the handler",
    varsTitle: "variables",
    flowArrow: " → ",
  },
};
