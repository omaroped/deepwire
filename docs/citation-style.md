# Citation style — how DeepWire cites its sources (S120)

> The rigor is visible to exactly the audience whose trust matters most:
> Arabic-speaking STEM learners and the educators who vet the material.
> Citations follow one style, everywhere (facts registry, contracts notes,
> tutor grounding, future "المصادر" UI).

## Receipt anatomy (facts/facts.json)

```
{ "fact":   { "ar": "…", "en": "…" },
  "source": {
    "title":      "كورس الطائرات المسيرة — نظام الطاقة (p4)",   // human-readable, required
    "locator":    "transcript p4 · discharge-rate section",     // WHERE inside the source
    "quote":      "بكون 25 45 الى 200 تقريبا",                  // exact corpus bytes (mechanically resolved)
    "verifiedAt": "2026-09-21",                                 // ISO date; warns at > 12 months
    "verifier":   "human:founder"                               // WHO verified — provenance of the check
  } }
```

## Locator formats by source class

| source class | locator form | example |
|--------------|--------------|---------|
| Course transcript | `transcript pN · section name` + quote | `transcript p4 · ESC sizing section` |
| Timestamped media | `media <file/URL> @ mm:ss` | `media lesson-04.mp4 @ 22:53` |
| Standards | `<body> <doc#> <year>, clause <n>` | `ISO 10218:1992, clause 5.4` |
| RFCs | `RFC <n>, section <n>` | `RFC 2131 (DHCP), section 4.3.1` |
| Academic papers | `<authors> <year>, <section/figure>` | `Kalman 1960, §VI` |
| Regulatory | `<authority> <doc> <year>, clause <n>` | `GCAA CAR PART VIII, clause 3.2` |
| Web pages | `URL + title + accessed date` (archive.org snapshot encouraged) | — |

## Laws

1. **Bare URLs are not citations** — a URL without a title is rejected by
   `verify-sources`. Titles are what survive link rot.
2. **Quotes must resolve** — when a `quote` is present, the validator greps
   the named corpus for it (whitespace-normalized). A receipt that does not
   resolve is a fabricated receipt; the plant test proves the detector bites.
3. **`verifier` is provenance of the VERIFICATION** — `human:founder` today;
   `human:editor` after the W5 editorial pass. `agent:` receipts are drafts,
   never final verifications of external facts.
4. **Staleness is visible** — receipts older than 12 months WARN; re-verify
   or annotate. Facts do not silently age out.
5. **Link rot has a rescue path** — the monthly `check-links --online` run
   (script: `scripts/check-links.mjs`) files every dead URL with its
   archive.org snapshot suggestion; the snapshot is verified by a human
   before the receipt is re-pointed and `verifiedAt` bumped.
