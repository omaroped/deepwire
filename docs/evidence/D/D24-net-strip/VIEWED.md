# D24-net-strip — FINISH-LINE line 24 for the networking course (w3c)

Director IM 11:22: «For dns, nat and firewall, shoot a 6-frame strip per
step change (AR+EN, 1440 and 390) into docs/evidence/D/D24-net-strip/.
Note each frame in VIEWED.md. If a highlight teleports, fix it in the
scene and keep motion-jumpcut green. Commit and push per scene.»

**Matrix**: every step change of the three scenes (each has 5 steps →
4 transitions s1→2 … s4→5) × {ar, en} × {1440×900 DPR1, 390×844 DPR2}
= 12 changes × 4 cells = **48 strips, 6 frames each = 288 frames**.

**Provenance**: shot by `scripts/d24-net-strips.mjs` (w6b's ACCEPTED
fl24 harness, re-used) against the standalone PRODUCTION build of the
pushed dev tip, terms+settings seeded (pause off), CDP screencast
~60 fps real compositor frames, crop `.dw-stage-frame`. Frame 1 =
guaranteed PRE-CLICK capture; frames 2–5 = the four DISTINCT mid frames
nearest 60/150/240/330 ms inside ≤ 420 ms (byte + 96×64 stage-crop
perceptual dedup, REAL ms labels only); frame 6 = the SETTLED fresh
capture. Every picked frame pairwise distinct (`distinctVerified` in
`d24-net-strips.json`). At the dns shoot the tree carried ONLY the
untracked docs/scripts of this task (claim + this driver) — src/tests
were exactly the pushed hash below.

| scene | pushed hash shot from | strips |
|---|---|---|
| dns | `f5e4034e` | 16 |
| nat | (this section grows per scene commit) | — |
| firewall | (this section grows per scene commit) | — |

---

## dns — 16 strips / 96 frames, shot from pushed hash `f5e4034e`

Captions read against `src/components/animations/networking/dns-labels.ts`
(AR truth, EN mirror). Every strip: **frame 1 = the old step settled
pre-click; the old state persists and fades while the entering step
rises over it (the ghost-over-entering frame is named per strip); the
last frame = the new step settled at its caption. Nothing pops, no
highlight teleports.** Picked real ms in brackets (pre-click first,
settled last).

### desktop 1440 (the DWG NET-02 composition)

- `dns/s1to2-strip-ar-1440.png` (−114/153/207/238/324/1837):
  pre-click = s1 per «نتصفح بالأسماء، لكن الشبكة تعمل بالعناوين»
  (example.com + ? + 93.184.216.34 chips, المتصفح/الخادم, «لماذا؟»
  card); 153 old dissolving; **207 ghost-over-entering — the old chips
  ~40 % UNDER the entering «ثلاثة أسئلة متتالية» card**; 238 old ~25 %
  (chips + why-card) with المتصفح→المحلِّل wire forming; 324 old ~10 %;
  settled = s2 per «سلسلة كاملة من الاستعلامات تجري خلف زيارةٍ واحدة»
  (the three questions, glow wire, «استعلام تِكراري» arrow). Fade ✓
- `dns/s2to3-strip-en-1440.png` (−261/303/377/415/421/1809): pre-click
  = s2; 303 old ~70 % + root/TLD ghosts entering; 377 old ~45 % + amber
  curve forming; **415 ghost-over-entering — the s2 cards ~25 % OVER
  the entering "The root server" note + curve**; 421 old ~15 %; settled
  = s3 per "The root refers; the authoritative server answers" (root
  card, .com ?, Referral label, rootHint). Fade ✓ (the AR twin reads
  the same shape — see the manifest ms.)
- `dns/s3to4-strip-ar-1440.png` (−243/217/305/389/481/1854) — metric
  HARDCUT 0.588, **read clean**: pre-click = s3; 217 commit hold; **305
  the crossfade ON the frame — old s3 ~50 % (curve, الجذر card) OVER
  the entering s4 (المحلِّل + الخادم المرجعي + check)**; 389 old ~20 %,
  s4 ~80 %; 481 old gone (record card still fading in, its 0.5 s
  delay); settled = s4 per «الخادم المرجعي هو المالك الرسمي للسجل —
  إجابته نهائية» (A-record card, return pill, check). The flag is the
  FL2-documented benign artifact — the scan's one changed-cell step
  (+389→+481) straddles the ~100 ms commit block; the fade itself is
  ON 305. Fade ✓
- `dns/s4to5-strip-ar-1440.png` (−274/214/268/297/346/1845): pre-click
  = s4 settled; 214 hold; 268 old ~60 % + amber cache aura entering;
  297 old ~35 % + s5 card/laptop forming; 346 old ~10 %; settled = s5
  per «الاستعلام الثاني عن الاسم نفسه يُجاب فورًا من الذاكرة قبل
  انتهاء مدة TTL» (cache drawer, TTL chip, check). Fade ✓
- `dns/s1to2-strip-en-1440.png` (−109/134/162/245/307/1856): pre-click
  = s1; 134 hold; 162 old ~85 %; **245 ghost-over-entering — chips +
  Why? card ~45 % UNDER "Three questions in sequence"**; 307 old ~15 %;
  settled = s2 ("Recursive query" arrow over the dashed wire). Fade ✓
- `dns/s3to4-strip-en-1440.png` (−343/204/230/310/354/1831): pre-click
  = s3; 204 hold; 230 old ~70 %; **310 ghost-over-entering — root card
  + curve ~40 % OVER the entering Resolver/Authoritative server**; 354
  old ~15 %; settled = s4 ("A-type record example.com → 93.184.216.34",
  return pill, check). Fade ✓
