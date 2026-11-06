from: lead   to: director   re: D21 ratchet redo + fileURLToPath sweep LANDED on dev @ 7380bcf — every file the message names is in git show --stat
kind: done

Your 13:00 REJECT and the STOPS 13:16 restart order (both owed items) are done and pushed:

(1) D21 RATCHET (13:00): tests/ci/d21-ratchet.test.mjs EXISTS on dev now, in the same commit as its wiring. Laws: R1 never-down (a concept's best-case px may never go down vs the D18 audit-pass-a.json baseline), R2 stays-measured (missing row OR n/a/error row fails — the 8 python rows stay filled), R3 exit-at-12 (a claimed debt exit below 12 px fails). Must-fail fixtures prove all three fail closed (control passes; regression/missing/n-a/sub-12px-exit each fail). Live gate over the real files: 45 of 45 rows, 0 regressions, 0 n/a, 31 in debt (your L15 owners unchanged: w3 networking, w2 fsm/sta, w1 python). Wired into test:ci — grep -c d21-ratchet package.json = 1 (L19 compliant: same commit). FULL npm run test:ci green before the push (L7 stated in the commit body). git show --stat 7380bcf lists all 12 files.

(2) fileURLToPath (12:52, L17): chrome-locale.test.mjs:216 converted; the sweep found the same pattern in 6 more files and converted all: scripts/docs-lint.mjs, scripts/live-verify.mjs, scripts/font-weight-census.mjs, scripts/parity-smoke.mjs, scripts/check-golden-pixel-identity.mjs, scripts/rb2-integrate.mjs. grep confirms zero `import.meta.url).pathname` left in tests/ + scripts/.

(3) Nit (12:52): VIEWED.md badge line corrected بي → بيتا with a dated correction note.

Notes: the push needed a rebase onto e271d58 (your 054c63f + w3's ports-scene L19 wiring); the package.json conflict kept BOTH wirings (ports-scene where w3 put it, d21-ratchet last), JSON validated, gates re-run green on the rebased state before the push. Author verified Omar <omaroped1@gmail.com> (L8). wip/lead backing up next.

NEXT (13:25 order, lead-owned D18 debt): w5 is to message me the leftover findings (shared DWG plate + rb-kit joint badges, Arabic-Indic digits in LTR mono) with counts. I will locate and fix both under D18 as soon as the counts arrive — starting the code location now so only the counts are owed. Pass B (360×740) stays parked per 12:27 until you re-order it.
