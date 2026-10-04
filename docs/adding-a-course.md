# Adding a Course — the complete authoring path (Q7.9)

> **Scope:** ONE page, from empty folder to a course that passes the
> package gates. The per-concept **scene-choice law** (archetype vs
> bespoke, the ADR-lite hatch) lives in
> [docs/adding-a-concept.md](./adding-a-concept.md) — this page links
> it and never restates it. The package contract is
> [ADR-0017](./adr/0017-course-packages.md). The older
> [docs/adding-a-module.md](./adding-a-module.md) documents the
> legacy `new:concept` scaffolder; course packages (ADR-0017) are
> folder-first and need no scaffolder.
>
> **The promise this page is held to:** a new author finishes the
> dry run in §7 in well under half an hour of human time. The repo
> carries a machine proof: `bun tests/ci/adding-course-dryrun.test.mjs`
> scaffolds Appendix A in a temp dir, runs the real validator +
> assembler + registry generator against it, and finishes in seconds
> (wired into `test:ci`).

## 0. The layout you are building

```text
courses/<courseId>/
  course.yaml               # accents, taglines, phases (conceptIds), storyboard fallback
  concepts/<conceptId>/
    meta.yaml               # minutes, difficulty, phase, order, bilingual title/tagline
    content.yaml            # AR+EN body, guided narration steps, loop description
    scene.yaml              # the scene pointer (archetype preferred)
    quiz.yaml               # the concept's questions (optional in schema, validated when present)
    citations.yaml          # per-concept claim receipts (written by the ingest CLI, §4)
  adr-lite.md               # per-concept, ONLY when no archetype fits (§3)
```

Everything downstream — the manifest, the eager/lazy registries, the
per-course accent token, the per-concept content chunks — is derived
from this folder by `bun run gen:registry`. Adding a course means
adding a folder plus zero hand edits in `src/` (ADR-0017 D4; the
drift law is `gen:registry --check`, on the `gates:ci` critical path).

## 1. `course.yaml` — accents, storyboard fallback, phases

The real shape, from `courses/networking/course.yaml` (trimmed):

```yaml
id: networking
title:
  ar: الشبكات
  en: Networking
tagline:
  ar: كيف يتحدث كل جهاز إلى كل جهاز
  en: How every device talks to every other device
accent:
  light: "#3e7cb1"
  dark: "#3e7cb1"
icon: network            # lucide name
order: 1                 # catalog position (integer >= 1)
status: live             # live | coming-soon
phases:
  - id: basics           # kebab
    title:
      ar: الأساسيات
      en: The Basics
    order: 1
    conceptIds:          # MUST list every concept that declares this phase
      - ip-address
      - dns
storyboard: networking   # OPTIONAL engine-level fallback scene/ambient pair
```

Laws the validator enforces on this file
(`src/lib/course-package/validators.ts`, `checkCourse`):

| Field | Law |
|---|---|
| `id` | kebab (`/^[a-z][a-z0-9-]*$/`) — the same grammar everywhere |
| `title`, `tagline`, every phase `title` | bilingual `{ ar, en }`, **AR first**, both non-empty — always both, never one |
| `accent` | `{ light, dark }` color strings; `light` seeds the generated `--mod-<id>` CSS token (§8: the `-text` variants are hand-owned) |
| `status` | `live` \| `coming-soon` — a new course lands `coming-soon` (§8) |
| `phases[].conceptIds` | kebab ids; **cross-checked both ways** — a concept whose `meta.phase` is not listed here fails, and a listed id with no concept folder fails |
| `storyboard` | optional; export names derive mechanically (`networking` → `NetworkingStory`) |

## 2. `concepts/<id>/` — the files, with real shapes

Snippets below are copied from `courses/networking/concepts/ip-address/`
(trimmed to the laws). **Strict objects:** an unknown key is a
validation error, not a warning — delete it, don't fight it.

### 2.1 `meta.yaml`

