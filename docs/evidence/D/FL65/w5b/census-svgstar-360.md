# FL65 CONDITION CENSUS — what `.dw-stage-frame svg ~ *` hides at 360x740

ORDERS a60918a4 (19:00 Berlin), the 45886fa5 acceptance condition: 'a census of what that selector hides in all 45 concepts x s1..s5 x AR+EN at 360x740. Each hidden element must be shown elsewhere on screen (docked or duplicated); otherwise scope the rule.'

- matrix: 45 concepts x 5 steps x 2 langs = **450 rows** per run (before = tip 45886fa5 tree, standalone BUILD_ID x5Fiv1wuJiXGY1a3oAir2; after = the dock commit tree, BUILD_ID ukbMp6OrJnBU2pTe6Md7F)
- method: real Chromium 360x740 (DSCF 2, mobile, touch), terms consent seeded, every overlay dialog opened at ?step=N; inside `.concept-overlay-dialog .dw-stage-frame` every `svg ~ *` match collected, computed display checked, hidden ones classified against the VISIBLE dialog DOM (innerText excludes display:none subtrees, so an innerText hit = the same content renders elsewhere on screen). Scope engagement proven per row by the sibling rule (in-band section>header collapsed on all 150 barrel rows).

## headline

- **44 of 45 concepts (440/450 rows): the selector matches NOTHING.** The rule hides zero elements there — their stage frames carry the svg alone (robotics non-slam + python) or only the section>header, which the SEPARATE `section > header` rule collapses (that header's content is duplicated: concept title in the sticky land header, step title in the narration card h2 — the FL65 accepted contract).
- **rb-slam (10/450 rows: s1..s5 x AR+EN): 1 hidden element per row** — the slam-LOCAL inline MPanel `div.px-3.pb-3` (step hint + readout row(s) + pill) riding in-flow after the svg. Verdict **LOST-text**: its text rendered NOWHERE else on screen (live probe `hintVisibleAnywhere=false`, narrCardExists=true). It is w0b's pre-docking outlier: every other scene's panel already uses the shared rb-mobile-stage MPanel that cap-occlusion-docks to the narration card. FL65's claim that slam's panel portals was WRONG (it has no `dw-scene-cap`, no portal — the commit message overstated it; the FL65 disclosure already routed this exact panel back as 'its lane's 2-line swap').
- **RESOLUTION (the 'docked' branch):** rb-slam-scene-mobile-steps.tsx now imports the SHARED `MPanel` from rb-mobile-stage (single importer of the slam-local one; same card chrome, same motion intro; the overlay's `.dw-narr-card` exists at 360 — probed). The teaching panel now DOCKS below the stage like every other scene: content on screen, nothing deleted (12-16 px type, every authored string untouched).
- **Rule scope decision: UNCHANGED — no narrowing needed.** After the dock the selector matches nothing fleet-wide (after-census: 0/450 rows with any hidden element; 0 matches anywhere). It stays as the band invariant 'nothing rides in-flow after the svg inside the bounded window'.

## the 10 hidden rows (before) — all rb-slam, all one element kind

| row | hidden element | content (text head) | verdict |
|---|---|---|---|
| svgstar-rb-slam-ar-360-s1 | <div class="px-3 pb-3"> | أين الخريطة؟ وأين الموضع؟ كلٌّ منهما يحتاج الآخر — نبنيهما معًا٥٢×٣٢ = ١٦٦٤ · ١٠… | LOST-text |
| svgstar-rb-slam-ar-360-s2 | <div class="px-3 pb-3"> | الروبوت يجول والليدار يرسم: الأشعة تفتح الخلايا الحرة وتتحبر عند الجدرانمروحة لي… | LOST-text |
| svgstar-rb-slam-ar-360-s3 | <div class="px-3 pb-3"> | العودة في الممر نفسه: خطأ العجلات يتراكم فينحني الرسم المعتقد عن الحقيقةالمعتقدا… | LOST-text |
| svgstar-rb-slam-ar-360-s4 | <div class="px-3 pb-3"> | عند البداية يتعرّف المسح على نفسه: قيدٌ واحد يشدّ الرسم كله على الحقيقةنقطة البد… | LOST-text |
| svgstar-rb-slam-ar-360-s5 | <div class="px-3 pb-3"> | خريطة نظيفة وموضع صحيح — غاية كل روبوت يعمل داخل مبنىالتغطية٨١%في العالم الحقيقي… | LOST-text |
| svgstar-rb-slam-en-360-s1 | <div class="px-3 pb-3"> | where is the map? where is the pose? each needs the other — we build both togeth… | LOST-text |
| svgstar-rb-slam-en-360-s2 | <div class="px-3 pb-3"> | the rover patrols and the lidar draws: rays open free cells and ink the wallslas… | LOST-text |
| svgstar-rb-slam-en-360-s3 | <div class="px-3 pb-3"> | back down the same corridor: wheel odometry accumulates error and the believed m… | LOST-text |
| svgstar-rb-slam-en-360-s4 | <div class="px-3 pb-3"> | at the start the scan recognizes itself: one constraint pulls the whole map true… | LOST-text |
| svgstar-rb-slam-en-360-s5 | <div class="px-3 pb-3"> | a clean map and a true pose — the goal of every indoor robotcoverage81%in the re… | LOST-text |

## per-concept aggregate (45 rows, before → after)

| concept | course | rows | rows w/ svg~* matches | hidden rows (before) | verdict (before) | hidden rows (after) |
|---|---|---|---|---|---|---|
| dhcp | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| dns | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| firewall | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| http-https | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| ip-address | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| mac-address | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| nat | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| osi | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| packets | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| ports | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| router-switch | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| subnetting | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| tcp-udp | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| tls | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| vpn | networking | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-actuators | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-ai | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-frames | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-fsm | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-ik | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-kinematics | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-localization | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-pid | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-planning | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-ros | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-safety | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-see-think-act | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-sensors | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| rb-slam | robotics | 10 | 10 | 10 | LOST-text → DOCKED | 0 |
| rb-vision | robotics | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-conditions | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-dicts | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-exceptions | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-files | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-functions | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-libraries | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-lists | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-loops | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-modules | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-oop | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-operators | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-sets | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-tuples | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-types | python | 10 | 0 | 0 | clean — hides nothing | 0 |
| py-variables | python | 10 | 0 | 0 | clean — hides nothing | 0 |

## verification after the dock

- census after: **450/450 rows clean** (0 matches, 0 hidden, same scope-proof distribution: header-collapsed 150 / no-inband-header 300)
- fl65-stage-band law: PASS 56/56 (the accepted band contract holds)
- rb-slam-phone-fit (w0b 390 law): PASS 15/15 (svg-top parity untouched — the panel sat BELOW the svg)
- rb-slam-fold: green (its S5-F5 'MPanel still renders BELOW the map — nothing deleted' passes with the docked panel)
- rb-slam scene law: green; tsc 0; eslint 0 (touched files)
- frames: svgstar-before-slam-360-{ar,en}-s1.png (stage whole, panel hidden), svgstar-after-slam-360-{ar,en}-s1.png (stage whole, panel absent from frame), svgstar-after-docked-slam-360-{ar,en}-s1.png (the docked panel ON SCREEN below the stage: hint + readout + pill)
