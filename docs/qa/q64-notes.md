# Q6.4 / Q6.5 notes — P10-B1 axe contrast + keyboard/focus wave (2026-10-03)

Verifier: `node scripts/q64-axe.mjs` (axe-core, home/overlay/lab × ar/en, paper theme)
Helper kept for follow-ups: `scripts/q64-contrast-check.mjs` (WCAG calculator),
`scripts/q64-dark-verify.mjs` (one-off axe on `data-theme="terminal"`).

## Result

Baseline 8 serious/critical (color-contrast ×6 surfaces + nested-interactive ×1 + heading-order ×1)
→ final `AXE_DONE serious/critical total = 0` (0 violations of ANY impact on all 6 surfaces).
Terminal theme verify: 0 serious/critical on home + overlay.

## Token changes (all in globals.css)

| Token | Theme | Old | New | Why |
|---|---|---|---|---|
| `--ink-3` | paper | `#a8a29e` | `#6b6560` | 2.28–2.52:1 on bg/card (axe ×20–74/surface). Now 5.2 (bg) / 5.7 (white) / 4.7 (panel) / 4.6 (tint); stays lighter than ink-2 (6.9 vs 5.2 on bg) — muted rung preserved. |
| `--ink-3` | terminal | `#6b6560` | `#918b84` | Dark counterpart check: old value was 2.75:1 on card `#26221e`. Now 4.7 (card) / 5.1 (panel) / 5.5 (bg); dimmer than ink-2 (4.7 vs 6.3 on card). |
| `--accent-deep` | paper | `#c2543a` | `#a8452e` | 3.66:1 as text on `--accent-tint` chips (ModeTab, course badges; axe ×15–17). Now 4.76 on tint, 5.9 with white on top, 5.9 as text on white. Terminal `--accent-deep` unchanged (8.3 on its tint). |
| `--mod-networking-text` | paper | `#3e7cb1` | `#35699b` | 4.45:1 on card white (axe ×15 journey chips) — a hair under the floor. Now 5.8 (white) / 5.2 (bg) / 4.7 (panel). Base `--mod-networking` kept for strokes/fills/icons (non-text 3:1). |
| `--cta-bg` / `--cta-bg-hover` | paper | (new) | `#a8452e` / `#8f3a26` | White on `--accent` #d97757 was 3.12:1 for the flagged text CTAs (hero start 16px bold, terms OK 12px bold). White on the new pair = 5.9 / 7.5. |
| `--cta-bg` / `--cta-bg-hover` | terminal | (new) | `#e08a6d` / `#f6b9a3` | Explicit mirror of terminal accent/accent-deep → CTA components are pixel-identical in this theme (dark text on coral already passed). |

Component-level pair fixes (all via the tokens above): hero CTA (`hero.tsx`), `.terms-accept`
(globals.css) now fill with `--cta-bg`; journey/glossary/concept-brief module-accent **text**
switched to the `-text` variant tokens (journey.tsx, glossary-dialog.tsx h3, concept page brief).

## Structure fixes

- **nested-interactive** (`div[role="progressbar"]` in `terminal-frame.tsx` PlayerBar): the
  segmented progress held focusable seek buttons — a progressbar role may not contain focusable
  descendants. Container is now `role="group"` + `aria-label` (name kept, buttons own the
  interactivity; `aria-valuemin/max/now` dropped as invalid on group). `scripts/q63-record.mjs`
  step-count selector updated to match.
- **heading-order** (overlay): NarrationPanel step title was `h3` directly after the overlay's
  `h1` → now `h2`.

## Keyboard shortcut audit (Q6.4 scope check)

Single-key global shortcuts found: `p` (global pause, pause-control.tsx) and — while a concept
overlay is open — `t` (tutor), `space`/`k` (play-pause), `r` (restart); focus-mode deck adds
Space/Arrows (terminal-frame.tsx). No disable setting existed.

Gate added: `useSettingsStore.keyboardShortcuts` (default ON, persisted in deepwire-settings-v1),
toggled from **command palette → quick actions → "إيقاف/تشغيل اختصارات لوحة المفاتيح"**
(new catalog keys `palette.actions.shortcutsOff/On` + `palette.search.shortcuts`, AR + EN).
Honored by: `p`, `t`, `k`, `space`, `r`, and the deck's Space advance. Escape / arrows / Home/End
stay always-on (non-character navigation keys; required for overlay keyboard reachability).
`⌘K`/`Ctrl+K` is a modifier combo — out of the rule's scope.

## Known follow-ups (NOT flagged by the audit loop — out of audited states, documented here)

1. **Glossary FilterPill active state** (glossary-dialog.tsx): `--bg` text on base mod-accent
   fill — networking 4.02 / robotics 4.33 / python 4.48. Only visible with the dialog open +
   filter active. Mid-tone accents can't host light OR dark 12px bold at 4.5 — recommend the
   ModeTab pattern (accent-tint fill + `-text` foreground) in the next chrome wave.
2. **concept-overlay module chips** (concept-overlay.tsx ~220/~281): `text-white` on base
   mod-accent — networking 4.45 (marginal fail); passes for python (4.96), which is why the
   audited surface (py-sets) was clean. Same tint+`-text` recipe applies.
3. **White-on-`--accent` text controls hidden during the audit** (consent bar up / panels
   closed): quiz submit (16px bold), tutor FAB (14px bold), feedback send (12px bold), sandbox
   active tab, concept-overlay close. Paper pair is 3.12:1 — migrating them to `--cta-bg` is a
   one-line class swap each; needs a VLM look check, left for the chrome owner.