```yaml
id: ip-address           # = folder name
course: networking       # must equal course.yaml id
minutes: 6               # 1..30
difficulty: 1            # 1..3
phase: basics            # kebab; must appear in course.yaml phases[].id
order: 1                 # position inside the phase (integer >= 1)
title:
  ar: عنوان IP
  en: IP Address
tagline:
  ar: هوية جهازك على الشبكة
  en: Your device's identity on the network
```

### 2.2 `content.yaml` — the body laws

Both language halves carry the same structure (AR truth, EN mirror).
The runtime halves (`steps`, `loop`) are required for the registry to
assemble the concept — the generator throws without them.

```yaml
ar:
  title: عنوان IP
  tagline: هوية جهازك على الشبكة
  body:
    paragraphs:            # EXACTLY three — the M12 law
      - "…"
      - "…"
      - "…"
    analogy: { title: "…", text: "…" }
    keyTerms:              # four to six entries
      - term: Octet
        gloss: ثُمانية     # the AR gloss; the EN mirror reuses the key
        definition: "…"
    realWorld:             # EXACTLY three facts
      - "…"
      - "…"
      - "…"
en:
  title: IP Address        # same structure, mirrored
  tagline: Your device's identity on the network
  body: { … }
steps:                     # guided narration — EXACTLY five per language
  ar:
    - id: what             # the step ids match across languages
      title: ما هو عنوان الـIP؟
      narration: "…"
      duration: 10         # 6..20 seconds (the record law)
    # … four more
  en:                      # five mirror steps
    - { … }
loop:                      # ambient loop description, bilingual
  ar: "…"
  en: "…"
```

### 2.3 `quiz.yaml` — two halves, one law

```yaml
concept: ip-address        # MUST equal the meta id (cross-ref law)
questions:                 # three to five questions
  - id: ip-q1              # kebab
    kind: mcq              # mcq | ordering | matching — payload follows kind
    prompt: { ar: "…", en: "…" }
    options:               # mcq: two or more, bilingual
      - { ar: "…", en: "…" }
      - { ar: "…", en: "…" }
    correctIndex: 0        # mcq: index into options
    explanation: { ar: "…", en: "…" }   # teach, don't shrug
```

`ordering` questions carry `items` (two or more, bilingual);
`matching` questions carry `pairs`. Today the package file and the
runtime bank are two halves of one story:

- **`quiz.yaml`** (above) is the package law — validated at ingestion,
  kept beside the content it quizes on.
- **The runtime lookup** still serves banks from
  `src/content/quizzes/` (`quizFor()`). A new course registers its bank
  file there (`<course>-a.ts` / `-b.ts`, one spread line in
  `index.ts`) — the `quiz-census` gate fails when a shipped concept
  has no runtime bank, and the census shape law is stricter than the
  package law (bank totals and the ordering/matching mix are pinned).
  One file plus one line until the runtime migration lands.

### 2.4 `scene.yaml` — the pointer forms

Exactly ONE component source per scene. The full pointer grammar,
exclusivity rules, and the choice law live in
[docs/adding-a-concept.md](./adding-a-concept.md) §Pointer forms;
the short version:

```yaml
# PREFERRED — a library archetype (Q7.5). The graph (locale-neutral
# geometry) and the bilingual labels tree are small declarative .ts
# modules YOU author under src/components/animations/<course>/
# (flow's authoring contract: src/components/animations/archetypes/flow.tsx).
concept: ip-address
archetype: flow            # flow | layers | timeline | compare | anatomy |
                           # state-machine | sequence | code-trace | formula | map
data:                      # REQUIRED
  module: networking/ip-address-graph
  export: IP_ADDRESS_GRAPH
labels:                    # REQUIRED (no bespoke module to default to)
  module: networking/ip-address-labels
  export: IP_ADDRESS_LABELS
# narration steps + loop MAY ride along; guidedExport must stay ABSENT.

# EXCEPTION — bespoke TS module: needs the grandfather list or an
# adr-lite.md (see §3). storyboard: <courseId> and inline steps: []
# (five steps, seconds 8–14 each) are the other legal forms.
```

## 3. Scene choice — archetype vs bespoke (ADR-lite)

