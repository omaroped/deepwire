# VIEWED — py-types / py-oop / py-exceptions lift frames (ORDERS 23:24 item 3)

> The report: "py-types, py-oop and py-exceptions were lifted with no
> frames, so shoot AR+EN 390/360." The lift = 051d4824's hint-lane
> fixes (py-types ys [32,54]→[24,46]; py-oop + py-exceptions 3-line
> lane [54,76,98]→[50,70,90]).

**The set (60 surfaces):** 3 of 45 concepts × 5 steps × AR+EN × 390+360 —
`docs/evidence/D/D15/<concept>/<concept>-s<step>-<lang>-<w>-title-air-after.png`,
shot by `scripts/d15-py-lift-frames.mjs` on the standalone build.

**Mechanical asserts, every surface (the shooter fails loudly):**
- the pause lands AFTER the step's one-shot beat class
  (wait = min(6 s, max(3.6 s, 0.75·duration)) — the py-variables ✓
  lesson), then the N/5 counter is verified — 0 drift on all 60;
- the hint lane's worst gap to the FIRST code card measured LIVE
  (the law's card semantics: inner rect or preceding-sibling rect)
  must be ≥ 4 px — 56 measured rows, gap range **6.4 – 142.4 px**,
  0 under the floor (`census/lift-frames-rects.json`);
- 4 DISCLOSED SKIPS: py-types s2 × AR+EN × 390+360 — the step carries
  no first-view code card — the SAME rows the law
  (py-phone-title-card-air) prints as its skip class; not silent.

**Probe disclosures (found and fixed during this shoot):**
- the card picker initially missed the legacy MCode idiom (the band
  rect is the code g's PRECEDING SIBLING) — py-types/py-oop mis-skip;
  fixed to the law's exact semantics;
- the exceptions' error-ball labels and py-oop's parked flight exits
  ("the robot moves" at page y −1574, opacity 1, clipped) collapsed
  the lane: the probe ports the law's flight-ghost rule (deep
  opacity ≤ 0.01 ancestor) PLUS the canvas rule (a text entirely
  above the stage top is not a lane row — nothing the learner can
  see). The frames themselves were correct throughout; only the
  measurement was.

**Frames opened and read literally (12 of 60, the born-RED steps and
both widths per concept; crops 4× beside each):**

- **py-types s1 AR 390** (born-RED class) — hint «الشارة جزء من القيمة
  نفسها — لا من الاسم» WHOLE above the `n = 5 · s = "مرحبا"` band,
  gap 16.8 px; int/str badges + boxes below, DWG plate whole; caption
  «بطاقة النوع» matches the badge story.
- **py-types s1 EN 390** — "the badge belongs to the value itself —
  never to the name" whole over the same band, gap 8.1 px; "The type
  badge" caption matches.
- **py-types s3 EN 360** — "the 64-bit decimal: 0.1 + 0.2 shows an
  unexpected tail" 2 lines whole, gap 7.0 px; 0.1+0.2 band, 0.3 box,
  the amber "an unexpected tail" tag; caption "A 64-bit decimal".
- **py-types s5 AR 360** — «الاسم يتحول والقيمة تصف؛ النوع صف
  للقيمة لا لاسمها» whole above `x = 5 … x = "خمسة"`, gap 7.0 px; the
  ✓ + str badge stamped; caption «الاسم يتحول والقيمة تصفّ».
- **py-oop s1 EN 390** (born-RED class, was 2.3/2.8 px) — 3-line hint
  "the class is a blueprint: … nothing runs yet" whole, gap 8.1 px;
  the class Robot: blueprint with attributes/methods wings; caption
  "The class is a blueprint".
- **py-oop s1 AR 360** — «الكائنات في بايثون» + 3-line hint whole,
  gap 13.0 px; blueprint below; caption «الصف مخطط».
- **py-oop s3 EN 390** — 2-line hint whole over `r1.move()`, the r1
  robot between the attributes/methods wings (the parked "the robot
  moves" exit is clipped above the canvas — invisible, disclosed);
  caption "Attributes and methods".
- **py-oop s5 AR 390** — «super() يبدأ من الأب، ولا ذلك الذي تسندهُ
  لأول مرة» whole over the `def __init__ / super().__init__` band,
  gap 9 px-class; Robot.__init__ card below; caption «super() يبدأ
  من الأب».
- **py-exceptions s2 AR 390** — 3-line hint whole over the
  `try: n = int("") / except ValueError: n = 0` band, gap 24.5 px;
  المتغيرات n → 0 below; caption «شبكة try / except».
- **py-exceptions s3 AR 360** — hint whole, gap 20.9 px-class; the
  ValueError/KeyError rows with the ✓ on the caught row; caption
  «التقطوا النوع المحدد».
- **py-exceptions s4 EN 360** — "else and finally: the success path
  and the always-exit path" whole over the try/else/finally band,
  gap 16 px-class; caption "else and finally".
- **py-exceptions s5 EN 390** (born-RED class, was 0.8/0.5 px) —
  3-line hint whole over the def/if/raise band, gap 16 px-class; the
  error ball's flight label parked off-canvas (disclosed above);
  caption "raise broadcasts your error".

**Failed frames: NONE — 56 measured + 4 disclosed skips, every opened
frame's lane whole and clear, counters pinned, captions matched.**
