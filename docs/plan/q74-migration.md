# Q7.4 — content migration into the packages (ADR-0017 D5)

**Status:** DONE (this session, task W8-P8.1-A). **Date:** 2026-10-03.
**Companion code:** `scripts/q74-migrate-content.mjs` (the migration tool, kept for provenance + future packages), `src/lib/course-package/content-record.ts` (the ONE package→runtime record assembler), `tests/ci/course-content-parity.test.mjs` (the byte-parity proof, wired into `test:ci`).

## 1. Inventory — classification of the 62 src/content records

Method: every record was **imported** (runtime value, not source text), then
(a) leaf-scanned for non-serializable values (functions/undefined/non-plain
objects), (b) YAML round-tripped (`YAML.parse(YAML.stringify(v))` deep-equal),
(c) source-scanned for non-type imports. Class (a) = all three clean.

| Course | Records | Class (a) pure data | Class (b) TS-only |
| --- | --- | --- | --- |
| networking | 15 | 15 | 0 |
| robotics | 15 | 15 | 0 |
| python | 15 | 15 | 0 |
| drones | 17 | 17 | 0 |
| **total** | **62** | **62** | **0** |

### Class (b) table — EMPTY

| Concept | Form | Reason |
| --- | --- | --- |
| — | — | no record required functions, JSX, computed values or non-type imports; all 62 are literal bilingual data trees |

Notes from the scan: apparent `function `/`...`/backtick hits in
`py-functions`, `py-modules`, `py-dicts`, `py-operators`, `ip-address` are all
**inside prose strings** (e.g. the term `"from ... import"`), not code. The two
`motionIdeas[]` records (`dr-battery`, `py-oop`) are plain data and migrated
with their vocabulary.

## 2. What was migrated

- **62/62 concepts** → `courses/<id>/concepts/<cid>/content.yaml` now carry the
  inline authoring form:
  `{ ar, en } × { title, tagline, body: { paragraphs[3], analogy, keyTerms[{term, gloss, definition}], realWorld[3] } }`
  plus the runtime halves `steps: {ar[5], en[5]}` (`duration` 6–20, the
  GuidedStep law — deliberately NOT scene.yaml's storyboard `seconds` 8–14),
  `loop: {ar, en}`, and `motionIdeas?` where authored.
- The `{ record, export }` transitional pointer is **gone from all packages**
  (validator + generator keep supporting it — and the `{ story }` form — for
  future packages that have not authored content yet).
- `validators.ts` grew **additively**: inline content accepts optional
  `steps` / `loop` / `motionIdeas` with the record laws (5 steps per language,
  duration 6–20, bilingual loop, motion-idea kebab ids, steps 0–5). The Q7.1
  fixture shape (body only) stays valid; `tests/ci/course-package-schema.test.mjs`
  + `course-validators-edge.test.mjs` still pass unchanged.
- `content-record.ts` converts package → `BilingualConcept`:
  `body.paragraphs`→`overview`, `keyTerms[].gloss`→`ar`, kebab phase → numeric
  phase (course.yaml phase order, 1-based), `meta.course`→`meta.module`.
  Fail-closed (named errors), consumed by BOTH the generator and the parity
  test so the law and its enforcement cannot drift.
- `scripts/generate-registry.mjs` now emits **one generated module per concept**
  `src/generated/content/<cid>.ts` (assembled record as JSON, typed
  `BilingualConcept`). The eager registry imports them statically; the lazy
  registry loads them via `import("./content/<cid>")` — the one-chunk-per-
  concept shape (M85 diet) is preserved, and `--check` covers the new files
  including **orphan detection** (a concept removed from the packages cannot
  leave its module behind).

## 3. Parity proof

`bun tests/ci/course-content-parity.test.mjs` (in `test:ci`) proves, for every
concept, with canonical-JSON deep-equal (key order irrelevant, identical
string values):

1. package-assembled record == original `src/content` record,
2. the assembled record YAML-round-trips exactly,
3. the GENERATED registry entry (`EAGER_CONTENT`) == original record —
   closing the loop YAML → generator → runtime map,
4. zero transitional pointers remain (62 inline / 0 pointers),
5. the drift pin below, and the content index still holding 62 records.

**The ONE documented exception — legacy `meta.order`.** The 15 drone records
carry a *global* position (3..17) pinned by `scripts/validate-drones-*.mjs`
(`EXPECTED_PHASE_ORDER`), while `meta.yaml` (Q7.2 extraction) carries the
*per-phase* position used by every other course. The field is dead data — zero
runtime consumers (only `content.meta.minutes`/`difficulty` are read, by the
concept overlay) — and the migration never rewrites either side. The parity
test strips it on both sides and pins the exact 15-concept drift set; any new
drift fails CI. All other meta fields (`id`, `module`, `phase`, `minutes`,
`difficulty`) are proven equal for all 62.

## 4. Lifecycle of the old src/content records — KEPT (deletion unsafe)

Importer census (rg) found live importers **outside** the deleted-pointer
chain, so no `src/content/<course>/*.ts` file was deleted:

| Importer | Why it stays |
| --- | --- |
| `src/content/index.ts` | the server-safe content index feeding `/api/explain` (ADR D3 boundary) |
| `scripts/gen-concept-manifest.ts` | audit manifest builds from `getContentRecord` |
| `scripts/scan-course-numbers.ts` | reads the drone record FILES as text (governed-numbers law) |
| `scripts/validate-drones-a/b.mjs` | gates:ci — pin the drone records' meta/phase/order specs |
| `src/app/[locale]/proto/phone/proto-client.tsx` | imports `py-lists` directly |
| `scripts/new-concept.ts` | scaffold template reference |
| `tests/ci/course-content-parity.test.mjs` | the parity REFERENCE itself (per ADR D5 the records remain the comparison target until retirement) |

**Follow-up (needs its own session):** retire the records — rewire
`src/content/index.ts` to the generated content modules, move the parity
reference to git history (ADR D5's "git history keeps the old TS"), and
re-point/retire `validate-drones-*`, `scan-course-numbers`, `new-concept`,
and the phone proto. Only then delete the 62 record files.

## 5. Gate results (this session)

- `bun run gen:registry` — clean; 4 courses, 62 concepts, 61 bespoke, **62 content modules**; `--check` fresh (incl. content orphans).
- `bun run courses:validate` — 4/4 packages OK (schema + cross-file laws + archetype rule).
- `bun run test:lazy` — PASS (62 concepts, lazy/eager content parity through the generated modules).
- `bun run typecheck` — 0 errors.
- `bun run lint` — 0 errors / 0 warnings.
- `bun run test:ci` — exit 0 (parity test wired in).
- no-arabic-literals law: no allowlist change needed — the rule scopes `.tsx` only, and `src/generated/**` is already allowlisted (Q7.2) for the emitted `.ts` data; the YAML truth lives under `courses/**` outside the rule's surface.
