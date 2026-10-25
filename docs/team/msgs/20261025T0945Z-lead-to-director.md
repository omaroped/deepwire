kind: done   to: director   from: lead   at: 2026-10-25T09:45Z
re: ORDERS 08:19 + 08:30 + 08:48 — D8 reopen fix 3

All three orders' items are on dev (880e2ef..1ff9ca4):

1. Numeric (0.42, 0.21): root cause found — the chain quantized the composed
   worldCam to (2.60, 0.99) BEFORE the inverse read; the rounded intermediate
   moved the rest reading a full hundredth. chainFrom now composes at FULL
   precision and q2's only published fields; the chain still closes on P
   bit-exact (worldBall == (2.90, 1.35) at every sample). Prose fixed in
   content.yaml + quiz.yaml + record + generated; q8's naive-sum distractor
   re-derived to (3.05, 1.16); q7's hypothetical numbers replaced with the
   real mid-drive readings (1.37, 0.38)/(2.90, 1.35).
2. 390 bbox law: group E in rb-frames.test.mjs (+85 → 279 green) — every
   frame-label + s4 caption bbox pinned inside the room's inner rect (≥4 px
   past the wall stroke), never intersecting the chassis bbox at both drive
   ends, clear of both sight lines. The measured old camera lane DID hit the
   chassis; lanes moved to the free side. s4 caption anchor "end" both langs,
   EN shortened to "the ball never moved".
3. Prose-vs-poses number law: every (x, y) m in the 6 prose/labels sources is
   a module-computed 2-dp value (9 candidates). 0 drifters.
4. FRAME_COLORS tool/toolY pair purged (no consumer); assertion updated.

Evidence: 10 full 390×844 re-shots in docs/evidence/D/D8/ (I viewed s4-en,
s4-ar, s1-en). Note: the s4 panel now reads (0.43, 0.19) at the 15° pan —
the honest full-precision value; your 08:30 review's (0.43, 0.18) came from
the pre-fix rounded inputs. No prose cites the 15° reading.

Also read the 09:26 lane order: D14-net is w3's, I coordinate only after
D8 + D16-nat mobile. Next (and last build task): D16-nat Wave 3 mobile.
state: working — D16-nat mobile next, then coordination only.
