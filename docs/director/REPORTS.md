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
