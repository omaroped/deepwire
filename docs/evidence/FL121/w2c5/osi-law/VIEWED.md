# FL121 — osi-scene law closure (the stale s5-card pin) · w2c5 · VIEWED (frames opened literally)

Punch row: w6d FL121 REV 2 item (2) — `osi-scene s5 card RED — same first line
(w2c5)`, first line `✗ the s5 bare-message card is authored (x, y=240, w,
h=100) — got false, want true` (`law-red-s5card.txt`, banked verbatim on
9ca5cccb, exit 1, exactly one red row).

ROOT CAUSE (mine, disclosed): the FL1 s5 addendum 34b29a76 grew the card
`height 100 → 112` and spaced the baselines 276/318 → 272/326 (the size-38
Arabic descender/ascender boxes overlapped ~3-8 u), but the law kept pinning
`h=100` — the regex went false AND the whole `if (card)` dependent block
(9 rows: chip clearance, EN-line fit, label centring, check-icon ×2, climb
arrow ×3) silently SKIPPED since that commit. A hidden regression window.

FIX (law-side only, ZERO scene bytes): the law re-pins the ACCEPTED geometry —
the capture regex now takes `h`, a new row pins `h = 112` exactly (nothing
loosened), and every dependent row reads the captured card again. GREEN:
60 ok / 0 fail, exit 0 (`law-green-s5card.txt`). tsc 0, lint 0 errors.

## Probe (the law's numbers read off the real render)

`frames/probe-s5-card.json` — getBBox on the served page, all four cells:
card bbox `x=74 y=240 w=452 h=112` — EXACTLY the law's pin, in all four.
The two labels' ink boxes centre on x≈300 (the card centre: 203.4+193.1/2 =
300.0; 202.0+201.7/2 = 302.9 — Arabic ink asymmetry), rendered px boxes
banked per cell.

## Frames (standalone production build, consent seeded, reduced motion)

| frame | what it shows |
|---|---|
| frames/fl121-osi-s5-ar-390.png | AR @390 s5: the bare-message card whole — «الرسالة عارية» + «كما كُتبت تمامًا» both lines fully inside the card border, the ✓ in its own gutter right of the card, the decaps chip «العبارة» below with clear air, the tower (7 التطبيق → 1 الفيزيائي) whole on the right |
| frames/fl121-osi-s5-ar-360.png | AR @360 s5: same card whole at the narrower width — both lines inside, ✓ clear, chip below |
| frames/fl121-osi-s5-en-390.png | EN @390 s5: "the message, bare" + "exactly as it was written" both inside the card, ✓ clear, "Decapsulation" chip below with air, tower 7 Application → 1 Physical whole |
| frames/fl121-osi-s5-en-360.png | EN @360 s5: card whole, both lines inside, ✓ clear |

MD5SUMS.txt: 4 rows, `md5sum -c` 4/4 OK (the frames re-shot once after the
probe window was widened — byte-identical sums, deterministic settle).

## The 360 layer-1 clip — NOT mine, disclosed (the Director's 15:25 carve-out)

Visible in BOTH @360 frames (ar+en): the tower base rows 2/1 —
«ربط البيانات»/«الفيزيائي» and "Data Link"/"Physical" — are cut by the stage
band's bottom edge at 360. This is the FL65 shared 360 class OWNED BY W5B
(the Director 14:20: "This is the FL65 shared 360 class owned by w5b (22:25)
— add osi to its census rows"). NOT fixed in this commit, not touched, my
frames merely document it per the carve-out.

## Scope

- tests/ci/osi-scene.test.mjs — the ONLY byte this commit changes (law-side).
- src/ — zero bytes. Gate files — zero bytes. The wired law runs green in
  test:ci (the osi-scene segment, unchanged position in the chain).
