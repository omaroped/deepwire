/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept http-https — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const httpHttps: BilingualConcept = {
  "meta": {
    "id": "http-https",
    "module": "networking",
    "phase": 3,
    "order": 2,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "HTTP/HTTPS",
    "tagline": "لغة الويب بين المتصفح والخادم",
    "overview": [
      "كل نقرة على رابط تُطلق حوارًا منظمًا بين طرفين: متصفحكم عميل (Client) يطلب، وخادم (Server) يجيب — ولغة هذا الحوار هي بروتوكول نقل النص الفائق (HTTP). الطلب رسالة منسقة تبدأ بفعلٍ يسمى الطريقة (Method) — مثل GET لجلب صفحة أو POST لإرسال بيانات — يليها المسار المطلوب ثم ترويسات (Headers) تحمل تفاصيل عن المتصفح واللغة وصيغ المحتوى المقبولة. ويرد الخادم برسالة من ثلاثة أجزاء: رمز حالة من ثلاث خانات، وترويساته الخاصة، ثم الجسم الذي يحمل الصفحة أو الصورة أو الخطأ. والجمال في البساطة: لا شيء من هذا يزيد على نصوص قابلة للقراءة.",
      "رموز الحالة (Status Codes) هي لغة الإيجاز في هذا الحوار: 200 تعني نجاح الطلب، و301 تعني انتقال الصفحة إلى عنوان جديد دائمًا، و404 تعني أن العنوان المطلوب غير موجود، و500 تعني أن الخادم نفسه تعثر. والتقسيم بديهي: فئة 2xx نجاح، و3xx إعادة توجيه، و4xx خطأ من طرفكم، و5xx خطأ من طرف الخادم. ولأن HTTP عديم الحالة (Stateless) — أي لا يتذكر شيئًا بين طلب وآخر — ابتكرت الويب ملفات تعريف الارتباط (Cookies) والرموز (Tokens) ليُخاطَب كل زائر وكأنه الشخص نفسه من الطلب الأول إلى الأخير.",
      "أما حرف الـ S في HTTPS فتقنية مختلفة تمامًا: إنه HTTP نفسه لكنه يسافر داخل نفق مشفَّر من أمان طبقة النقل (TLS). في HTTP المجرد يستطيع أي وسيط على الطريق — مزود الخدمة، أو نقطة وصول عامة، أو متلصص على الواي فاي — قراءة كل ما تتبادلونه؛ وفي HTTPS لا يرى الوسيط سوى وجهة واحدة وبيانات مبهمة. لهذا وسمت المتصفحات منذ 2018 المواقع المجردة بعبارة «غير آمن»، وتراجع HTTP وحيدًا عن المشهد: أصدرت منظمة Let's Encrypt شهادات مجانية منذ 2015 حتى صار أكثر من تسعين بالمئة من الصفحات المحمَّلة في متصفح كروم تسلك الطريق المشفَّر."
    ],
    "analogy": {
      "title": "نافذة الخدمات والستار المعتم",
      "text": "تخيلوا نافذة خدمات حكومية: تقدمون استمارة تبدأ بفعل الطلب — «أريد الاطلاع» أو «أريد التسجيل» — ويرد الموظف بختم قصير: مقبول، أو حوِّلناكم إلى مكتب آخر، أو «لا يوجد ملف بهذا الرقم». هذا هو HTTP بالضبط: استمارة وختم ورد. أما HTTPS فكأن يُسحب ستار معتم حول النافذة، فلا يسمع أحد من الصالة ما يدور بينكم وبين الموظف — الحوار نفسه، لكن في عزلة تامة."
    },
    "keyTerms": [
      {
        "term": "HTTP Method",
        "ar": "طريقة الطلب",
        "definition": "الفعل الذي يحدد غاية الطلب، مثل GET للجلب وPOST للإرسال وDELETE للحذف."
      },
      {
        "term": "Status Code",
        "ar": "رمز الحالة",
        "definition": "رقم من ثلاث خانات يلخص نتيجة الطلب، مثل 200 للنجاح و404 لعدم الوجود."
      },
      {
        "term": "Header",
        "ar": "الترويسة",
        "definition": "مفتاح وقيمة يرسله كل طرف لوصف الطلب أو الرد، مثل نوع المحتوى واللغة."
      },
      {
        "term": "Stateless",
        "ar": "عديم الحالة",
        "definition": "خاصية HTTP التي تجعل كل طلب مستقلًا لا يتذكر ما قبله ولا يُتوقع ما بعده."
      },
      {
        "term": "TLS",
        "ar": "أمان طبقة النقل",
        "definition": "طبقة التشفير التي تلتف حول HTTP فتحوله إلى HTTPS محمي من التجسس والتعديل."
      }
    ],
    "realWorld": [
      "وُلد HTTP عام 1991 بطريقة واحدة هي GET، ثم توالت الإصدارات: HTTP/1.1 عام 1997، وHTTP/2 عام 2015، وHTTP/3 الذي أصبح معيارًا رسميًا عام 2022 عبر RFC 9114.",
      "المنفذان 80 و443 محجوزان لبروتوكولي HTTP وHTTPS لدى هيئة IANA، ومتصفح كروم يحجب الآن بادئة https:// من شريط العنوان لشيوعها.",
      "منذ إطلاقها عام 2015 أصدرت منظمة Let's Encrypt أكثر من مليار شهادة مجانية، فحوّلت التشفير من رفاهية إلى الوضع الافتراضي للويب."
    ]
  },
  "en": {
    "title": "HTTP/HTTPS",
    "tagline": "The web's browser–server language",
    "overview": [
      "Every link click launches an ordered dialogue between two parties: your browser, the Client, makes a request, and a Server answers — the language of that dialogue is the HyperText Transfer Protocol (HTTP). A request is a formatted message beginning with a verb called the Method — such as GET to fetch a page or POST to submit data — followed by the path being requested and then Headers carrying details about the browser, the language, and the acceptable content formats. The server replies with a message of three parts: a three-digit status code, its own headers, and finally the body carrying the page, the image, or the error. The beauty lies in the simplicity: none of it is more than human-readable text.",
      "Status Codes are the language of brevity in this dialogue: 200 means the request succeeded, 301 means the page moved to a new permanent address, 404 means the requested address does not exist, and 500 means the server itself stumbled. The classification is intuitive: the 2xx class is success, 3xx is redirection, 4xx is your side's mistake, and 5xx is the server's. And because HTTP is Stateless — remembering nothing between one request and the next — the web invented Cookies and Tokens so every visitor can be addressed as the same person from first request to last.",
      "As for the S in HTTPS, it is an entirely different craft: it is the same HTTP traveling inside an encrypted tunnel of Transport Layer Security (TLS). With plain HTTP any intermediary on the path — your ISP, a public access point, or a Wi-Fi snooper — can read everything you exchange; with HTTPS the intermediary sees only a single destination and scrambled bytes. That is why browsers have branded bare sites 'not secure' since 2018, and lone HTTP has retreated from the scene: Let's Encrypt has issued free certificates since 2015, and now more than ninety percent of pages loaded in the Chrome browser take the encrypted road."
    ],
    "analogy": {
      "title": "The service window and the dark curtain",
      "text": "Picture a government service window: you hand over a form that begins with a request verb — 'I want to view' or 'I want to register' — and the clerk replies with a short stamp: accepted, or 'we've redirected you to another office,' or 'no file exists under this number.' That is exactly HTTP: a form, a stamp, and a reply. HTTPS is drawing a dark curtain around the window so no one in the hall hears what passes between you and the clerk — the same dialogue, but in complete privacy."
    },
    "keyTerms": [
      {
        "term": "HTTP Method",
        "ar": "Request method",
        "definition": "The verb defining the request's intent, such as GET to fetch, POST to submit, and DELETE to remove."
      },
      {
        "term": "Status Code",
        "ar": "Status code",
        "definition": "A three-digit number summarizing the request's outcome, such as 200 for success and 404 for not found."
      },
      {
        "term": "Header",
        "ar": "Header",
        "definition": "A key and value each party sends to describe the request or response, such as content type and language."
      },
      {
        "term": "Stateless",
        "ar": "Stateless",
        "definition": "HTTP's property of treating every request as independent, remembering neither what came before nor what follows."
      },
      {
        "term": "TLS",
        "ar": "Transport Layer Security",
        "definition": "The encryption layer that wraps HTTP and turns it into HTTPS, protected from snooping and tampering."
      }
    ],
    "realWorld": [
      "HTTP was born in 1991 with a single method, GET, then versions followed: HTTP/1.1 in 1997, HTTP/2 in 2015, and HTTP/3, which became an official standard in 2022 through RFC 9114.",
      "Ports 80 and 443 are reserved for HTTP and HTTPS by IANA, and the Chrome browser now hides the https:// prefix from the address bar because of its ubiquity.",
      "Since launching in 2015, Let's Encrypt has issued more than a billion free certificates, turning encryption from a luxury into the web's default state."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "request",
        "title": "الطلب",
        "narration": "الفكرة: المتصفح يصوغ الطلب رسالةً نصية أسطرها ثابتة النظام: سطر البداية فيه الطريقة ثم المسار ثم نسخة البروتوكول، وتحته ترويسات تصف مرسلها: على المسرح السطر الأول ⁦GET /weather⁩ ثم ترويسات ⁦Host⁩ و⁦User-Agent⁩ و⁦Accept⁩، والرسالة تنطلق عبر الشبكة نحو الخادم. مثال بالأرقام: هذا الطلب بعينه كتلة نص من 88 بايتًا لا غير: 23 بايتًا لسطر البداية مع نهايته، و65 بايتًا للترويسات الثلاث وسطرها الفارغ — أول حوار مع الويب كلُّه جملة قصيرة تقرؤونها بأنفسكم. خطأ شائع: أن الطلب كائن غامض لا يفهمه إلا المتصفح — لا؛ إنه نص مكشوف حرفيًا، ولهذا تتشكل خطواته بالنظام نفسه عند كل خادم على الأرض. في الواقع: أداة ⁦curl⁩ ترسل من هذا الجنس نفسه: قِسْنا اليوم طلبها الحقيقي إلى ⁦example.com⁩ فبلغ 75 بايتًا في أربعة أسطر.",
        "duration": 11
      },
      {
        "id": "response",
        "title": "الرد",
        "narration": "الفكرة: الخادم يرد برسالة ثلاثية الأجزاء بالنظام النصي نفسه: سطر حالة يفتتحه رقم نسخة البروتوكول ثم الرمز، فترويسات تصف الرد، فالجسم: على المسرح سطر ⁦HTTP/1.1 200 OK⁩ وترويسة ⁦Content-Type⁩ تقول ⁦text/html⁩ ثم صفحة الطقس تتدفق إلى المتصفح. مثال بالأرقام: ردٌّ حقيقي قِسْناه اليوم بـ⁦curl⁩ من ⁦example.com⁩: سطر الحالة 17 بايتًا، ثم 12 ترويسة في كتلة من 344 بايتًا، ثم جسم الصفحة 577 بايتًا — والرمز 200 ختم النجاح الذي يقرؤه المتصفح قبل أي بايت من الجسم. خطأ شائع: أن رمز الحالة يخترعه المتصفح أو يلصقه على الرد لاحقًا — لا؛ الخادم هو من يكتبه أول سطر في ردّه، والمتصفح مستقبِل يقرؤه فقط. في الواقع: ترويسة ⁦Content-Type⁩ دليل تفسير الجسم: ⁦text/html⁩ صفحة تُعرض، و⁦image/png⁩ صورة تُرسم، ومن يخطئ فيها يولّد صفحات مشوهة أو ملفات تُنزَّل حيث يُنتظر عرضها.",
        "duration": 10
      },
      {
        "id": "methods",
        "title": "أفعال الطلب",
        "narration": "الفكرة: الطريقة فعل يحدد غاية الطلب على المورد نفسه، والخادم يترجم كل فعل إلى تصرف مختلف تمامًا: على المسرح أربع بطاقات — ⁦GET⁩ يجلب ولا يغيّر شيئًا، و⁦POST⁩ يرسل بيانات جديدة فيُنشئ، و⁦PUT⁩ يستبدل المورد كله، و⁦DELETE⁩ يحذفه. مثال بالأرقام: أرسلنا اليوم ⁦POST⁩ حقيقيًا إلى ⁦example.com⁩ صفحةٍ للقراءة فقط فرَدّت 405 أي الفعل غير مسموح، ومع الرد ترويسة ⁦Allow⁩ تقول ⁦GET, HEAD⁩: الأفعال الوحيدة التي يقبلها هذا الخادم؛ والأفعال الأربعة معرَّفة في وثيقة ⁦RFC 9110⁩ الصادرة عام 2022. خطأ شائع: أن الفروق بين الأفعال شكلية تخاطب بها الواجهات — لا؛ الفعل عهد يفرضه الخادم: ردَّ بـ405 لأن الفعل منتهك، وقد يرد على ⁦GET⁩ بالصفحة وعلى ⁦DELETE⁩ بالمورد نفسه محذوفًا. في الواقع: قبل أن يرسل موقعٌ خارجي فعلًا يغيّر شيئًا من موقعكم، يستطلع المتصفح أولًا بطريقة ⁦OPTIONS⁩ فيما يسمى ⁦preflight⁩، وإن لم يجز الخادم لم ينطلق الفعل الأصلي أبدًا.",
        "duration": 11
      },
      {
        "id": "codes",
        "title": "أختام الحالة",
        "narration": "الفكرة: رمز الحالة ختم من ثلاث خانات يلخص مصير الطلب قبل أن تقرؤوا بايتًا من الجسم، وأول خانة تفتح العائلة: على المسرح أربعة أختام — 200 نجاح، و301 انتقال دائم، و404 عنوان بلا مورد، و500 تعثر في الخادم نفسه. مثال بالأرقام: ثلاثة رموز قِسْناها اليوم حية بـ⁦curl⁩: ⁦example.com⁩ ردّت 200، ومسارٌ غير موجود فيها ردّ 404، و⁦wikipedia.org⁩ على ⁦HTTP⁩ المجرّد ردّت 301 نحو النسخة المشفَّرة؛ والقاعدة: 2xx نجاح، و3xx إعادة توجيه، و4xx خطأ من طرفكم، و5xx خطأ من الخادم. خطأ شائع: أن 404 عطلٌ في اتصالكم أو في الشبكة — لا؛ الخادم سليم ووصل ردّه سليمًا، غير أنه لا يملك المورد المطلوب، والفرق بين خطأ الطريق وخطأ الطرفين جوهري في التشخيص. في الواقع: 301 عهدٌ بالانتقال الدائم تتذكره المتصفحات فتحدّث روابطها داخليًا، أما 302 فانتقال مؤقت يُسأل عنه من جديد في كل مرة.",
        "duration": 12
      },
      {
        "id": "https",
        "title": "الظرف المختوم",
        "narration": "الفكرة: في ⁦HTTPS⁩ يسافر الحوار نفسه داخل نفق ⁦TLS⁩ يلفّ كل بايت قبل مغادرته ولا يُفتح إلا عند الطرف الآخر: على المسرح الطلب الذي رأيتموه نصًّا يعبر ثم يصير كل ما بين الطرفين بايتات مبهمة، والقفل يظهر في شريط المتصفح. مثال بالأرقام: الرحلة تجرى الآن عبر المنفذ 443 المحجوز لـ⁦HTTPS⁩ بدل 80 المحجوز لـ⁦HTTP⁩ لدى ⁦IANA⁩، والمحتوى ذاته — الطلب 88 بايتًا الذي صغناه في الخطوة الأولى — يعبر سلسلة مبهمة لا يفكّها وسيط. خطأ شائع: أن التشفير يخفي كل شيء حتى أنكم تزورون الموقع — لا؛ النفق يخفي المسار والمحتوى، أما أنكم تتحدثون مع وجهٍ بعينه فقد يظهره اسم النطاق في بداية المصافحة كما رأيتم في درس ⁦TLS⁩. في الواقع: الخوادم تفرض النفق: افتحنا اليوم ⁦wikipedia.org⁩ بـ⁦HTTP⁩ المجرّد فردّت 301 نحو النسخة المشفَّرة. سؤال سريع: كم ردًّا يعبر السلك قبل أن تظهر الصفحة حين تفتحون عنوان ⁦HTTP⁩ يفرض خادمه التشفير؟ أ) 1 ب) 2 ج) 3. الجواب: ج — قِسْنا سلسلة ⁦wikipedia.org⁩ اليوم بـ⁦curl⁩: 301 ثم 301 ثم 200، ثلاثة ردود قبل الصفحة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "request",
        "title": "The request",
        "narration": "The idea: the browser composes the request as a plain-text message whose lines follow a fixed system: the first line carries the method, then the path, then the protocol version, and headers below describe the sender: on stage the first line reads GET /weather, then Host, User-Agent and Accept headers, and the message departs across the network toward the server. Worked example: this exact request is a text block of 88 bytes, no more: 23 bytes for the first line with its line ending, and 65 bytes for the three headers and the blank line — the whole opening dialogue with the web is a short sentence you can read yourselves. Common mistake: that the request is some opaque object only the browser understands — no; it is literally exposed text, which is exactly why its steps take the same shape at every server on Earth. In real life: the curl tool sends requests of this very kind: we measured its real request to example.com today and it came to 75 bytes in four lines.",
        "duration": 11
      },
      {
        "id": "response",
        "title": "The response",
        "narration": "The idea: the server answers with a three-part message in the same plain-text system: a status line opened by the protocol version then the code, then headers describing the reply, then the body: on stage the line HTTP/1.1 200 OK and a Content-Type header saying text/html, then the weather page streams to the browser. Worked example: a real reply we measured today with curl from example.com: a 17-byte status line, then 12 headers in a 344-byte block, then the 577-byte body of the page — and code 200 is the success stamp the browser reads before any body byte. Common mistake: that the status code is invented by the browser or stamped on afterwards — no; the server writes it as the first line of its reply and the browser only reads it. In real life: the Content-Type header is the body's interpretation guide: text/html is a page to render, image/png a picture to draw, and getting it wrong has built distorted pages or files that download where they should display.",
        "duration": 10
      },
      {
        "id": "methods",
        "title": "The request verbs",
        "narration": "The idea: the method is a verb defining the request's goal on the same resource, and the server translates each verb into a completely different action: on stage four cards — GET fetches and changes nothing, POST sends new data and creates, PUT replaces the whole resource, DELETE removes it. Worked example: today we sent a real POST to example.com, a read-only page, and it answered 405 — the method is not allowed — with an Allow header saying GET, HEAD: the only verbs this server accepts; the four verbs are defined in RFC 9110, published in 2022. Common mistake: that the differences between methods are cosmetic phrasing for the interfaces — no; the verb is a pledge the server enforces: it answered 405 because the verb was violated, and it may answer GET with the page and DELETE with the very same resource deleted. In real life: before an outside site sends a verb that changes something on yours, the browser first probes with an OPTIONS request in what is called preflight, and if the server does not permit it the original verb never fires.",
        "duration": 11
      },
      {
        "id": "codes",
        "title": "The status stamps",
        "narration": "The idea: the status code is a three-digit stamp summarizing the request's fate before you read a single body byte, and its first digit opens the family: on stage four stamps — 200 success, 301 permanent move, 404 an address with no resource, 500 the server itself stumbled. Worked example: three codes we measured live today with curl: example.com answered 200, a missing path in it answered 404, and wikipedia.org over plain HTTP answered 301 toward the encrypted version; the rule: 2xx success, 3xx redirection, 4xx your side's error, 5xx the server's. Common mistake: that 404 is a fault in your connection or the network — no; the server is healthy and its reply arrived intact, it simply owns no such resource, and telling a path error from a party error is the heart of diagnosis. In real life: 301 pledges a permanent move and browsers remember it, updating their links internally, while 302 is a temporary hop that gets asked again every time.",
        "duration": 12
      },
      {
        "id": "https",
        "title": "The sealed envelope",
        "narration": "The idea: in HTTPS the same dialogue travels inside a TLS tunnel that wraps every byte before departure and opens it only at the other end: on stage the request you saw as text crosses, everything between the two ends becomes scrambled bytes, and the padlock appears in the browser bar. Worked example: the journey now runs over port 443, reserved for HTTPS, instead of 80, reserved for HTTP at IANA, and the very content — the 88-byte request we composed in the first step — crosses as a scramble no intermediary can open. Common mistake: that encryption hides everything, even that you are visiting the site — no; the tunnel hides the path and the content, while which exact destination you are talking to may surface as the domain name at the start of the handshake, as you saw in the TLS lesson. In real life: servers now enforce the tunnel: today we opened wikipedia.org over plain HTTP and it answered 301 toward the encrypted version. Quick check: how many responses cross the wire before the page appears when you open an HTTP address whose server enforces encryption? A) 1 B) 2 C) 3. Answer: C — we measured the wikipedia.org chain today with curl: 301, then 301, then 200 — three responses before the page.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "طلبات وردود تتناوب بين متصفح وخادم، ورموز حالة تومض فوق الشبكة، ثم يلتف نفق TLS فيصبح ما بين الطرفين مبهمًا ويظهر القفل.",
    "en": "Requests and responses alternate between browser and server with status codes blinking overhead, then a TLS tunnel wraps the path, its middle turns scrambled, and the padlock appears."
  },
  "motionIdeas": [
    {
      "id": "tunnel-scramble",
      "ar": "الحمولة تعبر النفق بايتاتٍ مبهمة وتخرج مقروءةً عند الطرفين",
      "en": "the payload crosses the tunnel as scrambled bytes and reads plain at both ends",
      "steps": []
    },
    {
      "id": "lock-window",
      "ar": "يظهر القفل طوال نافذة الاتصال المشفّر ويختفي مع نهايتها",
      "en": "the padlock holds through the encrypted window and goes with its end",
      "steps": []
    }
  ]
};
