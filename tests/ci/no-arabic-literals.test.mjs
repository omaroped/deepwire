/*
 * Q5.4 — ADR-0015 D4: the no-arabic-literals eslint rule.
 * Unit-tested with ESLint's RuleTester; runs inside gates:commit via test:ci.
 * The rule bans Arabic-script string text (literals, template quasis,
 * JSXText) in .tsx outside the allowlist {catalog, content, generated}.
 * Run: bun tests/ci/no-arabic-literals.test.mjs
 */
import { RuleTester } from "eslint";
import rule, { isAllowlisted } from "../../eslint-rules/no-arabic-literals.mjs";

const tester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
  // rule decisions are filename-scoped; point every case at a .tsx path
  // outside the allowlist unless the case says otherwise
});

let failures = 0;
try {
  tester.run("no-arabic-literals", rule, {
    valid: [
      // Latin-only literals are untouched
      { filename: "src/components/platform/header.tsx", code: "const a = 'modules';" },
      { filename: "src/components/animations/scene-text.tsx", code: "const b = `zoom ${100}%`;" },
      // dir/lang selectors, code-token constants — no Arabic script
      { filename: "src/components/animations/shared.tsx", code: '<div dir={lang === "ar" ? "rtl" : "ltr"}>ok</div>;' },
      // JSXText without Arabic
      { filename: "src/components/platform/journey.tsx", code: "const el = <span>DeepWire</span>;" },
      // Arabic escaped via unicode ranges (detector code itself) is not literal text
      { filename: "src/components/animations/scene-text.tsx", code: "const RE = /[\\u0600-\\u06FF]/;" },
      // allowlist: catalog AR truth
      { filename: "src/lib/i18n/catalog/ar.ts", code: 'export const ar = { ui: { brand: "ديب وير" } };' },
      // allowlist: catalog .tsx variants (hypothetical) still exempt
      { filename: "src/lib/i18n/catalog/inline.tsx", code: "const x = 'ديب وير';" },
      // allowlist: content schema
      { filename: "src/content/python/py-lists.ts", code: 'export const tagline = { ar: "قوائم", en: "Lists" };' },
      // numbers only
      { filename: "src/app/page.tsx", code: "const n = 12;" },
    ],
    invalid: [
      {
        filename: "src/components/platform/sw-register.tsx",
        code: 'const msg = "تحديث جديد متاح";',
        errors: [{ messageId: "arabicLiteral" }],
      },
      {
        // JSXText children count as string text
        filename: "src/app/offline/page.tsx",
        code: "const page = <h1>أنت غير متصل</h1>;",
        errors: [{ messageId: "arabicLiteral" }],
      },
      {
        // interpolated template with Arabic in a static quasi
        filename: "src/components/playground/network-lab.tsx",
        code: "const v = `Connected — ${host} متصل الآن`;",
        errors: [{ messageId: "arabicLiteral" }],
      },
      {
        // JSX attribute string literal
        filename: "src/components/animations/python/py-dicts-scene.tsx",
        code: "const el = <CodeTspan text={'\"سارة\"'} />;",
        errors: [{ messageId: "arabicLiteral" }],
      },
      {
        // object data tree inline in a scene
        filename: "src/components/animations/python/py-functions-loop.tsx",
        code: 'const T = { ar: { working: "يعمل" }, en: { working: "working" } };',
        errors: [{ messageId: "arabicLiteral" }],
      },
      {
        // registry desc pair
        filename: "src/components/animations/registry.tsx",
        code: 'const desc = { ar: "مسح بتات العنوان", en: "Address bit sweep" };',
        errors: [{ messageId: "arabicLiteral" }],
      },
    ],
  });
} catch (e) {
  failures = 1;
  console.error(e.message);
}

// allowlist law — direct unit pins
const allowlistCases = [
  ["src/lib/i18n/catalog/ar.ts", true],
  ["src/lib/i18n/catalog/nested/x.ts", true],
  ["src/content/networking/dns.ts", true],
  ["src/generated/manifest.ts", true], // Q7.2 — machine-owned registry data
  ["src/components/platform/header.tsx", false],
  ["src/components/animations/ambient/python/x-loop.tsx", false],
  ["src/lib/i18n/dictionaries.ts", false], // retired path — NOT exempt
  ["src/lib/i18n/catalog/../header.tsx", false],
];
let lawFail = 0;
for (const [p, want] of allowlistCases) {
  const got = isAllowlisted(p);
  if (got !== want) {
    lawFail = 1;
    console.error(`allowlist law failed: ${p} → ${got}, want ${want}`);
  }
}

const total = 9 + 6 + allowlistCases.length;
if (failures || lawFail) {
  console.error(`no-arabic-literals: FAILED (${total} cases)`);
  process.exit(1);
}
console.log(`no-arabic-literals: ${total}/${total} assertions pass`);
