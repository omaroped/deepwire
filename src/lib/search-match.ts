/* ============================================================
   NAV-w8 — the palette search matcher (FINISH-LINE §4.1)
   Pure + node-testable (tests/ci/search-nav.test.mjs runs it
   directly); the palette binds it to cmdk's `filter` so results
   recompute on EVERY keystroke — no debounce, no submit step.

   Ranking ladder (strongest first — the contract the palette
   has always rendered, now with a misspelling tier):
     1000 exact value · 900 value prefix · 850/800 word(-prefix)
     ≤700 substring · ≤600 fuzzy (NEW — bounded Damerau-
     Levenshtein, one or two edits, both scripts).

   Arabic typing normalization (applied to query AND value, so
   both sides converge on the same token):
     harakat + tatweel stripped · آأإ→ا · ى→ي · ة→ه (the most
     common Arabic slip) · ؤ→و · ئ→ي · Persian ی (U+06CC) → ي
     · lowercased.

   Fuzzy budgets by query-word length: ≥6 → 2 edits, 4–5 → 1,
   3 → adjacent transposition only, ≤2 → none. Short keystrokes
   get zero slack, so early typing stays noise-free.

   Migrated from command-palette.tsx (dwFilter) and the retired
   command-palette-texts.ts (T1/T2 unicode constants).
   ============================================================ */

/* harakat (064B–0652) + tatweel (0640) */
const AR_MARKS = /[\u064B-\u0652\u0640]/g;

/* word separators: ASCII space/punct, Arabic comma/semicolon/
   question mark, guillemets, dashes, slashes — the token shapes
   titles, taglines and glosses actually use */
const WORD_SPLIT = /[\s\u060C\u061B\u061F\u00AB\u00BB(),.\/·:\-–—&+_=|"'?[\]{}]+/;

/** Normalize one side of a comparison (query or corpus value). */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(AR_MARKS, "")
    .replace(/[\u0623\u0625\u0622]/g, "\u0627") /* آأإ → ا */
    .replace(/\u0649/g, "\u064A") /* ى → ي */
    .replace(/\u0629/g, "\u0647") /* ة → ه */
    .replace(/\u0624/g, "\u0648") /* ؤ → و */
    .replace(/\u0626/g, "\u064A") /* ئ → ي */
    .replace(/\u06CC/g, "\u064A") /* Persian ی → ي */
    .trim();
}

/* ---------- fuzzy core ---------- */

/**
 * Optimal-string-alignment distance (Damerau-Levenshtein with
 * adjacent transpositions), bounded by `budget`: anything beyond
 * it early-exits and returns budget + 1 — the per-keystroke cost
 * stays proportional to the budget, not to the strings.
 */
export function damerauLevenshtein(a: string, b: string, budget: number): number {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > budget) return budget + 1;
  if (la === 0) return lb;
  if (lb === 0) return la;
  let prev2: number[] | null = null;
  let prev: number[] = new Array(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;
  for (let i = 1; i <= la; i++) {
    const cur: number[] = [i];
    let rowMin = i;
    for (let j = 1; j <= lb; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d = Math.min(d, (prev2 ? prev2[j - 2] : la + lb) + 1);
      }
      cur[j] = d;
      if (d < rowMin) rowMin = d;
    }
    if (rowMin > budget) return budget + 1;
    prev2 = prev;
    prev = cur;
  }
  return prev[lb];
}

/** Exactly one adjacent swap, nothing else (for 3-letter words). */
function isAdjacentTransposition(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const n = a.length;
  let i = 0;
  while (i < n && a[i] === b[i]) i++;
  if (i >= n - 1) return false;
  return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}

/** Edit budget for a query word of this length. */
function maxDist(qLen: number): number {
  if (qLen >= 6) return 2;
  if (qLen >= 4) return 1;
  return 0; // 3-letter words go through the transposition branch
}

const FUZZY_BASE = 600;
const FUZZY_STEP = 70; // each extra edit costs one step

/** Best fuzzy score of the whole value against the query words. */
function fuzzyScore(v: string, qWords: string[]): number {
  if (qWords.length === 0) return 0;
  const vWords = v.split(WORD_SPLIT);
  let best = 0;
  for (const qw of qWords) {
    if (qw.length < 3) continue; // short keystrokes: no slack
    for (const w of vWords) {
      let s = 0;
      if (w.startsWith(qw)) {
        /* mid-typing an exact word of a multi-word query ("kinematics forw") —
           the single-word tiers own single-word queries, this only fires
           when nothing better matched (fuzzy only runs below 600) */
        s = FUZZY_BASE;
      } else if (qw.length === 3) {
        if (isAdjacentTransposition(w, qw)) s = FUZZY_BASE;
      } else {
        const md = maxDist(qw.length);
        if (md > 0 && Math.abs(w.length - qw.length) <= md) {
          const d = damerauLevenshtein(w, qw, md);
          if (d <= md) s = FUZZY_BASE - (d - 1) * FUZZY_STEP;
        }
      }
      if (s > best) best = s;
    }
  }
  return best;
}

/* ---------- the cmdk filter contract ----------
   > 0 → the item renders, sorted descending. The empty query
   returns 1 so the palette opens showing the whole catalog. */

export function matchScore(value: string, search: string): number {
  const q = norm(search);
  if (!q) return 1;
  const v = norm(value);
  if (!v) return 0;
  if (v === q) return 1000;
  if (v.startsWith(q)) return 900;
  let best = 0;
  for (const w of v.split(WORD_SPLIT)) {
    if (w === q) {
      if (850 > best) best = 850;
    } else if (w.startsWith(q)) {
      if (800 > best) best = 800;
    }
  }
  if (best === 0) {
    const idx = v.indexOf(q);
    if (idx >= 0) best = 700 - Math.min(80, idx);
  }
  if (best < FUZZY_BASE) {
    const f = fuzzyScore(v, q.split(WORD_SPLIT).filter(Boolean));
    if (f > best) best = f;
  }
  return best;
}
