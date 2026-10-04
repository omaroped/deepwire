<!-- ============================================================
  Q7.7 — ingest fixture: the source-document convention that
  `bun run ingest <source.md> --course <id>` speaks (AR-first):
    ## <AR title> (id: kebab-slug)  H2 = concept start
    > tagline                       blockquote = AR tagline
    paragraphs                      AR body paragraphs (3 kept, M12)
    ### analogy — <title>           next paragraph = the analogy
    ### key terms                   list/table: Term | gloss | definition
    ### real world                  list items = real-world facts
    [^id] / (source: URL)           citation markers on any claim
    [^id]: https://...              footnote definitions (at the end)

  Concept 1 (ingest-demo-cache) is FULLY cited (footnote + inline
  forms) — the test pins unverifiedCount: 0 for it. Concept 2
  (ingest-demo-ttl) deliberately carries NO citation markers — the
  test pins the UNVERIFIED warning on it. [^c1]/[^c2] below are
  intentionally example.com placeholders, not real sources.
  ============================================================ -->

## التخزين المؤقت (id: ingest-demo-cache)
> ذاكرة قصيرة تجعل الزيارة الثانية أسرع

يعتمد التخزين المؤقت على حفظ الإجابات لمدة يحددها سجل TTL [^c1].

الزيارة الثانية للاسم نفسه تُجاب من الذاكرة مباشرة دون إعادة الاستعلام (source: https://example.com/cache-docs).

### analogy — دليل الهاتف

لا تحفظون الأرقام بل الأسماء، والدليل هو من يترجم بين الناس (source: https://example.com/phone-book).

### key terms

- TTL | مدة البقاء | المدة التي تُحفظ فيها الإجابة في الذاكرة قبل إعادة الاستعلام [^c1]
- Resolver | المحلِّل | الخدمة التي تتلقى سؤال المتصفح وتتولى السلسلة حتى تجيب (source: https://example.com/resolvers)

### real world

- انقطاع خدمة Dyn عام 2016 أسقط مواقع كبرى لساعات [^c2]
- الرقم 8.8.8.8 أشهر محلِّل عام في العالم (source: https://example.com/dns-resolvers)
- ملايين الاستعلامات اليومية لا تغادر أقرب ذاكرة مؤقتة (source: https://example.com/cache-stats)

## مدة البقاء TTL (id: ingest-demo-ttl)
> حقل يحدد عمر الإجابة المخزنة

يحمل كل سجل قيمة تحدد المدة التي يُسمح فيها للاستعلامات بالاعتماد على الإجابة المخزنة.

حين تنتهي المدة يُعتبر الرد قديمًا ويبدأ الاستعلام من جديد عبر السلسلة كاملة.

### analogy — تاريخ صلاحية الحليب

كما يحمل الحليب تاريخ صلاحية يمنع شربه بعد انتهائه، تحمل الإجابة المخزنة مدة بقائها.

### key terms

| Term | gloss | definition |
| --- | --- | --- |
| TTL | مدة البقاء | القيمة التي تحدد عمر الإجابة المخزنة بالثواني |
| Cache | ذاكرة مؤقتة | المخزن الذي تحتفظ فيه الإجابات مؤقتًا لتسريع الردود |

### real world

- قيم TTL القصيرة تعني تغييرات أسرع ولكن ضغطًا أكبر على الخوادم.
- قيم TTL الطويلة تسرّع التصفح وتؤخر انتشار التغييرات.
- بعض سجلات النطاقات تصل مدة بقاؤها إلى يوم كامل.

[^c1]: https://example.com/dns-rfc
[^c2]: https://example.com/dyn-outage
