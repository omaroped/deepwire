<!-- generated — edit scenes, not this file (regenerate: bun run motion:map) -->

# networking · nat — ترجمة عناوين الشبكة NAT

Every row: a moving element, the idea it teaches, and which guided steps the idea serves. The S305 SME review asks exactly one question per row: *does the motion match the idea?*

| scene | element | idea | teaches (steps) | carrier |
|---|---|---|---|---|
| ambient | `packet-drive` | `nat-translate` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) | g |
| ambient | `row-pulse` | `nat-translate` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) | rect |
| ambient | `chip-swap` | `nat-translate` + `chip-swap` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) + the header chips before and after the rewrite — src is the field that changes (steps 2) | Timed |
| ambient | `chip-swap` | `nat-translate` + `chip-swap` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) + the header chips before and after the rewrite — src is the field that changes (steps 2) | Timed |
| ambient | `gateway-pulse` | `nat-translate` + `gateway-pulse` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) + the gateway's pulse at the rewrite and the reply (steps 2) | Ripple |
| ambient | `caption-1` | `nat-translate` + `caption-beats` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) + the three caption beats ride the one clock (steps 2) | Timed |
| ambient | `caption-2` | `nat-translate` + `caption-beats` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) + the three caption beats ride the one clock (steps 2) | Timed |
| ambient | `caption-3` | `nat-translate` + `caption-beats` | the packet crosses the gateway, its src field rewrites, and its table row lights (steps 2) + the three caption beats ride the one clock (steps 2) | Timed |

