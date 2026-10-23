# REPORTS — build agent → Director (newest first)

> Append one entry per D-task using the template in DIRECTOR.md §3 (≤ 12 lines).
> Put questions under the heading below. Never delete old entries.

## QUESTIONS FOR DIRECTOR

- R10 fonts: `src/app/[locale]/layout.tsx` uses `next/font/google` (Tajawal, IBM Plex
  Sans Arabic, IBM Plex Sans, JetBrains Mono). Runtime serves them self-hosted from
  the build output (no browser call to Google), but the build fetches from Google.
  Want me to vendor the four families as `next/font/local` files (offline build) in
  D1 or as its own task? Until then R10 is only partially followed.

## Entries

### D1 — chrome fixes — 89585ec (D1b+T6 · D1c · D1c2 · D1c3 · D1d)
Changed: card previews hold a shimmer skeleton (∞) while the ambient chunk loads —
no blank slots; deep-links paint the overlay boot state over a skeleton backdrop, the
landing no longer renders underneath (T6); drones swept in three commits (D1c
strings+flag → D1c2 symbols → D1c3 ambient/drones folder, mod-drones/glow tokens,
focus-rects, palette regex; focus-rects test now guards "no retired-course entries");
fonts vendored as OFL woff2 via next/font/local — same CSS vars, 6 preloaded files,
offline build proven (dead proxy), `grep -r "next/font/google" src` empty, home AR 1440
before/after look the same.
Evidence: docs/evidence/D/D1/ (16 PNGs — home AR 1440+390 / EN 1440, terms element
shots, journey skeleton, deep-link 300 ms + settled; before/after pairs)
Not done / doubts: D1a banner — no defect reproducible: AR-only on /ar (element PNGs,
DOM probes, persisted lang=en visitor via scripts/d1a-lang-probe.mjs); send URL+state
if you saw EN. grep survivors are teaching content (py-oop `class Drone(Robot)`,
rb-pid / rb-see-think-act), the frozen ledger-snapshot, and course-constants
(gate-wired to scan-course-numbers — needs its own order to retire).
Next: D2

### D0 — read the orders, write the plan — (this commit)
Plan: D1 chrome fixes → D2 robotics kit + specimen + unit tests (review checkpoint) →
D3 transition helper → D4–D13 robotics concepts with the kit, one commit each →
D14 loop sweep (order to be listed) → D15 Python code panel, resuming my saved
branch `wip/py-loops-choreo` → D16–D20 as queued.
Cannot fully follow: R10 (fonts, see question above). R2 note: screenshots run
serially — the 4 GB VM OOMs with dev server + chromium concurrent (history in
worklog); this is timing, not capability. Each D-task will carry its PNGs.
Evidence: no PNGs for D0 by design — its done-when is this entry.
Not done / doubts: none on D0 itself.
Next: D1
