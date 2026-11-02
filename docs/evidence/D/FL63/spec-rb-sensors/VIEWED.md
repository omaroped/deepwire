# VIEWED — FL63 rb-sensors fold fix (w8b, ORDERS 20:28) — 20 frames, every one opened

Shooter: scripts/fl63-spec-rb-sensors-shots.mjs (fl17 pattern; DW_WIDTH 360 →
740 height, matching the census pairings), production build EXIT=0 + standalone
server :3100 (post-fix rebuild — the second and last build of the lane). 20/20
ok, 0 failed. Every PNG opened at 100% in this session; what each frame shows:

AR 390 (one-row strip, RTL: ‹المُشفِّر› brown, ‹IMU› violet, ‹الليدار› cyan,
‹فوق الصوتي› green, ‹الكاميرا› amber — right-to-left reading order, colour dots
match the drawn fields):
- s1: strip directly under «خريطة الحساسات · DWG RBT-06 · SENSOR SUITE» header,
  ABOVE ‹داخل الحش›/‹خارج الحش› chips + corridor (lidar fan + cone + triads +
  beacon ١) + ‹عجلة المُشفِّر› card — the five-sensor identity ON the first
  view; narration card ١/٥ ‹حواس الروبوت من الداخل والخارج› below; dock 1/5.
- s2: strip identical; corridor ‹داخل الحش› + wheel card ‹٠٫٠٠› idle;
  narration ٢/٥ ‹المُشفِّر وعد دورات العجلة›; pills: rightmost 1 filled (RTL).
- s3: strip; IMU card violet ‹IMU› ‹٠°›; narration ٣/٥ ‹وحدة القصور الذاتي
  ورضد التمايل›; 2 pills filled right-anchored.
- s4: strip; camera card ‹الكاميرا› ✓, ‹٦٠° ٢٠°›, beacon ١ dashed; corridor
  wedge + cone; narration ٤/٥ ‹مجال رؤية الكاميرا ومخروط الألتراسونيك›; 3 pills.
- s5: strip; lidar card ‹الليدار› + ‹٤٠ سم ---› true line; corridor rays fan;
  narration ٥/٥ ‹تناثر قياسات الليدار عند الجدار›; 4 pills.

EN 390 (one row LTR: encoder brown, IMU violet, lidar cyan, ultrasonic green,
camera amber): s1–s5 mirror the AR set on the same first view (Guided/Loop
dock, narration 1/5..5/5, pills left-anchored 0..3 filled) — corridor, encoder
wheel card «0 ticks», IMU card «0°», camera card «60° 20°» + ✓, lidar card
«--- 40 cm» all legible.

AR 360 (×740): strip STILL ONE ROW at 360 (fits the narrower lane) under the
two-line wrapped title ‹خريطة الحساسات›; s1–s5 same five chips; corridor bottom
clips mid-card (the disclosed 360 tall-svg debt — wheel/IMU/camera/lidar cards
top edge visible, their bodies in the scroll region); narration cards fully on
screen below the stage card.

EN 360: strip wraps to TWO compact rows (…ultrasonic / camera) — still fully ON
the first view, 12 px, above the corridor; s1–s5 mirror AR.

Cross-checks: the strip never overlaps the title header or the svg; the s1
panel below no longer repeats the five names (moved, not duplicated — SF3);
step pills progress 1..5 in the dock; no horizontal scroll on any frame.

Disclosures (pre-existing, not this lane's diff): EN zoom-card title «the
encoder whee» clips at its card edge (in-svg artifact, both widths, both
locales' cards geometry untouched here); at 360 the dialog top-bar title
truncates («خريطة الحسا…» / «The Sensor …») — chrome, outside the stage frame.
