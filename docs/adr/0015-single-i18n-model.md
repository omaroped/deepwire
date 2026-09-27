# ADR-0015: Single i18n model — typed catalogs, AR source of truth, no literals in components

- **Status:** PROPOSED — **NEEDS-OMAR** (Omar approves the model; Q5.2–Q5.4 implement it. Per the autonomous loop constitution, if no objection lands within the review window, the coder advances Q5.2 with this model and rolls back cheaply if vetoed.)
- **Date:** 2026-09-27
- **Deciders:** Omar (product owner) · Coder (drafter)
- **Supersedes:** none. Absorbs the M05 `dictionaries.ts` contract (kept as the `ui` namespace), builds on Q3.3 (per-string `textDir()` law) and Q3.4 (`SceneText` role tokens).
- **Task:** Q5.1 of `docs/quality/EXECUTION-PLAN.md` — "ADR: single i18n model; Done when: ADR approved".

## Context — three disconnected bilingual systems

The platform is Arabic-first (`dir="rtl"`, AR is the primary language), but today the
same "what does this string say in AR/EN?" question is answered by **three disconnected
mechanisms**, and none of them gives an end-to-end type guarantee:

1. **Platform chrome — `src/lib/i18n/dictionaries.ts` (837 lines, M05 era).** A
   hand-written `Dictionary` interface (~16 namespaces: `common`, `nav`, `hero`,
   `journey`, `player`, `quiz`, `glossary`, `labs`, `tutor`, `feedback`, …) mirrored by
   an `en` object and exported as `DICTS: Record<Lang, Dictionary>`. Coverage is fine,
   but the type is **manually duplicated**: if a key is added to the AR object and
   forgotten in the interface or the EN mirror, nothing fails at compile time — it
   fails at runtime as `undefined` in the UI.
2. **Scene labels — 55 `*-labels.ts` files** (one per concept, e.g.
   `networking/dns-labels.ts`). Each exports an AR object and an EN object that *shape*
   the scene's strings, but the scene component receives `labels` through the registry
   untyped, so every scene re-asserts its own type: **`as unknown as` appears 118 times
   across `src`** (e.g. `const L = labels as unknown as RbTimelineLabels`). A missing
   key compiles cleanly and renders `undefined` in a `<tspan>`.
3. **Inline bilingual escapes.** A helper `ambText(lang, ar, en)` is called inline in
   the ambient loops (60+ call sites, e.g. `ambText(lang, "القانون 2", "Law 2")`), and
   platform components still branch with **37 `lang === "ar" ? … : …` ternaries**
   concentrated in `header.tsx` (8), `concept-overlay.tsx` (6), `journey.tsx` (4),
   `hero.tsx` (3), `glossary-dialog.tsx` (3), and others. String literals live directly
   in components: **115 `.tsx` files contain Arabic-script literals** (plan estimated
   105; the measured count today is 115).

Meanwhile the *content* layer (`src/content/types.ts`) already has a settled pattern:
bilingual fields are objects — `tagline: { ar: string; en: string }`,
`loop: { ar: string; en: string }` — owned by content files, not by components. That
pattern works and is out of scope for the catalog (see Decision D3).

`lang` itself is a zustand value (`useLangStore` in `src/stores/platform.ts`) threaded
as a prop into every scene. That plumbing is healthy and stays.

The consequence of the three-system split is exactly what Q5.2–Q5.4 are charged with
killing: missing keys compile, bilingual literals leak into components where the bidi
engine and the Q2 visual-truth detectors must police them at render time, and every new
concept re-invents a labels shape.

## Options considered

1. **Status quo (three systems).** Rejected: each new concept multiplies untyped label
   plumbing; the 118 casts and 115 literal-bearing files grow, never shrink.
2. **Adopt a full i18n framework** (`next-intl`, `react-i18next`, `i18next`). Rejected
   for bundle and honesty reasons: the platform already owns lang state, dir handling
   (Q3.3), and font measurement (Q3.4); a framework would re-introduce a provider layer
   under `page.tsx`'s SPA router *before* Q5.5/Q5.6 move routing, and pulls runtime
   message-resolution code we would not exercise (R-bundle ratchet guards the client
   graph). Revisit only if Q5.6's App Router migration creates a need next-intl
   uniquely solves.
