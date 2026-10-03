# ADR-0017: Course packages — `courses/<courseId>/` with YAML+MD sources, zod schema, generated registry

- **Status:** PROPOSED — **NEEDS-OMAR** (approval is the Q7.1 done-when; per the autonomous loop constitution Q7.2 advances under the proposal, rollback = `git revert`).
- **Date:** 2026-10-03
- **Deciders:** Omar (product owner) · Coder (drafter)
- **Supersedes:** none. Retires (at Q7.2) the hand-wired trio `src/content/modules.ts` + `src/content/seeds.ts` + `registry.tsx`/`lazy-registry.tsx` duplication.
- **Task:** Q7.1 of `docs/quality/EXECUTION-PLAN.md` — "ADR: course package layout … Schema in zod; validation CLI. Done when: ADR + schema + validator with fixtures." NOTE: the plan's `zod` mention predates the S051–S056 dependency diet; this ADR supersedes that detail with a dependency-free validator (D2).

## Context — adding a course currently means editing 6+ src files

A course (networking, robotics, python, drones) is today spread across: `MODULES`
entry (titles, accent, icon, phases), `CONCEPT_SEEDS` rows, per-concept content
records (`src/content/<course>/<concept>.ts` bilingual TS), quiz banks
(`src/content/quizzes/<course>.ts`), bespoke scene + ambient registrations in
`registry.tsx` AND `lazy-registry.tsx`, plus sitemap/capture expectations. Every
touch is a code edit in a second language (TS) by bilingual content authors —
the exact friction Q7's scalability goal (10× content without redesign) forbids.

## Decision

**D1 — One folder per course, content as data.**
```
courses/<courseId>/
  course.yaml            # id, titles {ar,en}, tagline {ar,en}, accent {light,dark},
                         # icon (lucide name), order, status (live|coming-soon), phases[]
  concepts/<conceptId>/
    meta.yaml            # minutes, difficulty, phase, order, title {ar,en}, tagline {ar,en}
    content.ar.md        # overview paragraphs + analogy + key terms (AR source of truth)
    content.en.md        # EN mirror (parity-checked byte-structurally at build)
    quiz.yaml            # questions (mcq/ordering/matching), teaching explanations
    scene.yaml           # storyboard fallback (per-step narration) — OR scene.tsx for
                         # bespoke scenes (code stays code, imported by the generator's
                         # explicit bespoke map, never globbed)
  sources/               # per-course citations (verify-sources consumes)
```

**D2 — one hand-rolled validator is the schema of record.**
`src/lib/course-package/validators.ts` encodes the laws in code, not docs:
bilingual AR-first keys (both languages, always), strict objects (unknown keys
fail), kebab ids, phases reference existing concept ids, minutes 1–30,
difficulty 1–3, quiz kinds with kind-matched payloads, exactly 3 overview
paragraphs per language, 4–6 key terms, 3 real-world facts. DELIBERATELY NOT
zod: the S051–S056 dependency diet removed it (eslint `no-restricted-imports`
enforces the ban; sole exception `src/lib/env.ts` per S265), and a build-time
validator does not justify resurrecting a dependency — the validators mirror
the existing hand-written style of `src/content/types.ts`, return named
error strings (`file:key — expected …`), and stay app-importable with zero
bundle impact.

**D3 — Validation CLI, fail-closed.** `bun run courses:validate` walks
`courses/**`, parses YAML (the `yaml` dep lands with Q7.2 — the validator takes
*parsed* objects so tests need no YAML), checks the zod schema + cross-file
parity (AR/EN key structure, quiz/scene id alignment) and exits non-zero on the
first error class with `file:line`-grade messages. Wired into `gates:ci`.

**D4 — Registry becomes generated (Q7.2).** One build step emits: course list,
concept manifest, lazy loaders, search index, sitemap, audit eager registry —
all current consumers of `modules.ts`/`seeds.ts`/`registry.tsx`. Adding a
course = adding a folder; zero `src/` edits (the Q7.2 done-when). Bespoke
`scene.tsx` files are referenced explicitly in `scene.yaml` (a typed pointer),
so code remains reviewable and the no-glob law holds.

**D5 — Migration with byte-parity proof (Q7.4).** The 4 existing courses move
one per commit; a parity test asserts the GENERATED registry is deep-equal to
the hand-written one before deletion (same class as the Q5.4 byte-parity
ceremony). Git history keeps the old TS as the reference.

## Alternatives considered

- **MDX for everything**: mixes presentation into content, breaks the
  no-literals-in-components law's allowlist shape, heavier toolchain — YAML+MD
  keeps data data and code code.
- **Database/CMS**: violates the static-first, localStorage-only platform law
  (no backend; SSG for all concepts is a Q5.6 done-when).
- **Keep TS content**: current state; authors must learn TS and every content
  edit risks tsc — rejected for the 10× goal.
- **Glob-imported scene files**: `import.meta.glob` would hide the bespoke set
  from type-checking; explicit pointers keep the S303/motion-map machinery honest.

## Consequences

- Content authors work in Arabic-first Markdown + small YAML files; review diffs
  become human-readable.
- The generator (Q7.2) becomes the single bottleneck for app-time errors —
  hence D3's fail-closed CLI in gates, before the build ever sees the data.
- Locale URL law (ADR-0016) is untouched: routes stay `/{locale}/{course}/{concept}`;
  the course segment's canonical id comes from `course.yaml`.
