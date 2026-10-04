# Adding a Concept — the scene-choice rule (Q7.6)

> **Scope note:** this page covers ONE law — which scene pointer a new
> concept may use. The full authoring guide (scaffolder walkthrough,
> content/quiz fixtures, review flow) is Q7.9 and lands next wave; until
> then `docs/adding-a-module.md` §1 stays the scaffolder reference.
> The archetype library has landed (Q7.5):
> `src/components/animations/archetypes/` — factories + labels
> contracts, fail-closed-synced with the validator.

## The rule

**A new concept uses a scene archetype. A bespoke TS scene module is an
exception that needs a written reason.**

Enforced at ingestion/validation time — both `bun run courses:validate`
and `bun scripts/generate-registry.mjs` (hence `gates:ci`, whose first
link is `courses:validate`) — for every concept:

```
scene.bespoke (bespoke TS module, record/export form)
  ├─ concept id in scripts/archetype-grandfather.json   → OK (transitional)
  ├─ courses/<course>/concepts/<cid>/adr-lite.md exists
  │  with any (non-empty) content                       → OK (escape hatch)
  └─ otherwise                                          → VALIDATION ERROR
```

Non-bespoke pointers (archetype, shared storyboard, inline steps) never
trigger the rule. The enforcement lives in
`src/lib/course-package/archetype-rule.ts`; the tests live in
`tests/ci/archetype-rule.test.mjs`.

## Decision tree

1. **Archetype first.** Point `scene.yaml` at a library archetype
   (see the pointer form below). The vocabulary is small and closed:

   ```
   flow · layers · timeline · compare · anatomy ·
   state-machine · sequence · code-trace · formula · map
   ```

   Source of truth: `ARCHETYPE_IDS` in
   `src/components/animations/archetypes/common.tsx` — the validator
   rejects any id outside it.
2. **No archetype fits?** Write
   `courses/<course>/concepts/<cid>/adr-lite.md` — any content counts:
   one honest paragraph saying why no archetype fits and what the bespoke
   scene does differently. An **empty file does not open the hatch** —
   the gate wants a written reason, not a rubber stamp.
3. **Grandfathered?** Concepts listed in
   `scripts/archetype-grandfather.json` keep their bespoke scenes. The
   list **shrinks only**: when a concept migrates to an archetype, remove
   its id from the file (that removal is the migration record). Never add
   an id — new concepts enter through the archetype door or the ADR-lite
   hatch, never the allowlist.

### Why a file instead of "in the manifest"

The manifest is generated from `courses/**`, so "new" cannot be derived
from it at validation time (the new concept is already in courses/** by
then). The grandfather file is the deterministic freeze point: it was
generated from the generated manifest's concept ids when the rule landed,
and it only ever loses entries.

## Pointer forms (`scene.yaml`)

### `archetype` — the preferred form (Q7.5)

```yaml
concept: ip-address
archetype: flow                    # one of ARCHETYPE_IDS (validator enforces)
data:                              # REQUIRED — the archetype graph
  module: networking/ip-address-graph   # relative to src/components/animations/
  export: IP_ADDRESS_GRAPH
labels:                            # REQUIRED — no bespoke module to default to
  module: networking/ip-address-labels
  export: IP_ADDRESS_LABELS
# narration steps (exactly 5, 8–14s each, bilingual) and a loop
# pointer MAY ride along; guidedExport must stay ABSENT —
# the factory name derives mechanically from the archetype id
```

Exclusivity: `archetype` is mutually exclusive with `bespoke` and with
`storyboard` pointers. The scene must carry exactly one component
source: archetype, bespoke, storyboard, or inline steps.

### `bespoke` — the exception path (needs ADR-lite for new concepts)

```yaml
concept: dhcp
bespoke: networking/dhcp-scene      # module path relative to src/components/animations/
guidedExport: DhcpScene
labels:
  module: networking/dhcp-labels    # optional; omitted module = same module
  export: DHCP_SCENE_LABELS
loop:                               # ambient loop pointer (unchanged by the rule)
  module: ambient/networking/dhcp-loop
  export: DhcpLoop
  desc:
    module: ambient/networking/dhcp-loop-texts
    export: DHCP_LOOP_LABELS
```

### `storyboard` — shared course fallback (Q7.3)

```yaml
concept: my-concept
storyboard: networking
```

### inline `steps` — the Q7.1 fixture form

```yaml
concept: my-concept
steps:                      # exactly 5 steps, seconds 8–14, bilingual narration
  - id: intro
    seconds: 10
    narration: { ar: "...", en: "..." }
# ... 4 more
```

## Escape-hatch contract

| Aspect | Law |
|---|---|
| Path | `courses/<course>/concepts/<cid>/adr-lite.md` |
| Content | anything — one paragraph of "why no archetype fits" is enough |
| Empty file | rejected (the error names it) |
| Lifetime | lives with the concept; deleting it re-arms the rule |

## Grandfather file mechanics

`scripts/archetype-grandfather.json` holds one `grandfathered` id array:

- **shrinks only** — removals are how migration is recorded; a CI test
  (`tests/ci/archetype-rule.test.mjs`) fails on stale entries (id no
  longer in the manifest) to force the cleanup commit;
- **missing/unparseable file = fail-closed** — validation exits with a
  restore hint instead of silently grandfathering nobody (or everybody);
- ids are kebab, unique, and were frozen from
  `src/generated/manifest.ts` (`GENERATED_CONCEPTS`) when the rule landed.

## Where the rule fires

| Checkpoint | Behavior |
|---|---|
| `bun run courses:validate` | rule errors appended per package (named, with the exact hatch path); exit 1 |
| `bun run gen:registry` / `--check` | same rule before any emission; exit 1 |
| `gates:ci` | runs `courses:validate` as its first step — the rule is on the CI critical path |
| `test:ci` | `tests/ci/archetype-rule.test.mjs`: rule core, loader fail-closedness, collector, archetype schema form, and the shipped-tree invariant |

The shipped-tree invariant bears repeating: every bespoke id in the
committed manifest must be grandfathered **or** carry a non-empty
`adr-lite.md`, so the repository can never red-gate its own rule.
