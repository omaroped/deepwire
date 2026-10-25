/* (ADR-0015 D4): extracted from py-exceptions-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
/* (D14-py-f2): the §6 rebuild adds the cycle's caption keys additively —
   the try-live phase, the risky statement and its never-run next line,
   the raised ball, the handler at work, the recovered value, the
   finally gate and the jump-is-the-lesson bottom line. Code tokens
   stay Latin by convention and are identical in both mirrors. */
type LoopTexts = {
  exceptCaught: string;
  theAcrobatNever: string;
  tryKw: string;
  stmtRisky: string;
  stmtNext: string;
  ballLbl: string;
  tryExec: string;
  handlerRuns: string;
  resultValue: string;
  finallyCall: string;
  bottomLine: string;
};

export const PY_EXCEPTIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    exceptCaught: "except: أُلتقط",
    theAcrobatNever: "البهلوان لا يلامس الأرض أبدًا",
    tryKw: "try:",
    stmtRisky: 'int("abc")',
    stmtNext: 'print("ok")',
    ballLbl: "Err",
    tryExec: "try: يبدأ التنفيذ",
    handlerRuns: "except: خطة الإنقاذ تُنفَّذ",
    resultValue: "n = 0",
    finallyCall: "finally: close()",
    bottomLine: "القفزة من try إلى except هي الدرس كله",
  },
  en: {
    exceptCaught: "except: caught",
    theAcrobatNever: "the acrobat never hits the floor",
    tryKw: "try:",
    stmtRisky: 'int("abc")',
    stmtNext: 'print("ok")',
    ballLbl: "Err",
    tryExec: "try: executing",
    handlerRuns: "except: the rescue plan runs",
    resultValue: "n = 0",
    finallyCall: "finally: close()",
    bottomLine: "the jump from try to except is the whole lesson",
  },
};

export const PY_EXCEPTIONS_LOOP_LABELS = {
  ar: "كرة الخطأ تسقط من عارضة try فتتمدد شبكة except لالتقاطها ثم تتدحرج النتيجة الآمنة — و finally يغلق دائمًا",
  en: "The error ball drops from the try bar, the except net flexes to catch it, the safe result rolls on — and finally always closes",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_EXCEPTIONS_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "كرة الخطأ تسقط من عارضة try فتتمدد شبكة except لالتقاطها ثم تتدحرج النتيجة",
  en: "The error ball drops from the try bar, the except net flexes to catch it, the recovered dot rolls on",
};