3. **Single typed catalog, AR-first, zero-dependency interpolation (CHOSEN).** One
   catalog tree derived by `typeof` from the AR source of truth; namespaces split by
   ownership (`ui`, `course/<id>`, `concept/<id>`); scenes receive their slice typed
   end-to-end; a tiny `{placeholder}` interpolator replaces `ambText`; ESLint bans
   Arabic literals and inline bilingual ternaries outside the catalog. Migration is
   mechanical and gated per task (Q5.2 → Q5.3 → Q5.4), each landing with
   `gates:commit` exit 0 and visual-truth ratchets unchanged.

## Decision

### D1 — One catalog tree, AR is the source of truth, types are derived, not declared

```
src/lib/i18n/
  catalog/
    ar.ts      # SOURCE OF TRUTH: const ar = { ui: {…}, course: {…}, concept: {…} } as const? (see below)
    en.ts      # const en: Catalog = { … }  ← EN mirror, must satisfy typeof ar (missing key = compile error)
    index.ts   # type Catalog = typeof ar; getCatalog(lang); t(); namespaces re-exports
  dictionaries.ts  # DELETED in Q5.2 — its namespaces move verbatim into catalog/ar.ts `ui`
```

- `Catalog` is **derived**: `type Catalog = typeof ar`. The EN mirror is declared
  `const en: Catalog = { … }`, so *any* missing or misspelled key in EN is a compile
  error — the manual `Dictionary` interface is retired. This is also the mechanism
  Q5.2 applies to scenes: `type ConceptLabels = typeof ar.concept.networking.dns`,
  the scene prop becomes `labels: ConceptLabels`, and the registry passes slices
  through generics — deleting all `as unknown as` casts (Q5.2 done-when: ≤ 10
  justified, each listed with a reason).
- **Not** `as const`: scene labels contain arrays (note rows) whose lengths are
  data, not type structure; `as const` would turn every array into a fixed tuple and
  make the EN mirror brittle. Plain objects, widened arrays, keys fixed by `typeof`.
- Namespace contract:
  - `ui.*` — platform chrome (current `Dictionary` namespaces move in verbatim;
    AR strings byte-identical).
  - `course.<courseId>.*` — per-course strings that multiple concepts share
    (module titles, accents, course-level hero copy currently in `header`/`journey`
    ternaries).
  - `concept.<courseId>.<conceptId>.*` — the current 55 `*-labels.ts` trees, moved
    under the catalog in Q5.2 **one course per commit** (networking → robotics →
    python → drones), each commit gated.

### D2 — ICU-style interpolation, zero dependency

Catalog entries may carry placeholders: `"minutes": "دقائق قراءة: {count}"`.
A ~25-line formatter in `catalog/index.ts`:

```ts
export function t(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (m, k) =>
    k in vars ? String(vars[k]) : m);
}
```

- Same call shape for both languages; numbers are Latin digits in both (established
  platform convention — see the ledger/duration rounding ADR-0006).
- **No plural-category machinery.** The platform's copy avoids plural-class dependent
  grammar (audited strings use either numerals or dual forms written out); if a real
  plural need appears, add a minimal `{count, plural, …}` branch to `t()` then — the
  catalog format already reserves the syntax shape.
- Latin technical tokens (DNS, IP, 2.4 GHz) are **never translated** — they flow
  through `splitCodeTokens`/`MixedLbl` (Q3.5) at render time regardless of catalog
  origin.

### D3 — Content stays in `src/content`, out of the catalog

`src/content/**` bilingual objects (`{ ar, en }` on seeds, concepts, quizzes,
storyboards) are **content schema, not UI strings**. They keep their own zod-ish
shape and their own review flow. The catalog is for strings a *component or scene*
renders directly. The Q5.4 lint allowlist therefore covers `src/lib/i18n/catalog/**`
and `src/content/**` and nothing else (target: ≤ 5 allowlisted paths; measured
today: 2).

### D4 — The literals law, enforced twice (lint + detector)

