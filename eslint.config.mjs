import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import noInlineBilingual from "./eslint-rules/no-inline-bilingual.mjs";
import noArabicLiterals from "./eslint-rules/no-arabic-literals.mjs";
import noZaiOutsideApi from "./eslint-rules/no-zai-outside-api.mjs";

// ADR-0015 D4 — the literals-law plugin, defined once (flat config
// forbids redefining a plugin key across config objects).
const dw = { rules: { "no-inline-bilingual": noInlineBilingual, "no-arabic-literals": noArabicLiterals, "no-zai-outside-api": noZaiOutsideApi } };
import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const eslintConfig = [...nextCoreWebVitals, ...nextTypescript, {
  rules: {
    // TypeScript rules
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-unused-vars": "off",
    "@typescript-eslint/no-non-null-assertion": "off",
    "@typescript-eslint/ban-ts-comment": "off",
    "@typescript-eslint/prefer-as-const": "off",
    "@typescript-eslint/no-unused-disable-directive": "off",
    
    // React rules
    "react-hooks/exhaustive-deps": "off",
    "react-hooks/purity": "off",
    "react-hooks/set-state-in-effect": "off", // newer react-hooks v6 rule; conflicts with pre-existing committed hooks (useReveal) under the project's deliberate react-compiler-off convention
    "react/no-unescaped-entities": "off",
    "react/display-name": "off",
    "react/prop-types": "off",
    "react-compiler/react-compiler": "off",
    
    // Next.js rules
    "@next/next/no-img-element": "off",
    "@next/next/no-html-link-for-pages": "off",
    
    // General JavaScript rules
    "prefer-const": "off",
    "no-unused-vars": "off",
    "no-console": "off",
    "no-debugger": "off",
    "no-empty": "off",
    "no-irregular-whitespace": "off",
    "no-case-declarations": "off",
    "no-fallthrough": "off",
    "no-mixed-spaces-and-tabs": "off",
    "no-redeclare": "off",
    "no-undef": "off",
    "no-unreachable": "off",
    "no-useless-escape": "off",
  },
}, {
  // ADR-0015 D4 / Q5.3 — the literals law, first rule: no bilingual
  // string picks inline; strings live in the catalog (ui.*) or typed
  // labels trees. ambText is sealed (helper deleted with its last site).
  files: ["src/**/*.ts", "src/**/*.tsx"],
  plugins: { dw },
  rules: {
    "dw/no-inline-bilingual": "error",
  },
}, {
  // ADR-0015 D4 / Q5.4 — the literals law, second rule: no Arabic-script
  // string text in .tsx at all. Prose lives in the catalog, typed labels/
  // texts .ts trees, or content schema; components render by reference.
  files: ["src/**/*.tsx"],
  plugins: { dw },
  rules: {
    "dw/no-arabic-literals": "error",
  },
}, {
  // Q9.4 — client-graph isolation: z-ai-web-dev-sdk is node-only and
  // credentialed; it may be imported ONLY inside src/app/api/** (today
  // the single tutor seam /api/explain). Two node-side tooling scripts
  // are allowlisted inside the rule itself (they require() the SDK
  // defensively and are never bundled by Next). The build-time proof of
  // the invariant lives in docs/plan/tutor-provider.md.
  plugins: { dw },
  rules: {
    "dw/no-zai-outside-api": "error",
  },
}, {
  // S054 — resurrection tripwire: the S051–S056 diet removed these packages
  // (evidence: docs/plan/diet-plan.md). Keep them dead against a sleepy
  // `bun add` three months from now.
  files: ["src/**"],
  rules: {
    "no-restricted-imports": ["error", {
      patterns: [{
        regex: "^(prisma|@prisma/client|next-auth|@dnd-kit/(core|sortable|utilities)|@hookform/resolvers|react-hook-form|zod|@mdxeditor/editor|@reactuses/core|@tanstack/(react-query|react-table)|class-variance-authority|date-fns|embla-carousel-react|input-otp|react-day-picker|react-resizable-panels|sonner|vaul|next-intl|next-themes|react-markdown|react-syntax-highlighter|recharts|sharp|uuid|tailwindcss-animate)$",
        message: "removed in the S051–S056 dependency diet — see docs/plan/diet-plan.md before resurrecting (exception: zod in src/lib/env.ts per S265)"
      }, {
        regex: "^@radix-ui/react-(accordion|alert-dialog|aspect-ratio|avatar|checkbox|collapsible|context-menu|dropdown-menu|hover-card|label|menubar|navigation-menu|popover|progress|radio-group|scroll-area|select|separator|slider|slot|tabs|toast|toggle|toggle-group|tooltip)$",
        message: "removed in the S051–S056 dependency diet — only react-dialog and react-switch survive; see docs/plan/diet-plan.md"
      }]
    }]
  }
}, {
  // S265 reasoned exception: zod (a DIRECT dependency again) is allowed ONLY
  // in src/lib/env.ts for typed env validation — the diet tripwire stays
  // fully armed everywhere else. Rationale recorded in docs/plan/diet-plan.md.
  files: ["src/lib/env.ts"],
  rules: {
    "no-restricted-imports": ["error", {
      patterns: [{
        regex: "^(prisma|@prisma/client|next-auth|@dnd-kit/(core|sortable|utilities)|@hookform/resolvers|react-hook-form|@mdxeditor/editor|@reactuses/core|@tanstack/(react-query|react-table)|class-variance-authority|date-fns|embla-carousel-react|input-otp|react-day-picker|react-resizable-panels|sonner|vaul|next-intl|next-themes|react-markdown|react-syntax-highlighter|recharts|sharp|uuid|tailwindcss-animate)$",
        message: "removed in the S051–S056 dependency diet — see docs/plan/diet-plan.md before resurrecting (zod exception is scoped to env.ts only)"
      }]
    }]
  }
}, {
  /* Q8.1 — the guided()/GL() scene erasure boundary is the ONE documented
   * `any` in the type system (Q5.2 cast ledger): labels are stored honest
   * (Record<Lang, unknown>) and narrowed inside guided(); the runtime
   * contract erases to GuidedSceneProps<any> by design. src/generated/** is
   * machine-owned (gen:registry). Everything else stays no-explicit-any:error. */
  files: [
    "src/components/animations/entry-helpers.ts",
    "src/generated/**",
  ],
  rules: {
    "@typescript-eslint/no-explicit-any": "off",
  },
}, {
  // CommonJS scripts may use require() — that is what .cjs means
  files: ["**/*.cjs"],
  rules: {
    "@typescript-eslint/no-require-imports": "off",
  },
}, {
  // lint surface = first-party code only; vendored/browser bundles and transfer
  // artifacts are not lintable code (pre-commit OOM'd on public/monaco assets)
  ignores: [
    "node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts",
    "examples/**", "skills",
    "public/**", "upload/**", "download/**", "tool-results/**", "db/**",
    "tests/motion/fixtures/motion-map-clean/**", "tests/motion/fixtures/motion-map-broken/**",
    ".pw-browsers/**",
  ]
}];

export default eslintConfig;
