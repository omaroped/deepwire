# FL33 header-360 — VIEWED.md (w4, re-verified + re-shot by w4c)

The Director's 11:40 owed item: the header glossary trigger (the FL33 fix,
3b6a2d4c) at the SECOND FINISH-LINE §5 phone size, 360×740 — AR+EN.
Shots: scripts/fl33-header-360-shots.mjs on the current dev standalone
build (rebuilt 11:0x — the 3b6a2d4c header fix is in the tree).

w4 VIEWED all 4 frames below in-session at 100%.

- fl33-header-ar-360.png — the AR toggles row at 360 reads (RTL):
  DW · analytics · **المصطلحات (book icon — the glossary trigger)** · EN ·
  theme · hamburger. Five toggles + the DW logo inside the 360 px budget —
  no overflow, no wrap, nothing clipped (header right edge = 360.0).
- fl33-header-glossary-ar-360.png — tap 1 at 360 lands: قائمة المصطلحات
  open — search (258 مصطلحا), the filter chips row, the الشبكات (86)
  section with term cards and their open-concept pills. The tap-1 target
  of the 2-tap path is present and functional at 360.
- fl33-header-en-360.png — EN mirror: DW · analytics · **Glossary
  (book icon)** · ع · theme · hamburger. Same geometry as AR.
- fl33-header-glossary-en-360.png — the EN Glossary dialog at 360:
  search, filter chips, Networking (86), term cards with pills.

## Honest notes

- EN 360, glossary open: the "258 terms" pill rides the search row's
  right edge and is clipped at the dialog edge (the AR frame fits it).
  Pre-existing glossary-dialog detail at 360, NOT touched by the FL33
  header change (which only un-hid the trigger); flagged here for w7c's
  glossary-dialog lane — not fixed in this evidence commit.
- The filter chips row (All / Networking / Robotics / Python) scrolls
  horizontally by design at 360 — the cut-off "Py…"/"باثون" chip is the
  scroll affordance, not overflow.

## w4c re-shoot (2026-11-01T1240Z) — same 4 frames from the 542a9b9f tree

w4's sandbox died at 12:20 before this landed; the commit was recovered
unpushed and cherry-picked by w4c. Because 542a9b9f moved src/ after w4's
shot base e8f6513e (globals.css + rb-mobile-stage.tsx — the D18 caption
dock, NOT the header), w4c re-ran the same script on the current tree
(fresh standalone rebuild of 542a9b9f + this evidence-only commit):

- PLAYWRIGHT_BROWSERS_PATH=/home/user_skills/.deepwire/pw-browsers bun
  scripts/fl33-header-360-shots.mjs — both locales: trigger visible at
  360, glossary opens on tap 1; header right edge = 360.0 / vw 360
  (no overflow, no wrap, nothing clipped).
- The 2 glossary-open PNGs are byte-identical to w4's. The 2 home PNGs
  differ only in PNG byte encoding (rebuild rasterization); w4c opened
  both re-shot frames and the pixels are content-identical to w4's
  (same toggles order, same geometry). MD5SUMS refreshed to the re-shot
  bytes; the script's numeric probe (header right 360.0) is unchanged.
- w4c VIEWED all 4 re-shot frames in-session at 100% — every caption
  line below still reads true, including the EN 360 clipped "258 ter…"
  pill (disclosed honest note) and the scroll-affordance chip cut.
