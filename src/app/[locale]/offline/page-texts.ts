/* Q5.4 (ADR-0015 D4): extracted from page.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
import type { Metadata } from "next";

/* ============================================================
   M83 — offline fallback page (served by the service worker
   when a navigation misses both network and cache). Fully
   static, zero client JS, honest Arabic-first copy.
   ============================================================ */

export const metadata: Metadata = {
  title: "غير متصل — ديب وير",
  robots: { index: false },
};

export const PAGE_X1 = "أنت غير متصل بالإنترنت";

export const PAGE_X2 = "لا بأس — الدروس التي فتحتها سابقًا محفوظة على جهازك وتعمل دون اتصال.\n        ";

export const PAGE_X3 = "المختبرات التي استخدمتها مرة (بايثون، الشبكات، الروبوتات) تعمل كذلك دون اتصال — لأن\n          منصة ديب وير تحتفظ بنسخة كاملة من محرّكها داخل متصفحك.\n        ";

export const PAGE_X4 = "أعد المحاولة\n        ";

