/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dhcp — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const dhcp: BilingualConcept = {
  "meta": {
    "id": "dhcp",
    "module": "networking",
    "phase": 2,
    "order": 2,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "التهيئة الآلية للعناوين DHCP",
    "tagline": "من يمنح جهازكم عنوانه عند الاتصال؟",
    "overview": [
      "حين ينضم هاتفكم إلى شبكة Wi-Fi جديدة، لا تسألون أنفسكم عن العنوان ولا القناع ولا البوابة؛ فجهازكم يتلقى ذلك كله خلال أجزاء من الثانية من خادم التهيئة الآلية للعناوين (DHCP) النائم في موجِّهكم. قبل هذا البروتوكول كان على مدير الشبكة أن يكتب العنوان بيده لكل جهاز مع سجلٍّ يحفظ من أخذ ماذا — مهمة مرهقة في منزل، فكيف بجامعة فيها عشرات آلاف الأجهزة؟ DHCP يحوّل انضمام أي جهاز إلى شبكة إلى صفقة من أربع رسائل، ثم ينساه تمامًا.",
      "تسير الصفقة برقصة مشهورة اسمها DORA: يبدأ الجهاز الوافد برسالة اكتشاف (Discover) تُبث في الهواء إلى الجميع، لأنه لا يعرف عنوان الخادم بعد — بل ليس له عنوان أصلًا. يجيبه الخادم بعرض (Offer): «عندي 192.168.1.50 متاح لك، مع القناع والبوابة وعناوين DNS، لمدة إيجار محددة». فيرد الجهاز بطلب (Request) يعلن قبوله العرض المعروض، ويختم الخادم الصفقة بإقرار (ACK) يثبت الحجز، وتبدأ عدّادة الإيجار (Lease) بالعد التنازلي.",
      "الإيجار هو قلب الحكمة: العنوان ليس ملكية دائمة بل غرفة مفروشة تُستأجر مدةً معلومة؛ فإن بقيتم في الشبكة جدَّد لكم الخادم المدة نفسها بهدوء عند منتصف الإيجار، وإن غادرتم عاد العنوان إلى المجموعة ليُعرض على ضيف آخر دون أن تتراكم العناوين المهجورة. وإن لم يجد الجهاز خادمًا يجيبه، عيَّن لنفسه عنوانًا ذاتيًا من مدى 169.254.x.x — لافتة يعرفها فنيو الدعم جيدًا وتعني غالبًا أن الاتصال بخادم DHCP منقطع. هذا النظام الصامت يعمل اليوم في كل مطار ومقهى ومنزل تقريبًا، وتجري في العالم ملايين هذه الرقصات في كل ثانية."
    ],
    "analogy": {
      "title": "استقبال الفندق",
      "text": "الجهاز الوافد إلى الشبكة ضيفٌ نزل للتو في فندق: ينادي في البهو «هل من غرفة؟» (Discover) لأنه لا يعرف حتى أين مكتب الاستقبال. يرد الموظف بعرض: «الغرفة 50 متاحة، والإقامة حتى ظهر الغد، وهذه خدمة الإفطار وعناوين توصلك بالمدينة» (Offer). يؤكد الضيف طلبه للغرفة 50 تحديدًا (Request)، فيسلّمه الموظف المفتاح ويختم بالتأكيد (Acknowledge). وحين يقترب موعد المغادرة يتصل الاستقبال بالغرفة: تجدّدون أم تغادرون؟ — هذا هو تجديد الإيجار، يجري في صمت تام بينما أنتم نائمون."
    },
    "keyTerms": [
      {
        "term": "DHCP",
        "ar": "التهيئة الآلية للعناوين",
        "definition": "البروتوكول الذي يمنح الجهاز الوافد عنوانه وإعداداته كاملة تلقائيًا عند الاتصال."
      },
      {
        "term": "DORA",
        "ar": "رقصة الاستئجار",
        "definition": "تسلسل رسائل DHCP الأربع: اكتشاف، فعرض، فطلب، فإقرار."
      },
      {
        "term": "Lease",
        "ar": "الإيجار",
        "definition": "المدة التي يملك فيها الجهاز عنوانه قبل أن يجدده أو يعيده إلى المجموعة."
      },
      {
        "term": "Broadcast",
        "ar": "البث العام",
        "definition": "رسالة توجه إلى كل أجهزة الشبكة المحلية حين لا يعرف المرسل عنوان مخاطبه بعد."
      },
      {
        "term": "Gateway",
        "ar": "البوابة",
        "definition": "عنوان الموجِّه الذي تعبر عنه الحزم إلى ما وراء الشبكة المحلية."
      },
      {
        "term": "APIPA",
        "ar": "العنوان الذاتي",
        "definition": "ما يعيِّنه الجهاز لنفسه من مدى 169.254.x.x حين لا يجد خادم DHCP يجيبه."
      }
    ],
    "realWorld": [
      "ما زال DHCP يحكمه المعيار RFC 2131 الصادر في مارس 1997 — بروتوكول يناهز ثلاثة عقود يشغّل اليوم كل شبكة تقريبًا تلمسونها.",
      "معظم الموجِّهات المنزلية تمنح أجهزتكم إيجارًا افتراضيًا مدته 24 ساعة، فيتجدد بهدوء بعد نحو 12 ساعة دون أن تشعروا بسؤال واحد.",
      "إذا رأيتم في إعدادات جهازكم عنوانًا يبدأ بـ 169.254 فهي اللافتة العالمية على فشل DHCP — يقرؤها فنيو الدعم فورًا قبل أي فحص آخر."
    ]
  },
  "en": {
    "title": "Dynamic Host Configuration Protocol (DHCP)",
    "tagline": "Who hands your device its address?",
    "overview": [
      "When your phone joins a new Wi-Fi network, you never ask yourself about the address, the mask or the gateway; your device receives all of it within a split second from a Dynamic Host Configuration Protocol (DHCP) server dozing inside your router. Before this protocol existed, a network administrator had to type each device's address by hand, keeping a ledger of who took what — exhausting in a home, unthinkable in a university with tens of thousands of devices. DHCP turns joining any network into a four-message transaction, then forgets you entirely.",
      "The transaction dances a famous rhythm called DORA: the arriving device starts with a Discover message broadcast to everyone in the air, because it doesn't know the server's address — indeed it has no address of its own yet. The server answers with an Offer: \"I have 192.168.1.50 available for you, with the mask, the gateway, DNS addresses, for a defined lease.\" The device replies with a Request announcing it accepts the offered address, and the server seals the deal with an Acknowledgment — the reservation is set and the Lease countdown begins.",
      "The lease is the heart of the wisdom: an address is not a permanent possession but a furnished room rented for a stated term; stay on the network and the server quietly renews the same term at the halfway mark, leave it and the address returns to the pool for the next guest — no abandoned addresses piling up. And if a device finds no server answering, it assigns itself a link-local address from 169.254.x.x — a sign support technicians read instantly, usually meaning the DHCP server is unreachable. This silent system runs today in nearly every airport, café and home, with millions of these dances completing each second."
    ],
    "analogy": {
      "title": "Hotel reception",
      "text": "A device arriving on the network is a guest who just walked into a hotel: it calls across the lobby, \"is there a room?\" (Discover), because it doesn't even know where reception is. The clerk replies with an offer: \"room 50 is free, checkout is noon tomorrow, and here are the breakfast hours and directions around the city\" (Offer). The guest confirms they want room 50 specifically (Request), the clerk hands over the key and seals it with the acknowledgment (Acknowledge). As checkout approaches, reception calls the room: renewing or leaving? — that is lease renewal, completed in total silence while you sleep."
    },
    "keyTerms": [
      {
        "term": "DHCP",
        "ar": "Dynamic Host Configuration Protocol",
        "definition": "The protocol granting an arriving device its address and full settings automatically upon connection."
      },
      {
        "term": "DORA",
        "ar": "DORA",
        "definition": "DHCP's four-message sequence: Discover, Offer, Request, Acknowledge."
      },
      {
        "term": "Lease",
        "ar": "Lease",
        "definition": "The period a device owns its address before renewing it or returning it to the pool."
      },
      {
        "term": "Broadcast",
        "ar": "Broadcast",
        "definition": "A message addressed to every device on the local network when the sender doesn't yet know its target."
      },
      {
        "term": "Gateway",
        "ar": "Gateway",
        "definition": "The router's address through which packets cross beyond the local network."
      },
      {
        "term": "APIPA",
        "ar": "Automatic private IP addressing",
        "definition": "The self-assigned 169.254.x.x address a device takes when no DHCP server answers it."
      }
    ],
    "realWorld": [
      "DHCP is still governed by RFC 2131, published in March 1997 — a protocol nearing three decades old that runs nearly every network you touch today.",
      "Most home routers grant devices a default 24-hour lease, which quietly renews after about 12 hours without your ever being asked a thing.",
      "If your device's settings ever show an address beginning with 169.254, that's the universal sign of DHCP failure — support technicians read it before running any other test."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "arrive",
        "title": "ضيف بلا عنوان",
        "narration": "الهاتف أمامكم اقترب للتو من شبكة Wi-Fi جديدة — ولا يملك شيئًا: لا عنوان IP، ولا قناعًا، ولا يعرف مكان الخادم. كيف يسأل من لا عنوان له؟ انظروا إلى بطاقة الهوية الفارغة بجانبه.",
        "duration": 10
      },
      {
        "id": "discover",
        "title": "Discover: نداء في البهو",
        "narration": "الرسالة الأولى تنطلق الآن مبثوثة إلى الجميع: اكتشاف (Discover) تجوب الشبكة كلها بحثًا عن خادم DHCP. لاحظوا خانة المصدر في رأسها — أصفار؛ فالجهاز لا يملك بعد شيئًا يُذكر.",
        "duration": 11
      },
      {
        "id": "offer",
        "title": "Offer: عرض الغرفة",
        "narration": "من عمق الشبكة يجيء الرد: عرض (Offer) يحمل باقة كاملة — العنوان 192.168.1.50، والقناع 255.255.255.0، والبوابة، وعنوانا خادمي DNS، ومدة إيجار 24 ساعة. تُعرض الباقة أمامكم الآن سطرًا سطرًا.",
        "duration": 12
      },
      {
        "id": "request",
        "title": "Request ثم ACK",
        "narration": "الهاتف يعلن قبوله: رسالة طلب (Request) تبث إلى الشبكة مؤكدة اختيار العرض المعروض. يرد الخادم بالإقرار (ACK) — التثبيت الأخضر يهبط على العنوان، والإيجار صار لكم رسميًا.",
        "duration": 12
      },
      {
        "id": "renew",
        "title": "الإيجار والتجديد",
        "narration": "عدّادة تظهر الآن فوق العنوان: 24 ساعة تنقص ببطء. عند منتصف المدة يبادر الجهاز بطلب التجديد بهدوء؛ ولو غادرتم الشبكة قبلها، عاد العنوان إلى المجموعة ليُعرض على ضيف آخر.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "arrive",
        "title": "A guest with no address",
        "narration": "The phone before you has just approached a new Wi-Fi network — and owns nothing: no IP address, no mask, no idea where the server is. How can the address-less even ask? Look at the empty identity card beside it.",
        "duration": 10
      },
      {
        "id": "discover",
        "title": "Discover: a call across the lobby",
        "narration": "The first message now launches, broadcast to everyone: a Discover sweeping the whole network in search of a DHCP server. Notice the source field in its header — all zeros; the device has nothing to declare yet.",
        "duration": 11
      },
      {
        "id": "offer",
        "title": "Offer: the room proposal",
        "narration": "From deep in the network the reply arrives: an Offer carrying a full bundle — address 192.168.1.50, mask 255.255.255.0, the gateway, two DNS server addresses, and a 24-hour lease. The bundle now unfolds before you line by line.",
        "duration": 12
      },
      {
        "id": "request",
        "title": "Request, then ACK",
        "narration": "The phone announces acceptance: a Request broadcasts across the network confirming the offered choice. The server answers with the Acknowledgment — the green stamp lands on the address, and the lease is officially yours.",
        "duration": 12
      },
      {
        "id": "renew",
        "title": "The lease and its renewal",
        "narration": "A counter now appears above the address: 24 hours draining slowly. At the halfway mark the device quietly initiates renewal; and if you left the network before then, the address would return to the pool for the next guest.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "نداء اكتشاف يموج في أرجاء الشبكة، وعرض ينبثق من الخادم، وتتبادل رسائل العميل والخادم حتى يستقر العنوان ويدور عدّاد الإيجار.",
    "en": "A discovery call ripples across the network, an offer springs from the server, and client and server exchange messages until the address settles and the lease dial turns."
  }
};
