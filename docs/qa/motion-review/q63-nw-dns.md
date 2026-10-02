# Q6.3 motion review — nw-dns (catalog id `dns`, /en/networking/dns)

Recorded: `videos/nw-dns-before.webm` → `videos/nw-dns-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** the recursive DNS resolution chain — a name becomes an address through resolver → root → TLD → authoritative, then cache short-circuits it.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 name→address | chip + answer chip pop in; static "?" gap | yes — two entrance pops, one message |
| 2 query chain | query Wire flow browser→resolver (SMIL dashoffset, flowSpeed 4) | yes, after fix (was: + hub Aura breathing) |
| 3 root & TLD | query Wire flow resolver→root + referral fade chain (delays 0.6/1.1/1.4) | yes — one causal order |
| 4 authoritative | Wire flow + A-record card + answer return (delays 0.5/1.0) | yes |
| 5 cache | cache card pop, static TTL answer | yes |

## Competing loops inventory (visible during a step)

- s2: `Aura` pulse on resolver — SMIL `<animate opacity>` 3.6s indefinite, **decorative**, breathed in phase with nothing, competed with the query flow → **QUIETED** (`pulse={false}`, static glow — same treatment the file already gives the s4/s5 payoff auras at dns-scene.tsx:144,176).
- s2/s3/s4: `Wire flow` dashoffset loops — the claim itself (query travelling), low-contrast texture. Not competing.
- s5: no loops (Aura already `pulse={false}`).
- Loop mode (`dns-loop.tsx`, DUR=12): single story — query PhaseDot climbs, answer chip windows in, answer PhaseDot descends. Focal dots are the loop; rails flow quietly. No competition.

## Timing tied to narration

- s2 narration "receives the question and asks three in sequence" vs scene: the three-question Note and the chain arrow land 0.5s apart — order preserved.
- s3 "replies with a referral": answer chip 0.6s → referral path 1.1s → label 1.4s. Syncs.
- s4 "answer climbs the chain": answer chip at 1.0s after the record card 0.5s. Syncs.
- Numbers 93.184.216.34 / TTL 3600 are content-record values — untouched.

## Reduce-motion state

Q6.2 engine in place (`MotionConfig reducedMotion="user"` at overlay root, `svg.pauseAnimations()` for loop mode; `node scripts/q62-verify.mjs` ALL PASS after edits). Under reduce: entrances are opacity fades, Wire flows freeze at base dashoffset, Aura static (s2 now static even without reduce). Step meaning survives on static geometry + labels.

## Verdict

1 flag → fixed: s2 decorative Aura breather quieted. SME-gated numbers: none staged here beyond the content-record IP/TTL (untouched).
