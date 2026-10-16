# DeepWire عربي — System Architecture

> The one-file map of the platform. Written so that a new engineer (human or AI)
> can onboard from this document alone. Last verified against the tree at Step 9.

## 1. What this is

An Arabic-first, RTL-native learning platform teaching **Networking (15),
Robotics (15), Python (15) = 45 animated concepts (the drones course left the catalog 2026-10-16)**
(live counts: [`docs/STATUS.generated.md`](./STATUS.generated.md), never hand-typed), with three real
interactive playgrounds (offline CPython via self-hosted Pyodide, Monaco,
a network simulator), a grounded AI tutor, local-first analytics, a beta
feedback pipeline, and a CI pipeline that mathematically gates every change:
geometry audit, teaching contracts, and pixel-truth visual regression.

Stack: Next.js 16 (Turbopack, standalone output) · React 19 · strict
TypeScript (zero `any`) · Tailwind 4 · Zustand (versioned persist) ·
Playwright (tooling only — never in the client bundle).

## 2. Layer map

```
src/
  content/                    DATA — the curriculum
    modules.ts                ModuleDef registry (id, title, accentVar, icon, phases)
    seeds.ts                  per-concept metadata (title, tagline, minutes, difficulty)
    <module>/<concept>.ts     BilingualConcept records (AR source of truth, EN mirror)
    quizzes/                  quiz banks (flagship + module batches + generated/)
    index.ts                  server-safe content index (no React)
  components/
    animations/
      registry.tsx            EAGER registry: guided scenes + ambient loops + content
                              (single source of truth for the /audit probe)
      lazy-registry.tsx       LAZY surface: per-concept import() chunks (bundle diet)
      <module>/<concept>-scene.tsx   guided scenes, 960×540 viewBox
      ambient/<module>/*-loop.tsx    ambient loops, 480×270, pure SMIL, `const DUR`
      shared.tsx              guided kit (Scene, Chip, Device, Bearing, DimLine, Aura…)
      ambient/shared.tsx      ambient kit (Amb, ALbl, AChip, PhaseDot, pulseAnim…)
      ambient/module-ambient.tsx    per-module ambient fallback
      storyboards.tsx         storyboard guided fallback (py-libraries today)
    concept/                  the learning overlay (camera stage, quiz, tutor, steps)
    platform/                 header, journey, hero, palette, glossary, dashboard,
                              feedback widget (all chrome derives from modules.ts)
    playground/               the three labs (network, python, robotics)
  lib/                        i18n dictionaries, search index/catalog, quiz engine,
                              tutor grounding, sandbox
  stores/                     zustand stores (platform, progress, analytics — all
                              versioned persist: { version: 1, data })
  app/                        routes: /, /concept/[id] (62 SSG, manifest-driven), /audit (test-only
                              probe), /api/explain, /api/feedback, /offline
```

**The one rule that keeps the initial JS at budget:** everything concept-specific
reaches the client through `lazy-registry.tsx` static `import()` paths; the eager
`registry.tsx` exists only for the deterministic audit probe and server-side
lookups. A sync test (`tests/lazy-registry.test.mjs`) fails the build if the two
registries diverge.

## 3. Data-driven modules (the plugin architecture)

A module is DATA, not code. `src/content/modules.ts`:

```ts
{ id: "networking", title: "الشبكات", titleEn: "Networking",
  accentVar: "--mod-networking", icon: "network",
  phases: [{ id: "basics", title: "الأساسيات", conceptIds: [...] }, ...] }
```

Header tabs, the journey, the home hero, the command palette, the glossary,
analytics, SEO pages — all render from `MODULES` / `MODULE_IDS` /
`moduleSequence()`. Nothing hard-codes a module list in UI code. Adding a
module means: extend the `ModuleId` union, add the `MODULES` entry, define the
accent CSS variables, add a module-ambient fallback + storyboard labels, then
run `bun run manifest:gen && bun run search:gen`. See
`docs/adding-a-module.md`.

## 4. Concept anatomy

Every concept consists of exactly:

| Artifact | Path | Gate that checks it |
|---|---|---|
| Content record (AR+EN, validated) | `src/content/<module>/<id>.ts` | content validators + manifest gen |
| Seed (metadata) | `src/content/seeds.ts` | manifest gen cross-checks |
| Guided scene (960×540) | `src/components/animations/<module>/<id>-scene.tsx` | deterministic audit, goldens, contracts |
| Scene labels (bilingual) | `.../<id>-labels.ts` | audit (AR+EN both audited) |
| Ambient loop (480×270, SMIL) | `.../ambient/<module>/<id>-loop.tsx` | full-period audit, goldens, VLM sequences |
| Quiz bank | `src/content/quizzes/**` | quiz engine + lab audit |
| Teaching contract | `contracts/<id>.json` | **contract verifier — every written contract must pass (45 today; 62 target in W1)** |
| Golden frames | `tests/visual/goldens/<id>/*.png` | **visual regression — 0 drift** |
| Registrations | eager + lazy registries | sync test + manifest gen |

`bun run new:concept <module> <id>` creates ALL of these (see
`docs/adding-a-module.md`).

## 5. The four machine gates

All gates auto-discover concepts from `tests/audit/concept-manifest.json`
(generated by `bun run manifest:gen` from `modules.ts` + the content index —
**no hand-maintained concept lists exist anywhere**; a corrupted list once
inflated the audit to 3484 states, which is why this law exists).

