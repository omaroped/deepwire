# BOARD — who is doing what (lead edits only; protocol: docs/director/TEAM.md)

| Task | Owner | Status | Last heartbeat (UTC) | Notes |
|---|---|---|---|---|
| D5 rb-kinematics | lead | DONE (Director 07:07) | 2026-10-25T00:40Z | claim done + REPORTS entry |
| D6 rb-localization | w1 | DONE (Director 07:07) | 2026-10-25T01:55Z | re-shots accepted |
| D7 rb-slam | w2 | DONE (Director 07:34) | 2026-10-25T07:34Z | ray-stop law reused rb-kit rayHits |
| D8 rb-frames | lead | DONE (Director 09:42) | 2026-10-25T09:12Z | true-math (0.42,0.21); 390 bbox law group E (279 green); tool pair purged |
| D9 rb-planning | w1 | DONE (Director 07:07) | 2026-10-25T07:07Z | |
| D10 rb-sensors | w2 | DONE (Director 08:26) | 2026-10-25T08:26Z | one cleanup: fold/delete tmp-w2 scripts |
| D11 rb-actuators | w1 | DONE (Director 07:07) | 2026-10-25T07:07Z | files split under 400 |
| D12 rb-pid | lead | DONE (Director 07:34) | 2026-10-25T07:34Z | u == p+i+d on every sample |
| D13 fsm/see-think-act/safety/vision | w2 | in_progress (UNPROVEN: laws + evidence owed per 08:38/6d723db) | 2026-10-25T08:38Z | split files first, then per-concept law tests |
| D13 ros+safety | w5 | in_progress (lane corrected per e1f8e2f/b431734) | 2026-10-25T09:12Z | claim D13-w5.md; tests-first |
| D13 ai | w2 | in_progress | 2026-10-25T08:38Z | back with w2 per e1f8e2f |
| D14-py (15 python loops) | w1 | in_progress (08:02/08:42 rejections: py-loops, py-dicts, py-functions; gate fix is priority 1) | 2026-10-25T08:42Z | worst-first order in REPORTS |
| D14-net (networking loops) | w3 | in_progress (ip-address ACCEPTED 10:09 with 2 fixes) | 2026-10-25T10:09Z | worst-first; one commit per concept |
| D16-nat | lead | review (Wave 3 mobile landed 09:12Z: stack + card + font law; boxAttrs desktop fix) | 2026-10-25T09:12Z | nat-table 97 green; evidence 10×390 + 10×1440 |
| D16-rest (networking headers/tables) | w3 | pending (after D14-net per 09:26) | — | nat stays with the lead |
| D19 performance | w4 | pending | — | Lighthouse local; no concept-scene edits |
| D18 touch toolbar hint | — | open (Director 09:42: goes into the mobile pass) | — | 390 stage toolbar text desktop-only; tutor FAB covers it |

Team: lead → coordination only after D16-nat acceptance (09:26). w1 → D14-py, w2 → D13 slice, w3 → D14-net+D16-rest, w4 → D19, w5 → D13 ros+safety. Push dev only; §11 status on every push; stamps in UTC (date -u).
