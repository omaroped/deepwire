<!-- seeded by bun run review:gen — verdicts & findings below the table are HAND-FILED -->

# SME review · python · py-oop — الكائنات OOP

**Play the scene:** [guided](/?m=python&c=py-oop&mode=guided) · [loop](/?m=python&c=py-oop&mode=loop) — Objects & Classes

Four questions per row: match · timing · readability · no false claims (docs/sme-review/PROTOCOL.md).

| scene | element | idea | teaches (steps) | carrier | verdict |
|---|---|---|---|---|---|
| ambient | `press-frame` | `class-stamp` | the class frame dips and the press ram strikes — the template stamping an instance into being (steps 1, 2) | g |   OK |
| ambient | `press-ram` | `class-stamp` | the class frame dips and the press ram strikes — the template stamping an instance into being (steps 1, 2) | g |   OK |
| ambient | `belt-roller` | `belt-flow` | the conveyor's steady rhythm — cards pass one after another on the same beat (ambient rhythm) | circle |   NOTE |
| ambient | `card-appear` | `card-birth` | a card stops under the press and rolls out as a labeled object — one instance born from one blueprint (steps 2) | g |   OK |
| ambient | `card-body` | `card-birth` | a card stops under the press and rolls out as a labeled object — one instance born from one blueprint (steps 2) | g |   OK |
| ambient | `card-attributes` | `attribute-stamp` | attributes stamp in after the impact — name and battery appear on the card (birth through __init__) (steps 3) | g |   NOTE |
| ambient | `card-flash` | `impact-flash` | the amber birth flash: a spark at the exact moment the press contacts the card (steps 2) | rect |   OK |
| ambient | `impact-spark` | `impact-flash` | the amber birth flash: a spark at the exact moment the press contacts the card (steps 2) | g |   OK |

## Findings

<!-- file per PROTOCOL.md verdict vocabulary; one bullet per finding: verdict · row · what · action -->

reviewer: agent-proxy (pending human confirmation)

- **NOTE · `belt-roller:belt-flow`** — the nine rollers pulse in a 0.1-step sweep (one wave per 11s loop); the cards pass on a 0.326 beat. The "steady rhythm" idea is conveyed qualitatively (the belt alive), not by literal card-synchronization. Accepted as-is; any future retiming of the belt should keep the sweep subtler than the card beat.
- **NOTE · `card-attributes:attribute-stamp`** — "stamp in" arrives as a fade-in (opacity), not a stamping motion. The teaching point survives intact — attributes appear only AFTER the press impact (seg0+0.155 > seg0+0.12), which is the causality being taught (`__init__` runs at birth). Wording nuance only.
- **Timing verified row-by-row against the phase arithmetic in the file header**: ram bottoms exactly at impact (s+0.12); frame dips [s+0.12, s+0.15]; attributes at s+0.155; spark pulses at s+0.12 — causality exact.
