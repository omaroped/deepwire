# Q5.7 — Bilingual QA sweep findings (2026-10-02)

Deliverable: contact sheets per course at docs/qa/sheets/q57-{robotics,networking,python,drones}.png
(rows = concepts, columns = ar|en @1440). 62 concepts / 124 desktop shots. VLM-reviewed per sheet + per-shot spot checks.

## Infrastructure fixed during this sweep

- **Capture-tool cookie race** (not an app bug): sweep-capture planted lang cookie via addInitScript, which runs AFTER the first request — legacy /concept/ first hops landed /ar/ for EN shots. Fixed with ctx.addCookies (first-request cookie). rb+nw EN shots recaptured (30 concepts).
- **locale-sync hardening**: hydration gate (hasHydrated flag on the lang store) so a URL-wins setLang can never overwrite an un-read persisted preference; cookie planted on first matching-locale render for legacy users. Known edge (accepted): pre-Q5.5 bookmark + stored EN + no cookie still lands AR once (AR-first product; cookie self-heals after first toggle/visit).

## Confirmed polish candidates (1440 desktop, none are teaching-lies or blockers)

Robotics:
- rb-timeline: Unimate callout box overlaps the arm/shoulder joint (spec P01-W2 gap list agrees)
- rb-distributed: "00:00" timer crowds the vertical dotted line
- rb-scaling: AR button label tight against padding
- rb-middleware: EN tokens "planning"/"perception" inside bidi runs need LTR isolation (unicode-bidi/isolate)
- rb-transparency: floating "VS" badge lacks anchor line (s5Hint-era leftover)
- Breadcrumb metadata ~10px — below the 14px label floor (kit chrome)
- Red "Saved/Draft" badge reads as dev artifact against blueprint palette (styling owner call)

Networking:
- dhcp: identity-card box text cramped to border
- dns: AR "Why?" callout text truncated at box bottom edge
- ip-address / mac-address: LTR tokens (192.168.1.10, MAC) aligned as RTL starts — token anchoring should use the shared anchorFor/resolveAnchor LTR-token law
- osi: layer list font visibly below interface norm
- packets: central label floats detached under icons
- ports: empty central region between icons and selection buttons

Python/Drones: no NEW desktop findings beyond logged P02/P03 items (sheet confirms post-fix state; py bottom-bar "clipping" is the viewport crop artifact of the sheet, not a defect).

## Coverage note

py/dr sheets use pre-Q5.5 captures (stage UI unchanged since; page chrome deltas are Q5.5-agnostic for string-fit). rb/nw shots are post-Q5.6 canonical-route captures.

## Disposition

- Item owners: scene nits → next BUILD waves per module; breadcrumb font + badge styling → chrome owner (kit/page-layout); bidi token isolation → shared scene-text law (extend anchorFor usage); empty regions → judgment/scope per concept at POLISH (P19).
- SME-gated items (py×4, dr×16 narration conflicts, KV 500/520) unchanged — still gated.
