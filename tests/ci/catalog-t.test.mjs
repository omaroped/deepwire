/*
 * Q8.5 (W7-P7.1-B) — the t() interpolator of record (src/lib/i18n/catalog/index.ts).
 *  t() is the zero-dependency ICU-STYLE interpolator: placeholders are
 *  `{word}` (/\{(\w+)\}/g), substitution is by NAME, missing vars leave
 *  the placeholder in place, no vars → the template byte-for-byte.
 *  PLURAL MACHINERY IS DELIBERATELY DEFERRED (ADR-0015 D2) — these tests
 *  pin that deferral so nobody "fixes" it by accident: ICU fragments and
 *  {a-b}-style tokens pass through untouched, there is no count-aware
 *  singular/plural switching, and substitution is single-pass (a var
 *  whose value looks like a placeholder is NOT re-interpolated).
 *  Type-retention law: the result is always a string and every character
 *  outside a substituted placeholder survives verbatim (newlines, RTL
 *  punctuation, %, $).
 *  Server twin: catalog/server re-exports the SAME t (one interpolator,
 *  no divergent copies) — importing the server entry here is free (plain
 *  bun process, no DOM, no client bundle).
 * Run: bun tests/ci/catalog-t.test.mjs
 */
import { ar, getCatalog, t } from "../../src/lib/i18n/catalog";
import { t as serverT } from "../../src/lib/i18n/catalog/server";

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

/* ---------- 1. no-vars / type retention ---------- */
expect(
  "t() without vars returns the template byte-for-byte (newlines + RTL punctuation retained)",
  (() => { const tpl = "سطر أول\nسطر ثانٍ: «نصّ» (٢٠٢٤) — ١٠٠٪"; return t(tpl) === tpl; })(),
);
expect("t() substitutes {name} inside Arabic templates", t("وقت القراءة: {count} دقائق", { count: 7 }) === "وقت القراءة: 7 دقائق");
expect("t() always returns a string, even with number vars", typeof t("x{y}", { y: 1 }) === "string");

/* ---------- 2. substitution mechanics ---------- */
expect("the same placeholder is replaced at EVERY occurrence (global law)", t("{x}…{x}…{x}", { x: "أ" }) === "أ…أ…أ");
expect("substitution is by NAME, not position ({b} before {a})", t("{b} ثم {a}", { a: "1", b: "2" }) === "2 ثم 1");
expect("placeholder names follow \\w+ (letters, digits, underscore)", t("{step_2}{v1}", { step_2: "A", v1: "B" }) === "AB");
expect("decimals and negatives survive String() coercion un-mangled", t("{n}/{m}", { n: 2.5, m: -3 }) === "2.5/-3");
expect(
  "non-string vars are String()-coerced at the JS level (typed callers pass string|number)",
  t("b={b}", { b: true }) === "b=true",
);

/* ---------- 3. the membership law: k in vars, NOT truthiness ---------- */
expect("zero substitutes (a truthiness check would drop it)", t("v{v}", { v: 0 }) === "v0");
expect("empty string substitutes (a truthiness check would drop it)", t("[{s}]", { s: "" }) === "[]");

/* ---------- 4. missing / extra vars ---------- */
expect("missing vars leave THEIR placeholder in place; present ones still substitute", t("{a}/{b}", { a: "x" }) === "x/{b}");
expect("empty vars object leaves the template as-is", t("Hi {name}", {}) === "Hi {name}");
expect("extra unused vars are ignored", t("{a}", { a: "1", b: "2", c: "3" }) === "1");
expect("single-pass law: a placeholder-shaped VALUE is not re-interpolated", t("{a}", { a: "{a}" }) === "{a}");

/* ---------- 5. grammar boundaries of {…} ---------- */
expect(
  "tokens that are not \\w+ placeholders pass through verbatim ({a-b}, Arabic inside braces, {})",
  t("{a-b} {أهلاً} {}", { a: "X" }) === "{a-b} {أهلاً} {}",
);
expect("mixed literals survive: %, $ and an escaped-looking {raw} stay verbatim", t("cost: {price}$ / 100% {raw}", { price: 5 }) === "cost: 5$ / 100% {raw}");

/* ---------- 6. plural machinery is DEFERRED (ADR-0015 D2) — pinned ---------- */
expect(
  "no ICU plural parsing: a {count, plural, …} fragment passes through untouched",
  (() => { const icu = "{count, plural, one {# item} other {# items}}"; return t(icu, { count: 2 }) === icu; })(),
);
expect(
  "no count-aware singular/plural switching — the caller picks the form",
  t("{n} item(s)", { n: 1 }) === "1 item(s)" && t("{n} item(s)", { n: 3 }) === "3 item(s)",
);

/* ---------- 7. one interpolator everywhere / client entry laws ---------- */
expect("catalog/server re-exports the SAME t (no divergent copies)", serverT === t);
expect(
  "client entry stays AR-eager: getCatalog('en') is the AR source before any loadEn()",
  getCatalog("en") === ar,
);

console.log(failures === 0 ? "catalog-t: PASS" : `catalog-t: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
