# Asset Diet W2 — monaco/pyodide static-asset trim (W2-P2.2-A)

> **Protocol:** surgeons image before cutting. The monaco bundle in `public/monaco/vs`
> is NOT the standard AMD CDN distribution — it is a rollup-AMD build (hashed chunk
> names, `define("vs/…", [deps], …)` wrappers) with worker bodies in `vs/assets/` and
> URL-shim modules wired through `require.toUrl("./assets/<worker>-<hash>.js")`.
> Every deletion below carries its reachability evidence; nothing was deleted on
> size suspicion alone.

## Baseline (before)

| path | size | files |
|---|---|---|
| `public/` | 36M (du) | — |
| `public/monaco/` | 24M (du), ~151 files | 24M |
| `public/pyodide/` | 12M (du), 6 files | 12M |

## Loader mechanism (discovered)

- `src/components/playground/python-lab.tsx:48` — `loader.config({ paths: { vs: "/monaco/vs" } })`
  (`@monaco-editor/react` 4.7 injects AMD `vs/loader.js`, then requires `vs/editor/editor.main`).
- `python-lab.tsx:557` is the **only** `MonacoEditor` mount in the app and the **only**
  `language=` usage: `language="python"`. Network/robotics labs have no code editor.
- `vs/editor/editor.main.js` (AMD stub) deps: 4 worker-URL shims (`ts/css/html/json.worker-<hash>`,
  each `toUrl`s into `vs/assets/<worker>-<hash>.js`), `vs/nls.messages-loader!`,
  `index-CBVt3dzv`, 4 hashed `monaco.contribution-*` (language registrations),
  `editor-KLE6jdfb` (editor core, 2.3M). `index-CBVt3dzv` pulls
  `basic-languages/monaco.contribution.js` (lazy per-language grammar registry).
- NLS: `vs/nls.messages-loader.js` loads `vs/nls/lang/<locale>` **only** when
  `loader.config({'vs/nls':{availableLanguages:{'*':…}}})` is set — nothing in `src/`
  sets it (rg: zero hits). Monaco ships no Arabic pack; editor chrome is English either way.

## Method

Reachability closure over the AMD graph (script: `tool-results/monaco-trim.mjs`, gitignored):
roots = `loader.js`, `editor/editor.main.js{,.css}`, `nls.messages-loader.js`;
edges = `define()` dep arrays + literal `*.js`/`*.css` strings (dynamic imports, worker
`toUrl`) + literal module-ID strings. Superset by design — false positives keep files.
Basic-language grammar chunks are reachable only through
`basic-languages/monaco.contribution.js`'s **lazy** imports (they load only when that
language ID is set on a model), so their keep/delete decision is policy, not closure.

## Deleted (109 files, ≈9.6 MB) — evidence

| set | what | why safe |
|---|---|---|
| 1 | `vs/language/typescript/ts.worker.js` (6.4M) | **dead duplicate** — zero refs (rg); the live TS worker is `vs/assets/ts.worker-BWKtMYOk.js`, wired by shim `ts.worker-2QLmBukE.js`. Kept `language/typescript/monaco.contribution.js` (never-delete rule). |
| 2 | `vs/language/{css,html,json}/{*.worker.js,monaco.contribution.js}` (1.2M) | zero refs; live copies are `vs/assets/*.worker-<hash>.js` + hashed `monaco.contribution-*` (all kept). |
| 3 | `vs/nls/lang/*` (26 files, 1.6M) | loads only if `availableLanguages` configured — never (rg proof above). `nls.messages-loader.js` kept. |
| 4 | 72 basic-language grammar chunks (≈400K) | lazy-only via the registry; app sets only `language="python"`. Kept the superset per plan: `python, javascript, typescript, css, html, xml, markdown, shell, yaml, bat` (+ `json` has no basic chunk — json path is `jsonMode`+`assets/json.worker`, live). |
| 5 | dead stubs: `editor.js`, `index.js`, `index-049xrXrp.js`, `editor/editor.worker.js`, `initialize-DL0l1TGY.js`, `objective-c-CntZFaHX.js` | zero refs from the live chain (rg on `editor-KLE6jdfb`, `editor.main.js`, `index-CBVt3dzv`, `workers-BBttULjf`); live worker bootstrap is `assets/editor.worker-lj3bdIIn.js` + `assets/editorWebWorkerMain-CA_vMoUU.js` (both kept, referenced by `editor.main.js`/`editor-KLE6jdfb.js`). |

**Never touched:** `vs/loader.js`, `vs/editor/editor.main.js{,.css}`, `vs/assets/*`,
`vs/basic-languages/` (+ kept grammar set), `vs/language/typescript/monaco.contribution.js`,
`vs/nls.messages-loader.js`, all mode/contribution/worker-shim chunks.

## After

| path | size | files |
|---|---|---|
| `public/` | 26M (du), 25.57 MB exact | — |
| `public/monaco/` | 14M (du), 13.70 MB exact | 42 |
| `public/pyodide/` | 12M (unchanged) | 6 |

Saved: **≈9.6 MB deploy weight** on monaco. Verified: keep-set integrity check (37 live
paths all present), no dangling static `define()` deps (sole flagged dep is
`vs/nls.messages-loader!` — present), no `src/`/`tests/`/`scripts/` reference to any
deleted filename, `bun run typecheck` clean. No `next build`, no dev servers (per constraints).

## Pyodide verdict (audit only — nothing deleted)

`runtime.ts` loads `/pyodide/pyodide.js` + `indexURL:"/pyodide/"`. rg into `pyodide.js`
proves internal refs to `pyodide.asm.js` (1), `pyodide.asm.wasm` (1), `python_stdlib.zip` (1),
`pyodide-lock.json` (1) → all 5 load-path files required. `pyodide.mjs` (16K) is the ESM
entry variant — **unreferenced by the app** (0 refs in `pyodide.js`; no `import` in `src`)
but KEPT: standard dist artifact, and `tests/pyodide-offline.mjs` expects ≥5 SW-cached
runtime files. No `packages/`/wheels staged → **nothing to trim; 12M is the floor**
without dropping stdlib (not an option — labs import stdlib only today, but the tracer
relies on `sys/io/json/ast`, all inside `python_stdlib.zip`).

## Risks / follow-ups

1. `basic-languages/monaco.contribution.js` still lazy-imports the deleted grammar
   filenames — fires only if a model sets a removed language ID (impossible today; only
   `language="python"` is used; `@monaco-editor/react` default is `plaintext`). If a
   future lab needs another language, re-add that single chunk from the same build.
2. If monaco localization is ever wired (`availableLanguages`), the pack 404s — re-stage
   the needed `vs/nls/lang/<locale>.js` then. No Arabic pack exists upstream.
3. `toggleHighContrast-<hash>.js` (1.2M) looks dead by name but is rollup-shared code
   reached by `index-CBVt3dzv` + `workers-BBttULjf` — kept. A future wave could
   investigate the chunking, not this one.
4. Next lever if the board wants more: `assets/ts.worker-BWKtMYOk.js` is 6.7M and only
   needed for JS/TS editing — dropping it requires removing its URL shim dep from
   `editor.main.js` (code change, riskier; out of scope per keep-TS-worker constraint).
