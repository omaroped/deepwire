/* ============================================================
   THE SHARED PY HINT WRAP (FL65-w8b) — the width-aware balanced
   2-line split for the compact 390x230 steps' stage hints.

   WHY: the greedy char-count wrap (36) dropped the EN hints'
   third line — content loss (the 02:18 + 02:25 reopens:
   py-modules s1 lost «importing makes it a module», py-operators
   s3 was cut right before «False»). The balanced split keeps
   EVERY word on stage in exactly 2 lines.

   THE WIDTHS: the title-card-air law's bracket rule needs each
   rendered line <= ~301 u (the corner-bracket arm bboxes sit at
   x 14..40 / 350..376, y 14..40; both hint lines start inside
   that y-band, so each needs >= 4 px horizontal air — 4.33 u at
   the 360 harness scale). The estimator tracks the rendered
   Plex Sans / Plex Sans Arabic metrics at 16 u (calibrated:
   lower 7.85, upper 10.85, digit 8.9, space 4.0, Arabic 7.43,
   Arabic marks 0-width, the em-dash 16.4 — the 90a2ccf8 lesson:
   a char-COUNT wrap let a 40-char AR line cross the brackets).
   A line renders alone only when it estimates <= 296 u.
   ============================================================ */

const estW = (s: string): number => {
  let w = 0;
  for (const c of s) {
    if (c === " ") { w += 4.0; continue; }
    const code = c.codePointAt(0) ?? 0;
    if ((code >= 0x064b && code <= 0x0652) || code === 0x0670 || (code >= 0x06d6 && code <= 0x06ed) || (code >= 0x2066 && code <= 0x2069)) continue;
    if ((code >= 0x0600 && code <= 0x06ff) || (code >= 0x0750 && code <= 0x077f)) { w += 7.43; continue; }
    if (c === "\u2014" || c === "\u2013") { w += 16.4; continue; }
    if (c === "*") { w += 9.9; continue; }
    if (c >= "a" && c <= "z") { w += 7.85; continue; }
    if (c >= "A" && c <= "Z") { w += 10.85; continue; }
    if (c >= "0" && c <= "9") { w += 8.9; continue; }
    w += 5.62;
  }
  return w;
};

/* balanced 2-line wrap: split at the word that minimises the wider
   line — every word stays on stage */
export const wrapHintLines = (s: string): string[] => {
  if (estW(s) <= 296) return [s];
  const words = s.split(" ");
  let best = 1, bestScore = Infinity;
  for (let k = 1; k < words.length; k++) {
    const l1 = estW(words.slice(0, k).join(" "));
    const l2 = estW(words.slice(k).join(" "));
    const score = Math.max(l1, l2);
    if (score < bestScore) { bestScore = score; best = k; }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
};

/* greedy wrap by ESTIMATED width — each line <= 0.95 x the bracket-clear
   limit at the rendered font size (a 5% margin over the estimator's
   error), so any number of lines stays clear of the corner brackets */
export const wrapHintWidth = (s: string, size = 16): string[] => {
  const limit = ((296 * 16) / size) * 0.95;
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (estW(cand) > limit && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};