**A new concept uses a scene archetype. A bespoke TS scene module is
an exception that needs a written reason.** The rule is enforced at
both ingestion points (`courses:validate` and `gen:registry`, hence
`gates:ci`): a bespoke pointer on a new concept fails unless
`courses/<course>/concepts/<cid>/adr-lite.md` exists **with content**
(any honest paragraph counts; an empty file does not open the hatch).
The grandfather list (`scripts/archetype-grandfather.json`) is for the
migrated catalog only and shrinks. Decision tree, pointer forms, and
hatch mechanics: [docs/adding-a-concept.md](./adding-a-concept.md).

## 4. Citations — source material in, receipts out

A governed course fact carries its receipt: `{ title, locator,
quote?, verifiedAt, verifier }` — `scripts/verify-sources.mjs`
enforces this today (a bare URL is rejected; a quote that does not
resolve in the corpus is a fabricated receipt).

- **Ingest (Q7.7):** `scripts/ingest.mjs` — `bun run ingest
  <source.md> --course <id> [--write]` — turns ONE structured
  Markdown source into law-shaped concept skeletons plus a
  `citations.yaml` per concept: every extracted claim lands as
  `{id, text, source, line}`, and a claim with no citation marker is
  stored as `UNVERIFIED` — uncited content never ships silently. The
  skeletons are scene-less and deliberately fail `courses:validate`
  (TODO-TRANSLATE placeholders fail the bilingual law) until you
  translate, point the scene, and finish §5.
- **Plausibility (Q7.8):** `scripts/scan-content-plausibility.mjs` —
  the numeric gate that flags impossible values (units, magnitudes)
  and blocks publish. Run it before review; trust transcripts less
  than you think (see D-Q003 in `docs/plan/Q-DISCOVERED.md`: a
  transcribed "hours" was almost certainly "minutes").
- Until the ingest CLI is in your branch: author the receipts by hand
  into the sources registry and let `verify-sources.mjs` prove them.

## 5. The validation loop (your inner loop while authoring)

```bash
bun run courses:validate                        # the validator of record
bun scripts/generate-registry.mjs               # regenerate after shape changes
bun scripts/generate-registry.mjs --check       # drift law (gates:ci runs this)
bun run test:ci                                 # the CI test corpus
```

Error culture: failures are named, file-graded, and teach the fix —
for example `course.phases[0].conceptIds[0]: expected kebab id
(/^[a-z][a-z0-9-]*$/)` or `scene: archetype and bespoke pointers are
mutually exclusive`. Fix the YAML, rerun. Exit 1 means the pipeline
stopped; there is no warn-and-continue.

Both ingestion points fail closed on the grandfather file
(`scripts/archetype-grandfather.json`): missing or unparseable stops
everything with a restore hint — never silently grandfather nobody.

## 6. Before you ask for review — pre-merge gates

`gates:ci` runs `courses:validate` as its **first** link, then
`gen:registry --check`, the motion gates, the generated-artifact
regenerations (search, checklists, manifest), `docs-lint`, source
verification, and the file-size ratchet. Two gates bite new courses
specifically:

- **`quiz-census`** — runtime bank coverage for every shipped concept
  (§2.3). Register the bank before flipping `status: live`.
- **contracts + goldens** — the teaching-contract law and the golden
  certification of [docs/adding-a-module.md](./adding-a-module.md) §3
  still apply to each new concept (contract coverage is
  catalog-complete, not aspirational).

Budgets: the initial-JS ratchet (`node scripts/budgets.mjs`, run
against a production build in `gates:full`) is the proof that the new
course rides the generated per-concept lazy chunks without moving the
landing route. If a course concept regresses it, the concept changed
something the generator does not own — go find it before Omar does.

## 7. The half-hour dry run — exact commands

Work in a sandbox root so the committed tree stays untouched. Budget
column is human time including reading.

