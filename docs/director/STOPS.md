# STOPS — every time a chat was found stopped

> Written by the Director only (TEAM §11). Newest first. One entry per stop:
> time (Berlin) · role · chat state found · what its status file and last push said ·
> why it stopped · what the Director did.

---

- 2026-10-25 12:15 · w4 · D19 perf (terms banner pre-paint hide, bootstrap script, Plex Arabic preloads) · LIKELY HUNG RUN: one run open since 08:30Z, the chat tail unchanged since the 11:55 check ("Add pre-paint banner hide CSS rule"), no push since 09:10Z (125 min), no wip/w4 branch, so all of the work is unpushed · Stop needs Omar's go-ahead (as with w1 10:22); asked
- 2026-10-25 11:46 · w5 · state: stopping (1f6aa8c1 "vision+ai to review, kind:done") · run ended after reporting done while fixes were owed (vision s3/s4, rb-ai s1–s4, rb-ai.test in test:ci) · nudge accepted (stream started), run restarted; orders a51d28fe/ff236fd8 stand
- 2026-10-25 11:15 · lead · D18 mobile sweep (360×740 pass, desktop-only audit) after the 09:51Z status · run ended silently with status still `state: working` (§11 breach; last push 09:51Z, ~23 min idle) · the Director's nudge returned 200 and restarted it; ORDERS note
- 2026-10-25 10:22 · w1 · D11 fixes / gate fix (last chat line: checking generator line lengths, ~06:35Z) · HUNG RUN: one run open since 05:35Z for about 3.75 h, the live stream gone, the nudge refused (409 busy), no push since 07:40Z · on Omar's go-ahead the Director pressed Stop and re-sent the nudge, and a new run started at 09:22Z. Order stands (1d06b8c2): push wip + status first, then push at least every 30 min.
- 2026-10-25 10:13 · lead · state: stopping (clean §11 report after D16-nat Wave 3) · run ended on "hold for review, coordination only" · Director accepted Wave 3 (s2 heading overflow owed), re-tasked lead to D18 and nudged the chat.
- 2026-10-25 08:48 · lead · state: stopping (§11 report filed correctly at 08:55) · had landed D8 fix 2 + D16-nat Wave 2, "hold for review" · run ended after reporting done · Director reviewed D16-nat (mobile unreadable, rejected) and nudged the chat.
- 07:47 · lead · D16-nat Wave 1 landed, D8/D12 re-shots · RUN ENDED (it wrote a handoff summary at 07:26 and went idle after ~40 commits; the 07:35 check counted the 07:26 push as WORKING) · nudged, the run restarted; standing orders: D8 fix (T_world_tool → ball chain), then D16-nat Wave 2
- 06:37 · w2 · frozen D13 (rb-ai arm swap) · REAL STOP (chat text unchanged 20+ min, no push ~150 min, nudge got 200) · nudged, run restarted; standing order: push wip/w2 + status, then D7, then D10 fixes; no D13
- 2026-10-25 06:35 · w1 · D11 fixes (anchor comments, test:ci wiring, splitting the 399-line files); last chat line was checking the generator's line lengths · REAL STOP: chat text unchanged for 20 min, no push for 43 min, and the nudge got 200 (accepted), so the run had ended mid-task (likely the run-length limit). Fixes are not pushed and the status file still says "D11 done, review" · nudged at 06:35 and the run restarted. Order: push the D11 fixes to wip/w1 at once, then to dev.
- 2026-10-25 03:52 · w1 · D11 rb-actuators (foundation pushed to wip/w1 02:14Z); open orders D6 gaussian + D9 path-to-goal · no Stop button, live stream lost, no push for 37 min · FALSE ALARM: the nudge got 409 SESSION_BUSY, so the sandbox is still working (only the browser lost the stream). Not a stop.
- 2026-10-25 03:52 · w2 · D7 ray-stop fix + D10 rb-sensors · no Stop button, nothing pushed since the 03:18 nudge (33 min), wip/w2 untouched since 00:52 · FALSE ALARM: the nudge was rejected the same way (session busy). Still working; push wip/w2 + status every 15 min anyway (TEAM §11).
- 2026-10-25 03:16 · w2 · D10 rb-sensors, claimed 01:27Z, nothing since · stream ended after D7 landed + D10 claim; heartbeat 50 min stale, no wip push since 00:52 · logged, nudged to resume D10 and keep status/heartbeat every 5 min
