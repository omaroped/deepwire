/* Q5.4 (ADR-0015 D4): extracted from py-exceptions-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
/* Q5.3 (ADR-0015): loop labels — AR truth, EN mirror, picked once per mount.
   Replaces the deleted ambText() helper; literals law enforced by eslint. */
type LoopTexts = {
  exceptCaught: string;
  theAcrobatNever: string;
};

export const PY_EXCEPTIONS_LOOP_TEXTS: Record<"ar" | "en", LoopTexts> = {
  ar: {
    exceptCaught: "except: أُلتقط",
    theAcrobatNever: "البهلوان لا يلامس الأرض أبدًا",
  },
  en: {
    exceptCaught: "except: caught",
    theAcrobatNever: "the acrobat never hits the floor",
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

