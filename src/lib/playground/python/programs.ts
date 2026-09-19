/* ============================================================
   M79 — Canonical playground programs (deterministic audit grid)
   Each program: small, pure (no input/randomness/time), and
   mapped to the curriculum concepts it exercises. Same source →
   same trace, byte-for-byte (CPython under WASM).
   ============================================================ */

import type { Lang } from "@/lib/i18n/dictionaries";

export interface PyProgram {
  id: string;
  title: Record<Lang, string>;
  /** curriculum concept this program exercises (deep-link) */
  concept: string;
  source: string;
}

export const PROGRAMS: PyProgram[] = [
  {
    id: "vars",
    title: { ar: "المتغيرات والأنواع", en: "Variables & types" },
    concept: "py-variables",
    source: `x = 5
name = "DeepWire"
ratio = 0.5
total = x + 10
print(total)
print(name, ratio)
`,
  },
  {
    id: "loop",
    title: { ar: "الحلقة المتراكمة", en: "Accumulating loop" },
    concept: "py-loops",
    source: `total = 0
for i in range(4):
    total = total + i
    print(i, total)
print("sum:", total)
`,
  },
  {
    id: "func",
    title: { ar: "الدوال والإطارات", en: "Functions & frames" },
    concept: "py-functions",
    source: `def square(n):
    return n * n

a = square(3)
b = square(5)
print(a + b)
`,
  },
];
