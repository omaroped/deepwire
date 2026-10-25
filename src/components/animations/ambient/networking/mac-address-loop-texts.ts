/* (ADR-0015 D4): extracted from mac-address-loop.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their source (verbatim slices).

   D14-net (w3): MAC_ADDRESS_LOOP_T1/X2/X3 were Arabic-only constants
   rendered in BOTH languages — the loop now routes every string
   through MAC_ADDRESS_LOOP_TEXTS[lang] (the ip-address/nat law: the
   lang prop picks the mirror, no AR fallback outside the ?? "ar"
   idiom). MAC_ADDRESS_LOOP_LABELS stays byte-identical: the eager
   registry renders it as the loop's desc. */
export const MAC_ADDRESS_LOOP_LABELS = {
  ar: "أزواج العنوان الستة تُختَم واحدًا بعد الآخر ثم ينقسم إلى نصف المصنِّع ونصف البطاقة",
  en: "The six pairs stamp in one after another, then the address splits into maker half and card half",
};

export interface MacAddressLoopTexts {
  t1: string;
  chipBits: string;
  chipOui: string;
  x2: string;
  x3: string;
}

export const MAC_ADDRESS_LOOP_TEXTS: Record<"ar" | "en", MacAddressLoopTexts> = {
  ar: {
    t1: "عنوان MAC يُختَم زوجًا زوجًا ثم ينقسم إلى نصف المصنِّع ونصف البطاقة",
    chipBits: "48 بتًا",
    chipOui: "OUI · IEEE",
    x2: "OUI · المصنِّع",
    x3: "رقم البطاقة",
  },
  en: {
    t1: "A MAC address stamps in pair by pair, then splits into the maker half and the card half",
    chipBits: "48 bits",
    chipOui: "IEEE OUI",
    x2: "OUI · the maker",
    x3: "the card's serial",
  },
};