1. **Deterministic geometry audit** — `node tests/audit/run-audit.mjs --all --workers=2`
   Frozen state space: {concept} × {ar,en} × {steps} × {stepT 0,.25,.5,.75,1} plus
   ambient loops at 0.25s steps across each loop's **full SMIL period** (manifest
   `loopPeriodSec`, 9–14s). Checks bounds (±2 viewBox units incl. stroke
   expansion), text-overlap (>5×5), settle (springs must quiesce), page errors.
2. **Lab audit** — `bun run audit:labs` (184 states; real Pyodide execution).
3. **Teaching-contract verifier** — `node tests/contracts/run-contracts.mjs`
   Probes the live artifact through the same freeze discipline and asserts the
   causal clauses in `contracts/*.json`: ordering, visibility windows,
   monotonicity, geometry relations. 45 written contracts, 197/197 clauses green at last run (live: docs/STATUS.generated.md).
4. **Visual regression** — `bun run visual:regress`
   Re-captures the golden matrix and pixel-diffs against committed goldens
   (pixelmatch, noise floor 0.15%). Drift = fail; intentional drift is promoted
   explicitly via `-- --promote`. Diff images land in `tests/visual/diffs/`.

On top of the gates, two always-on watchers exist: the VLM frame-sequence
sampler (`bun run visual:sequence`) and the all-day round-robin
(`bun run visual:watch`). Every report is committed under
`tests/*/reports/` — evidence lives with the code.

## 6. Runtime services

- `/api/explain` — the tutor. Grounded: it reads concept content from the
  server-safe `src/content/index.ts` (never the client registry), so the route
  stays a pure server module.
- `/api/feedback` — beta feedback ingestion (validated category + bounded
  context; sink is the server log — read from Vercel function logs).
- PWA: service worker (current cache version `deepwire-v2`), offline shell,
  self-hosted `/pyodide/` + `/monaco/` (immutable caching, `vercel.json`).

## 6b. Invariants — the disk→DOM closure

Every concept id that exists on disk exists in the running app, and vice
versa: the manifest, the content directory, the animation registry and the
goldens tree are normalized to SETS of concept ids by `scripts/count-census.mjs`,
which asserts set equality (a count can collide by coincidence; a set cannot).
The single declared exception is `py-libraries` (storyboard-guided fallback by
design — see counts.json). This closure is what makes the
headline numbers honest: "45 concepts" means 45 ids in ALL four sources,
diffed by set, not summed by hand (the drones course left the catalog on
2026-10-16; counts come from docs/counts.json, never hand-typed).

## 7. Conventions that matter

- **Arabic is the source of truth.** EN mirrors index-aligned. Latin technical
  terms (IP, TCP, SYN) are never translated.
- **Stores are versioned**: `{ version: 1, data }` via zustand persist with
  safeStorage — migration paths exist before any shape change.
- **Tooling lives in `scripts/` and `tests/`** — nothing there may be imported
  by `src/` (bundle law).
- **Every visual claim needs geometry**: a VLM (or human) complaint is proven
  or disproven with `scripts/probe-geometry.mjs` numbers before code changes.
- **CSS-variable accents** — never raw hex; per-theme tokens handle both Paper
  and Terminal.

## 8. Where to go next

- Add a concept or a module → `docs/adding-a-module.md`
- Author or edit animations → `docs/animation-laws.md` (SMIL, audit, motion,
  theme laws)
- The full milestone history lives in `LEDGER.md` and `worklog.md`; stable rules in `LAWS.md` (AGENTS.md is the index).

## Mirror, evidence & release topology (S045)

```mermaid
graph TD
    subgraph workstation["this workspace"]
        WT[git repo · main + tags] --- EV[evidence<br/>tests/audit/reports<br/>canonical + LATEST.json]
        WT --- TB[backup tarball<br/>download/deepwire-untracked-*.tgz]
    end

    subgraph providers["git providers (S041 — origin first, mirror second)"]
        GH[GitHub origin<br/>branch protection S037<br/>title-lint · CI factory W1]
        GL[GitLab/Bitbucket pull mirror<br/>provider diversity]
        GH -.pull mirror.-> GL
    end

    subgraph cold["cold tier (S043 — monthly)"]
        OS[object storage<br/>mirror tarball + object-lock]
    end

    subgraph cloud_evidence["evidence tiering (S017 — cloud half WAITING-HUMAN)"]
        R2[R2/S3 lifecycle<br/>30d→IA · 90d→Archive]
    end

    ARCH[orphan branch<br/>archive/reports<br/>133 legacy runs] --> WT
    EV -.rclone.-> R2
    WT --push--> GH
    GH --mirror clone verify S042--> GL
    GL --monthly tarball--> OS

    RUNNER[CI runner W1<br/>PR CI < 25 min · nightly full] --> GH
    RELEASE[release protocol S060-S063<br/>rc tag + provenance] --> WT
```

- **Reading the diagram:** solid arrows = flows that exist today; dashed = configured or
  queued. Evidence flows two directions: runs land in `tests/audit/reports/`, get
  canonicalized per-SHA (ADR-0001), rotate locally, archive to the orphan branch, and
  (once credentials exist) tier to object storage.
- **Restoration:** any machine can reconstruct from (1) a provider clone, (2) the
  cold tarball, or (3) the S003-class local tarball — drills in `docs/drills.md`.
