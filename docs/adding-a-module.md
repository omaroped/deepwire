# Adding a Concept or a Module

> Extensibility is a tested property of this repo, not a promise: the
> scaffolding generator, the auto-discovery manifest and the sync test exist
> so that concept #46 costs minutes of boilerplate and zero wiring.

## 1. Add a concept: `bun run new:concept <module> <id>`

```bash
bun run new:concept networking demo-scaffold
bun run new:concept python py-generators --phase=advanced \
  --title="المولِّدات" --title-en="Generators" --minutes=8 --difficulty=2
bun run new:concept drones drone-x          # drones is scaffoldable too
bun run new:concept --help                  # the flags below, from the tool
```

Flags (each one exists in the tool's `--help`; docs-lint verifies the
convergence mechanically — a flag documented here but missing from the
tool, or vice versa, fails the gate):

| Flag | Meaning | Default |
|---|---|---|
| `--phase=<id>` | target phase inside the module | the module's last phase |
| `--title="…"` | Arabic title | placeholder |
| `--title-en="…"` | English title | placeholder |
| `--minutes=N` | estimated minutes | 8 |
| `--difficulty=1\|2\|3` | difficulty tier | 2 |

The generator creates, in one pass:

| Created | Purpose |
|---|---|
| `src/content/<module>/<id>.ts` | content record skeleton (passes the M12.1 validators: 3 overview paragraphs × 3–5 sentences, analogy, key terms, 3 facts, 5 steps AR+EN) |
| `src/components/animations/<module>/<id>-scene.tsx` | guided scene skeleton (960×540, audit-safe geometry out of the box) |
| `src/components/animations/<module>/<id>-labels.ts` | bilingual labels + loop description |
| `src/components/animations/ambient/<module>/<id>-loop.tsx` | ambient loop skeleton (480×270, pure SMIL, `const DUR = 12`) |
| `src/content/quizzes/generated/<id>.ts` | starter quiz bank (3 bilingual MCQs) |
| `contracts/<id>.json` | teaching-contract template |
| `contracts/<id>.menu.md` | clause-menu digest pre-filtered by module (S171) — drones concepts get all 9 S073 archetypes; other modules get the honest note + planAliases bridge |
| `docs/checklists/<id>.md` | the per-concept checklist (S171/S173): the nine artifacts as checkboxes + the polish list + the golden-capture command — the process as a document, not a memory exercise |

And patches (idempotently guarded — refuses if the id already exists):

- `src/content/seeds.ts` (seed), `src/content/modules.ts` (phase list),
  `src/content/index.ts` (server-safe content map)
- `src/components/animations/registry.tsx` (eager: scene + loop + content)
- `src/components/animations/lazy-registry.tsx` (bespoke set + all three
  loader maps → one new lazy chunk, bundle untouched)
- `src/content/quizzes/index.ts`
- regenerates `tests/audit/concept-manifest.json` (manifest) and the search
  catalog (`bun run search:gen`)

**The moment the generator finishes, the new concept is live in**: header
journey, the deterministic audit, the golden matrix, the contract gate, the
VLM sequence sampler, the watch loop, the command palette, the glossary
(via key terms), the quiz panel, progress tracking, and the SSG SEO page.
No gate has a hand-maintained list to update — that incident class is
structurally gone.

### After scaffolding — the authoring work

1. Replace the placeholder prose (AR first, EN mirror).
2. Build the real guided scene + ambient loop (follow
   `docs/animation-laws.md`; keep the `const DUR = N` line — the manifest
   reads it to size audit/golden/sequence windows to the FULL cycle).
3. Author the teaching contract (`contracts/<id>.json`) — state the causal
   invariants the animation must teach; the verifier will hold you to them.
   Start from the sidecar menu (`contracts/<id>.menu.md`), assemble holes
   from the audit text dump — never retype.

> **Mandatory at creation (no exceptions):** a concept PR without a
> teaching contract (≥3 clauses, ≥1 causal) and certified goldens is not
> shippable — the contract gate fails on a missing/clauseless contract and
> the visual gate fails on missing goldens (§3 below). The checklist
> `docs/checklists/<id>.md` enumerates the nine artifacts; tick them with
> evidence, not intention.
4. Prove it green, in order:

```bash
bun run lint && bunx tsc --noEmit -p tsconfig.ci.json
bun run build && PORT=3100 NODE_ENV=production bun .next/standalone/server.js &
node tests/audit/run-audit.mjs --concepts=<id> --workers=2
node tests/contracts/run-contracts.mjs --concepts=<id>
node scripts/visual-capture.mjs --concepts=<id>      # certify new goldens
bun tests/lazy-registry.test.mjs                      # registry sync law
```

## 2. Add a module (the plugin surface)

A module is a data record plus theme tokens. Checklist:

1. **`src/content/types.ts`** — extend `ModuleId` (e.g. `"databases"`).
2. **`src/content/modules.ts`** — add the `ModuleDef`:
   ```ts
   databases: {
     id: "databases", title: "قواعد البيانات", titleEn: "Databases",
     accentVar: "--mod-databases", icon: "network",   // or add a new icon
     phases: [ { id: "basics", title: "الأساسيات", titleEn: "Basics",
                 conceptIds: ["db-tables", ...] } ],
   }
   ```
3. **Theme tokens** — `src/app/globals.css`: define `--mod-databases`
   (paper + terminal) and the text-safety variant `--mod-databases-text`
   (terminal must clear 4.5:1 against its background — WCAG AA law).
4. **Icon** — map the new icon key in `MODULE_ICONS` wherever modules render
   (header tabs, journey cards) — one entry.
5. **Ambient fallback** — `src/components/animations/ambient/module-ambient.tsx`:
   add a `<Module>Ambient` + labels (used by any concept of the module that
   has no bespoke loop yet).
6. **Storyboard fallback** — `storyboards.tsx`: add `<MODULE>_STORY_LABELS`
   (guided fallback scene for concepts without bespoke scenes).
7. **Quiz home** — create `src/content/quizzes/<module>-a.ts` and register it
   in `src/content/quizzes/index.ts`.
8. **Regenerate** — `bun run manifest:gen && bun run search:gen`.
9. **Prove it** — full gates:
   `node tests/audit/run-audit.mjs --all --workers=2`,
   `node tests/contracts/run-contracts.mjs`,
   `bun run visual:regress`, `bun tests/lazy-registry.test.mjs`.

Header tabs, journey, hero, palette, glossary, analytics and SEO now render
the new module purely from the data — no chrome edits.

## 3. The laws you inherit automatically

- The **sync test** fails if the lazy and eager registries disagree about any
  concept (bespoke flags, loader coverage).
- The **manifest generator** fails if a seed/content/module reference is
  missing, duplicated, or AR/EN step counts diverge.
- The **contract gate** fails if any manifest concept lacks a contract file
  (catalog-complete coverage is enforced, not aspirational — see docs/STATUS.generated.md).
- The **visual gate** fails if goldens are missing for any concept — new
  concepts must certify goldens in the same PR.

## 4. Demo proof (reproducible)

The repo carries the evidence of a full round-trip: `bun run new:concept
networking demo-scaffold` was executed, the concept appeared in the audit
(its guided states + full loop period), the contract gate, the search
catalog and the manifest, and then the demo was reverted to keep the
catalog at the 45 authored concepts. The reports of that run are committed
under `tests/audit/reports/` and `tests/contracts/reports/` — the
scaffolding path is tested by machine, not asserted by documentation.
