# The HSTS ladder (S208) — staged, never jumped

| stage | header | when | exit criteria |
|---|---|---|---|
| 0 | none | pre-launch | — |
| 1 | `max-age=300` | first deploy (set) | 1 week of clean live-verify + no mixed-content reports |
| 2 | `max-age=604800` | week 2 | 30 more days clean |
| 3 | `max-age=31536000` | month 2 | 90 days clean + subdomains all HTTPS |
| 4 | `...; includeSubDomains; preload` | only with a real reason | preload is a MONTHS-long un-recall — the whole domain tree commits forever |

Why the ceremony: HSTS is enforced by BROWSERS and cached by them — a wrong
max-age or a forgotten HTTP-only subdomain locks real users out for the whole
TTL, and the preload list cannot be quickly unwound. Staging converts an
unrecallable mistake into a 5-minute revert.
