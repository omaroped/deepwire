/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept ports — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const ports: BilingualConcept = {
  "meta": {
    "id": "ports",
    "module": "networking",
    "phase": 1,
    "order": 3,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "المنافذ",
    "tagline": "أبواب الخدمات في جهازكم",
    "overview": [
      "عنوان الـIP يعرِّف جهازكم للشبكة، لكن الجهاز الواحد ليس بابًا واحدًا. ففي اللحظة نفسها قد يعمل فيه متصفح يفتح صفحة، ومكالمة مرئية جارية، ولعبة تتصل بخادمها. كيف تعرف الشبكة أي حزمة وصلت لأي برنامج؟ الجواب هو المنفذ (Port): رقم يُضاف إلى عنوان الـIP ليحدد الخدمة أو المحادثة المعنية داخل الجهاز. المنفذ رقم من 0 إلى 65535 لأنه يُخزَّن في 16 بتًا، وهو ما يتيح لجهاز واحد إجراء آلاف المحادثات المتوازية دون أن تختلط حزمة بأختها.",
      "تنتظم المنافذ في ثلاث مجموعات متتابعة: المنافذ المعروفة (Well-Known Ports) من 0 إلى 1023 محجوزة للخدمات الأساسية، فخادم الويب يستمع دائمًا تقريبًا على المنفذ 80 لصفحات HTTP والمنفذ 443 للنسخة المشفّرة HTTPS، ويستقر DNS على المنفذ 53 و SSH على المنفذ 22. تليها المنافذ المسجلة (Registered Ports) من 1024 إلى 49151 للبرمجيات والتطبيقات المعروفة، ثم المنافذ الديناميكية أو المؤقتة (Ephemeral Ports) من 49152 إلى 65535 التي يفتحها نظام التشغيل تلقائيًا للعميل عند بدء كل محادثة جديدة. وبهذا يحمل كل اتصال طرفين محددين بدقة: عنوان العميل ومنفذه المؤقت، وعنوان الخادم ومنفذه المعروف، ويُسمى هذا الزوج مقبسًا (Socket).",
      "المنافذ هي ما يجعل جهازكم كالمدينة الصغيرة: يستقبل نظام التشغيل الحزم الواردة ويوزعها على البرامج وفق أرقام منافذها، فلا تصل رسالة مكالمتكم إلى المتصفح أبدًا، ولا تختلط بيانات اللعبة بالبريد الإلكتروني. وهي كذلك لغة المهندسين في مسائل الحماية: جدار الحماية (Firewall) يسمح بمنافذ محددة ويحجب ما سواها، وفتح منفذ على خادم معناه إعلان خدمة أمام العالم كله. وحين يستهدف مهاجم أجهزتكم فإنه يبدأ بمسح المنافذ (Port Scanning) بحثًا عن باب موارب — ولهذا توصى كل الأنظمة بإغلاق ما لا حاجة إليه من المنافذ."
    ],
    "analogy": {
      "title": "العمارة ذات الأرقام",
      "text": "تخيَّلوا عمارة سكنية شاهقة: عنوان الـIP هو عنوان البناية أمام الشارع، لكن سكانها عشرات. رقم المنفذ هو رقم الشقة: يصل ساعي البريد أولًا إلى البناية الصحيحة، ثم يصعد إلى الشقة المحددة فيسلِّم الرسالة لصاحبها وحده. عامل الاستقبال — أي نظام التشغيل — يحمل سجلًّا بأرقام الشقق وسكانها، فيوزع البريد الوارد دون أن يخطئ الباب. وكلما ازدحمت العمارة ازدادت أرقام الشقق المطلوبة، تمامًا كما تزداد منافذكم المفتوحة كلما فتحتم تطبيقات أكثر."
    },
    "keyTerms": [
      {
        "term": "Port",
        "ar": "منفذ",
        "definition": "رقم من 0 إلى 65535 يحدد الخدمة أو المحادثة المعنية داخل الجهاز."
      },
      {
        "term": "Well-Known Ports",
        "ar": "المنافذ المعروفة",
        "definition": "المدى من 0 إلى 1023 المحجوز للخدمات الأساسية مثل HTTP و HTTPS و DNS."
      },
      {
        "term": "Socket",
        "ar": "المقبس",
        "definition": "زوج من عنوان IP ورقم منفذ يحدد طرفًا واحدًا في محادثة شبكية."
      },
      {
        "term": "Ephemeral Ports",
        "ar": "المنافذ المؤقتة",
        "definition": "منافذ يفتحها نظام التشغيل تلقائيًا في المدى 49152–65535 لكل محادثة عميل جديدة."
      },
      {
        "term": "Port Scanning",
        "ar": "مسح المنافذ",
        "definition": "فحص جهاز بحثًا عن منافذه المفتوحة، وهو الخطوة الأولى في أي هجوم أو تدقيق أمني."
      }
    ],
    "realWorld": [
      "أكثر من 95% من صفحات الويب التي يزورها مستخدمو Chrome حول العالم تُحمَّل اليوم عبر المنفذ 443 المشفّر، بعدما كان تصفح الإنترنت قبل عقد يمر غالبًا عبر المنفذ 80 المكشوف.",
      "المنفذ 22 محجوز لبروتوكول SSH منذ طلب مؤلفه تاتو يلونن تخصيصه عام 1995، وما زال البوابة الأولى التي يدخل منها المهندسون إلى إدارة الخوادم عن بُعد.",
      "محرك البحث Shodan يفحص الإنترنت على مدار الساعة مفهرسًا ملايين الأجهزة ذات المنافذ المفتوحة، حتى لُقِّب بمحرك بحث الأشياء المنسية المتصلة بالشبكة."
    ]
  },
  "en": {
    "title": "Ports",
    "tagline": "The doors to your device's services",
    "overview": [
      "An IP address identifies your device to the network — but a device is not a single door. At any moment your machine may be running a browser loading a page, a live video call, and a game talking to its server, all at once. How does the network know which packet belongs to which program? The answer is the Port: a number added to the IP address that pinpoints the specific service or conversation inside the device. A port ranges from 0 to 65535 because it is stored in 16 bits, which is what lets one machine hold thousands of parallel conversations without a single packet going astray.",
      "Ports fall into three consecutive groups: the Well-Known Ports from 0 to 1023 are reserved for core services — web servers listen on port 80 for HTTP and port 443 for encrypted HTTPS, while DNS sits on port 53 and SSH on port 22. Next come the Registered Ports from 1024 to 49151 for well-known software and applications, and finally the Ephemeral Ports from 49152 to 65535, which the operating system opens automatically for a client each time a new conversation starts. Every connection therefore carries two precisely identified endpoints: the client's address and temporary port, and the server's address and well-known port — a pairing called a Socket.",
      "Ports are what turn your device into a small city: the operating system receives incoming packets and hands each one to its program by port number, so your call's traffic never lands in the browser and game data never mixes with email. Ports are also the vocabulary engineers use for protection: a Firewall admits specific ports and blocks the rest, and opening a port on a server amounts to announcing a service to the whole world. When attackers target your devices they start with Port Scanning, hunting for a door left ajar — which is why every system is advised to close the ports it doesn't need."
    ],
    "analogy": {
      "title": "The apartment building",
      "text": "Picture a tall residential building: the IP address is the building's street address, but dozens live inside it. The port number is the apartment number: the mail carrier first reaches the right building, then climbs to the specified apartment and delivers the letter to its resident alone. The receptionist — your operating system — keeps a registry of apartment numbers and their occupants, distributing the incoming mail without ever knocking on the wrong door. And the busier the building gets, the more apartment numbers come into play — exactly like your open ports multiplying as you launch more apps."
    },
    "keyTerms": [
      {
        "term": "Port",
        "ar": "Port",
        "definition": "A number from 0 to 65535 identifying the specific service or conversation inside a device."
      },
      {
        "term": "Well-Known Ports",
        "ar": "Well-known ports",
        "definition": "The 0–1023 range reserved for core services like HTTP, HTTPS and DNS."
      },
      {
        "term": "Socket",
        "ar": "Socket",
        "definition": "The pair of an IP address and a port number naming one side of a network conversation."
      },
      {
        "term": "Ephemeral Ports",
        "ar": "Ephemeral ports",
        "definition": "Ports the OS opens automatically in 49152–65535 for each new client conversation."
      },
      {
        "term": "Port Scanning",
        "ar": "Port scanning",
        "definition": "Probing a device for open ports — the first step of any attack or security audit."
      }
    ],
    "realWorld": [
      "Over 95% of the web pages Chrome users load worldwide now travel over encrypted port 443, whereas a decade ago most browsing crossed the open port 80.",
      "Port 22 has been reserved for SSH since its author Tatu Ylönen requested the assignment in 1995, and it remains the first gateway engineers use to administer servers remotely.",
      "The search engine Shodan scans the internet around the clock, indexing millions of devices with open ports — earning it the nickname \"the search engine for forgotten connected things\"."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "why",
        "title": "جهاز واحد وخدمات كثيرة",
        "narration": "أمامكم حاسوب واحد متصل بالشبكة، لكن ثلاثة برامج تعمل فيه الآن: متصفح ومكالمة مرئية ولعبة. عنوان الـIP واحد للجميع — لاحظوا الحزم الثلاث تتوافد على الجهاز نفسه، وكل واحدة موجهة إلى برنامج مختلف.",
        "duration": 10
      },
      {
        "id": "number",
        "title": "رقم من 16 بتًا",
        "narration": "المقياس يظهر الآن: المنفذ رقم من 0 إلى 65535 لأنه يُخزَّن في 16 بتًا. راقبوا عدّاد الأرقام يصعد حتى قمة المدى — أكثر من 65 ألف باب محتمل في جهازكم الواحد.",
        "duration": 10
      },
      {
        "id": "wellknown",
        "title": "الأبواب المعروفة",
        "narration": "تتوهج الآن الأبواب الشهيرة في المدى 0–1023: الباب 80 لصفحات الويب، والباب 443 للنسخة المشفّرة HTTPS، والباب 53 لاستعلامات DNS، والباب 22 لجلسات SSH. هذه أرقام ثابتة يحفظها كل مهندس شبكات عن ظهر قلب.",
        "duration": 12
      },
      {
        "id": "socket",
        "title": "المقبس الكامل",
        "narration": "المحادثة مرسومة الآن كاملة: العميل على اليمين بعنوانه ومنفذه المؤقت 51234، والخادم على اليسار بعنوانه ومنفذه 443. كل زوج يكوّن مقبسًا (Socket) — هذان هما عنوانا الرسالة الحقيقيان.",
        "duration": 12
      },
      {
        "id": "dispatch",
        "title": "التوزيع عند الوصول",
        "narration": "الحزمة العائدة تصل الآن إلى المنفذ 51234، فينظر نظام التشغيل في سجل المنافذ ويسلّمها للمتصفح وحده. جرِّبوا تغيير رقم المنفذ الوارد: ستذهب الحزمة إلى برنامج آخر — الباب هو الذي يحدد المستلم دائمًا.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "why",
        "title": "One device, many services",
        "narration": "Here is a single computer connected to the network, yet three programs run on it right now: a browser, a video call, and a game. The IP address is one and the same for all — watch three packets arrive at the same device, each addressed to a different program.",
        "duration": 10
      },
      {
        "id": "number",
        "title": "A 16-bit number",
        "narration": "The scale appears now: a port is a number from 0 to 65535 because it is stored in 16 bits. Watch the counter climb to the top of the range — more than 65 thousand possible doors inside your single device.",
        "duration": 10
      },
      {
        "id": "wellknown",
        "title": "The well-known doors",
        "narration": "The famous doors in the 0–1023 range light up: port 80 for web pages, port 443 for encrypted HTTPS, port 53 for DNS queries, and port 22 for SSH sessions. These fixed numbers are memorized by every network engineer.",
        "duration": 12
      },
      {
        "id": "socket",
        "title": "The full socket",
        "narration": "The conversation is drawn in full: the client on the right with its address and temporary port 51234, the server on the left with its address and port 443. Each pair forms a Socket — these two are the message's true addresses.",
        "duration": 12
      },
      {
        "id": "dispatch",
        "title": "Dispatch on arrival",
        "narration": "The returning packet now arrives at port 51234; the operating system checks its port registry and hands it to the browser alone. Try changing the incoming port number: the packet will go to a different program — the door always decides the recipient.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "صف من الأبواب المرقّمة من 0 إلى 65535، وحزم ملوّنة تتهادى نحو الباب الصحيح فيتفتح ويتوهج، بينما ترتد الحزم الشاردة عن الأبواب المغلقة.",
    "en": "A row of numbered doors from 0 to 65535; colored packets drift toward the right door, which opens and glows, while stray packets bounce off the closed ones."
  }
};
