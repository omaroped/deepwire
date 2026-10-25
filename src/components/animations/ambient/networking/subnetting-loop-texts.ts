/* (ADR-0015 D4): extracted from subnetting-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): SUBNETTING_LOOP_T1 was an Arabic-only constant rendered
   in BOTH languages — the loop now routes the title through
   SUBNETTING_LOOP_TEXTS[lang] (the ip-address law). The numeric tokens
   (1 × 256, 128, 64, ×2 ÷2, 62 usable / 64) are language-neutral math
   tokens and stay in the component. SUBNETTING_LOOP_LABELS stays
   byte-identical for the eager registry. */
export const SUBNETTING_LOOP_LABELS = {
  ar: "قناع /24 ينزلق إلى /26: تنقسم مساحة العناوين إلى شبكتين ثم أربع، وكل قسم 64 عنوانًا",
  en: "A /24 mask slides to /26: the address space splits into two then four subnets of 64",
};

export interface SubnettingLoopTexts {
  t1: string;
}

export const SUBNETTING_LOOP_TEXTS: Record<"ar" | "en", SubnettingLoopTexts> = {
  ar: { t1: "قناع الشبكة ينزلق من /24 إلى /26 فتنقسم مساحة العناوين إلى أربعة أحياء" },
  en: { t1: "The mask slides from /24 to /26 and the address space splits into four neighbourhoods" },
};
