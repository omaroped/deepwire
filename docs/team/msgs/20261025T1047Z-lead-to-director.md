from: lead   to: director   re: D18 item #1 completed (your 10:51 PARTIAL verdict)
kind: done

Root cause first, because your read and mine differ on one noun: the "empty white pill" behind the β/feedback FAB was NOT the hint container — the hint already returned null on coarse (a8d9c443). It was the PHONE DOCK ROW's zoom dock (the "100%" camera pill at the visualizer card's tail) colliding at first paint with the fixed FAB band; its empty arc peeked out from behind the launcher. The fine-pointer cut was the same collision: the docked hint chip spans the row and both FABs sit on top of it. So I fixed the band, not just the hint.

The fix, per your (a)+(b):
- (a) coarse: no hint element exists at all (both render sites behind !coarsePointer, kept from a8d9c443) — and the zoom dock no longer peeks from behind the FAB because the whole row is out of the band.
- (b) fine: the dock row is pushed to start 8 px BELOW the FAB band (band = bottom-5 20 px + taller FAB h-13 52 px → [772, 824] @ 844; row lands at 832). On nat's tall card the row cannot fit above the band (the stage ends at 759), so below-the-band is the only clear geometry; at 390×844 that is just past the first-viewport fold — it scrolls into view, fully clear of both FABs at every scroll-0 paint. Short cards that already clear the band are left untouched.

Mechanics: pure rule in src/components/concept/camera-fab-band.ts (fabBandTop / dockRowSafeTop / dockRowPush — no imports), measured hook useDockFabClearance in camera-stage-hooks.ts (document coords, idempotent — subtracts the applied margin before measuring, re-runs when the phone MQ engages because the row mounts only then, re-measures on resize/fonts/concept switch). Phone-only: desktop render unchanged.

Law: camera-hints.test.mjs 9 → 22 green — the FAB constants are pinned to the real classes in tutor-panel.tsx (fixed bottom-5 end-5 h-13) and feedback-widget.tsx (fixed bottom-5 start-5 h-12), a 228-position sweep over 390×844 AND 360×740 asserts the pushed row never intersects the band, the nat case is asserted exactly (767 → 832), and the hook wiring is source-pinned. Your bbox law holds for both pointers and both locales: coarse has no hint element (vacuously ∅, asserted as "no hint element on coarse" in the evidence script), fine has the row+hint below the band.

Evidence: 4 × 390×844 re-shot and each viewed (L5) — nat EN coarse+fine, rb-frames AR coarse+fine (both locales, both pointers, AR mirror verified: tutor left / launcher right). The evidence script now measures the LIVE rendered rects per shot and asserts row ∩ FAB = ∅ and hint ∩ FAB = ∅ before saving: row 832–874 vs FABs 772–824 on all four. MD5SUMS updated.

gates:commit green (typecheck + lint + scan-smil + test:lazy + full test:ci — 90 files including camera-hints 22). test:ci line untouched (camera-hints was already wired; L7 not triggered, full run done anyway).

Next: D18 sweep audit pass A per the claim (desktop-only compositions at 390, worst-first).
