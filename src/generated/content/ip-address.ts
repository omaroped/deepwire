/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept ip-address — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const ipAddress: BilingualConcept = {
  "meta": {
    "id": "ip-address",
    "module": "networking",
    "phase": 1,
    "order": 1,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "عنوان IP",
    "tagline": "هوية جهازك على الشبكة",
    "overview": [
      "تخيَّلوا مدينة ضخمة بلا لوحات عناوين إطلاقًا؛ لن يستطيع ساعي البريد إيصال أي رسالة مهما اجتهد. شبكات الحاسوب تعمل بالمبدأ نفسه: كل جهاز يتصل بالشبكة — حاسوبكم، هاتفكم، الطابعة، حتى الثلاجة الذكية — يحتاج عنوانًا فريدًا يُعرَّف به، وهذا العنوان هو عنوان الـIP (IP Address). حين تفتحون موقعًا في المتصفح، تُرسَل طلباتكم إلى خادم بعيد، ثم تُعاد الإجابة إليكم تحديدًا لأن لجهازكم عنوانًا معروفًا ومميزًا عن ملايين الأجهزة الأخرى.",
      "الإصدار الرابع من بروتوكول الإنترنت (IPv4) — وهو الأكثر استخدامًا حتى اليوم — يمثِّل العنوان كأربعة أرقام تفصل بينها نقاط، مثل 192.168.1.10، ويسمى كل رقم منها ثُمانية (Octet) لأنه يُخزَّن في ثمانية بتات. كل بت إما صفر أو واحد، مما يعني أن كل ثُمانية تأخذ قيمة من 0 إلى 255، وبذلك يمنحكم العنوان الكامل 32 بتًا أي ما يقارب 4.3 مليار احتمال. هذا الرقم بدا هائلًا في سبعينيات القرن الماضي، لكن انفجار الأجهزة المتصلة جعله اليوم ضيقًا، فجاء الإصدار السادس (IPv6) بعناوين من 128 بتًا تكفي نظريًا لكل حبة رمل على وجه الأرض.",
      "السر الحقيقي في عنوان الـIP أنه ليس رقمًا واحدًا بل جزءان مختلفان في المعنى: جزء الشبكة (Network Portion) الذي يحدد الشارع الذي تسكنون فيه، وجزء المضيف (Host Portion) الذي يحدد منزلكم داخل ذلك الشارع، والفاصل بينهما يُسمى قناع الشبكة (Subnet Mask). هذه القسمة هي أساس عمل الموجِّهات (Routers): فحين يصلها عنوان ما، تقرر بنظرة واحدة إلى جزء الشبكة هل الوجهة داخل شارعكم المحلي أم في طرفٍ من العالم، وتوجَّه الحزمة وفقًا لذلك."
    ],
    "analogy": {
      "title": "العنوان البريدي",
      "text": "قارنوا عنوان الـIP بالعنوان البريدي في بلدتكم: اسم الحي يقابل جزء الشبكة ويحدد المنطقة كاملة، ورقم المنزل يقابل جزء المضيف ويميز منزلكم عن جيرانكم. عامل التوزيع الذكي — أي الموجِّه — لا يحتاج حفظ كل منزل في المدينة؛ يكفيه قراءة اسم الحي ليعرف إلى أي مركز توزيع يسلم الرسالة، وهناك يكمل المنزل طريقه."
    },
    "keyTerms": [
      {
        "term": "Octet",
        "ar": "ثُمانية",
        "definition": "أحد الأجزاء الأربعة لعنوان IPv4، يُخزَّن في 8 بتات ويأخذ قيمة من 0 إلى 255."
      },
      {
        "term": "Subnet Mask",
        "ar": "قناع الشبكة الفرعية",
        "definition": "قيمة مثل 255.255.255.0 تحدد أين ينتهي جزء الشبكة ويبدأ جزء المضيف في العنوان."
      },
      {
        "term": "Network Portion",
        "ar": "جزء الشبكة",
        "definition": "البتات المشتركة بين كل أجهزة الشبكة الواحدة؛ بها يعرف الموجِّه وجهة الحزمة."
      },
      {
        "term": "Host Portion",
        "ar": "جزء المضيف",
        "definition": "البتات التي تميز كل جهاز داخل شبكته، فلا يتكرر عنوانان على الشبكة نفسها."
      },
      {
        "term": "IPv6",
        "ar": "الإصدار السادس",
        "definition": "عناوين من 128 بتًا بصيغة سداسية عشرية، صُممت لتحل مشكلة نفاد عناوين IPv4."
      }
    ],
    "realWorld": [
      "نفدت عناوين IPv4 العامة تقريبًا بحلول عام 2011، ولهذا تدير مزودات الخدمة اليوم ملايين الأجهزة خلف عدد قليل من العناوين العامة عبر تقنية NAT.",
      "العناوين التي تبدأ بـ 192.168.x.x أو 10.x.x.x خاصة وخاصة بالشبكات المنزلية والمكتبية ولا تُوجَّه عبر الإنترنت العام إطلاقًا.",
      "العنوان 127.0.0.1 يسمى عنوان الارتداد (Loopback): أي جهاز يستخدمه للحديث مع نفسه محليًا أثناء تطوير التطبيقات واختبارها."
    ]
  },
  "en": {
    "title": "IP Address",
    "tagline": "Your device's identity on the network",
    "overview": [
      "Imagine a huge city with no address plates at all; no mail carrier could deliver a single letter no matter how hard they tried. Computer networks work on the very same principle: every device that connects — your laptop, phone, printer, even a smart fridge — needs a unique identifying address, and that address is the IP Address. When you open a website, your requests travel to a remote server, and the answer finds its way back to you precisely because your device carries a known, distinguishable address among millions.",
      "Version 4 of the Internet Protocol (IPv4) — still the most widely used — represents an address as four dot-separated numbers such as 192.168.1.10. Each number is called an octet because it is stored in eight bits; every bit is either zero or one, so each octet ranges from 0 to 255, giving the full address 32 bits — about 4.3 billion possibilities. That seemed enormous in the 1970s, but the explosion of connected devices made it tight, so IPv6 arrived with 128-bit addresses, enough for every grain of sand on Earth.",
      "The real secret of an IP address is that it is not one number but two meaningfully different parts: the Network Portion, which names the street you live on, and the Host Portion, which names your house on that street — separated by the Subnet Mask. This split is the foundation of how routers work: when a router sees an address, one glance at the network portion tells it whether the destination is on your local street or across the world, and it forwards the packet accordingly."
    ],
    "analogy": {
      "title": "The postal address",
      "text": "Compare an IP address to a postal address in your town: the neighborhood name parallels the network portion and identifies the whole area, while the house number parallels the host portion and distinguishes your home from your neighbors'. A smart delivery worker — the router — never memorizes every house in the city; reading the neighborhood name is enough to know which distribution center should receive the letter, and the house number completes the journey from there."
    },
    "keyTerms": [
      {
        "term": "Octet",
        "ar": "Octet",
        "definition": "One of the four parts of an IPv4 address, stored in 8 bits and ranging from 0 to 255."
      },
      {
        "term": "Subnet Mask",
        "ar": "Subnet mask",
        "definition": "A value like 255.255.255.0 that defines where the network portion ends and the host portion begins."
      },
      {
        "term": "Network Portion",
        "ar": "Network portion",
        "definition": "The bits shared by every device on one network; routers read them to decide a packet's route."
      },
      {
        "term": "Host Portion",
        "ar": "Host portion",
        "definition": "The bits that distinguish each device within its network so no two addresses repeat."
      },
      {
        "term": "IPv6",
        "ar": "IPv6",
        "definition": "128-bit hexadecimal addresses designed to solve IPv4 exhaustion."
      }
    ],
    "realWorld": [
      "Public IPv4 addresses effectively ran out around 2011, which is why ISPs now manage millions of devices behind a handful of public addresses using NAT.",
      "Addresses starting with 192.168.x.x or 10.x.x.x are private to home and office networks and are never routed across the public internet.",
      "The address 127.0.0.1 is the loopback address: a device uses it to talk to itself locally while developing and testing applications."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "what",
        "title": "ما هو عنوان الـIP؟",
        "narration": "هذا حاسوبكم متصل بالموجِّه المنزلي. فوق الحاسوب تظهر بطاقة العنوان: 192.168.1.10 — هذا هو عنوان الـIP، الهوية التي تعرفكم بها الشبكة. لاحظوا أن الموجِّه نفسه يحمل عنوانًا مماثلًا؛ كل جهاز متصل له عنوان فريد.",
        "duration": 10
      },
      {
        "id": "octets",
        "title": "أربع ثُمانيات",
        "narration": "ينقسم العنوان إلى أربعة أقسام تفصل بينها نقاط، وكل قسم يسمى ثُمانية (Octet). كل ثُمانية رقم بين 0 و 255 — ليس اتفاقًا بل نتيجة حسابية: ثمانية بتات، وكل بت إما 0 أو 1.",
        "duration": 11
      },
      {
        "id": "binary",
        "title": "النظام الثنائي",
        "narration": "خلف كل ثُمانية ثمانية بتات. الثُمانية الأخيرة 10 تكتب ثنائيًا 00001010: البتات المضاءة هي 8 و 2... انظروا إلى لوحة الجمع: 8 + 2 = 10. هكذا تتحول الأرقام التي تقرؤونها إلى كهرباء فعلية داخل الجهاز.",
        "duration": 12
      },
      {
        "id": "split",
        "title": "أين تنتهي الشبكة؟",
        "narration": "الآن يظهر قناع الشبكة 255.255.255.0 تحت العنوان. البتات التي يقابلها 255 تُلوَّن أزرق: هذه جزء الشبكة، وهي مشتركة بين كل أجهزة الحي. البتات التي يقابلها 0 تُلوَّن مرجانية: هذه جزء المضيف، وهي خاصة بجهازكم وحده. عنوان الشبكة كاملًا يصبح 192.168.1.0.",
        "duration": 12
      },
      {
        "id": "try",
        "title": "جرِّبوا بأنفسكم",
        "narration": "هذه لحظتكم: انقروا على أي بت في الصف السفلي. بتات جزء المضيف تغيِّر عنوان الجهاز فقط، لكن أي بت في جزء الشبكة ينقل جهازكم إلى شبكة جديدة كليًا — شاهدوا بطاقة عنوان الشبكة وهي تتغير أمامكم.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "what",
        "title": "What is an IP address?",
        "narration": "Here is your computer connected to the home router. Above it appears the address card: 192.168.1.10 — this is the IP address, the identity the network knows you by. Notice the router itself carries a similar address; every connected device has a unique one.",
        "duration": 10
      },
      {
        "id": "octets",
        "title": "Four octets",
        "narration": "The address splits into four dot-separated parts, each called an octet. Every octet is a number from 0 to 255 — not by convention but by arithmetic: eight bits, and each bit is either 0 or 1.",
        "duration": 11
      },
      {
        "id": "binary",
        "title": "The binary reality",
        "narration": "Behind each octet sit eight bits. The last octet, 10, is written 00001010 in binary: the lit bits are 8 and 2 — watch the sum panel: 8 + 2 = 10. That is how the numbers you read become actual electricity inside the machine.",
        "duration": 12
      },
      {
        "id": "split",
        "title": "Where does the network end?",
        "narration": "Now the subnet mask 255.255.255.0 slides under the address. Bits matched by 255 turn blue: that is the network portion, shared by every device on your street. Bits matched by 0 turn coral: that is the host portion, unique to your device. The network address becomes 192.168.1.0.",
        "duration": 12
      },
      {
        "id": "try",
        "title": "Try it yourself",
        "narration": "Your moment: click any bit in the bottom row. Host-portion bits change only your device's address, but any network-portion bit moves your device onto a brand-new network — watch the network card change before your eyes.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "مسار المسح يمر على بتات العنوان الـ32، ويتناوب توهج جزء الشبكة وجزء المضيف ليكشف القسمة الداخلية للعنوان.",
    "en": "A sweep cursor walks the 32 address bits while the network and host halves alternate glow, revealing the address's inner split."
  }
};
