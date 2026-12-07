# Contributing to DeepWire · المساهمة في ديب وير

Everyone is welcome here. A typo fix, a clearer Arabic sentence, a bug report,
a better animation or a whole new lesson: all of it helps learners.

الجميع مرحَّب بهم. تصحيح حرف، أو جملة عربية أوضح، أو بلاغ عن خطأ، أو رسم متحرك
أفضل، أو درس جديد كامل: كل ذلك يساعد المتعلّمين.

---

## English

### Small things first

- **Found a mistake?** Open an [issue](https://github.com/omaroped/deepwire/issues)
  with the lesson name, the step and a screenshot if you can. Say which language
  (Arabic or English) and which screen width.
- **Wording or translation?** Lesson text lives in `courses/**`. Edit the file and
  open a pull request; small text PRs are the easiest to review.

### Run it locally

```bash
bun install
bun run dev            # http://localhost:3000
```

### Before you open a pull request

```bash
bun run typecheck
bun run lint
bun run gates:fast     # the floor every change must pass
```

- Branch from `main`, keep one topic per pull request.
- Fill in the pull request template. If you change anything a learner sees,
  attach screenshots in Arabic and English at 390 px (phone) and 1440 px (desktop).
- Read [`LAWS.md`](LAWS.md) before touching animations. The three non-negotiable
  laws: **no false geometry, no unreadable labels, no meaningless motion.**
- Arabic is the source language. Arabic text goes in the catalog or content files,
  never inline in components (`eslint` enforces this).
- No external CDNs, trackers or remote fonts: everything the site loads is served
  from the site itself (`tests/ci/no-external-resources.test.mjs`).

### Licence

DeepWire is [MIT licensed](LICENSE). By contributing you agree that your
contribution is released under the same licence.

---

## العربية

### ابدأ بالأشياء الصغيرة

- **وجدت خطأ؟** افتح [Issue](https://github.com/omaroped/deepwire/issues) واذكر اسم الدرس
  والخطوة، وأرفق لقطة شاشة إن أمكن، مع اللغة (عربي أو إنجليزي) وعرض الشاشة.
- **صياغة أو ترجمة؟** نصوص الدروس موجودة في `courses/**`. عدّل الملف وافتح Pull Request؛
  التعديلات النصية الصغيرة هي الأسهل مراجعةً.

### التشغيل محليًا

```bash
bun install
bun run dev            # http://localhost:3000
```

### قبل فتح Pull Request

```bash
bun run typecheck
bun run lint
bun run gates:fast
```

- ابدأ فرعك من `main`، وموضوع واحد لكل Pull Request.
- املأ قالب الـ Pull Request. إن غيّرت شيئًا يراه المتعلّم فأرفق لقطات بالعربية والإنجليزية
  على عرض 390 (هاتف) و1440 (حاسوب).
- اقرأ [`LAWS.md`](LAWS.md) قبل تعديل الرسوم المتحركة. القوانين الثلاثة: **لا هندسة زائفة،
  لا تسميات غير مقروءة، لا حركة بلا معنى.**
- العربية هي لغة المصدر، والنصوص العربية مكانها ملفات الكتالوج أو المحتوى، لا داخل المكوّنات.

### الترخيص

ديب وير مرخَّص بـ [MIT](LICENSE). بمساهمتك توافق على نشر مساهمتك بالترخيص نفسه.