| # | Command (or action) | Expected (verbatim lines in the transcript below) | Budget |
|---|---|---|---|
| 1 | Create `courses`-shaped sandbox and copy **Appendix A** files into it | the tree of §0 exists under `/tmp/dryrun/courses/demo-course` | 10 min |
| 2 | `bun run courses:validate /tmp/dryrun/courses` | the validator blesses the course — line **T1** | 2 min |
| 3 | `bun scripts/generate-registry.mjs --root /tmp/dryrun/courses --out /tmp/dryrun/generated` | the generator emits the derived files — line **T2** | 1 min |
| 4 | same command plus `--check` | the rerun is byte-stable — line **T3** | 1 min |
| 5 | Inspect `/tmp/dryrun/generated/manifest.ts` | `GENERATED_COURSES` carries `demo-course`, `GENERATED_CONCEPTS` carries `demo-concept` (phase order), the accent token line is in `course-accents.css` | 3 min |
| 6 | `bun run test:ci` | the full CI corpus passes on the committed tree — your sandbox changed nothing | 5 min |

Expected transcript (the grandfather figure reflects the shipped
catalog at your checkout — it is not a fixed number):

```text
# T1 — courses:validate against the sandbox root
✓ demo-course: schema + cross-file laws + archetype rule OK (1 concepts)
courses:validate — all course packages OK (archetype rule: <shipped-catalog-count> grandfathered, shrinking-only)

# T2 — generate-registry, emitting into the sandbox out dir
gen:registry — emitted 5 files (1 courses, 1 concepts, 1 bespoke scenes, 1 content modules, archetype rule OK: <shipped-catalog-count> grandfathered)

# T3 — the drift law, rerun against the sandbox out dir
gen:registry --check — fresh (1 courses, 1 concepts, 1 bespoke, 1 generated content modules, archetype rule OK: <shipped-catalog-count> grandfathered)
```

Total: about twenty minutes, leaving slack for the errors §5 taught
you to read. **The machine proof:** `bun
tests/ci/adding-course-dryrun.test.mjs` performs steps 1–5
programmatically (temp dir, real `assembleAll` + `validatePackage` +
the real generator, plus a deliberate quiz cross-ref violation to
show the gate bites) and asserts the whole core finishes in well
under thirty seconds. When the course is ready to leave the sandbox,
move the folder into `courses/`, run `bun run gen:registry`, and commit
the regenerated `src/generated/**` with the course.

## 8. NEEDS-OMAR — what an author drafts but cannot decide

| Item | Why it is not yours to flip |
|---|---|
| **Accent palette + `-text` variants** | `course.yaml` `accent.light/dark` seeds the generated `--mod-<id>` token, but the contrast-tuned `--mod-<id>-text` variants (light AND dark) are hand-owned in `src/app/globals.css` under the WCAG AA 4.5:1 law. Choosing the palette and proving the text variants is Omar's call. |
| **Taglines** | `course.yaml` (and per-concept) `tagline: { ar, en }` is product voice. Draft both languages; Omar approves before `status: live`. |
| **`status: coming-soon` → `live`** | The publish decision. It waits for the plausibility gate (§4), the runtime quiz bank (§2.3), contracts + goldens (§6), and Omar. |

## Appendix A — the minimal copy-paste scaffold

Exactly what the machine proof scaffolds
(`tests/ci/adding-course-dryrun.test.mjs` — keep the two in sync).
Minimal but REAL: it passes the full validator, the archetype rule,
and assembles a runtime record.

```yaml
# courses/demo-course/course.yaml
id: demo-course
title:
  ar: مقرر تجريبي
  en: Demo Course
tagline:
  ar: وصف تجريبي
  en: A demo tagline
accent:
  light: "#3e7cb1"
  dark: "#3e7cb1"
icon: network
order: 9
status: coming-soon
phases:
  - id: basics
    title:
      ar: الأساسيات
      en: The Basics
    order: 1
    conceptIds:
      - demo-concept
storyboard: networking
```

```yaml
# courses/demo-course/concepts/demo-concept/meta.yaml
id: demo-concept
course: demo-course
minutes: 6
difficulty: 1
phase: basics
order: 1
title:
  ar: مفهوم تجريبي
  en: Demo Concept
tagline:
  ar: سطر تجريبي
  en: A demo tagline
```

```yaml
# courses/demo-course/concepts/demo-concept/scene.yaml — the preferred form
concept: demo-concept
archetype: flow
data:
  module: demo/demo-concept-graph
  export: DEMO_CONCEPT_GRAPH
labels:
  module: demo/demo-concept-labels
  export: DEMO_CONCEPT_LABELS
```

