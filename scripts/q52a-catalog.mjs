#!/usr/bin/env bun
/*
 * Q5.2a — migrate dictionaries.ts into the ADR-0015 catalog skeleton.
 * Mechanical move: the ar/en object literals become catalog/ar.ts `ui`
 * slices; dictionaries.ts becomes a re-export shim. Strings stay
 * byte-identical; only indentation (+2) and missing function param
 * annotations (previously inferred from the retired interface) change.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SRC = "src/lib/i18n/dictionaries.ts";
const src = readFileSync(SRC, "utf8");
const lines = src.split("\n");

const find = (needle, from = 0) => {
  const i = lines.findIndex((l, idx) => idx >= from && l.startsWith(needle));
  if (i < 0) throw new Error(`marker not found: ${needle}`);
  return i;
};

const arStart = find("const ar: Dictionary = {");
const enStart = find("const en: Dictionary = {");
const enEnd = find("};", enStart); // first `};` at line start after en — closes en object

// ar block: lines between arStart and the line before enStart, minus trailing `};`
let arEnd = enStart - 1;
while (lines[arEnd].trim() === "") arEnd--;
if (lines[arEnd] !== "};") throw new Error(`ar close marker unexpected: ${JSON.stringify(lines[arEnd])}`);

const arBody = lines.slice(arStart + 1, arEnd);
const enBody = lines.slice(enStart + 1, enEnd);

// Add explicit param annotations where the old interface provided context
const ANNOT = [
  [/^(\s*)stepOf: \(n, total\) =>/, '$1stepOf: (n: number, total: number): string =>'],
  [/^(\s*)stepOf: \(n: number, total: number\) =>/, '$1stepOf: (n: number, total: number): string =>'],
  [/^(\s*)questionOf: \(n, total\) =>/, '$1questionOf: (n: number, total: number): string =>'],
  [/^(\s*)countLabel: \(n: number\) =>/, '$1countLabel: (n: number): string =>'],
  [/^(\s*)minutesUnit: \(n\) =>/, '$1minutesUnit: (n: number): string =>'],
  [/^(\s*)conceptsOf: \(seen, total\) =>/, '$1conceptsOf: (seen: number, total: number): string =>'],
  [/^(\s*)contextMode: \(m\) =>/, '$1contextMode: (m: "guided" | "loop"): string =>'],
];
const annotate = (arr) =>
  arr.map((l) => {
    for (const [re, rep] of ANNOT) if (re.test(l)) return l.replace(re, rep);
    return l;
  });

const indent = (arr) => arr.map((l) => (l.trim() === "" ? l : "  " + l));

const arSlice = indent(annotate(arBody));
const enSlice = indent(annotate(enBody));

mkdirSync("src/lib/i18n/catalog", { recursive: true });

writeFileSync(
  "src/lib/i18n/catalog/ar.ts",
  `/* ============================================================
   ADR-0015 — i18n catalog: AR SOURCE OF TRUTH
   The catalog is the single home for UI strings. ` + "`ar`" + ` is
   the source of truth; ` + "`en`" + ` mirrors it (compile-checked via
   \`const en: Catalog\` — a missing key fails HERE, in EN).
   Namespaces: \`ui\` (platform chrome), \`course.<id>\`,
   \`concept.<courseId>.<conceptId>\` (filled by Q5.2b–e).
   Latin technical tokens NEVER translate. Strings moved verbatim
   from the M05 dictionaries (Q5.2a) — byte-identical.
   ============================================================ */

export const ar = {
  ui: {
${arSlice.join("\n")}
  },
  course: {},
  concept: {},
};

export type Catalog = typeof ar;
`,
);

writeFileSync(
  "src/lib/i18n/catalog/en.ts",
  `/* ============================================================
   ADR-0015 — i18n catalog: EN MIRROR
   Declared as \`Catalog\`, so any key missing or misspelled
   relative to the AR source of truth is a compile error.
   ============================================================ */
import type { Catalog } from "./ar";

export const en: Catalog = {
  ui: {
${enSlice.join("\n")}
  },
  course: {},
  concept: {},
};
`,
);

writeFileSync(
  "src/lib/i18n/catalog/index.ts",
  `/* ============================================================
   ADR-0015 — i18n catalog entry point
   One catalog tree, AR source of truth, EN compile-checked.
   \`t()\` is the zero-dependency ICU-style interpolator
   (placeholders \`{name}\`; plural machinery deliberately deferred
   — see ADR-0015 D2).
   ============================================================ */
import { ar, type Catalog } from "./ar";
import { en } from "./en";

export { ar } from "./ar";
export { en } from "./en";
export type { Catalog } from "./ar";

export type Lang = "ar" | "en";
export type UiDict = Catalog["ui"];

export function getCatalog(lang: Lang): Catalog {
  return lang === "ar" ? ar : en;
}

export function t(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\\{(\\w+)\\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}
`,
);

writeFileSync(
  SRC,
  `/* ============================================================
   M05 — i18n Architecture, Arabic-first
   DEPRECATED SHIM (Q5.2a, ADR-0015): the catalog now lives in
   ./catalog/ (ar.ts = source of truth, en.ts = compile-checked
   mirror). This file keeps the legacy DICTS / dict() surface for
   existing imports; new code imports from "@/lib/i18n/catalog".
   The hand-written Dictionary interface is retired — the type is
   derived from the AR source (missing keys = compile errors).
   ============================================================ */
import { ar } from "./catalog/ar";
import { en } from "./catalog/en";

export type { Catalog } from "./catalog/ar";

export type Lang = "ar" | "en";
export type Dictionary = (typeof ar)["ui"];

export const DICTS: Record<Lang, Dictionary> = { ar: ar.ui, en: en.ui };

export function dict(lang: Lang): Dictionary {
  return DICTS[lang];
}
`,
);

console.log("catalog written:", {
  arLines: arSlice.length,
  enLines: enSlice.length,
});
