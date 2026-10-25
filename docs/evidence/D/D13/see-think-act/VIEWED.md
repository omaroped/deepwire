# VIEWED — rb-see-think-act after shots (L10, opened one by one; not from code)

12:20 verdict fixes viewed at 390×844: the s1 node glyphs re-centred on their rings (the eye no longer sits at x ≈ 1008), the feedback label split onto a two-line plate, the s2/s3/s5 worlds through zoom windows (rover ≥ 24 px), the s4 clock labels anchored middle at x 180, all in-svg type 38–40 u.

14:22 verdict fixes viewed at 390×844 (this pass, one PNG at a time): the s1 feedback plate moved LEFT of the dashed return bow (rows 404..526, right edge 338 — 29.6 px clear of the act ring's left 422), and the s5 labels rebuilt as one row per body, every bbox ≥ 8 px clear of every glyph (measured 8.4 px on both langs).

rb-see-think-act-s1-ar-390-after.png — the plate «التغذية الراجعة» / «السر كله» at the stage's bottom-left, OUTSIDE the dashed return bow, touching no ring; the cycle ارَ → فكّر → تحرَّك intact with its forward arrows and the command chip on the t2a stretch: yes
rb-see-think-act-s1-en-390-after.png — "feedback" / "the whole secret" (287 u wide) fully inside the plate at cx 177, left of the bow, clear of the act ring: yes
rb-see-think-act-s2-ar-390-after.png — the strike-zone window (3.4 m centred on the hit): the blind rover ≈ 39 px on the dashed lane, the red box ≈ 34 px tall, the "!" impact mark — the box gets struck, nothing tiny: yes
rb-see-think-act-s2-en-390-after.png — the same strike zone in EN, rover + box + lane + "!" all inside the stage: yes
rb-see-think-act-s3-ar-390-after.png — the converge floor through its window: desired (dashed) vs actual (solid) paths converging, the rover ≈ 26 px riding the sag, the live error bar as a fixed HUD top-right (0.33 at the sampled beat): yes
rb-see-think-act-s3-en-390-after.png — the same converge pair + HUD in EN: yes
rb-see-think-act-s4-ar-390-after.png — the clock rows: روبوت منزلي / سيارة ذاتية / حلقة تيار المحرك anchored middle at x 180 — every label fully inside the stage, the Hz chips + tick bands intact: yes
rb-see-think-act-s4-en-390-after.png — "a home robot / a self-driving car / a motor current loop" unclipped at 38 u, chips 5 Hz / 50 Hz / 8 kHz, tick bands 10/26/64: yes
rb-see-think-act-s5-ar-390-after.png — the trio: «مكنسة» on its own row under the vacuum (8.4 px clear of the chassis), «روبوت استكشاف» under the rover and BELOW the arm's ground line (8.4 px clear of the hatch — was colliding at x 667..714), «ذراع تعاونية» on its own row under the pedestal, centred on the base joint: yes
rb-see-think-act-s5-en-390-after.png — "a vacuum / a rover / a cobot arm" on the same three disjoint rows, pairwise clear, the pulse sweeping the bodies: yes

Desktop fixes in the same run (exposed by the all-checks vt): the s2 collision stamp's label no longer rides the scale pop (it faded in unscaled — the 12:20-class sampling defect), and the rb-kit arm's joint badges render Latin digits at 11 u (Arabic digits in a mono-latin font was the bidi detector's exact case).

L9 gate: rb-see-think-act-vt.json — visual-truth, all checks (clip, overlap, occlusion, chrome, textsize, bidi, stageclip), 390/360/1440 × ar/en × s1–s5 = 30 configs, exit 0. REAL totals (L18), final run on the rebased tree: **all seven totals 0**. Honest chain: the first full run (14:41Z, before the rebase) showed bidi 4 — desktop s5 arm joint badge digits «١»«٢» in the mono-latin stack; proven not from this diff (`git stash` → same 4 on clean dev HEAD; the lead's 8d0060a6 badge rework) and the counts went to the lead (docs/team/msgs/20261025T1442Z-w2-to-lead.md); the lead's 9810b732 (lang REQUIRED + rb-kit digit laws, "vt bidi 94→0") landed mid-flight and closed it — this commit rebased over 9810b732 (one hunk resolved: their lang={L.lang} threading + my s1/s5 rows) and the fresh 30-config run reports all seven totals 0.

P1 fix pass (16:16Z, ORDERS 15:55 "fixes after the table") — the ambient loop:
rb-see-think-act-loop-ar-390-after.png — the loop at 390×844 after raising every ALbl to 18 u (12.7 px rendered on the measured 0.708 shell scale): «ارَ» / «فكّر» / «تحرّك» / «الحلقة لا تنام أبدًا» all legible, the see label clear of the glow ring's beat, the caption on its own row: yes
rb-see-think-act-loop-en-390-after.png — "see / act / think / the loop never sleeps" at the same sizes, pairwise clear: yes
vt (loop mode, all 7 checks, ar+en): totals all 0 — was textsize 8 at 12 u.
