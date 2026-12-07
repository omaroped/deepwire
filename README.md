<p align="center">
  <a href="https://deepwire.vercel.app"><img src="docs/brand/banner.png" alt="DeepWire · ديب وير: technology you can see, not just read" width="820"></a>
</p>

<p align="center">
  <a href="https://deepwire.vercel.app"><b>deepwire.vercel.app</b></a> ·
  <a href="#english">English</a> ·
  <a href="#العربية">العربية</a> ·
  <a href="LICENSE">MIT</a>
</p>

## English

**DeepWire** is an Arabic-first, right-to-left learning platform that teaches
technology through motion instead of walls of text. Every concept is an
interactive, step-by-step animation in one visual language, followed by a
short quiz, with progress kept on your own device. The whole site also runs in
English: switch with the `EN` / `ع` button, or open `/en` or `/ar` directly.

**<!--COUNT:concepts-->45<!--/COUNT--> concepts** in **<!--COUNT:modules-->3<!--/COUNT--> modules** (networking, robotics, Python) ·
**<!--COUNT:quizQuestions-->218<!--/COUNT--> quiz questions** ·
**<!--COUNT:contractClauses-->229<!--/COUNT--> machine-checked teaching clauses** across <!--COUNT:contracts-->45<!--/COUNT--> concept contracts ·
**<!--COUNT:goldensFmt-->1,620<!--/COUNT--> visual reference frames**. Every figure on this page is generated from
`docs/counts.json`; nothing is typed by hand.

| Desktop (English) | Desktop (Arabic) |
|---|---|
| <img src="docs/brand/screens/home-en-1440.png" alt="DeepWire home page in English" width="420"> | <img src="docs/brand/screens/concept-ar-1440.png" alt="TCP versus UDP lesson in Arabic" width="420"> |

| Phone, Arabic | Phone, English |
|---|---|
| <img src="docs/brand/screens/home-ar-390.png" alt="DeepWire home page on a 390 px phone, Arabic" width="220"> | <img src="docs/brand/screens/concept-en-390.png" alt="Python loops lesson on a 390 px phone, English" width="220"> |

### What is inside

- **Animated lessons**: each step of a concept is a scene; you can play,
  pause, step, swipe on a phone, and replay.
- **Live labs**: build a packet and watch it cross a network, run real Python
  in the browser (Pyodide), and drag a robot arm's target while it solves its
  joint angles.
- **Works offline** as an installable app (PWA), in Arabic or English.
- **Laws, not vibes**: animations are held to written laws (`LAWS.md`): no false
  geometry, no unreadable labels, no meaningless motion. Gates check them on
  every change.

### Run it locally

```bash
bun install
bun run dev            # dev server on http://localhost:3000
bun run gates:fast     # typecheck, lint, test:ci and the fast repo gates
bun run build && bun run start   # production build
```

Optional settings are listed in [`.env.example`](.env.example). Nothing is
required for local development.

### Project map

- `src/` the Next.js app · `courses/` course and concept definitions ·
  `contracts/` the teaching clause for every scene
- `LAWS.md` the laws · `AGENTS.md` how agents work in this repo ·
  `docs/STATUS.generated.md` generated status · `docs/architecture.md` architecture
- `docs/brand/` brand assets · `scripts/gen-brand-assets.mjs` regenerates icons,
  share cards and the banner from `public/logo.svg`

## العربية

<div dir="rtl">

**ديب وير** منصة تعلّم عربية أولاً، من اليمين إلى اليسار، تُعلِّم التقنية
بالحركة لا بالحشو: الشبكات والروبوتات وبايثون. كل مفهوم رسم متحرك تفاعلي خطوة
بخطوة بلغة بصرية واحدة، مع اختبار قصير وسجل تقدّم محفوظ على جهازك. والموقع كله
متاح بالإنجليزية أيضاً من زر `EN` / `ع`.

- **الدروس المتحركة**: شغّل، أوقف، تقدّم خطوة، أو اسحب بإصبعك على الهاتف.
- **المختبرات الحيّة**: ابنِ حزمة وشاهدها تعبر الشبكة، نفّذ بايثون حقيقية داخل
  المتصفح، واسحب هدف الذراع الآلية وشاهدها تحلّ زواياها.
- **يعمل دون اتصال** كتطبيق قابل للتثبيت.
- **قوانين لا انطباعات**: كل رسم يخضع لقوانين مكتوبة في `LAWS.md` وتفحصها
  البوابات الآلية مع كل تغيير.

للتشغيل محلياً: `bun install` ثم `bun run dev` وافتح `http://localhost:3000`.

</div>

## License

Code and lesson content: [MIT](LICENSE) © 2026 Omar (omaroped).
Bundled third-party software and fonts keep their own licenses; see
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

<!-- The figures inside COUNT spans are rewritten from docs/counts.json by scripts/readme-tokens.ts (S175). Never edit a number by hand; change the producer or add a new span. -->
