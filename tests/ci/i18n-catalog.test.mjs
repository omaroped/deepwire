/*
 * Q5.2a — ADR-0015 catalog laws:
 *  1. AR is the source of truth; the EN mirror has the exact same
 *     key structure (deep walk) — a missing key fails here at CI
 *     time even before tsc does it at compile time.
 *  2. Namespaces `ui`, `course`, `concept` exist (course/concept
 *     are filled by Q5.2b–e).
 *  3. dir values: ar → rtl, en → ltr.
 *  4. t() interpolation: {placeholder} substitution, unknown
 *     placeholders preserved, no vars → template as-is.
 *  5. Legacy shim compat: dict()/DICTS return the ui slice and
 *     common chrome keys are non-empty in both languages.
 * W3-P3.1-A — client/server split: the client-safe index ships AR
 * eagerly and serves EN lazily (loadEn), so its sync getCatalog('en')
 * legitimately returns AR pre-load. Tests import BOTH entries — the
 * always-correct sync getCatalog('en') lives on catalog/server (this
 * file is a plain node process; importing both is free). All 18
 * assertions keep their names and count.
 * Run: bun tests/ci/i18n-catalog.test.mjs
 */
import { ar, getCatalog, t } from "../../src/lib/i18n/catalog";
import { en, getCatalog as getServerCatalog } from "../../src/lib/i18n/catalog/server";
import { dict, DICTS } from "../../src/lib/i18n/dictionaries";

let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

// 1 — deep key parity AR ↔ EN
const keys = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) => {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) return keys(v, p);
    if (typeof v === "function") return []; // functions compared by presence below
    return [p];
  });
const leafPaths = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) => {
    const p = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "function") return [p + "()"];
    if (v && typeof v === "object" && !Array.isArray(v)) return leafPaths(v, p);
    return [p];
  });

const arPaths = leafPaths(ar.ui).sort();
const enPaths = leafPaths(en.ui).sort();
expect(
  "EN mirror has exactly the AR key structure (ui)",
  arPaths.length > 0 && arPaths.join("\n") === enPaths.join("\n"),
);

// 2 — namespaces
expect("catalog has ui namespace with chrome keys", typeof ar.ui.common.start === "string");
expect("catalog has course namespace (filled by Q5.2b-e)", typeof ar.course === "object");
expect("catalog has concept namespace (filled by Q5.2b-e)", typeof ar.concept === "object");
expect("getCatalog('ar') returns the AR source", getCatalog("ar") === ar);
expect("getCatalog('en') returns the EN mirror", getServerCatalog("en") === en);

// 3 — dir law
expect("ar dir is rtl", ar.ui.dir === "rtl");
expect("en dir is ltr", en.ui.dir === "ltr");

// 4 — t() interpolation
expect("t() without vars returns template as-is", t("دقائق قراءة: {count}") === "دقائق قراءة: {count}");
expect("t() substitutes {count}", t("Reading time: {count} min", { count: 7 }) === "Reading time: 7 min");
expect("t() substitutes multiple vars", t("{a} ثم {b}", { a: "X", b: "Y" }) === "X ثم Y");
expect("t() preserves unknown placeholders", t("Hi {name} and {ghost}", { name: "A" }) === "Hi A and {ghost}");
expect("t() coerces numbers", t("v{v}", { v: 2 }) === "v2");

// 5 — legacy shim compat (existing imports keep working)
expect("dict('ar') is the ui slice", dict("ar") === ar.ui);
expect("dict('en') is the ui slice", dict("en") === en.ui);
expect("DICTS has both langs", DICTS.ar === ar.ui && DICTS.en === en.ui);
expect(
  "chrome keys non-empty in both langs",
  [dict("ar").common.start, dict("en").common.start, dict("ar").nav.home, dict("en").nav.home].every(
    (s) => typeof s === "string" && s.length > 0,
  ),
);
expect(
  "function-valued entries callable through the shim",
  dict("ar").player.stepOf(2, 5).includes("2") && dict("en").player.stepOf(2, 5) === "Step 2 of 5",
);

console.log(failures === 0 ? "i18n-catalog: PASS" : `i18n-catalog: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
