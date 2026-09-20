# Teaching Contracts — Authoring Guide (S072)

> **Audience:** a reviewer who has never seen this repo must be able to author a passing contract
> from this document alone. Everything here is copied from the verifier source
> (`tests/contracts/run-contracts.mjs`) and the live contracts — nothing is paraphrased from memory.
> House rule: **copy strings from the audit's text dump, never retype** (a typo'd target "passes"
> by never matching — the most dangerous failure a contract can have).

## 1 · What a teaching contract is

A contract (`contracts/<conceptId>.json`) is a machine-readable statement of what an animation
must **teach** — causal clauses like "SYN-ACK departs only after SYN arrives" or "the lease bar
drains toward T1". The verifier probes the **live artifact through the deterministic `/audit`
route** (same freeze discipline as the geometry audit: `pauseAnimations` + `setCurrentTime`,
fonts ready, settle) and asserts every clause against **measured DOM state**. Geometry, text and
opacity are numbers — a clause passes or fails **with evidence**, never by assertion.

```jsonc
// contracts/<conceptId>.json — top-level shape
{
  "concept": "tcp-udp",        // must match the file name and the manifest id
  "version": 1,
  "teaches": "one sentence naming the scene behavior this contract pins (for humans)",
  "clauses": [ /* at least 3; see kinds below */ ]
}
```

Each clause carries: `id` (stable, human-readable), `kind`, the kind's fields, and a free-text
`note` saying *why* the clause exists (the midnight-debugger sentence, S081).

## 2 · The seven clause kinds

### Guided-scene kinds (assert inside a numbered step)

| kind | fields | asserts |
|---|---|---|
| `textPresent` | `{ match, step?, stepT?, lang?, minOpacity? }` | text matching `match` is present (opacity ≥ `minOpacity`) in step `step` |
| `textAbsent` | `{ match, step?, stepT?, lang? }` | no text matching `match` is present in that step |
| `textOrder` | `{ texts: […], step?, stepT?, lang?, axis: "y"\|"x" }` | the texts stack in ascending `axis` order — reading down = reading time/causality |
| `geometry` | `{ a, b, rel: below\|above\|leftOf\|rightOf, gap?, step?, stepT?, lang? }` | element `a` stands in relation `rel` to element `b`, at least `gap` units apart |
| `stepMonotonic` | `{ match, measure: w\|h\|x\|y\|o, dir: nonIncreasing\|nonDecreasing, step, stepFrom?, stepTo?, tol?, lang? }` | the measured property of ONE element moves monotonically in `dir` across the step's `stepT` window `[stepFrom, stepTo]` (default 0→1; ≥3 visible samples of `--stepSamples=6`; tol default 1.5 units) — the guided counterpart of `loopMonotonic` (S074) |
| `readoutEquals` | `{ match, expr, consts?, step, stepT?, tol?, lang? }` | the TRAILING number in the matched element's text must equal `expr` evaluated over `consts` (safe recursive-descent parser: numbers, + − × ÷ % ( ), names bound to `consts`; no eval; unknown names fail loudly; tol default 0.051) — a wrong displayed number can never ship (S075) |

### Ambient-loop kinds (sampled across the full loop period)

| kind | fields | asserts |
|---|---|---|
| `loopWindow` | `{ match, from, to, minOpacity? }` | element visible **only** inside the `[from, to]` fraction window of the loop period |
| `loopMonotonic` | `{ match, measure: x\|y\|w\|h\|o, from, to, dir: nonIncreasing\|nonDecreasing, tol? }` | the measured property moves monotonically in `dir` across `[from, to]` |
| `loopOrder` | `{ a, b }` | `a`'s first-visible phase precedes `b`'s — "request departs before response departs" |

**Usage census at time of writing (62 contracts, 346 clauses):** `textPresent` ×278,
`geometry` ×17, `loopOrder` ×25, `loopWindow` ×15, `textOrder` ×9, `stepMonotonic` ×1,
`readoutEquals` ×1
(`textAbsent` and `loopMonotonic` are implemented in the verifier but not yet used in any
contract). S074 added `stepMonotonic` after discovery on the DHCP lease bar — recorded as
D-012, resolved in the same step: the bar got `className="dhcp-lease-fill"` and the verifier
got the guided-window monotonic kind. Mutation proof: flipping `dir` to `nonDecreasing`
fails with `6 breaks (tol 1.5)`.

### Matchers (how `match`, `a`, `b`, `texts` find elements)

```jsonc
{ "text": "SYN" }        // substring match on element text
{ "cls": "flow-dot" }    // substring match on the class list
{ "tag": "circle" }      // exact tag
{ "text": "seq", "tag": "text" }   // composable — all conditions must hold
```

`lang`: omit it and the clause runs against **both** language renders. Set `"lang": "ar"` /
`"en"` only when a string genuinely exists in one language (Latin tokens usually appear in
both). At time of writing no contract uses `lang` — default to omitting it.

## 3 · The freeze discipline (why results are deterministic)

The verifier drives the same `/audit/{id}` probe page the geometry audit uses:

1. `document.fonts.ready` awaited — no font-swap flake;
2. all animations paused, timeline forced to the sampled state
   (`pauseAnimations` + `setCurrentTime`); guided steps sample `step`/`stepT`,
   loops sample `loopSamples` (24) fractions of the full period;
3. layout settled, then DOM state is **measured** (bounding boxes, opacity, text).

Because the state is frozen, two runs on the same build produce identical verdicts.
A clause that depends on real-time animation timing will fail — freeze first, assert second.

## 4 · Worked example 1 — causal order (copied from `contracts/tcp-udp.json`)

