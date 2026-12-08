# GitHub page settings for the public launch

These settings live in the repository's GitHub settings, not in files, and only
the owner can change them (the cloud agents get 403 on every settings write).
Copy each block exactly.

## 1. Make the repository public

Settings → General → Danger Zone → **Change visibility** → Public.
Do this after the launch pull requests are merged.

## 2. About box (the gear icon next to "About" on the repo's front page)

**Description** (paste as one line):

```
Learn networking, robotics and Python by watching them move. Free, Arabic-first animated lessons, in English too. تعلّم التقنية بالحركة: شبكات وروبوتات وبايثون بالعربية.
```

**Website:**

```
https://deepwire.vercel.app
```

**Topics** (type each one and press space):

```
education arabic rtl edtech interactive-learning e-learning animation visualization networking computer-networks robotics python learn-python nextjs typescript pwa open-source arabic-content
```

Tick **Releases** off and **Deployments** on in the same dialog, so the side
bar shows the live site rather than an empty releases box.

## 3. Social preview (the picture when someone shares the repo link)

Settings → General → Social preview → **Edit** → Upload an image →
`public/brand/og-en.png` (1200×630). For an Arabic audience,
`public/brand/og-ar.png` is the same card in Arabic. GitHub keeps one image.

## 4. Features to switch on

- Settings → General → Features: tick **Issues** and **Discussions** (Discussions
  give learners a place to ask questions without opening bugs).
- Settings → Code security → **Private vulnerability reporting**: Enable
  (SECURITY.md sends reporters there).
- Issues → Labels: make sure `good first issue` and `help wanted` exist (GitHub
  creates them by default in new repos).

## 5. Pin it

On your profile page, **Customize your pins** → pick `deepwire`, so it is the
first thing visitors see.

## 6. Good first issues to open

Each is small, real and needs no knowledge of the animation engine.

1. **Add a sixth quiz question to `rb-ik`** (`courses/robotics/concepts/rb-ik/quiz.yaml`).
   Follow the shape of the existing questions: Arabic and English prompt, four
   options, a `why` for each wrong option, an explanation. Same for `rb-fsm`,
   `rb-planning`, `rb-actuators` and `rb-ai` (one issue each).
2. **Arabic read-through of one Python lesson.** Read every step of
   [py-loops](https://deepwire.vercel.app/ar/python/py-loops) in Arabic and
   propose clearer wording where a sentence reads like a translation. Edit
   `courses/python/concepts/py-loops/content.yaml`.
3. **Phone check of one module.** Open each networking lesson on a real phone in
   Arabic and English, and file a bug with a screenshot for any label that is
   cut, overlapping or too small.
4. **Glossary request.** Suggest the five technical words that confused you most
   as a learner and how they should read in Arabic (an issue, no code).
5. **New lesson idea.** Use the *Idea or new lesson* template to propose a
   concept you wish was animated, with a sketch.
