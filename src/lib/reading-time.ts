/* ============================================================
   S371 — the reading-time model: dwellSeconds(text, lang).
 *
   Arabic reading ≈ words ÷ 2.2 words/sec + 1.5 s overhead (entry/exit);
   English ≈ words ÷ 3.3 + 1.2 s. Floor 2 s (a flash is not reading),
   ceiling 14 s (the 8–14 s narration window law, S381's validator).
   The per-word constants come from average silent-reading rates
   (Arabic ~132 wpm, English ~200 wpm) rounded CONSERVATIVELY upward
   in speed — the model may be too generous to the reader, never too
   stingy with time. The S381 validator uses this to hold narration
   length vs the step window.
   ============================================================ */

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function dwellSeconds(text: string, lang: "ar" | "en"): number {
  const wps = lang === "ar" ? 2.2 : 3.3;
  const overhead = lang === "ar" ? 1.5 : 1.2;
  const raw = wordCount(text) / wps + overhead;
  return Math.min(14, Math.max(2, Math.round(raw * 10) / 10));
}
