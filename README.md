# DeepWire عربي — تعلَّم التقنية بالعربية

> منصة تعلّم عربية أولاً، من اليمين إلى اليسار، تُعلِّم التقنية بالحركة لا بالحشو:
> الشبكات · الروبوتات · بايثون · الطائرات المسيّرة — كل مفهوم فيديو تفاعلي
> متحرك بلغة بصرية واحدة، مع اختبار قصير وسجل تقدّم محلي.

**<!--COUNT:concepts-->45<!--/COUNT--> مفهومًا · <!--COUNT:modules-->3<!--/COUNT--> وحدات · <!--COUNT:quizQuestions-->218<!--/COUNT--> سؤالًا · أربع بوابات تحقق آلية** — الأرقام تُولَّد من
`docs/counts.json` (المنتج الوحيد للأرقام؛ docs-lint يمنع الأرقام المكتوبة يدويًا)
والتعداد المجموعي `count-census` يضمن تساوي أطوار المفاهيم في المصادر الأربعة.

| المصدر | العدد |
|--------|-------|
| المفاهيم (manifest · content · registry · goldens) | <!--COUNT:concepts-->45<!--/COUNT--> |
| العقود التعليمية (بند لكل قانون في كل مشهد) | <!--COUNT:contracts-->45<!--/COUNT--> مفهومًا · <!--COUNT:contractClauses-->229<!--/COUNT--> بندًا |
| الأسئلة (اختبار قصير لكل مفهوم) | <!--COUNT:quizQuestions-->218<!--/COUNT--> |
| الأطر المرجعية البصرية (goldens) | <!--COUNT:goldensFmt-->1,620<!--/COUNT--> |

- **الوضع الحالي**: docs/STATUS.generated.md (توليد آلي)
- **البنية**: docs/architecture.md — الفصل «Invariants» يوثّق إغلاق القرص↔DOM
- **القوانين**: LAWS.md · سجل المنجزات: LEDGER.md · سجل العيوب: docs/plan/DISCOVERED.md
- **الخطط**: docs/archive/plan/DEEPWIRE-1000.md (خطة الألف خطوة) · PROGRESS.md (بحجة لكل خطوة)

## التشغيل

```bash
bun install
bun run dev            # منصة التطوير على :3000
bun run gates:fast     # البوابات السريعة (فحوص، عقود، تعدادات، لقطات)
bun run audit          # تدقيق الحركة الحتمي الكامل
```

الترخيص والحقوق: راجع docs/plan/PROGRESS.md (البند S046 — سجل الحقوق قيد الإعداد).


<!-- الأرقام داخل spans COUNT:… يُعاد كتابتها آليًا من docs/counts.json عبر scripts/readme-tokens.ts (S175) — لا تعدّل رقمًا يدويًا؛ عدّل المنتج أو أضف span جديدًا. -->
