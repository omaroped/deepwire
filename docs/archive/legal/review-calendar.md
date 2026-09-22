# Annual legal review calendar — S264

| document | review cadence | trigger events that pull it forward |
|---|---|---|
| privacy-policy-draft | annually + every sub-processor change | new API route, new analytics (S241 flip), new region |
| terms-draft | annually | monetisation, material scope change |
| imprint | on operator data change (address/entity) | office move, entity change |
| minors-policy | annually + every product surface change touching children | classroom mode (S867), tutor for minors |
| disclosure-policy | annually | security-contact change |
| content-sources (S046) | per new course | every new source transcript |

Mechanics: a GitHub issue per document opened by the Renovate-style
schedule (the deps workflow's Monday run opens them in W10+; until the
remote exists, the calendar lives in the operator's real calendar with a
T-30 reminder). A review that finds nothing changes the "reviewed on"
line — a review that did not HAPPEN changes nothing, and that difference
is the point.
