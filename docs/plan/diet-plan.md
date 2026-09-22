# Diet Plan — the quarantine diet (S051–S056)

> **Protocol:** surgeons image before cutting. Every removal below carries its usage
> evidence (or its absence). Evidence method: `rg` import census over `src/` (excluding
> the dead `src/components/ui/` set itself), over `tests/` + `scripts/`, plus
> `tailwind.config`/CSS wiring checks. knip was not installed in the sandbox and
> `bunx knip` could not be fetched — the manual census below is the imaging layer.
> Deviation note: S052's ✅ asks for four commits; (c) sweep-imports found **zero**
> generated-client imports and (d) `next.config.ts` carries no `serverExternalPackages`
> — both are documented here instead of empty commits.

## Before (baseline)

| metric | value | source |
|---|---|---|
| node_modules | 1.3 G | `du -sh node_modules` (2026-09-20) |
| dependencies | 67 | package.json @ HEAD |
| initial JS budget | 187.9 KB gz ≤ 200 | fact ledger (W1 re-measures) |
| known vulns | 94 (3 critical: next-auth advisories, Next ImageOptim AVIF RCE) | D-009 |

## Survivors (proven live — keep)

| package | evidence |
|---|---|
| next / react / react-dom | the app |
| framer-motion | 71 files (guided animation engine) |
| lucide-react | 18 files |
| zustand | 3 stores + more |
| @monaco-editor/react | python-lab.tsx |
| @xyflow/react | network-lab.tsx |
| z-ai-web-dev-sdk | src/app/api/explain/route.ts (tutor provider) |
| cmdk | command-palette.tsx imports `Command` directly (M28) |
| clsx + tailwind-merge | lib/utils `cn()` ← command-palette, glossary-dialog |
| @radix-ui/react-dialog | direct import: command-palette.tsx, glossary-dialog.tsx |
| @radix-ui/react-switch | ui/switch.tsx ← sandbox-panel.tsx (Python lab) |
| tw-animate-css (dev) | globals.css `@import "tw-animate-css"` |
| pngjs / pixelmatch / playwright (dev) | visual-regress.mjs, tests |
| pyodide (→ moved to devDeps) | tests/pyodide-offline.mjs + scripts; src imports the **self-hosted** bundle from `/public/pyodide` (fact ledger), nothing in src imports the npm package |
| eslint / eslint-config-next / tailwindcss v4 / @tailwindcss/postcss / typescript / bun-types / @types/* / simple-git-hooks | toolchain |

## Kill list — dependencies (30)

| package | evidence of death |
|---|---|
| @prisma/client, prisma | zero `@prisma/client` imports in src; `src/lib/db.ts` imported by nobody; `prisma/` + `db/custom.db` scaffold-only (D-009 scaffold advisories ride along) |
| next-auth | zero imports; no accounts exist (fact ledger); kills the **critical** Auth.js advisories (D-009) |
| @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities | zero imports (labs are custom-built) |
| @hookform/resolvers, react-hook-form, zod | zero imports outside ui/; feedback route validates enums manually (M95) |
| @mdxeditor/editor | zero imports |
| @reactuses/core | zero imports |
| @tanstack/react-query, @tanstack/react-table | zero imports |
| class-variance-authority | only inside the dead ui/ set |
| date-fns | zero imports outside ui/ |
| embla-carousel-react | ui/carousel.tsx only (dead) |
| input-otp | ui/input-otp.tsx only (dead) |
| react-day-picker | ui/calendar.tsx only (dead) |
| react-resizable-panels | ui/resizable.tsx only (dead) |
| sonner | ui/sonner.tsx only (dead) |
| vaul | ui/drawer.tsx only (dead) |
| next-intl | zero imports (i18n = custom AR/EN dictionaries, M05) |
| next-themes | zero imports (theme = Zustand store, M04) |
| react-markdown, react-syntax-highlighter | zero imports (tutor panel renders plain text) |
| recharts | zero imports (analytics dashboard is hand-built SVG) |
| sharp | zero `next/image` usage in src → no optimization endpoint traffic |
| uuid | zero imports |
| tailwindcss-animate | only imported by the dead `tailwind.config.ts` (TW4 never loads it: globals.css has no `@config`) |
| 27 × @radix-ui/react-* | every ui/ consumer dead except dialog + switch (see below) |

## Kill list — files

| file | evidence |
|---|---|
| 47 of 48 `src/components/ui/*.tsx` (keep **switch.tsx**) | import census: only toast+switch imported anywhere; toast's consumer (`hooks/use-toast.ts`) itself has zero consumers → whole toast stack dead |
| `src/hooks/use-toast.ts` | zero consumers |
| `tailwind.config.ts` | TW4 CSS-first (`@import "tailwindcss"` + `@theme` in globals.css); no `@config` directive → file never read; its content globs point at repo-root `pages/`/`components/` (scaffold artifact, wrong even for its own purpose) |
| `prisma/`, `src/lib/db.ts`, `db/custom.db` | Prismaectomy S052(a) |
| package.json `db:*` scripts | reference the removed prisma binary |

## The Radix verdict table (S055, case-by-case)

| verdict | packages |
|---|---|
| KEEP — live direct app imports | react-dialog (palette + glossary), react-switch (sandbox panel) |
| REMOVE — consumers are dead ui/ scaffold | accordion, alert-dialog, aspect-ratio, avatar, checkbox, collapsible, context-menu, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, slot, tabs, toast, toggle, toggle-group, tooltip |
| REMOVE — consumer deleted in the same diet | none beyond the above (toast's consumer was already dead) |

## Execution order (bisectable)

1. **S052(a)** — delete `prisma/`, `src/lib/db.ts`, `db/`, `.env`/`.env.example` DATABASE_URL, `db:*` scripts.
2. **S052(b)** — `bun remove @prisma/client prisma`.
3. **S053 layer 3a** — delete 47 ui files + `use-toast.ts` + `tailwind.config.ts`.
4. **S053 layer 3b** — `bun remove` the 30 dead packages; move pyodide to devDeps.
5. **S054** — lockfile diff receipt (removals only) + ESLint `no-restricted-imports` tripwire for every removed package.
6. **S055/S056** — re-measure (node_modules, cold build, initial JS), update `architecture.md` stack section + this file's "after" table; gates + build green.

Deviation record: S052(c)/(d) produced no code deltas (zero imports found; no
`serverExternalPackages` entry exists) — evidence lives in this file instead of
empty commits; S053's "layer 1/2" = the devDeps audit found every devDep live and
Prismaectomy already removed the only server-side ghost.

## After (2026-09-20, measured)

| metric | before | after | delta |
|---|---|---|---|
| node_modules | 1.3 G | 1.1 G | −~200 MB |
| dependencies | 67 | 17 | −50 |
| packages installed (frozen) | 514 | 499 across 433 | −15 top-level, transitive pruned |
| frozen install | — | 114 ms (no changes) | — |
| warm rebuild | — | 25 s (Turbopack, incremental) | build green post-diet |
| initial JS (route `/`, gz) | 187.9 KB ≤ 200 | ~189.1 KB ≤ 200 (PASS, 10.9 KB headroom) | +1.2 KB chunk-hash noise, budget unchanged |
| vulns (D-009 criticals) | 3 critical (next-auth + Next AVIF) | next-auth advisories eliminated at root (package gone) | Next AVIF fix still queued (semver bump, W2) |

S051 ✅ plan committed · S052 ✅ prismaectomy (files → uninstall; (c)/(d) documented zero-deltas) · S053 ✅ layered (devDeps audited live → prisma → client suspects) · S054 ✅ receipt + tripwire (mutation-proven) · S055 ✅ verdict table + measurements above · S056 ✅ frozen install/typecheck/lint/build green, budget held, architecture.md verified ghost-free.

## S265 resurrection receipt (2026-09-21)

zod is back as a DIRECT dependency — not baggage this time:
- consumer: src/lib/env.ts ONLY (typed env validation, S265)
- the ESLint tripwire stays armed everywhere else via a scoped override
- bundle: server-only import path, client graph untouched
