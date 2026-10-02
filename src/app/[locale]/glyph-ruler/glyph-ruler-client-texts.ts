/* Q5.4 (ADR-0015 D4): extracted from glyph-ruler-client.tsx —
   Arabic truth + EN mirror live here; the component renders by reference.
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */
export const BLOCKS: Array<{ id: string; label: string; rows: Array<{ cls: string; dir: string; size: number; text: string }> }> = [
  {
    id: "gr-body-arabic",
    label: "IBM Plex Sans Arabic (body)",
    rows: [
      { cls: "gr-ar", dir: "rtl", size: 16, text: "ش ج ب Latin 0123" },
      { cls: "gr-ar", dir: "rtl", size: 24, text: "تقنية تُرى، لا تُقرأ فحسب — ٠١٢٣٤٥٦٧٨٩" },
      { cls: "gr-ar", dir: "rtl", size: 32, text: "العنوان العربي ABC 123" },
    ],
  },
  {
    id: "gr-heading-tajawal",
    label: "Tajawal (headings)",
    rows: [
      { cls: "gr-arh", dir: "rtl", size: 16, text: "ش ج ب Latin 0123" },
      { cls: "gr-arh", dir: "rtl", size: 24, text: "تقنية تُرى، لا تُقرأ فحسب — ٠١٢٣٤٥٦٧٨٩" },
      { cls: "gr-arh", dir: "rtl", size: 32, text: "العنوان العربي ABC 123" },
    ],
  },
  {
    id: "gr-latin-plex",
    label: "IBM Plex Sans (latin)",
    rows: [
      { cls: "gr-lat", dir: "ltr", size: 16, text: "The quick brown fox 0123" },
      { cls: "gr-lat", dir: "ltr", size: 24, text: "PACK MY BOX WITH FIVE DOZEN 0123456789" },
      { cls: "gr-lat", dir: "ltr", size: 32, text: "Latin 0123 shield" },
    ],
  },
  {
    id: "gr-mono-jetbrains",
    label: "JetBrains Mono (code/latin tokens)",
    rows: [
      { cls: "gr-mono", dir: "ltr", size: 16, text: "deepwire://networking/ip-address 0123" },
      { cls: "gr-mono", dir: "ltr", size: 24, text: "KV × V = 520 × 14.8 = 7696" },
      { cls: "gr-mono", dir: "ltr", size: 32, text: "0O 1lI {}[] 0123" },
    ],
  },
];

