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
        "narration": "المتصفح على اليسار يكوّن الآن رسالة الطلب: السطر الأول يقول GET /weather — الطريقة ثم المسار — وتحته ترويسات تصف المتصفح واللغة المفضلة. الرسالة تتحرك الآن نحو الخادم عبر الشبكة.",
        "duration": 11
      },
      {
        "id": "response",
        "title": "الرد",
        "narration": "الخادم استلم الطلب ويرد الآن: رمز الحالة 200 يعني النجاح، وترويسة نوع المحتوى تقول text/html، ثم يبدأ الجسم — صفحة الطقس نفسها — بالتدفق إلى المتصفح.",
        "duration": 10
      },
      {
        "id": "methods",
        "title": "أفعال الطلب",
        "narration": "أربع طرق تظهر أمامكم على النافذة: GET يجلب، وPOST يرسل بيانات جديدة، وPUT يحدّث، وDELETE يحذف. لاحظوا كيف يترجم الخادم كل فعل إلى تصرف مختلف تمامًا على المورد نفسه.",
        "duration": 11
      },
      {
        "id": "codes",
        "title": "أختام الحالة",
        "narration": "أربعة أختام تلخص أي حوار مع الخادم: 200 نجاح، و301 تحويل دائم، و404 لا وجود للعنوان، و500 تعثر في الخادم نفسه. تذكّروا التقسيم: 2xx نجاح، و3xx إعادة توجيه، و4xx خطأ من طرفكم، و5xx خطأ من الخادم.",
        "duration": 12
      },
      {
        "id": "https",
        "title": "الظرف المختوم",
        "narration": "الآن نسخة الطلب نفسها تسافر داخل نفق TLS: انظروا إلى الطريق — كل ما بين الطرفين صار بايتات مبهمة، والقفل أخيرًا يظهر في شريط المتصفح. هذا هو HTTPS: الحوار ذاته، لكن لا وسيط يقرأه.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "request",
        "title": "The request",
        "narration": "The browser on the left is composing the request message: the first line reads GET /weather — the method, then the path — with headers below describing the browser and preferred language. The message is now moving toward the server across the network.",
        "duration": 11
      },
      {
        "id": "response",
        "title": "The response",
        "narration": "The server has received the request and answers now: status code 200 means success, the content-type header says text/html, and then the body — the weather page itself — begins streaming to the browser.",
        "duration": 10
      },
      {
        "id": "methods",
        "title": "The request verbs",
        "narration": "Four methods appear on the service window: GET fetches, POST submits new data, PUT updates, and DELETE removes. Watch how the server translates each verb into a completely different action on the same resource.",
        "duration": 11
      },
      {
        "id": "codes",
        "title": "The status stamps",
        "narration": "Four stamps summarize any dialogue with the server: 200 success, 301 permanent redirect, 404 address not found, and 500 the server itself stumbled. Remember the split: 2xx success, 3xx redirection, 4xx your side's error, 5xx the server's.",
        "duration": 12
      },
      {
        "id": "https",
        "title": "The sealed envelope",
        "narration": "Now the very same request travels inside a TLS tunnel: look at the path — everything between the two ends has become scrambled bytes, and the padlock finally appears in the browser bar. This is HTTPS: the same dialogue, but no intermediary can read it.",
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
