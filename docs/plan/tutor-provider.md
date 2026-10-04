# Tutor provider — `/api/explain` is the seam

**Task:** W10-P10.1-B · **Q:** 9.4 (z-ai-web-dev-sdk client-graph isolation)

The AI tutor's model provider is isolated behind one HTTP boundary:
`src/app/api/explain/route.ts`. It is the **only** file in the repo allowed
to import `z-ai-web-dev-sdk`, enforced at authoring time by the eslint local
rule `dw/no-zai-outside-api` (eslint-rules/no-zai-outside-api.mjs) and proven
at build time by a chunks scan (§4). Everything the UI knows about the tutor
is the HTTP contract below — never the SDK.

## 1. Input contract (`src/lib/tutor/types.ts`)

`POST /api/explain` with `ExplainRequestBody`:

| field        | type                          | notes |
| ------------ | ----------------------------- | ----- |
| `conceptId`  | `string`                      | resolved server-side into the full lesson record (404 if unknown) |
| `question`   | `string`                      | trimmed server-side; hard cap 600 chars |
| `lang`       | `"ar" \| "en"`                | learner's language; answers come back in the same language |
| `mode`       | `"guided" \| "loop"`          | guided = step-anchored, loop = live-summary |
| `stepIndex`  | `number`                      | 0-based; clamped into the lesson's step range |
| `history`    | `TutorTurn[]`                 | `{"role","content"}` pairs; client caps at 6, server re-caps |

Transport guards that live in the route (provider-independent, so every
provider gets them for free): 8 KB body cap before parse, per-IP sliding
window 12 req / 5 min (`lib/api-guard`, S226), daily token-spend budget that
switches to the deterministic fallback (S227), 45 s provider timeout inside
`maxDuration = 60`.

## 2. Output contract

`ExplainResponseBody`:

```ts
{ answer: string; provider: string; offline: boolean }
```

`offline: true` means the deterministic lesson-content fallback answered
(current step narration + overview) — the learner always gets a real answer;
the UI renders it identically. Error paths are plain JSON `{ error }` with
429/503/400/404/413 statuses.

## 3. Adapter pattern (swappable by design)

The route defines the provider seam locally:

```ts
interface ExplainProvider {
  readonly name: string;
  complete(ctx: TutorContext, question: string, history: TutorTurn[]): Promise<string>;
}
```

- `ctx: TutorContext` is the FULL lesson context assembled server-side:
  concept content model, module title, current step + mode, step outline,
  approved key-term vocabulary. Prompt construction (`systemPrompt` /
  `userPrompt`, the ≤ ~2 KB pedagogy block) is plain string building in the
  route — provider-agnostic by construction.
- `zaiProvider` (the SDK adapter) is today's implementation: `ZAI.create()`
  → `zai.chat.completions.create({ messages })` with thinking disabled.
- `pickProvider()` reads `TUTOR_PROVIDER` env (default `"zai"`); unknown
  values fall back to the default rather than crashing.

**How to swap providers without touching the UI:**

1. Implement `ExplainProvider` (name + `complete`) inside
   `src/app/api/explain/route.ts` (or a module it imports from
   `src/lib/tutor/` — still server-side, still api-reachable).
2. Register it in `pickProvider()` behind its `TUTOR_PROVIDER` value.
3. Deploy with `TUTOR_PROVIDER=<name>`. The tutor-panel UI, the request
   shape, the rate limit, the budget, the timeout, and the offline fallback
   are untouched — they wrap `provider.complete()`, whatever it is.

The budget meter (`recordSpend`) and payload observability (prompt-size log)
sit in the route for every provider; move per-provider cost math into the
adapter only if a provider's pricing differs structurally.

## 4. Why the SDK stays locked in `src/app/api/**`

`z-ai-web-dev-sdk` is node-only and credentialed. It must never enter a
client chunk. Three layers hold the line:

1. **Authoring gate (new, Q9.4):** `dw/no-zai-outside-api` — eslint local
   rule (eslint-rules/, same pattern as `no-arabic-literals`) that errors on
   any import / re-export / dynamic `import()` / `require()` of the SDK
   outside `src/app/api/**`. Tooling allowlist is two node-side scripts
   (`scripts/vlm-review.mjs`, `scripts/visual-sequence.mjs`) that
   `require()` the SDK defensively for VLM review runs; they are never
   bundled by Next, and the allowlist is shrinking-only.
2. **Build proof:** against the current prod build in `.next/`:

   ```bash
   rg -l 'z-ai' .next/static/chunks/    # → no matches (rg exit 1), as of W10-P10.1-B
   ```

3. **Runtime shape:** the route is `runtime = "nodejs"`,
   `dynamic = "force-dynamic"` — the SDK never evaluates in an edge or
   static context, and client components only ever `fetch("/api/explain")`.

One seam, one adapter interface, one env switch. The UI talks HTTP; the
provider is an implementation detail behind it.