The three-way handshake must stack in departure order; reading down the wire labels is
reading time. `axis: "y"` + ascending = causal truth:

```jsonc
{
  "id": "handshake-causal-chain",
  "kind": "textOrder",
  "texts": ["SYN seq=1000", "SYN-ACK", "ACK ack=2001"],
  "step": 1,
  "note": "the three handshake messages stack in departure order — reading down is reading time"
}
```

The same contract pins the loop's two philosophies with windows (copied verbatim):

```jsonc
{ "id": "loop-handshake-half", "kind": "loopWindow", "match": "SYN-ACK", "from": 0,   "to": 0.5,
  "note": "the loop's first half is the handshake" },
{ "id": "loop-udp-half",       "kind": "loopWindow", "match": "UDP",     "from": 0.5, "to": 1,
  "note": "the second half is the UDP stream — the two philosophies alternate" }
```

## 4b · The monotonic-gauge law (S082)

A gauge — a fill, bar or needle whose motion **carries the domain law** — must be asserted
at **two points**: the scaffolder emits a `stepMonotonic` template clause at authoring time
(fail fast), and the verifier re-checks it in CI against the live artifact (fail safe).
A numeric scene without a monotonic clause either carries one or lives in
`contracts/gauge-whitelist.json` **with a reason** — exceptions with reasons stay auditable;
silent exceptions are how gates rot.

Copy-pasteable assertion (replace class/measure/direction/step):

```jsonc
{ "id": "gauge-moves-with-input", "kind": "stepMonotonic",
  "match": { "cls": "gauge-fill" }, "measure": "w", "dir": "nonIncreasing",
  "step": 4, "stepFrom": 0.2,
  "note": "the bar drains toward the mark across the step — width never increases" }
```

Legit reasons to whitelist instead: user-input-driven values (frozen sampling sees a static
state), threshold-flip gauges (the law is the flip AT the threshold, not the motion), and
scenes with no gauge at all.

## 5 · Worked example 2 — a state chain (copied from `contracts/dhcp.json`)

DHCP's DORA ladder, one clause per step; step 5 carries the **first real `stepMonotonic`
clause** — the lease bar (which drains toward the T1 mark) must never grow, sampled across
the step's `stepT` window (copied verbatim from `contracts/dhcp.json`):

```jsonc
{ "id": "empty-card",  "kind": "textPresent", "match": "فارغ",    "step": 0, "note": "the client starts with no address at all" },
{ "id": "discover",    "kind": "textPresent", "match": "DISCOVER", "step": 1, "note": "step 1 is the DISCOVER broadcast" },
{ "id": "offer",       "kind": "textPresent", "match": "OFFER",    "step": 2, "note": "step 2 is the OFFER" },
{ "id": "request",     "kind": "textPresent", "match": "REQUEST",  "step": 3, "note": "step 3 is the REQUEST (acceptance)" },
{ "id": "t1-renewal",  "kind": "textPresent", "match": "T1",       "step": 4, "note": "the lease renews at its half-life (T1)" },
{ "id": "lease-bar-drains", "kind": "stepMonotonic", "match": { "cls": "dhcp-lease-fill" },
  "measure": "w", "dir": "nonIncreasing", "step": 4, "stepFrom": 0.2,
  "note": "the lease bar drains toward the T1 mark across the step — width never increases" }
```

## 6 · Authoring workflow (the only safe order)

1. **Read the scene** (`src/components/animations/<module>/<id>-scene.tsx`) — know what each
   step renders before writing a word.
2. **Dump, don't guess:** run the audit's text dump for the concept and **copy target strings
   from it** — including BiDi-wrapped Arabic (isolates may split what you think is one string).
3. **Write ≥ 3 clauses**, at least one **causal** (order/monotonic) — a contract of only
   `textPresent`s decorates, it does not test.
4. **Verify locally:** `bun run contracts --concepts=<id>` against the audit server
   (`AUDIT_BASE_URL`, default `:3100` — the built artifact, not dev).
5. **Freeze:** a contract merged green is frozen; changing it later needs the same evidence
   discipline as changing a gate (protocol §0.5).

## 7 · Pitfalls that have eaten real teams

- **The vacuous pass.** A typo'd `match` never matches — and if your clause kind treats
  "not found" as pass, the contract lies forever. `textPresent` fails when the string is
  absent (that is the safe polarity); never invert it by hand.
- **Arabic BiDi wrapping.** A visual label may be split across isolates in the DOM.
  Copy the dump's exact segment, or match a Latin-stable token (`PLA`, `T1`, `3S`).
- **Loop elements only in loops.** `loop*` kinds sample the ambient timeline — a guided-only
  element has no loop presence and the clause fails by design.
- **Retyped numbers.** `seq=1000` retyped as `seq=1O00` (letter O) matches nothing, forever.
  The dump is the source; your fingers are not.

## 8 · Command reference

**The causal-pair law (S079).** Every cause→effect clause carries its negative
precondition — "voltage reads 11.1 BEFORE selection" AND "14.8 after". A clause that
still passes when the cause is removed is decorating, not testing. Author the pair in
the same commit or don't author the clause.

```bash
bun run contracts                                # all 62 concepts against :3100
bun run contracts --concepts=tcp-udp,dns         # subset
node tests/contracts/run-contracts.mjs --dump    # evidence dump (copy strings from here)
node tests/contracts/run-contracts.mjs --vacuous # the vacuous-pass killer: every
                                                 # textAbsent target must exist
                                                 # somewhere, or it is a typo that
                                                 # passes forever
AUDIT_BASE_URL=http://localhost:3100 …           # the canonical target (built artifact)
```
