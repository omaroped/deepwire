/* (ADR-0015 D4): extracted from py-files-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
/* (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint.
   (D14-py-g) rebuilt for the §6 file-lifecycle loop: the phase keys and
   the prose now describe open → write → read → close. The consumer
   contract is unchanged (same export names, same shapes); the new keys
   and the code tokens below are additive. */
type LoopTexts = {
  out: string;
  prog: string;
  handle: string;
  story: string;
};

export const LINES = ["السطر الأول", "السطر الثاني", "السطر الثالث"];

/* code tokens — language-neutral, Latin by convention, never prose (D14-py-g) */
export const PY_FILES_LOOP_FILE = "data.txt";
export const PY_FILES_LOOP_WITH = `with open("${PY_FILES_LOOP_FILE}") as f:`;
export const PY_FILES_LOOP_WRITE = `f.write("${LINES[0]}")`;
export const PY_FILES_LOOP_READ = "print(f.read())";
export const PY_FILES_LOOP_RETURN = `"${LINES[0]}"`;

export const PY_FILES_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    out: "الخرج:",
    prog: "البرنامج",
    handle: "المقبض مفتوح",
    story: "with يفتح الملف ويكتب ثم يقرؤه ويغلقه",
  },
  /* (D14-py-font-2): the en mirror's story shortened to fit the 16 u
     font floor inside the 480 u stage (the estimator law: 0.55 u/char
     → 59 chars ≈ 519 u overflows; 43 chars ≈ 378 u fits). The ar
     truth is untouched — it measures ≈ 302 u. */
  en: {
    out: "out:",
    prog: "program",
    handle: "handle open",
    story: "with opens, writes, reads back, then closes",
  },
};

export const PY_FILES_LOOP_LABELS = {
  ar: "دورة الملف الكاملة: with يفتح الملف فيُكتب سطرٌ ثم يُقرأ، وعند الخروج يعود المقبض فيُغلق الدورة",
  en: "The full file lifecycle: with opens the file, a line is written and read back, and on exit the handle returns, closing the cycle",
};

/* the Amb aria-label — AR truth + EN mirror, picked by lang */
export const PY_FILES_LOOP_TITLES: Record<"ar" | "en", string> = {
  ar: "with يفتح الملف ويكتب سطرًا ويقرؤه ثم يغلقه — ويعود المقبض لتبدأ دورة جديدة",
  en: "with opens the file, writes a line, reads it back and closes it — the handle returns and the cycle begins anew",
};
