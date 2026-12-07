/* (ADR-0015 D4): extracted from page.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices). */
import type { Metadata } from "next";

/* ============================================================
   Offline fallback page (served by the service worker when a navigation misses both network and cache). Fully
   static, zero client JS, honest Arabic-first copy.
   ============================================================ */

export const metadata: Metadata = {
  title: "غير متصل — ديب وير",
  robots: { index: false },
};

export const PAGE_X1 = "لا يوجد اتصال بالإنترنت";

export const PAGE_X2 = "لا بأس — الدروس التي فتحتموها سابقًا محفوظة على جهازكم وتعمل دون اتصال.\n        ";

export const PAGE_X3 = "المختبرات التي استخدمتموها من قبل (بايثون، الشبكات، الروبوتات) تعمل كذلك دون اتصال — لأن\n          منصة ديب وير تحتفظ بنسخة كاملة من محرّكها داخل متصفحكم.\n        ";

export const PAGE_X4 = "أعيدوا المحاولة\n        ";

