/*
 * Q5.3 — ADR-0015 D4: the no-inline-bilingual eslint rule.
 * Unit-tested with ESLint's RuleTester; runs inside gates:commit via test:ci.
 * The rule bans: bilingual string picks on lang ternaries (Arabic-literal
 * branches, or bare non-selector literal pairs), calls to the deleted
 * ambText helper, and literals fed to the content accessor pick().
 * Run: bun tests/ci/no-inline-bilingual.test.mjs
 */
import { RuleTester } from "eslint";
import rule from "../../eslint-rules/no-inline-bilingual.mjs";

const tester = new RuleTester({
  languageOptions: { ecmaVersion: 2022, sourceType: "module" },
});

let failures = 0;
try {
  tester.run("no-inline-bilingual", rule, {
    valid: [
      // infrastructural dispatch — identifier branches (getCatalog pattern)
      { code: "const c = lang === 'ar' ? ar : en;" },
      // lang/dir attribute selectors — closed exempt set
      { code: "el.dir = lang === 'ar' ? 'rtl' : 'ltr';" },
      { code: "setLang(lang === 'ar' ? 'en' : 'ar');" },
      { code: "const l = lang === 'en' ? 'en' : 'ar';" },
      // content-schema field-name selectors (ADR-0015 D3)
      { code: "const t = MODULES[id][lang === 'ar' ? 'title' : 'titleEn'];" },
      // per-lang numeric constants are linguistics, not bilingual prose
      { code: "const wps = lang === 'ar' ? 2.2 : 3.3;" },
      // typed labels tree picks — member expressions, no literals
      { code: "const base = lang === 'en' ? LABELS.en : LABELS.ar;" },
      { code: "const L = LOOP_LABELS[lang ?? 'ar'];" },
      // catalog access — the sanctioned pattern
      { code: "document.title = getCatalog(lang).ui.meta.title;" },
      // content references through the accessor are fine
      { code: "const title = pick(lang, seed.title, seed.titleEn);" },
      // non-lang ternary with Arabic — mode switching, not a lang pick
      { code: "const m = mode === 'guided' ? 'الوضع الموجّه' : 'الحلقة';" },
    ],
    invalid: [
      {
        code: "const g = lang === 'ar' ? 'تفاعلي' : 'interactive';",
        errors: [{ messageId: "bilingualPick" }],
      },
      {
        // Arabic literal in the EN branch (aria inversion pattern)
        code: "const aria = lang === 'en' ? 'EN' : 'التبديل إلى العربية';",
        errors: [{ messageId: "bilingualPick" }],
      },
      {
        // Arabic nested inside an array branch (quick prompts pattern)
        code: "const qs = lang === 'ar' ? ['اشرحوا'] : ['Explain'];",
        errors: [{ messageId: "bilingualPick" }],
      },
      {
        // Arabic inside an interpolated template literal
        code: "const s = lang === 'ar' ? `خطوة ${n}` : `step ${n}`;",
        errors: [{ messageId: "bilingualPick" }],
      },
      {
        // bare literal pair, no selector exemption
        code: "const x = lang === 'ar' ? 'Mode A' : 'Mode B';",
        errors: [{ messageId: "bilingualPick" }],
      },
      {
        // the deleted helper — any call site
        code: "const l = ambText(lang, 'القانون', 'law');",
        errors: [{ messageId: "ambText" }],
      },
      {
        // accessor fence: no literals through pick()
        code: "const p = pick(lang, 'أهلاً', 'hello');",
        errors: [{ messageId: "pickLiteral" }],
      },
      {
        // reversed operand order still detected
        code: "const g = 'ar' === lang ? 'نعم' : 'yes';",
        errors: [{ messageId: "bilingualPick" }],
      },
    ],
  });
  console.log("✓ no-inline-bilingual: RuleTester cases all behaved as specified");
} catch (e) {
  failures = 1;
  console.error("✗ no-inline-bilingual RuleTester failed:\n", e.message);
}

if (failures) process.exit(1);
