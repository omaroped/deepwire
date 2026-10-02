/* Q5.4 (ADR-0015 D4): extracted from page.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices).
   Q5.5: restructured into per-locale trees — the [locale] concept page
   renders the crawler brief in the URL's language. */
import type { Locale } from "@/lib/i18n/locale-path";

interface ConceptPageTexts {
  missingTitle: string;
  missing: string;
  minutes: string;
  keyTermsTitle: string;
  lessonPlanTitle: string;
  openNote: string;
}

export const PAGE_TEXTS: Record<Locale, ConceptPageTexts> = {
  ar: {
    missingTitle: "مفهوم غير موجود — ديب وير",
    missing: "هذا المفهوم غير موجود.",
    minutes: "دقائق\n        ",
    keyTermsTitle: "المصطلحات الأساسية",
    lessonPlanTitle: "خطة الدرس",
    openNote: "افتح الدرس التفاعلي المُتحرّك على منصة ديب وير — تقنية تُرى، لا تُقرأ فحسب.\n        ",
  },
  en: {
    missingTitle: "Concept not found — DeepWire",
    missing: "This concept does not exist.",
    minutes: "minutes\n        ",
    keyTermsTitle: "Key terms",
    lessonPlanTitle: "Lesson plan",
    openNote: "Open the interactive animated lesson on DeepWire — technology you see, not just read.\n        ",
  },
};
