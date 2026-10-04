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
        "narration": "هذه شبكتكم المحلية: خمسة أجهزة متصلة بمبدِّل واحد في المنتصف. إطار يغادر الحاسوب الآن حاملًا عنوان MAC للوجهة، والمبدِّل يستقبله — انظروا كيف يضيء المنفذ الصحيح لحظة التسليم.",
        "duration": 10
      },
      {
        "id": "learn",
        "title": "كيف يتعلّم المبدِّل؟",
        "narration": "جدول عناوين MAC يظهر بجوار المبدِّل ويمتلئ سجلًا سجلًا: كل إطار يصل يُسجَّل عنوان مصدره والمنفذ الذي أتى منه. في البداية كان الجدول فارغًا فأُغرقت المنافذ كلها — هذه خطوة التعلم التي لا تدوم.",
        "duration": 12
      },
      {
        "id": "flood",
        "title": "البث يصل إلى الجميع",
        "narration": "الآن رسالة بث: لاحظوا كيف تخرج من كل منافذ المبدِّل في آن واحد وتضيء كل الأجهزة. البث لا يتوقف عند المبدِّل إطلاقًا — سياج نطاق البث لا يبدأ إلا عند الموجِّه، وهذا جوهر الفرق بين الجهازين.",
        "duration": 11
      },
      {
        "id": "gateway",
        "title": "الوجهة خارج الشبكة",
        "narration": "جهازكم يريد الوصول إلى خادم بعيد خارج الحي. لاحظوا ما يحدث: الحزمة لا تسافر إلى الخادم مباشرة، بل تُسلَّم أولًا إلى البوابة الافتراضية — الموجِّه عند حافة الشبكة — وهو الذي يقلّب في جدول التوجيه ليختار الخطوة التالية.",
        "duration": 12
      },
      {
        "id": "team",
        "title": "فريق واحد في صندوق واحد",
        "narration": "المشهد الأخير يجمع الحكاية: المبدِّل يُبلِّغ داخل الحي، والموجِّه يفتح الباب نحو العالم. وفي موجِّهكم المنزلي يحدث هذا فعلًا داخل علبة واحدة: مبدِّل داخلي للأجهزة القريبة، وموجِّه يمد الجسر إلى الإنترنت.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "lan",
        "title": "Inside one neighborhood",
        "narration": "Here is your local network: five devices linked to a single switch at the center. A frame leaves the computer now carrying the destination's MAC address, and the switch receives it — watch the correct port light up at the moment of delivery.",
        "duration": 10
      },
      {
        "id": "learn",
        "title": "How the switch learns",
        "narration": "The MAC address table appears beside the switch and fills entry by entry: every arriving frame has its source address and port recorded. The table started empty, so all ports were flooded — that is the learning step, and it doesn't last.",
        "duration": 12
      },
      {
        "id": "flood",
        "title": "Broadcast reaches everyone",
        "narration": "Now a broadcast message: watch it leave every switch port at once and light up all devices. Broadcasts never stop at a switch — the broadcast-domain fence begins only at the router, and that is the heart of the difference between the two.",
        "duration": 11
      },
      {
        "id": "gateway",
        "title": "The destination is outside",
        "narration": "Your device wants to reach a faraway server outside the neighborhood. Watch what happens: the packet doesn't travel to the server directly, but is first handed to the default gateway — the router at the network's edge — and it is the router that consults the routing table to choose the next hop.",
        "duration": 12
      },
      {
        "id": "team",
        "title": "One team in one box",
        "narration": "The final scene gathers the story: the switch forwards inside the neighborhood, and the router opens the door to the world. Inside your home router this literally happens within one box: an internal switch for nearby devices, and a router extending the bridge to the internet.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "إطارات تتنقل بين أجهزة المبدِّل ومنافذه المتوهجة، بينما يضيء الموجِّه على الحافة فيعبر سهم نحو الإنترنت ويقف البث عند حده.",
    "en": "Frames circulate between the switch's devices and its glowing ports, while the edge router lights up, an arrow crosses toward the internet, and the broadcast halts at its border."
  }
};
