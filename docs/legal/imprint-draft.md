# Imprint (Impressum) — S259 draft

> Legally REQUIRED for a German-operated public website (§5 DDG).
> 🤝 the operator facts come from docs/legal/operator.md (S255) — the
> page renders them verbatim once filled; counsel verifies (S262).

## ArabicImpressum (impresum) — Impressum

Angaben gemäß § 5 DDG:

**[Anbieter / الجهة المشغّلة]** — from operator.md: legal entity + form
**[Anschrift / العنوان]** — from operator.md: address
**[Vertreten durch / ممثَّلة بـ]** — from operator.md
**[Kontakt / التواصل]** — from operator.md: contact (email + a
  legal-imprint mailbox)
**[Umsatzsteuer-ID / الرقم الضريبي]** — if applicable, from operator.md
**[Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV]** — from operator.md

## The page mechanics (agent, at S260 wiring)

- Route: `/imprint` (server-rendered, no client JS needed)
- Both languages, linked in the footer (S260) and the sitemap
- Offline: added to the SW shell list so legal pages work offline
- Linked FROM: privacy policy (§ Verantwortliche Stelle), terms, security.txt