- **Q5.3** — custom ESLint rule `no-inline-bilingual` (a local rule in
  `eslint-rules/`, wired via `eslint.config`): flags (a) `lang === "ar"` /
  `lang === "en"` ternaries in components/scenes, (b) calls to `ambText` (the helper
  is deleted in the same commit as its last call site). Migration: move each ternary's
  strings into the catalog under the owning namespace.
- **Q5.4** — rule `no-arabic-literals` (same local-rule home): flags any string
  literal containing Arabic-script characters (`[\u0600-\u06FF]`) in `.tsx` files
  outside the allowlist (`src/lib/i18n/catalog/**`, `src/content/**`). Both rules run
  inside `gates:commit`, so a literal cannot land.
- Belt-and-braces: the Q2 visual-truth **bidi detector** keeps running — it catches
  runtime bidi breakage in *content* and catalog strings alike, which lint cannot see.

### D5 — Locale routing is downstream (Q5.5/Q5.6), but the model reserves for it

The catalog is lang-parameterized by value (`getCatalog(lang)`), not by a React
context, so both the current `useLangStore` flow and the Q5.5 server-rendered
`/ar/...`, `/en/...` routes can feed it without a second abstraction. When Q5.5
lands, `getCatalog` gains a server entry point and `useLangStore` becomes a
client mirror of the URL locale — one catalog, two sources of truth for *which*
lang (URL wins), never two catalogs.

## Consequences

**Positive**
- Missing-key bugs become compile errors on both AR→EN mirror and scene-registry
  edges (kills the 118-cast class).
- One grep-able home per string; translators touch exactly one tree.
- The 115 literal-bearing `.tsx` files shrink to 0 outside the allowlist (Q5.4
  done-when), which also shrinks the bidi attack surface the Q2 detectors must scan.
- Zero runtime dependency added; bundle ratchet unaffected.

**Negative / risks**
- Mechanical migration volume: 55 label files + ~37 ternaries + 60+ `ambText` calls.
  Mitigation: per-course commits with gates between each; scene behavior verified by
  the unchanged visual-truth ratchets (any byte drift in rendered strings fails the
  sheets review).
- `typeof`-derived types are structural, so two namespaces with identical shape can
  be cross-assigned. Accepted: keys are namespaced by path, and no cross-namespace
  assignment occurs in practice; the alternative (branded interfaces) re-creates the
  manual-duplication problem D1 exists to kill.
- Interpolation is intentionally minimal; complex ICU needs would require extending
  `t()` (documented in D2 as a deliberate deferral, not an oversight).

## Migration plan (maps to Q5.2–Q5.4)

| Step | Commit unit | Gate |
|---|---|---|
| 1 (Q5.2a) | `catalog/` created; `dictionaries.ts` namespaces moved verbatim into `ui`; `en: Catalog` mirror; `DICTS` re-export shim | `gates:commit` + unit assertions: mirror parity (deep key walk) |
| 2 (Q5.2b–e) | Per course: `*-labels.ts` → `concept.<courseId>.*`; scene props typed; registry generics; delete that course's `as unknown as` | gates + sheets spot-check (strings byte-identical) |
| 3 (Q5.2f) | Delete `as unknown as` residues (≤ 10 justified, listed in Q-PROGRESS) | `rg -c "as unknown as" src` ≤ 10 |
| 4 (Q5.3) | Ternaries + `ambText` → catalog; delete `ambText` helper; enable `no-inline-bilingual` | rule passes on full `src` |
| 5 (Q5.4) | Enable `no-arabic-literals` with allowlist `{catalog, content}` | 115 → 0 files |
| 6 (Q5.5+) | URL locales (out of ADR scope, model already reserves for it) | per Q5.5 done-when |

## Review material for Omar

- The three measured escape hatches: 118 `as unknown as`, 37 inline ternaries,
  115 Arabic-literal files (commands to reproduce in Q-PROGRESS Q5.1 row).
- The namespace split table (D1) and the migration ladder above — each rung is one
  gate-green commit, reversible with `git revert`.
- Decisions needing a yes/no: **D1** (derived types, not `as const`), **D2**
  (zero-dep interpolation, plural machinery deferred), **D3** (content stays out of
  the catalog), **D4** (two lint rules, allowlist = 2 paths), **D5** (URL wins over
  store in Q5.5).
