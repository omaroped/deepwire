# VIEWED — rb-pid phone-fit frames (FL65-RBFIT, w6d)

Every PNG below was OPENED and read literally after the final standalone
build (BUILD_ID 1793904354, the committed tree). 20 frames = AR+EN ×
390×844 + 360×740 (DPR 2) × s1..s5, full viewport (stage band + narration
card + player — the one-screen-fit story). Consent seeded before paint;
fonts bounded 6 s; reducedMotion settle. Shooter: scripts/w6d-pid-fit-shots.mjs.
MD5SUMS-pid.txt: 24/24 `md5sum -c` OK (20 frames + 2 law logs + 2 censuses).

## The contract these frames carry

The stage svg (desktop 960×540 viewBox rendered full-width) sits WHOLE
inside the bounded `.dw-stage-frame` band on every frame — nothing of the
drawing is cut, the narration card and the player are on the same first
view (or one card-scroll away). The teaching prose lives in the panel
docked at the end of the narration card (MCapHead title + DWG tag, hint,
swatch rows, the live %, pills, notes) — never inside the stage band.
In-svg text is the 40 u floor (≈ 14.9 px @390 / 12.9 px @360 rendered).

## Frame inventory (read literally)

- **pid-fit-390-ar-s1** — AR ring step, RTL mirrored: «الهدف المطلوب»
  target card top-right (green flag glyph inside), «المتحكم / PID»
  controller card top-left, the four loop edges with arrowheads between
  them, «الروبوت» rover card right with wheels + cyan sensor dot,
  «الحسّاس» sensor disc left. Whole drawing inside the band; narration
  «الحلقة المغلقة ومفهوم التغذية الراجعة» + player below.
- **pid-fit-390-ar-s2** — AR gauge step: the gauge card with the dashed
  green setpoint line, the cyan measured bar parked low (t=0, the real
  e = r − y ≈ 1 m), the red bracket + «فجوة الخطأ» label at 40 u. The
  big live % and the controller chip ride the panel below the narration.
- **pid-fit-390-ar-s3** — AR lanes step: three full-width corrector
  lanes P/I/D with the REAL traces (P amber dips and rings, I cyan
  climbs, D green dips once), «نيوتن» unit in each head lane at 40 u.
- **pid-fit-390-ar-s4** — AR race step (AFTER the re-layout): the race
  chart with the setpoint flag, the seconds axis ٠/٥/١٠/١٥/٢٠, the unit
  «الزمن · ث» on its OWN line clear of the ٢٠ tick (the pre-fix collision
  is gone), «ثلاثة مصححات · نيوتن» title lane, the P/I/D letter pads of
  the contribution lanes dimmed at rest.
- **pid-fit-390-ar-s5** — AR everywhere step (AFTER the re-layout): the
  four vignettes as full-width rows — الثلاجة / روبوت ذائل التوازن /
  ذراع على المريخ / صنام صناعي — each with its loop ring + glyph left
  and its 40 u name clear of every card edge.
- **pid-fit-390-en-s1** — EN ring: "the target" / "the controller" +
  "PID" / "the robot" / "the sensor". DISCLOSED NIT: "the controller"
  fills its 250 u card to the border (the 40 u floor's width cost on the
  longest station name) — legible, nothing crossed, no law pinned.
- **pid-fit-390-en-s2** — EN gauge: dashed setpoint line, cyan bar at
  the t=0 low, "the error gap" bracket label in red at 40 u.
- **pid-fit-390-en-s3** — EN lanes: P/I/D lanes with "N" units, the real
  traces, everything inside the band.
- **pid-fit-390-en-s4** — EN race (AFTER): "response y · m" +
  "setpoint line" title lanes, ticks 0/5/10/15/20, "time · s" on its own
  line (the old "time20 s" mush is gone), "three correctors · N" + the
  P/I/D letter pads below.
- **pid-fit-390-en-s5** — EN everywhere (AFTER): the four full-width
  rows — the fridge / a self-balancing robot / an arm on Mars / an
  industrial valve — the longest name's 414 u box inside its 840 u row.
- **pid-fit-360-ar-s1..s5** — the same five steps at 360×740: the svg is
  ≈ 173 css tall inside the 184 band, whole on every frame; the narration
  card wraps to more lines, the player stays below. The s4 unit line and
  the s5 row stack read identically to 390.
- **pid-fit-360-en-s1..s5** — the EN twins at 360: same verdicts; s2's
  "the error gap" bracket label and s4's "time · s" line clear.

## What changed vs the born-RED state

The born-RED run (law-red-pid.txt, census-red-pid.json, on the pre-fix
build) measured svg 184..776.8 css @390 (svgOver 352.8, frame hides 353)
and 184..724.5 @360 (svgOver 356.5, hides 357) on ALL 20 rows — the whole
390×680 portrait svg was the clip. These frames show the cured state:
clipPx 0, svgOver −48.9/−9.7, on every row of census-green-pid.json.
