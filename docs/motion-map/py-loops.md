<!-- generated — edit scenes, not this file (regenerate: bun run motion:map) -->

# python · py-loops — الحلقات

Every row: a moving element, the idea it teaches, and which guided steps the idea serves. The S305 SME review asks exactly one question per row: *does the motion match the idea?*

| scene | element | idea | teaches (steps) | carrier |
|---|---|---|---|---|
| guided | `miss-cross` | `search-miss` | an x stamps every item that fails the search — no break ever fires (ambient rhythm) | motion.g |
| guided | `magnifier` | `magnifier-scan` | the magnifier sweeps the items left to right hunting a match (ambient rhythm) | motion.g |
| guided | `else-check` | `else-verdict` | the check lands when the loop ends without a break — so else runs (ambient rhythm) | motion.g |
| ambient | `bead-glow` | `bead-window` + `pointer-holds` | the loop walks its items one at a time — a glowing window stops at each bead and lights it alone (ambient rhythm) + the pointer rides the chain with discrete station holds — iteration is stops, not jumps (ambient rhythm) | circle |
| ambient | `item-pointer` | `pointer-holds` + `bead-window` | the pointer rides the chain with discrete station holds — iteration is stops, not jumps (ambient rhythm) + the loop walks its items one at a time — a glowing window stops at each bead and lights it alone (ambient rhythm) | g |
| ambient | `item-readout` | `readout-sync` + `bead-window` | the item readout swaps the instant the pointer holds — the loop's state and its display stay in sync (ambient rhythm) + the loop walks its items one at a time — a glowing window stops at each bead and lights it alone (ambient rhythm) | g |
| ambient | `console-line` | `output-accumulate` | output accumulates — one printed line per completed bead, earlier lines never touched (ambient rhythm) | g |

