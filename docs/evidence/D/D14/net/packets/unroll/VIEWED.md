# packets unroll evidence — P0b-unroll scene 8 (this commit) — ORDERS 2026-10-30 02:50, w4

The packets scene file is UNTOUCHED in this unroll — all 6 resolutions are
gate-side (the slug flip + rounds 1–6 resolved the Anatomy header rows, the
Reorder arrivals/slots and the SCATTER tiles immediately; the round-7
indexed-array-element binding resolved the last 2 — the routers.map
((r, i) => <circle cx={r[0]} cy={r[1]} … />) waypoints over
Array<[number,number]>). Per the tcp-udp precedent (scene file untouched →
the accepted landing set is the BEFORE reference), this directory holds the
post-unroll AFTER set only: 10 shots (s1–s5 AR+EN, 390×844, IHDR+md5) via
scripts/d14scene-unroll-shots.mjs (SHOT_CONCEPT=packets, SHOT_TAG=after,
renamed to the accepted `-unroll.png` convention), shot from the unmodified
tree at this commit.

w4 VIEWED contact-sheet-unroll.png (1164×3259, 5 step rows ×
[BEFORE ar | AFTER ar | BEFORE en | AFTER en], built by the evidence
sub-agent with byte-verified cells) at 100%:

- s1 «قفز الحزم عبر الشبكة» / "No fire travels whole": 15 scattered packet
  chips (cyan/green/violet) over the light stage, hint + narration cards —
  BEFORE/AFTER identical.
- s2 «تشريح الحزمة» / "Anatomy of a packet": the cyan header card (src
  192.168.1.10 / dst 93.184.216.34 / seq #7 rows) + the amber payload card
  with 3 bars — identical; the caption matches the frame.
- s3 «كل حزمة تختار طريقها» / "let packs its path": dashed cloud, laptop→
  server devices, 3 dashed polylines, the 3 router dots at the waypoints —
  identical (the newly-extracted dots sit exactly where the render always
  had them).
- s4 «الوصول والترتيب» / "Arrival and ordering": queue emptied, chips #1..#5
  shelved in the 5 slots, flow arrow — identical.
- s5 «الفقد وإعادة الإرسال» / "Loss and retransmission": arrived strip #1,
  #2, #4, #5, #6 with the #3 slot dashed-empty, the danger cross + lost
  packet label, the amber fresh-route wire, the timeout card and the violet
  retransmit chip. CAPTION HONESTY NOTE: the AFTER frames are mid-sequence —
  the replacement chip + green check have not entered yet (the BEFORE set
  was captured paused ~5.5 s in, AFTER unpaused). The frame shows what this
  caption says; nothing is missing from the scene.

spot-diffs.txt (sub-agent, pixel table): 2.67–4.13 % differing pixels per
pair (threshold 8/255), row-shift 0 px in 10/10, static blocks identical —
all deltas are the fixed chrome phase (launcher disc, auto-advance arc) and
the s5 sequence band above; no layout shift, no text moved, no element
gained/lost. The scene diff is empty (`git diff` clean) — the authoritative
proof, with the red-before fixture in the gate selftests.
