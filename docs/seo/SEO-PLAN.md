# DeepWire — search (SEO) plan

Status: technical + on-page pass shipped on branch `finish/seo` (Dec 2026).
This file is the source the code comments in `src/lib/seo/*` point to.

## 1. What the code now does

| Area | Before | After |
|---|---|---|
| Lesson links on the landing | Concept cards were `<button>`s: the landing HTML had **0** links to lessons, so Google could only find lessons through the sitemap | Cards are real `<a href="/ar/networking/dns">` links; a plain click still opens the lesson in place |
| Course pages | None (`/ar?m=python` is client state, never indexed) | `/ar/networking`, `/ar/robotics`, `/ar/python` (+ `/en/…`): own title, description, canonical, hreflang and a Course-list `ItemList` (every lesson as a `Course`) |
| Lesson pages | Title `DNS — الشبكات \| ديب وير`, description cut mid-word at 120 chars | Title `شرح نظام أسماء النطاقات DNS — الشبكات \| ديب وير` / `Domain Name System Explained — Networking \| DeepWire`; description trimmed at a word boundary (≤155); `Course` + `BreadcrumbList` JSON-LD; the server brief links home → course → 14 sibling lessons → the other courses |
| Every page | No structured data | `EducationalOrganization` + `WebSite` JSON-LD |
| hreflang | `ar` + `en` only | `ar`, `en`, `x-default` (→ Arabic) on home, hubs, lessons and in the sitemap |
| robots.txt | Static file with `Sitemap: /sitemap.xml` (relative, so ignored) | `src/app/robots.ts`: absolute sitemap URL, keeps `/api/`, `/audit`, `/proto/`, `/glyph-ruler` out |
| Sitemap | home + lessons | + the 6 course hubs, x-default alternates |
| Home title | `ديب وير — تعلَّم التقنية بالعربية` | `ديب وير — تعلم الشبكات والروبوتات وبايثون بالعربي` |
| Ownership tags | — | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` env vars render the verification `<meta>` (unset = nothing rendered) |

Not changed on purpose: no on-screen wording (other threads own the header,
hero and footer), no new fonts or scripts (first-load budget from PR 20 holds),
no Google script of any kind (R10: the verification tag is a plain `<meta>`).

## 2. Search words we target

Arabic learners search with these patterns (checked against what ranks today:
Udemy, Coursera "computer-networking-ar", m3aarf, guru99/ar, YouTube playlists):

- `تعلم <topic> بالعربي`, `<topic> للمبتدئين`, `من الصفر` → course hub titles
  (`تعلم الشبكات بالعربي للمبتدئين`, `تعلم بايثون بالعربي من الصفر`, `تعلم الروبوتات بالعربي`).
- `شرح <concept>` (`شرح DNS`, `شرح نموذج OSI`, `شرح الحلقات في بايثون`) → every lesson title starts with `شرح`.
- `ما هو <term>` / `الفرق بين TCP و UDP` → already answered in the lesson brief text (overview + key terms).
- Latin acronyms stay in the Arabic titles (`DNS`, `NAT`, `DHCP`, `TCP`) because people type them in Latin.

English: `learn networking`, `networking basics`, `<concept> explained`,
`learn python for beginners`, `robotics for beginners` → hub titles and the
`… Explained` lesson titles.

The gap competitors leave: almost all Arabic results are long videos or paid
courses. DeepWire is free, short (6–10 min) and interactive; the snippets say
exactly that ("مجانية", "تفاعلية", "بالرسوم المتحركة").

## 3. Things only Omar can do (in this order)

1. **Decide the domain first.** Every week Google spends ranking
   `deepwire.vercel.app` is ranking that has to be moved later. Recommended:
   buy a short own domain (e.g. a `.dev`, `.academy` or `.io` name, ~10–15 USD
   a year), add it in Vercel → Project → Settings → Domains, make it the
   primary domain (Vercel then 308-redirects `deepwire.vercel.app` to it), and
   set `NEXT_PUBLIC_SITE_URL=https://<domain>` in the Vercel env, then redeploy.
   Canonicals, sitemap, robots and structured data all follow that one variable.
   Staying on `vercel.app` works too; it is just weaker as a brand and harder to
   move away from.
2. **Google Search Console** (search.google.com/search-console): add a property.
   With an own domain use the *Domain* property (DNS TXT record). On
   `vercel.app` use the *URL prefix* property with the *HTML tag* method: copy
   only the `content="…"` token into the Vercel env var
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, press Verify.
3. In Search Console → *Sitemaps*, submit `https://<site>/sitemap.xml`.
   Then *URL inspection* → *Request indexing* for `/ar`, `/ar/networking`,
   `/ar/python`, `/ar/robotics` (the four most important pages).
4. **Bing Webmaster Tools** (bing.com/webmasters): "Import from Search Console"
   takes one click and also feeds DuckDuckGo and others.
5. **GitHub repo settings** (the cloud agent's token can't write these):
   description `Learn networking, robotics & Python in Arabic through precise animation — تعلم الشبكات والروبوتات وبايثون بالعربي`,
   website `https://<site>`, topics `arabic`, `education`, `networking`,
   `python`, `robotics`, `animation`, `rtl`, `nextjs`, `learn-to-code`;
   social preview image `public/brand/og-en.png`.
6. **Backlinks** (what moves rankings most once the tech is right):
   - YouTube Shorts / videos: put the exact lesson URL (e.g. `…/ar/networking/dns`)
     in the description and pinned comment, not only the home page.
   - Arabic dev communities: Hsoub I/O (io.hsoub.com), Arabic programming
     Facebook groups and Telegram channels, r/arabs and r/learnprogramming
     ("free interactive lessons" posts), dev.to / Medium article in Arabic about
     how the animations are verified.
   - Awesome lists on GitHub (Arabic resources, networking learning,
     Python for beginners): open a PR adding DeepWire.
   - Product Hunt launch once the custom domain is live.
7. **Check after 2–4 weeks** in Search Console → *Performance*: which queries
   show DeepWire, at what position. Lessons with many impressions but low
   clicks need a better title; tell an agent the query and the page.

## 4. Verify a deploy

```bash
curl -s https://<site>/robots.txt          # absolute Sitemap line
curl -s https://<site>/sitemap.xml | grep -c '<loc>'   # 2 + 6 hubs + 2×lessons
curl -s https://<site>/ar/networking | grep -o '<title>[^<]*'
```
Google's Rich Results Test (search.google.com/test/rich-results) on
`/ar/python` should show "Course list" with the 15 lessons, and on a lesson
"Breadcrumbs".