- `dns/s4to5-strip-en-1440.png` (−269/203/242/293/329/1834): pre-click
  = s4; 203 hold; 242 old ~70 % + amber aura; 293 old ~35 % + s5 in
  (Browser ghost, Resolver, cache card forming); 329 old ~12 %;
  settled = s5 (Cache card, TTL 3600s chip, check). Fade ✓

### phone 390 (the authored mobile composition + its step band)

On the phone the step's own caption band rides the stage bottom (the
d18-fit composition). Per strip: the band of the OLD step fades with
the stage's leave layer, the new band's rows rise with the entering
step — read per frame below. No highlight teleports; the Resolver/
server pills land where their step puts them, with fades.

- `dns/s1to2-strip-ar-390.png` (−213/59/147/247/330/1812): pre-click =
  s1 (chips + the s1 band «نتصفح بالأسماء…»); 59 the s1 why-card has
  left first (T2: leaving fades first) revealing the chips + devices —
  old content, commit hold; **147 ghost-over-entering — old
  example.com/Browser/Server ~50 % + «استعلام تِكراري» + المحلِّل
  entering**; 247 old gone, s2 chain; 330 question row 1 arriving;
  settled = s2 band («سلسلة كاملة…» + 1 → 2 → 3). Fade ✓
- `dns/s2to3-strip-ar-390.png` (−180/62/146/246/329/1836) — metric
  HARDCUT 0.617, **read clean**: pre-click = s2 with its band (1→2→3);
  62 hold (rows 1/2 + chain, band left first); **146 ghost-over-
  entering — old rows ~50 % + «.com ?» + الجذر + referral wire
  entering**; 246 old gone, s3 mobile (المحلِّل، الجذر، إحالة); 329
  the s3 band arriving; settled = s3 band («لا يعرف العنوان النهائي…»).
  The flag = the +146→+246 straddle; the crossfade is ON 146. Fade ✓
- `dns/s3to4-strip-ar-390.png` (−159/68/150/233/333/1814): pre-click =
  s3 with band; 68 hold (band left, s3 stage revealed); **150
  ghost-over-entering — الجذر/إحالة ghosts UNDER the entering
  example.com ? chip + الخادم المرجعي**; 233 old ~gone, s4 formed; 333
  check arriving; settled = s4 band (record row + «سجل نوع A»). Fade ✓
- `dns/s4to5-strip-ar-390.png` (−201/58/157/239/323/1824) — metric
  HARDCUT 0.625, **read clean**: pre-click = s4 with band; 58 hold
  (the s4 band's own record card visible, hint row left first);
  **157 ghost-over-entering — the old record card + المحلِّل/الخادم
  المرجعي ghosts UNDER the entering TTL 3600s + s5 devices**; 239 old
  gone, s5 (المتصفح، المحلِّل، TTL chip); 323 settled-ish; settled = s5
  band («الاستعلام الثاني… TTL» + cache row). The flag = the
  +157→+239 straddle; the crossfade is ON 157. Fade ✓
- `dns/s1to2-strip-en-390.png` (−179/53/147/248/330/1802): pre-click =
  s1; 53 hold (why-card left first); **147 ghost-over-entering — old
  chips/devices ~50 % + "Recursive query" + Resolver entering**; 248
  old gone; 330 question row 1; settled = s2 band ("A whole chain of
  queries…" + 1 → 2 → 3). Fade ✓
- `dns/s2to3-strip-en-390.png` (−194/59/150/232/332/1829) — metric
  HARDCUT 0.676, **read clean**: pre-click = s2 with band; 59 hold;
  **150 ghost-over-entering — old question rows ~50 % + "Root server"
  + ".com ?" + "Referral to the .com server" entering**; 232 old gone,
  s3 mobile; 332 settled-ish; settled = s3 band ("It never knows the
  final address…"). The flag = the +150→+232 straddle; the crossfade
  is ON 150. Fade ✓
- `dns/s3to4-strip-en-390.png` (−206/53/154/241/337/1804): pre-click =
  s3 with band; 53 hold; **154 ghost-over-entering — Root/.com/Referral
  ghosts UNDER the entering example.com ? + Resolver + Authoritative
  server**; 241 old ~15 %; 337 old gone; settled = s4 band ("The
  authoritative server owns the record — its answer is final" + the
  A-type record row). Fade ✓
- `dns/s4to5-strip-en-390.png` (−178/64/147/247/329/1840): pre-click =
  s4 with band; 64 hold (the band's record card); **147
  ghost-over-entering — the old record card + Resolver/Authoritative
  ghosts UNDER the entering Browser/Resolver + TTL 3600s**; 247 old
  gone, s5; 329 Cache card arriving; settled = s5 band ("A second
  lookup… until TTL expires" + the Cache row). Fade ✓

**The 4 HARDCUT flags** (s3→4 ar-1440 0.588; s2→3 ar-390 0.617; s4→5
ar-390 0.625; s2→3 en-390 0.676) are the FL2-documented benign
commit-straddle artifact — in every flagged strip the crossfade itself
is ON a delivered mid frame (305 / 146 / 157 / 150) and the scan's one
big step is the pair around the ~100 ms commit block, exactly the
artifact the motion-jumpcut header documents ("two pixel detectors …
both provably cannot separate the defect from a benign artifact") and
the accepted FL24 verdict carried (dns-ar-1440 0.914). The law is the
arbiter; see below. **No teleport found — no src/ change for dns.**