```yaml
# courses/demo-course/concepts/demo-concept/content.yaml
ar:
  title: مفهوم تجريبي
  tagline: سطر تجريبي
  body:
    paragraphs:
      - "فقرة تجريبية أولى قصيرة."
      - "فقرة تجريبية ثانية قصيرة."
      - "فقرة تجريبية ثالثة قصيرة."
    analogy:
      title: تشبيه تجريبي
      text: نص التشبيه التجريبي.
    keyTerms:
      - { term: Term A, gloss: المصطلح أ, definition: شرح المصطلح أ. }
      - { term: Term B, gloss: المصطلح ب, definition: شرح المصطلح ب. }
      - { term: Term C, gloss: المصطلح ج, definition: شرح المصطلح ج. }
      - { term: Term D, gloss: المصطلح د, definition: شرح المصطلح د. }
    realWorld:
      - حقيقة تجريبية أولى.
      - حقيقة تجريبية ثانية.
      - حقيقة تجريبية ثالثة.
en:
  title: Demo Concept
  tagline: A demo tagline
  body:
    paragraphs:
      - "First short demo paragraph."
      - "Second short demo paragraph."
      - "Third short demo paragraph."
    analogy:
      title: The demo analogy
      text: The demo analogy text.
    keyTerms:
      - { term: Term A, gloss: المصطلح أ, definition: What Term A means. }
      - { term: Term B, gloss: المصطلح ب, definition: What Term B means. }
      - { term: Term C, gloss: المصطلح ج, definition: What Term C means. }
      - { term: Term D, gloss: المصطلح د, definition: What Term D means. }
    realWorld:
      - First demo real-world fact.
      - Second demo real-world fact.
      - Third demo real-world fact.
steps:
  ar:
    - { id: intro, title: البداية, narration: خطوة تجريبية قصيرة., duration: 8 }
    - { id: build, title: البناء, narration: خطوة تجريبية قصيرة., duration: 8 }
    - { id: middle, title: المنتصف, narration: خطوة تجريبية قصيرة., duration: 8 }
    - { id: turn, title: الانعطاف, narration: خطوة تجريبية قصيرة., duration: 8 }
    - { id: outro, title: الخاتمة, narration: خطوة تجريبية قصيرة., duration: 8 }
  en:
    - { id: intro, title: The start, narration: A short demo step., duration: 8 }
    - { id: build, title: The build-up, narration: A short demo step., duration: 8 }
    - { id: middle, title: The middle, narration: A short demo step., duration: 8 }
    - { id: turn, title: The turn, narration: A short demo step., duration: 8 }
    - { id: outro, title: The outro, narration: A short demo step., duration: 8 }
loop:
  ar: وصف الحلقة المحيطة التجريبية.
  en: The demo ambient loop description.
```

```yaml
# courses/demo-course/concepts/demo-concept/quiz.yaml
concept: demo-concept
questions:
  - id: demo-q1
    kind: mcq
    prompt: { ar: سؤال تجريبي أول, en: First demo question }
    options:
      - { ar: الإجابة الصحيحة, en: The correct answer }
      - { ar: إجابة خاطئة, en: A wrong answer }
    correctIndex: 0
    explanation: { ar: شرح قصير, en: A short explanation }
  - id: demo-q2
    kind: mcq
    prompt: { ar: سؤال تجريبي ثان, en: Second demo question }
    options:
      - { ar: إجابة خاطئة, en: A wrong answer }
      - { ar: الإجابة الصحيحة, en: The correct answer }
    correctIndex: 1
    explanation: { ar: شرح قصير, en: A short explanation }
  - id: demo-q3
    kind: mcq
    prompt: { ar: سؤال تجريبي ثالث, en: Third demo question }
    options:
      - { ar: الإجابة الصحيحة, en: The correct answer }
      - { ar: إجابة خاطئة, en: A wrong answer }
    correctIndex: 0
    explanation: { ar: شرح قصير, en: A short explanation }
```
