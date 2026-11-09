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
        "narration": "الفكرة: الجهاز الذي ينضم إلى شبكة جديدة لا يملك شيئًا من إعداداتها، ولا يستطيع الكلام بالطريقة المعتادة لأن الكلام يحتاج عنوانًا: على المسرح هاتف قرب إشارة Wi-Fi، وبطاقة هوية بحواف متقطعة فيها ثلاثة أسطر: عنوان IP والقناع والخادم، وعلى كل سطر كلمة «فارغ». مثال بالأرقام: ثلاثة أسطر ولا قيمة في أيٍّ منها، أي 0 من 3 مملوءة — وفي نهاية الرحلة ستمتلئ الأسطر كلها. خطأ شائع: أن الهاتف يكمل بعنوانه القديم من الشبكة السابقة — لا؛ العنوان يخص الشبكة التي منحته، ولذلك يبدأ الجهاز في كل شبكة جديدة بطلب جديد. في الواقع: هذه الحال تتكرر كل مرة تنضمون فيها إلى شبكة، والذي يملأ الأسطر الثلاثة هو خادم DHCP.",
        "duration": 10
      },
      {
        "id": "discover",
        "title": "الاكتشاف: نداء في البهو",
        "narration": "الفكرة: الجهاز بلا عنوان، فيبثّ نداءه إلى الجميع بدل أن يخاطب خادمًا بعينه: على المسرح رسالة DISCOVER تنتشر من الهاتف نحو خادم DHCP، وتحتها ترويسة مكتوب فيها المصدر ⁦0.0.0.0⁩ والوجهة ⁦255.255.255.255⁩. مثال بالأرقام: المصدر ⁦0.0.0.0⁩ يعني «لا أملك عنوانًا بعد»، والوجهة ⁦255.255.255.255⁩ تعني «كل من على هذه الشبكة»، وهذه الرسالة الأولى من أربع رسائل في الصفقة. خطأ شائع: أن ⁦0.0.0.0⁩ عنوان جهاز حقيقي أو أن البث يصل إلى الإنترنت — لا؛ الصفر علامة مؤقتة معناها «بلا عنوان»، والبث لا يتجاوز الشبكة المحلية لأن الموجِّه لا يمرره. في الواقع: الرسالة تسافر داخل UDP من المنفذ ⁦68⁩ عند الجهاز إلى المنفذ ⁦67⁩ عند الخادم.",
        "duration": 11
      },
      {
        "id": "offer",
        "title": "العرض: غرفة متاحة",
        "narration": "الفكرة: الخادم لا يعطي عنوانًا مجردًا بل باقة إعدادات كاملة يحتاجها الجهاز ليعمل فورًا: على المسرح بطاقة العرض OFFER تُكتب سطرًا سطرًا: العنوان ⁦192.168.1.50⁩، والقناع ⁦255.255.255.0⁩، والبوابة ⁦192.168.1.1⁩، وخادما DNS هما ⁦8.8.8.8⁩ و⁦1.1.1.1⁩، ومدة الإيجار 24 ساعة. مثال بالأرقام: القناع ⁦255.255.255.0⁩ يعني أن أول ثلاثة أرقام ⁦192.168.1⁩ تحدد الشبكة، والرقم الأخير يحدد الجهاز، فالعنوان ⁦.50⁩ هو الجهاز رقم 50 والبوابة ⁦.1⁩ جهاز آخر في الشبكة نفسها. خطأ شائع: أن العرض يعني أن العنوان صار لكم — لا؛ هو عرض فقط، ولا يصبح العنوان لكم حتى تقبلوه بطلب ويؤكد الخادم. في الواقع: في البيوت يكون خادم DHCP غالبًا داخل الموجِّه نفسه، وعنوان الموجِّه هو البوابة ⁦192.168.1.1⁩، و⁦8.8.8.8⁩ هو خادم DNS العام من Google.",
        "duration": 12
      },
      {
        "id": "request",
        "title": "الطلب ثم الإقرار",
        "narration": "الفكرة: بعد العرض يعلن الجهاز قبوله، ثم يثبّت الخادم الحجز بإقرار: على المسرح خطّان بينهما زمن: REQUEST بنفسجي من الهاتف إلى الخادم، ثم ACK أخضر يغادر الخادم لحظة وصول الطلب، وينتهي المشهد بختم أخضر مكتوب عليه «الإيجار رسمي» بجانب ⁦192.168.1.50⁩. مثال بالأرقام: رسائل الصفقة الأربع بالترتيب: DISCOVER ثم OFFER ثم REQUEST ثم ACK، وهذه الخطوة هي الرسالتان 3 و4، والأخيرة هي التي تجعل ⁦192.168.1.50⁩ لكم فعلًا. على السلك يحمل ⁦REQUEST⁩ العنوان المطلوب ⁦192.168.1.50⁩ ومعرّف الخادم ⁦192.168.1.1⁩، ويحمل ⁦ACK⁩ الحقل ⁦yiaddr⁩ ‏⁦192.168.1.50⁩ ومعرّف الخادم نفسه ومدة إيجار ⁦86400⁩ ثانية (24 ساعة). خطأ شائع: أن الجهاز يستعمل العنوان فور رؤية العرض — لا؛ لا يستعمله إلا بعد وصول ACK، وإلا قد يعرض خادم آخر عنوانًا مختلفًا فيقع تضارب. في الواقع: الطلب يُبث إلى الجميع حتى تعلم الخوادم الأخرى التي قدّمت عروضًا أن عرضها لم يُقبل فتعيد عناوينها إلى مجموعتها.",
        "duration": 12
      },
      {
        "id": "renew",
        "title": "الإيجار والتجديد",
        "narration": "الفكرة: العنوان مؤجَّر لا مملوك، والجهاز يجدد الإيجار بنفسه قبل أن ينتهي: على المسرح شريط يمتد من 0 إلى 24 ساعة وهو ينقص ببطء حتى علامة T1 عند المنتصف، وعندها يظهر طلب تجديد هادئ إلى الخادم، وبجانبه مجموعة العناوين التي يعود إليها العنوان لو غادرتم مبكرًا. مثال بالأرقام: الإيجار 24 ساعة، فعلامة T1 عند الساعة 12 — أي بعد 12 ساعة يُطلب التجديد، وتبقى 12 ساعة أخرى قبل أن ينتهي الإيجار لو لم يردّ الخادم. خطأ شائع: أن الجهاز ينتظر حتى ينتهي الإيجار ثم يطلب عنوانًا جديدًا فينقطع الاتصال لحظة — لا؛ يجدد في منتصف المدة ويبقى متصلًا. في الواقع: إن لم يردّ الخادم عند T1 يعيد الجهاز المحاولة ببث عند T2، وهو 87.5% من المدة، أي عند الساعة 21 من 24. سؤال سريع: إيجار مدته 24 ساعة، متى يبدأ الجهاز عادةً بطلب التجديد؟ أ) عند الساعة 12 ب) عند الساعة 24 ج) بعد انتهاء الإيجار. الجواب: أ — علامة T1 في منتصف المدة، أي بعد 12 ساعة من بدء الإيجار.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "arrive",
        "title": "A guest with no address",
        "narration": "The idea: a device joining a new network owns none of its settings, and it cannot speak the usual way because speaking needs an address: on stage a phone near a Wi-Fi signal, and an identity card with dashed edges holding three lines: IP address, mask and server, each marked empty. Worked example: three lines and no value in any of them, so 0 of 3 are filled — by the end of the journey all of them will be. Common mistake: that the phone carries on with its old address from the previous network — no; an address belongs to the network that granted it, so on every new network the device starts with a fresh request. In real life: this happens each time you join a network, and what fills the three lines is a DHCP server.",
        "duration": 10
      },
      {
        "id": "discover",
        "title": "Discover: a call across the lobby",
        "narration": "The idea: the device has no address, so it broadcasts its call to everyone instead of addressing one particular server: on stage a DISCOVER message spreads from the phone toward the DHCP server, and beneath it a header reading source 0.0.0.0 and destination 255.255.255.255. Worked example: source 0.0.0.0 means \"I have no address yet\", destination 255.255.255.255 means \"everyone on this network\", and this is the first of the four messages in the deal. Common mistake: that 0.0.0.0 is a real device address or that the broadcast reaches the internet — no; the zero is a temporary marker meaning \"no address\", and the broadcast does not leave the local network because the router does not pass it on. In real life: the message travels inside UDP from port 68 at the device to port 67 at the server.",
        "duration": 11
      },
      {
        "id": "offer",
        "title": "Offer: the room proposal",
        "narration": "The idea: the server does not hand out a bare address but a full bundle of settings the device needs to work at once: on stage the OFFER card writes itself line by line: address 192.168.1.50, mask 255.255.255.0, gateway 192.168.1.1, two DNS servers 8.8.8.8 and 1.1.1.1, and a 24-hour lease. Worked example: the mask 255.255.255.0 means the first three numbers 192.168.1 name the network and the last number names the device, so .50 is device number 50 and the gateway .1 is another device on the same network. Common mistake: that the offer means the address is already yours — no; it is only an offer, and the address is not yours until you accept it with a request and the server confirms. In real life: at home the DHCP server is often inside the router itself, and the router's address is the gateway 192.168.1.1, while 8.8.8.8 is Google's public DNS server.",
        "duration": 12
      },
      {
        "id": "request",
        "title": "Request, then ACK",
        "narration": "The idea: after the offer the device announces acceptance, and then the server pins the booking down with an acknowledgment: on stage two lines with time between them: a violet REQUEST from the phone to the server, then a green ACK that leaves the server the moment the request arrives, and the scene ends with a green stamp reading lease official beside 192.168.1.50. Worked example: the deal's four messages in order: DISCOVER, then OFFER, then REQUEST, then ACK; this step is messages 3 and 4, and the last one is what makes 192.168.1.50 truly yours. On the wire the REQUEST carries requested IP 192.168.1.50 and server ID 192.168.1.1, and the ACK carries yiaddr 192.168.1.50, the same server ID and a lease time of 86400 seconds (24 h). Common mistake: that the device uses the address the moment it sees the offer — no; it uses it only after the ACK arrives, otherwise another server might offer a different address and a clash would follow. In real life: the request is broadcast so that the other servers that made offers learn theirs was not accepted and return their addresses to their pools.",
        "duration": 12
      },
      {
        "id": "renew",
        "title": "The lease and its renewal",
        "narration": "The idea: the address is rented, not owned, and the device renews the lease itself before it runs out: on stage a bar spanning 0 to 24 hours drains slowly to the T1 mark at the midpoint, where a quiet renewal request goes to the server, and beside it the address pool the address returns to if you leave early. Worked example: the lease is 24 hours, so the T1 mark sits at hour 12 — renewal is requested after 12 hours, with another 12 hours left before the lease ends if the server does not answer. Common mistake: that the device waits until the lease ends and then asks for a new address, cutting the connection for a moment — no; it renews at the midpoint and stays connected. In real life: if the server does not answer at T1, the device retries by broadcast at T2, which is 87.5% of the lease, that is hour 21 of 24. Quick check: for a 24-hour lease, when does the device normally start asking for renewal? a) at hour 12 b) at hour 24 c) after the lease expires. Answer: a — the T1 mark is the midpoint, 12 hours after the lease began.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "نداء اكتشاف يموج في أرجاء الشبكة، وعرض ينبثق من الخادم، وتتبادل رسائل العميل والخادم حتى يستقر العنوان ويدور عدّاد الإيجار.",
    "en": "A discovery call ripples across the network, an offer springs from the server, and client and server exchange messages until the address settles and the lease dial turns."
  }
};
