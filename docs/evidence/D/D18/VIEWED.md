# VIEWED — D18 evidence (lead, L10: one line per PNG, real UTC)

- 2026-10-25T11:42Z — d18-nat-390-coarse.png: VIEWED. EN page, coarse iPhone: no pan hint on touch, zoom dock clear of the FAB band (below the fold), feedback FAB reads "BETA" in Latin — the locale leak is gone from the pixels.
- 2026-10-25T11:42Z — d18-nat-390-fine.png: VIEWED. EN page, fine pointer: docked pan hint below the FAB band (row 832–874 vs FABs 772–824), no clipping, feedback FAB "BETA" Latin. Same fix visible.
- 2026-10-25T11:42Z — d18-rb-frames-390-coarse.png: VIEWED. AR page, coarse: no hint, tutor FAB left / launcher right (RTL mirror correct), badge بيتا — AR keeps its locale. (Corrected 2026-10-25: the pixels read بيتا, the earlier line typed بي.)
- 2026-10-25T11:42Z — d18-rb-frames-390-fine.png: VIEWED. AR page, fine: docked hint clear of both FABs (bbox ∅ verified live by the script), AR mirror intact.

The script (scripts/d18-hint-evidence.mjs) measures the LIVE rendered rects per shot and asserts row/hint ∩ FAB = ∅ before saving; MD5SUMS.md5 regenerated on every run.
