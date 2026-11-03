/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept router-switch — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const routerSwitch: BilingualConcept = {
  "meta": {
    "id": "router-switch",
    "module": "networking",
    "phase": 2,
    "order": 5,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "الموجِّه مقابل المبدِّل",
    "tagline": "مَن يوجَّه ومَن يُبلِّغ؟",
    "overview": [
      "داخل شبكتكم المحلية يعمل المبدِّل (Switch) كموظف بريد المبنى الواحد: يستقبل الإطارات (Frames) ويفتش عن عنوان MAC الوجهة فيها، فيسلّم كل إطار من منفذه الصحيح فقط. هو جهاز الطبقة الثانية (Layer 2) من نموذج OSI، أي أنه لا يفهم العناوين المنطقية ولا أسماء المواقع؛ كل ما يعرفه هو البصمات الفيزيائية للبطاقات المتصلة به مباشرة. وفي اللحظة الأولى يتصرّف بجهل بريء: لا يعرف أحدًا فيُرسل الإطار إلى كل المنافذ، ثم يتعلّم موقع كل جهاز ويبني جدول عناوين MAC (MAC Address Table) خاصًا.",
      "أما حين تكون الوجهة خارج المبنى فيدخل الموجِّه (Router) — عامل البريد بين المدن. الموجِّه جهاز الطبقة الثالثة (Layer 3): يقرأ عنوان IP لا عنوان MAC، ويقلّب في جدول التوجيه (Routing Table) بحثًا عن أفضل شبكة وسيطة توصل الحزمة إلى وجهتها. والأهم أنه يعزل نطاقات البث (Broadcast Domains): رسالة البث تتوقف عند حدود الموجِّه ولا تعبر إلى الشبكة التالية، بينما المبدِّل يمررها إلى كل أجهزة شبكته. لهذا يُرسل جهازكم كل حزمة خارجية إلى البوابة الافتراضية (Default Gateway) — عنوان الموجِّه المحلي — لتكمل هي الرحلة.",
      "في بيوتنا تتعاون الأداتان في صندوق واحد: ما نسميه «الموجِّه المنزلي» هو في الحقيقة موجِّه ومبدِّل ونقطة وصول لاسلكية معًا؛ الأجهزة تتخاطب داخليًا عبر المبدِّل بسرعة كاملة، وما خرج عن الشبكة يصعد إلى الموجِّه. وعلى مستوى الإنترنت تدير موجِّهات النواة جداول توجيه تضم مئات آلاف المسارات، بينما تشتغل مبدلات فائقة السرعة داخل مراكز البيانات تنقل إطارًا بعد إطار بأرقام خيالية. القاعدة الذهبية تبقى بسيطة: المبدِّل يُبلِّغ داخل الحي الواحد، والموجِّه يوجِّه بين الأحياء."
    ],
    "analogy": {
      "title": "بوّاب العمارة ومركز البريد",
      "text": "المبدِّل كبوّاب عمارتكم: يحفظ وجه كل ساكن ويعرف في أي شقة يسكن، فتصل الرسائل الداخلية إلى بابها الصحيح دون إزعاج الجيران. أما الموجِّه فكموظف مركز البريد الرئيسي في المدينة: لا يعرف شقق المدينة كلها، لكنه يعرف أسماء المدن وطرقها، فينقل الرسالة من مدينة إلى مدينة حتى تبلغ عمارتها، وهناك يتسلمها البوّاب مرة أخيرة. لاحظوا أن البوّاب لا يسافر، وموظف المركز لا يصعد الأدوار — كلٌّ ينجز جزأه فيكتمل العمل."
    },
    "keyTerms": [
      {
        "term": "Switch",
        "ar": "المبدِّل",
        "definition": "جهاز الطبقة الثانية الذي يسلّم الإطارات داخل الشبكة المحلية وفق عنوان MAC للوجهة."
      },
      {
        "term": "MAC Address Table",
        "ar": "جدول عناوين MAC",
        "definition": "خريطة يبنيها المبدِّل بنفسه تربط كل عنوان MAC بالمنفذ الذي رُصد عليه."
      },
      {
        "term": "Frame",
        "ar": "الإطار",
        "definition": "وحدة البيانات في الطبقة الثانية، تحمل عنواني MAC للمصدر والوجهة."
      },
      {
        "term": "Router",
        "ar": "الموجِّه",
        "definition": "جهاز الطبقة الثالثة الذي يمرر الحزم بين الشبكات المختلفة وفق عناوين IP."
      },
      {
        "term": "Routing Table",
        "ar": "جدول التوجيه",
        "definition": "قائمة الشبكات والمسارات التي يقلّب فيها الموجِّه ليختار الخطوة التالية."
      },
      {
        "term": "Default Gateway",
        "ar": "البوابة الافتراضية",
        "definition": "عنوان الموجِّه المحلي الذي تُسلَّم له كل حزمة وجهتها خارج الشبكة."
      }
    ],
    "realWorld": [
      "جدول التوجيه العالمي للإنترنت تجاوز 900,000 مسار IPv4 في عام 2023، ومع ذلك يبتّ الموجِّه قراره في أجزاء من الثانية بفضل عتاد مخصص.",
      "المبدِّلات تتعلم عناوين MAC ديناميكيًا وتنساها بعد فترة خمول — القيمة الافتراضية في مبدلات Cisco هي 300 ثانية، ثم يُحذف السجل ويُعاد تعلمه.",
      "الموجِّه المنزلي الذي تشترونه من المتجر ثلاثة أجهزة في علبة واحدة: موجِّه يصلكم بالإنترنت، ومبدِّل لمنافذ الإيثرنت، ونقطة وصول للواي فاي."
    ]
  },
  "en": {
    "title": "Router vs Switch",
    "tagline": "Who routes and who forwards?",
    "overview": [
      "Inside your local network the Switch works like the mail clerk of a single building: it receives Frames, looks up the destination MAC address, and delivers each frame out of exactly the right port. It is a Layer 2 device in the OSI model, meaning it understands no logical addresses and no website names; all it knows are the physical fingerprints of the NICs plugged into it. And in its first moments it behaves with innocent ignorance: knowing nobody, it floods a frame to every port, then learns where each device lives and builds its own MAC Address Table.",
      "When the destination lies outside the building, the Router takes over — the courier between cities. A router is a Layer 3 device: it reads the IP address rather than the MAC, and searches its Routing Table for the best intermediate network toward the destination. Most importantly, it isolates Broadcast Domains: a broadcast stops at the router's edge and never crosses into the next network, whereas a switch passes it along to every device on its network. That is why your device hands every outbound packet to the Default Gateway — the router's local address — and lets it continue the journey.",
      "At home the two tools cooperate inside a single box: what we call a home router is really a router, a switch, and a wireless access point together; devices talk internally through the switch at full speed, and only traffic leaving the network rises to the router. Across the internet, core routers manage routing tables holding hundreds of thousands of routes, while hyper-fast switches inside data centers carry frame after frame at staggering rates. The golden rule stays simple: the switch forwards within one neighborhood, and the router routes between neighborhoods."
    ],
    "analogy": {
      "title": "The doorman and the main post office",
      "text": "The switch is your building's doorman: he memorizes every resident's face and knows which flat they live in, so internal mail reaches the right door without disturbing the neighbors. The router is the clerk at the city's central post office: he doesn't know every flat in the city, but he knows the names of cities and their roads, forwarding letters from city to city until they reach your building — where the doorman takes over one last time. Notice the doorman never travels and the central clerk never climbs stairs: each completes his part and the work is done."
    },
    "keyTerms": [
      {
        "term": "Switch",
        "ar": "Switch",
        "definition": "The Layer 2 device that delivers frames within the local network according to the destination MAC address."
      },
      {
        "term": "MAC Address Table",
        "ar": "MAC address table",
        "definition": "A map the switch builds itself, linking each MAC address to the port where it was seen."
      },
      {
        "term": "Frame",
        "ar": "Frame",
        "definition": "The Layer 2 data unit carrying the source and destination MAC addresses."
      },
      {
        "term": "Router",
        "ar": "Router",
        "definition": "The Layer 3 device that forwards packets between different networks according to IP addresses."
      },
      {
        "term": "Routing Table",
        "ar": "Routing table",
        "definition": "The list of networks and paths a router searches to choose the next hop."
      },
      {
        "term": "Default Gateway",
        "ar": "Default gateway",
        "definition": "The router's local address that devices hand every packet destined outside the network."
      }
    ],
    "realWorld": [
      "The internet's global routing table passed 900,000 IPv4 routes in 2023, yet a router decides in fractions of a second thanks to dedicated hardware.",
      "Switches learn MAC addresses dynamically and forget them after an idle period — the default on Cisco switches is 300 seconds, after which the entry is deleted and relearned.",
      "The home router you buy off the shelf is three devices in one box: a router connecting you to the internet, a switch for the Ethernet ports, and an access point for Wi-Fi."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "lan",
        "title": "داخل الحي الواحد",
        "narration": "الفكرة: المبدِّل يعرف أي منفذ يخص كل جهاز، فيسلّم الإطار إلى جهاز واحد لا إلى الجميع: على المسرح خمسة أجهزة موصولة بمبدِّل في المنتصف، وإطار من الحاسوب المحمول يحمل عنوان MAC الهاتف، وحين يصل يضيء منفذ الهاتف وحده. مثال بالأرقام: 5 أجهزة و5 منافذ، والإطار يدخل منفذًا واحدًا ويخرج من منفذ واحد، أي 1 من 5 لا الخمسة كلها. خطأ شائع: أن المبدِّل يقرأ عناوين IP ليقرر — لا؛ يقرأ عنوان MAC في ترويسة الإطار فقط، أما عناوين IP فشأن الموجِّه. في الواقع: عنوان MAC الحقيقي 6 بايتات، والمسرح يعرض أول 3 منها اختصارًا مثل ⁦3C:5A:B4⁩، وتجدون عنوان جهازكم على لينكس بالأمر ⁦ip link⁩.",
        "duration": 10
      },
      {
        "id": "learn",
        "title": "كيف يتعلّم المبدِّل؟",
        "narration": "الفكرة: المبدِّل لا يبرمجه أحد، بل يتعلّم: كلما وصل إطار سجّل في جدول MAC عنوان مصدره والمنفذ الذي جاء منه، فيعرف لاحقًا أين يجد ذلك الجهاز. مثال بالأرقام: على المسرح خمسة صفوف تمتلئ صفًا صفًا: ⁦3C:5A:B4⁩ إلى المنفذ 1، و⁦A4:E9:1C⁩ إلى 2، و⁦9F:22:0D⁩ إلى 3، و⁦68:11:7B⁩ إلى 4، و⁦E2:8F:44⁩ إلى 5 — خمسة أجهزة وخمسة صفوف، وفي البداية كان الجدول فارغًا فأُغرقت المنافذ كلها. خطأ شائع: أن المبدِّل يتعلم من عنوان الوجهة — لا؛ يتعلم من عنوان المصدر لأنه هو الذي يدل على المنفذ الذي يقف خلفه الجهاز. في الواقع: المبدِّلات الحقيقية تنسى الصف إذا سكت جهازه، وعادةً بعد 300 ثانية، فيبقى الجدول صغيرًا ومحدَّثًا.",
        "duration": 12
      },
      {
        "id": "flood",
        "title": "البث يصل إلى الجميع",
        "narration": "الفكرة: رسالة البث موجَّهة إلى الجميع، فيمرّرها المبدِّل من منافذه كلها بدل أن يبحث عن منفذ واحد، ولا يوقفها إلا الموجِّه: على المسرح رسالة بث تخرج في آن واحد من المبدِّل إلى الأجهزة الخمسة بخمسة أسهم متقطعة، ثم تقف عند سياج نطاق البث قبل الموجِّه. مثال بالأرقام: 5 أسهم للأجهزة الخمسة، وصفر أسهم تعبر السياج إلى الموجِّه والإنترنت. خطأ شائع: أن المبدِّل يحجز البث عن بقية الأجهزة — لا؛ المبدِّل يمرّره للجميع، والموجِّه وحده هو الحد الذي يقف عنده. في الواقع: عنوان MAC للبث هو ⁦FF:FF:FF:FF:FF:FF⁩، وطلب ⁦ARP⁩ («من يملك هذا العنوان؟») يُرسَل بهذه الطريقة، فنطاق بث أكبر من اللازم يعني ضجيجًا أكبر.",
        "duration": 11
      },
      {
        "id": "gateway",
        "title": "الوجهة خارج الشبكة",
        "narration": "الفكرة: حين تكون الوجهة خارج الشبكة المحلية لا يجد المبدِّل لها منفذًا، فيسلّم الجهاز الحزمة إلى البوابة الافتراضية — الموجِّه — الذي يقرأ جدول التوجيه ويختار الخطوة التالية. مثال بالأرقام: جدول التوجيه على المسرح سطران: ⁦LAN ← 192.168.1.0/24⁩ و⁦WAN ← 0.0.0.0/0⁩؛ الشبكة ⁦/24⁩ تتسع 254 جهازًا (256 ناقص 2)، وأي عنوان خارجها، كخادم عنوانه ⁦93.184.216.34⁩ مثلًا، يطابق السطر الثاني فيخرج إلى WAN. خطأ شائع: أن الحزمة تحمل عنوان البوابة وجهةً لها — لا؛ عنوان IP يبقى عنوان الخادم، أما إطار الإيثرنت فيحمل MAC البوابة وحده. في الواقع: على لينكس يعرض الأمر ⁦ip route⁩ هذه البوابة في سطر ⁦default via⁩، وهي في بيوت كثيرة ⁦192.168.1.1⁩ لكنها تختلف من موجِّه لآخر.",
        "duration": 12
      },
      {
        "id": "team",
        "title": "فريق واحد في صندوق واحد",
        "narration": "الفكرة: الجهازان يكمل أحدهما الآخر: المبدِّل يوزّع داخل الحي، والموجِّه يفتح الباب نحو العالم، وكلاهما في موجِّهكم المنزلي داخل علبة واحدة. على المسرح علبة واحدة بنصفين: نصف المبدِّل بأطرافه الخمسة، ونصف الموجِّه ببابه نحو الخارج، والبث يقف عند الخط الفاصل. مثال بالأرقام: دوران في علبة واحدة (2 في 1): مبدِّل داخلي للأجهزة الخمسة يقرر بالـMAC، وموجِّه واحد نحو الإنترنت يقرر بالـIP، والبث يقف عند الحد بينهما. خطأ شائع: أن المبدِّل والموجِّه اسمان لجهاز واحد — لا؛ المبدِّل يعمل داخل شبكة واحدة بعناوين MAC، والموجِّه يربط بين شبكات مختلفة بعناوين IP. في الواقع: الموجِّه المنزلي يجمع هذين الدورين عادةً مع نقطة الواي فاي في جهاز واحد. سؤال سريع: جهازكم يريد خادمًا خارج الشبكة، فإلى من يسلّم الإطار أولًا؟ أ) إلى كل أجهزة الحي بالبث ب) إلى البوابة الافتراضية (الموجِّه) ج) إلى الخادم مباشرة. الجواب: ب — الخادم خارج الشبكة المحلية، فيمر عبر البوابة التي تقرأ جدول التوجيه.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "lan",
        "title": "Inside one neighborhood",
        "narration": "The idea: the switch knows which port belongs to which device, so it delivers the frame to one device, not to everyone: on stage five devices hang off a switch in the middle, a frame from the laptop carries the phone's MAC address, and when it arrives only the phone's port lights up. Worked example: 5 devices and 5 ports, the frame enters one port and leaves through one port — 1 of 5, not all five. Common mistake: that the switch reads IP addresses to decide — no; it reads only the MAC address in the frame's header, and IP addresses are the router's business. In real life: a real MAC address is 6 bytes and the stage shows the first 3 as shorthand, like ⁦3C:5A:B4⁩; on Linux you can see your own with the command ⁦ip link⁩.",
        "duration": 10
      },
      {
        "id": "learn",
        "title": "How the switch learns",
        "narration": "The idea: nobody programs a switch, it learns: each arriving frame has its source address and arrival port recorded in the MAC table, so the switch later knows where to find that device. Worked example: on stage five rows fill one by one: ⁦3C:5A:B4⁩ to port 1, ⁦A4:E9:1C⁩ to 2, ⁦9F:22:0D⁩ to 3, ⁦68:11:7B⁩ to 4 and ⁦E2:8F:44⁩ to 5 — five devices, five rows, and at the start the table was empty so every port was flooded. Common mistake: that the switch learns from the destination address — no; it learns from the source address, because the source is what reveals which port the device sits behind. In real life: real switches forget a row when its device goes silent, typically after 300 seconds, which keeps the table small and fresh.",
        "duration": 12
      },
      {
        "id": "flood",
        "title": "Broadcast reaches everyone",
        "narration": "The idea: a broadcast is addressed to everybody, so the switch passes it out of all its ports instead of hunting for one, and only the router stops it: on stage a broadcast leaves the switch toward the five devices at once on five dashed arrows, then halts at the broadcast-domain fence before the router. Worked example: 5 arrows to the five devices, and zero arrows cross the fence to the router and the internet. Common mistake: that the switch holds the broadcast back from the other devices — no; the switch relays it to everyone, and the router is the only border where it stops. In real life: the broadcast MAC address is ⁦FF:FF:FF:FF:FF:FF⁩ and an ⁦ARP⁩ request (\"who owns this address?\") is sent this way, so a broadcast domain bigger than necessary means more noise.",
        "duration": 11
      },
      {
        "id": "gateway",
        "title": "The destination is outside",
        "narration": "The idea: when the destination lies outside the local network the switch has no port for it, so the device hands the packet to the default gateway — the router — which reads the routing table and picks the next hop. Worked example: the routing table on stage has two lines: ⁦192.168.1.0/24 → LAN⁩ and ⁦0.0.0.0/0 → WAN⁩; a ⁦/24⁩ network holds 254 devices (256 minus 2), and any address outside it, say a server at ⁦93.184.216.34⁩, matches the second line and leaves toward the WAN. Common mistake: that the packet carries the gateway's address as its destination — no; the IP destination stays the server's, and only the Ethernet frame carries the gateway's MAC. In real life: on Linux the command ⁦ip route⁩ shows this gateway on the ⁦default via⁩ line, and in many homes it is ⁦192.168.1.1⁩, though it differs from router to router.",
        "duration": 12
      },
      {
        "id": "team",
        "title": "One team in one box",
        "narration": "The idea: the two devices complete each other: the switch distributes inside the neighborhood and the router opens the door to the world, and in your home router both live inside one box. On stage one box with two halves: the switch half with its five ports and the router half with its door to the outside, and the broadcast stops at the dividing line. Worked example: two roles in one box (2 in 1): an internal switch for the five devices deciding by MAC, and one router toward the internet deciding by IP, with the broadcast stopping at the border between them. Common mistake: that switch and router are two names for one device — no; a switch works inside one network using MAC addresses, while a router joins different networks using IP addresses. In real life: a home router usually packs these two roles together with the Wi-Fi access point into a single device. Quick check: your device wants a server outside the network — who gets the frame first? a) every device in the neighborhood by broadcast b) the default gateway (the router) c) the server directly. Answer: b — the server is outside the local network, so it goes through the gateway, which reads the routing table.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "إطارات تتنقل بين أجهزة المبدِّل ومنافذه المتوهجة، بينما يضيء الموجِّه على الحافة فيعبر سهم نحو الإنترنت ويقف البث عند حده.",
    "en": "Frames circulate between the switch's devices and its glowing ports, while the edge router lights up, an arrow crosses toward the internet, and the broadcast halts at its border."
  }
};
