/* ============================================================
   Q3.1 — Scene type roles & scale tokens.

   The single source for scene text sizing (R7.5: no new magic
   numbers in scenes; sizes are picked so text renders ≥ 12 px
   effective at the phone composition that Q4 establishes, and
   titles ≥ 16 px). Scene code references these tokens instead of
   raw font-size literals; the Q2.5 textsize ratchet tracks the
   catalog while Q3.6/Q3.7 migrate scenes onto the tokens.

   Families are ROLE hints resolved by the SceneText/Code
   primitives (Q3.4/Q3.5): "arabic" → --font-arabic (Arabic prose
   and headings), "latin" → --font-latin (English prose), "mono" →
   --font-mono-latin (code, protocol tokens, hex, IPs, paths,
   numeric readouts ONLY — R7.1). Geometry/ambience never picks a
   family directly.
   ============================================================ */

export const SCENE_TYPOGRAPHY = {
  /** in-scene step title */
  sceneTitle: { size: 20, lineHeight: 1.4, weight: 700, family: "inherit" },
  /** card/pillar headings */
  heading: { size: 15, lineHeight: 1.4, weight: 700, family: "inherit" },
  /** explanatory body text inside scenes */
  body: { size: 13, lineHeight: 1.5, weight: 400, family: "inherit" },
  /** smallest allowed prose — the 12 px effective floor */
  caption: { size: 12, lineHeight: 1.5, weight: 400, family: "inherit" },
  /** labelled chips and pills */
  chip: { size: 12.5, lineHeight: 1.4, weight: 600, family: "inherit" },
  /** code/protocol tokens — always mono + LTR isolated */
  code: { size: 12.5, lineHeight: 1.5, weight: 600, family: "mono" },
  /** numeric readouts — mono, LTR */
  numeric: { size: 12.5, lineHeight: 1.4, weight: 600, family: "mono" },
} as const;

export type SceneTextRole = keyof typeof SCENE_TYPOGRAPHY;

/** the effective-size floor every scene text must meet (R7.5, Q2.5) */
export const MIN_EFFECTIVE_TEXT_PX = 12;

/**
 * Per-string direction (Q3.2/Q3.3): ANY strong Arabic character makes the
 * string rtl — the platform is Arabic-first (Omar directive #2), and a
 * sentence containing Arabic letters reads RTL even when it embeds Latin
 * acronyms (DNS, IP…), which the Unicode bidi algorithm renders correctly
 * as LTR runs inside the RTL base. Strings with no Arabic (Latin prose,
 * protocol tokens, numerics) stay ltr. Geometry may stay LTR; TEXT never
 * inherits a forced direction (R7.2).
 */
export function textDir(s: string): "rtl" | "ltr" {
  const strongArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  return strongArabic.test(s) ? "rtl" : "ltr";
}

/**
 * Logical → physical text-anchor (R7.3).
 *
 * SVG text-anchor is DIRECTION-AWARE by spec (Chromium probe, Q3.6):
 * with direction:rtl, text-anchor:"start" puts the reading start — the
 * RIGHT edge — at x (glyphs grow leftward), exactly like ltr "start"
 * puts the left edge at x. The logical mapping is therefore the
 * IDENTITY; the direction property does the work. (Q3.1 originally
 * swapped start/end for rtl — the probe disproved that: rtl+end puts
 * the LEFT edge at x. The legacy physical flip in Lbl remains: it
 * preserves the forced-LTR era geometry and is sheet-verified.)
 */
export function anchorFor(
  align: "start" | "center" | "end",
  _dir: "rtl" | "ltr"
): "start" | "middle" | "end" {
  return align === "center" ? "middle" : align;
}

/** Q3.4: composite used by the SceneText primitive — the STRING decides
 * its own direction, then the logical align resolves to the physical
 * SVG text-anchor. Pure so the anchor law is unit-testable. */
export function resolveAnchor(
  align: "start" | "center" | "end",
  s: string
): "start" | "middle" | "end" {
  return anchorFor(align, textDir(s));
}

/**
 * Q3.4 fit="shrink" math: scale the base size proportionally so the
 * measured width fits maxWidth, but never below the 12 px effective
 * floor (R7.5). Pure so the floor law is unit-testable without a DOM.
 * Returns the size to render; at the floor the text may still overflow
 * (the caller keeps the floor — legibility beats fit).
 */
export function shrinkSize(
  base: number,
  measuredWidth: number,
  maxWidth: number,
  floor: number = MIN_EFFECTIVE_TEXT_PX
): number {
  if (!(measuredWidth > maxWidth) || maxWidth <= 0) return base;
  return Math.max(floor, base * (maxWidth / measuredWidth));
}

/**
 * Q3.5 — protocol-token splitter. Isolates DOMAIN-LIKE and IPv4 tokens
 * only: dotted-Latin names (every dotted segment ≥ 2 chars, so the play
 * title "R.U.R." stays prose) and IPv4 addresses. Latin words (TTL, DNS,
 * Cache) and prose numbers (41, 3.5) stay prose — font is by ROLE
 * (R7.1), and a bare word is not a code token. Pure so the token law is
 * unit-testable.
 */
const CODE_TOKEN_RE =
  /([A-Za-z][A-Za-z0-9-]*(?:\.[A-Za-z0-9-]{2,})+|\.[A-Za-z]{2,}(?:\.[A-Za-z0-9-]{2,})*|\d{1,3}(?:\.\d{1,3}){3})/g;

export type CodePart = { text: string; code: boolean };

export function splitCodeTokens(s: string): CodePart[] {
  const parts: CodePart[] = [];
  let last = 0;
  for (const m of s.matchAll(CODE_TOKEN_RE)) {
    const i = m.index ?? 0;
    if (i > last) parts.push({ text: s.slice(last, i), code: false });
    parts.push({ text: m[0], code: true });
    last = i + m[0].length;
  }
  if (last < s.length) parts.push({ text: s.slice(last), code: false });
  return parts.length > 0 ? parts : [{ text: s, code: false }];
}
