# DeepWire — the product plan (one page, outranks every other plan file)

Owner: Omar. Kept by the Director. Every task in ORDERS, DIRECTOR.md and the
claims must name which line of this page it serves; work that serves none
does not get done.

## 1. Who and why

**Learner:** an Arabic-speaking beginner (student or early-career) who wants
to understand networking, robotics or Python, and who gives up on English
docs and on long, wordy Arabic videos. They study on a phone more often
than on a laptop.

**Promise:** one concept in under 10 minutes, as a moving picture you can
step through, in Arabic first, with a short quiz that tells you whether you
got it.

## 2. The MVP: what already exists is the MVP

There is no new feature to build before real learners use it. The MVP is
today's live site (https://deepwire.vercel.app):

- 3 courses (networking, robotics, python), each concept with guided steps
  + an ambient loop + a short quiz, AR and EN, phone and desktop;
- local progress, no account.

**Definition of "MVP done":** every concept that is listed on the home page
passes the learner path on a 390 px phone with no broken step, no text under
12 px, no dead end. Concepts that do not pass are **hidden on phones**
(below 768 px) until they get a phone scene that passes, instead of holding
back the whole release. They stay listed on desktop, where their scenes are
readable (Omar, 2026-10-25). A phone that opens one by direct link sees a
short note to open it on a computer, never a broken scene.

## 3. The three numbers that decide what we build next

| # | Number | Where it comes from | Target, first 4 weeks |
|---|--------|---------------------|-----------------------|
| N1 | Learners who finish ≥1 concept (steps + quiz) | `concept_complete` event stored in the project's Upstash Redis (Vercel Hobby analytics has no custom events) | 50 real people |
| N2 | Quiz pass rate on first try | the same Upstash event, with `firstTry` and the score | ≥ 60 % (lower = the teaching failed, fix the scene) |
| N3 | Feedback messages that are read | the beta feedback button, stored in the same Upstash Redis | every message read within 48 h, each one becomes a fix or a "no" |

Today N1–N3 cannot be measured: analytics is only stored in the learner's own
browser, and `/api/feedback` writes to server logs that Vercel drops within
hours. **Fixing that is task P2 below, and it comes before any new concept.**

## 4. Validation plan

> **2026-10-25, Omar:** no hand-picked learners — Omar will not recruit the
> 10 people in week 1. Until a channel is chosen, the numbers come only from
> people who find the live site on their own (Vercel page views + the Upstash
> N1–N3 store). The week 1–4 steps below are paused, not deleted.

1. **Week 1:** Omar sends the link to 10 real people from the target group
   (classmates, a Telegram/WhatsApp study group). Each does one concept on
   their phone. We read every feedback message.
2. **Week 2:** fix the top 3 things they hit. Ship.
3. **Week 3–4:** widen to 50. Watch N1–N3. The module with the best N2 gets
   the next concepts; the worst gets its scenes fixed, not more concepts.
4. **Decision point (end of week 4):** if N1 < 20, stop adding content and
   find out why people do not finish (interviews, not more gates).

## 5. Shipping discipline

- **main is deployed once a week** (Omar's go-ahead, usually Sunday), from
  whatever on dev is green. Nothing waits for "perfect"; unfinished concepts
  are hidden, not blocking.
- **Process budget:** at most 1 of 6 chats works on gates, CI, audits or
  docs at any time. The other 5 work on things a learner sees.
- **Rule freeze (TEAM L21):** no new law, gate, script category or plan file
  without the Director's written OK in ORDERS; each new one retires an old
  one. The 70 npm scripts and 539 docs do not grow.
- **One command to check everything before a push:** `bun run gates:fast`.
  One command to run the site: `bun run dev`. New contributors need nothing
  else on day one (see `docs/START-HERE.md`).

## 6. Not now (parked, not rejected)

Accounts and server-side progress, the drones course, labs beyond the
existing ones, an AI tutor provider, new animation tooling, more CI layers,
more evidence formats. They come back only when N1–N3 say a learner needs
them.

## 7. Decisions waiting for Omar

- ~~Turn on Vercel Web Analytics~~ — DONE 2026-10-25 by Omar, Hobby plan
  (page views, visitors, countries; **no custom events** on Hobby, so N1/N2
  go to Upstash, see §3). Counts start after the next deploy to main.
- Durable storage: DECIDED 2026-10-25 — a free Upstash Redis created by Omar
  in Vercel → Storage, connected to all environments (Vercel injects the
  credentials; nobody types a token). CONNECTED 2026-10-25 (Free plan,
  env `KV_REST_API_URL` / `KV_REST_API_TOKEN`, all environments).
- A Vercel Agent auto-install change may appear on GitHub; do not merge it
  (the analytics code is already on dev).
- ~~The first 10 learners~~ — declined by Omar 2026-10-25 (see §4).
