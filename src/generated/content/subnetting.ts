/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept subnetting — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const subnetting: BilingualConcept = {
  "meta": {
    "id": "subnetting",
    "module": "networking",
    "phase": 2,
    "order": 4,
    "minutes": 10,
    "difficulty": 3
  },
  "ar": {
    "title": "تقسيم الشبكات",
    "tagline": "فن تجزئة الفضاء العنواني",
    "overview": [
      "في مفهوم عنوان الـIP رأيتم كيف ينقسم العنوان إلى جزء شبكة وجزء مضيف؛ تقسيم الشبكات (Subnetting) هو فن تعديل هذا الفاصل بمحض إرادتكم. الفكرة ببساطة: نستعير بتات من جزء المضيف ونضيفها إلى جزء الشبكة، فتتحول الشبكة الواحدة الكبيرة إلى عدة شبكات فرعية (Subnets) أصغر وأدق. لماذا نفعل ذلك؟ لأن الشبكة الضخمة الواحدة تعني ضجيج بث يسمعه كل جهاز، وصلاحيات مختلطة لكل الأقسام، وعناوين مهدورة بلا حساب. التقسيم يضع لكل فريق سياجه الخاص، ويجعل حركة الشبكة منظمة كأحياء مدينة مخططة بعناية.",
      "الحساب أنيق إلى حد الإدهاش: كل بت تستعيره يضاعف عدد الشبكات الفرعية ويقطّع حجمها إلى النصف. خذوا الشبكة الكلاسيكية ذات القناع 255.255.255.0 — المكتوبة /24 في ترميز CIDR — فهي تضم 256 عنوانًا، وباستعارة بتين يصبح القناع /26 وتنشق إلى أربع شبكات في كل منها 64 عنوانًا. هذا هو قانون البتات المستعارة: بتان يمنحكم أربعة أقسام، وثلاثة بتات تمنح ثمانية، وهكذا تتضاعف الأقسام مع كل بت إضافي.",
      "لكل شبكة فرعية عنوانان محجوزان لا يُمنحان لأي جهاز: أول عنوان — وكل بتات المضيف فيه أصفار — هو عنوان الشبكة نفسها، وآخر عنوان — وكل بتات المضيف فيه آحاد — هو عنوان البث (Broadcast) الذي يصل إلى كل الأجهزة دفعة واحدة. لذلك تمنحكم شبكة /26 أربعة وستين عنوانًا، اثنان منها محجوزان، فيبقى 62 عنوانًا صالحًا للأجهزة. وفي الشبكات الحقيقية يمضي المهندسون أبعد من ذلك بأقنعة الطول المتغير (VLSM): قناع ضيق للوصلات النقطية، وآخر أوسع لقسم الموظفين، وثالث رحب لقاعة المؤتمرات — لكل حاجة حجمها المناسب تمامًا."
    ],
    "analogy": {
      "title": "قسمة بستان الجدّ",
      "text": "تخيلوا بستانًا واحدًا كبيرًا ورثه أربعة أبناء؛ بدل أن يتزاحموا على البستان كله، نصب الجدّ سياجًا داخليًا يقسمه إلى أربع قطع متساوية، وبقي السور الخارجي واحدًا يشمل الجميع. بتات جزء الشبكة هي السور الخارجي الثابت الذي لا يمسّه أحد، والبتات المستعارة هي الأسوار الداخلية التي رسمتموها بأنفسكم. ومن يريد زيارة قطعة معينة يقرأ اسم القطعة أولًا ثم موضع الشجرة داخلها — تمامًا كما يقرأ الموجِّه عنوان الشبكة قبل عنوان الجهاز."
    },
    "keyTerms": [
      {
        "term": "CIDR",
        "ar": "التوجيه عديم الفئات",
        "definition": "ترميز يكتب طول بادئة الشبكة بجوار العنوان مباشرة، مثل /26، بدل القناع العشري."
      },
      {
        "term": "Prefix Length",
        "ar": "طول البادئة",
        "definition": "عدد البتات من يسار العنوان التي تشكل جزء الشبكة، ويزيد كلما ضاقت الشبكة الفرعية."
      },
      {
        "term": "Borrowed Bits",
        "ar": "البتات المستعارة",
        "definition": "بتات تُنقل من جزء المضيف إلى جزء الشبكة فتخلق شبكات فرعية إضافية."
      },
      {
        "term": "Network Address",
        "ar": "عنوان الشبكة",
        "definition": "أول عنوان في الشبكة الفرعية وبتات مضيفه كلها أصفار، ولا يُمنح لأي جهاز."
      },
      {
        "term": "Broadcast Address",
        "ar": "عنوان البث",
        "definition": "آخر عنوان في الشبكة الفرعية وبتات مضيفه كلها آحاد، ويصل إلى كل أجهزتها معًا."
      },
      {
        "term": "VLSM",
        "ar": "الأقنعة متغيرة الطول",
        "definition": "تخصيص أقنعة مختلفة الأطوال لأجزاء الشبكة الواحدة بحسب حجم كل جزء."
      }
    ],
    "realWorld": [
      "جاء ترميز CIDR عام 1993 عبر الوثيقة RFC 1519 لإنقاذ الإنترنت من نفاد العناوين وتضخم جداول التوجيه، ولا يزال أساس تخطيط الشبكات حتى اليوم.",
      "السحابة تجعل التقسيم مهارة يومية: عند إنشاء شبكة فرعية في Amazon VPC تحجز AWS خمسة عناوين من كل شبكة فرعية لخدماتها الداخلية مهما كان حجمها.",
      "الشبكة الفرعية /30 الشهيرة تضم أربعة عناوين فقط، اثنان صالحان للاستخدام، ولهذا تُستخدم للوصلات النقطية بين موجِّهين في شبكات المؤسسات."
    ]
  },
  "en": {
    "title": "Subnetting",
    "tagline": "The art of splitting address space",
    "overview": [
      "In the IP address concept you saw how an address splits into a network portion and a host portion; Subnetting is the art of moving that boundary at will. The idea is simple: you borrow bits from the host portion and give them to the network portion, turning one large network into several smaller, finer subnets. Why bother? Because one huge network means broadcast noise every device hears, mixed privileges for every department, and addresses wasted without accounting. Subnetting gives each team its own fence and keeps traffic organized like a carefully planned city of neighborhoods.",
      "The arithmetic is elegant to the point of astonishment: every bit you borrow doubles the number of subnets and halves each one's size. Take the classic network with mask 255.255.255.0 — written /24 in CIDR notation — it holds 256 addresses, and by borrowing two bits the mask becomes /26 and the network splits into four subnets of 64 addresses each. That is the law of borrowed bits: two bits grant you four sections, three bits grant eight, and the sections keep doubling with every extra bit.",
      "Every subnet reserves two addresses that no device may take: the first — with all host bits zeros — is the network address itself, and the last — with all host bits ones — is the Broadcast address, which reaches every device at once. That is why a /26 subnet grants sixty-four addresses, two of them reserved, leaving 62 usable for devices. On real networks engineers go further with Variable Length Subnet Masks (VLSM): a tight mask for point-to-point links, a wider one for the staff floor, and a roomy one for the conference hall — each need gets exactly its fitting size."
    ],
    "analogy": {
      "title": "Grandfather's orchard",
      "text": "Imagine one large orchard inherited by four siblings; instead of crowding the whole orchard, the grandfather set an inner fence splitting it into four equal plots, while the single outer wall still encloses everyone. The network-portion bits are that fixed outer wall no one touches, and the borrowed bits are the inner fences you drew yourselves. Whoever wants a specific plot reads the plot's name first, then the tree's position inside it — exactly how a router reads the network address before the host address."
    },
    "keyTerms": [
      {
        "term": "CIDR",
        "ar": "Classless notation",
        "definition": "A notation that writes the network prefix length right beside the address, such as /26, instead of a decimal mask."
      },
      {
        "term": "Prefix Length",
        "ar": "Prefix length",
        "definition": "The number of leftmost bits forming the network portion; it grows as the subnet shrinks."
      },
      {
        "term": "Borrowed Bits",
        "ar": "Borrowed bits",
        "definition": "Bits moved from the host portion to the network portion, creating additional subnets."
      },
      {
        "term": "Network Address",
        "ar": "Network address",
        "definition": "A subnet's first address, with all host bits zero, never assigned to a device."
      },
      {
        "term": "Broadcast Address",
        "ar": "Broadcast address",
        "definition": "A subnet's last address, with all host bits one, reaching all of its devices at once."
      },
      {
        "term": "VLSM",
        "ar": "Variable-length masks",
        "definition": "Assigning different prefix lengths across one network to match each segment's size."
      }
    ],
    "realWorld": [
      "CIDR arrived in 1993 through RFC 1519 to save the internet from address exhaustion and routing-table bloat, and it still underpins network design today.",
      "The cloud makes subnetting a daily skill: when you create a subnet in Amazon VPC, AWS reserves five addresses in every subnet for its internal services regardless of size.",
      "The famous /30 subnet holds just four addresses — only two usable — which is why it is used for point-to-point links between routers in enterprise networks."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "one",
        "title": "شبكة واحدة ضخمة",
        "narration": "الفكرة: في شبكة واحدة كبيرة يشترك كل الأجهزة في نطاق بث واحد، فأي رسالة بث تصل إلى الجميع: على المسرح ثمانية أجهزة بعناوين من ⁦.10⁩ إلى ⁦.17⁩ تضيء كلها معًا حين تصدر رسالة واحدة. مثال بالأرقام: القناع ⁦/24⁩ يعني 24 بتًا للشبكة و8 بتات للمضيف، أي 2 أس 8 = 256 عنوانًا (القناع ⁦255.255.255.0⁩)، منها 254 فقط تصلح للأجهزة لأن عنوانين محجوزان. خطأ شائع: أن الشبكة الأكبر أفضل دائمًا لأنها تتسع لأجهزة أكثر — لا؛ كلما اتسع نطاق البث ازدادت الرسائل التي يضطر كل جهاز إلى سماعها بلا حاجة. في الواقع: كثير من موجِّهات المنازل تأتي بشبكة ⁦192.168.1.0/24⁩ واحدة بهذا الشكل، وعنوان البث فيها ⁦192.168.1.255⁩.",
        "duration": 11
      },
      {
        "id": "borrow",
        "title": "استعارة البتات",
        "narration": "الفكرة: نحرك خط الفاصل بين جزء الشبكة وجزء المضيف نحو اليمين، فنستعير بتات من المضيف لتصير جزءًا من الشبكة: على المسرح شريط من 32 خلية ينزلق خطه من الحد 24 إلى 25 ثم 26 وتتلون خليتان. مثال بالأرقام: من ⁦/24⁩ أي القناع ⁦255.255.255.0⁩ يعطي بت واحد ⁦/25⁩ أي القناع ⁦255.255.255.128⁩ وشبكتين من 128 عنوانًا (×2 ÷2)، وبتان يعطيان ⁦/26⁩ أي القناع ⁦255.255.255.192⁩ وأربع شبكات من 64 عنوانًا (×4 ÷4). خطأ شائع: أن الرقم بعد الشرطة هو عدد الأجهزة — لا؛ هو عدد بتات الشبكة، وعدد العناوين هو 2 أس (32 − الرقم)، فـ ⁦/26⁩ تعني 6 بتات مضيف أي 64 عنوانًا. في الواقع: هذه الكتابة بالشرطة هي نظام ⁦CIDR⁩ الموصوف في ⁦RFC 4632⁩ والذي حلّ محل الفئات A وB وC القديمة.",
        "duration": 12
      },
      {
        "id": "math",
        "title": "قانون البتات المستعارة",
        "narration": "الفكرة: التقسيم لا يخلق عناوين جديدة بل يعيد رسم الحدود، وحسابه ثلاثة أسطر تعرضها اللوحة: بتان مستعاران، ثم القسمة، ثم التحقق بالضرب. على المسرح اللوحة تعرض الحساب في ثلاثة أسطر متتالية: سطر البتات المستعارة، فسطر القسمة، فسطر التحقق بالضرب. مثال بالأرقام: بتان تعطيان 2 أس 2 = 4 شبكات؛ 256 ÷ 4 = 64 عنوانًا لكل شبكة؛ و4 × 64 = 256 فيعود الأصل كاملًا، والقناع الناتج ⁦/26⁩ أي ⁦255.255.255.192⁩. خطأ شائع: أن أربع شبكات تعني أربعة أضعاف العناوين، 4 × 256 — لا؛ المجموع ثابت 256، وكل ما تغيّر أن الأصل قُسّم إلى أحياء. في الواقع: أدوات مثل ⁦ipcalc⁩ تجري هذا الحساب لكم، ومن الأرقام المحفوظة أن ⁦/27⁩ تعني 32 عنوانًا و⁦/28⁩ تعني 16 و⁦/30⁩ تعني 4 عناوين تصلح وصلةً بين موجِّهين بجهازين فقط.",
        "duration": 13
      },
      {
        "id": "reserved",
        "title": "العنوانان المحجوزان",
        "narration": "الفكرة: في كل شبكة فرعية عنوانان لا يُمنحان لجهاز: أول عنوان فيها يسمّي الشبكة نفسها، وآخر عنوان فيها هو البث إلى الجميع: على المسرح شريط الشبكة الأولى، أول خانة فيه حمراء وآخر خانة بنفسجية وبينهما الجزء الأخضر الصالح. مثال بالأرقام: الشبكة الأولى ⁦192.168.1.0/26⁩ محجوزة فيها ⁦192.168.1.0⁩ للشبكة و⁦192.168.1.63⁩ للبث، فيبقى 64 − 2 = 62 عنوانًا من ⁦.1⁩ إلى ⁦.62⁩. خطأ شائع: أن كل العناوين الأربعة والستين تصلح لأجهزة — لا؛ لو أُعطي جهاز عنوان البث لاستمع إلى رسائل الجميع، ولو أُعطي عنوان الشبكة لما عرف الموجِّه أي شيء يعنيه. في الواقع: خدمة ⁦AWS⁩ السحابية تحجز 5 عناوين في كل شبكة فرعية لا اثنين فقط، فاحسبوا 64 − 5 = 59 حين تخططون لها.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "خريطة الأحياء الجديدة",
        "narration": "الفكرة: النتيجة أحياء مستقلة لكل منها نطاق بث خاص بها وموجِّه يصل بينها: على المسرح أربع شبكات فرعية — المحاسبة والهندسة والإدارة والضيوف — حول موجِّه واحد، ونبضة البث في المحاسبة لا تغادرها. مثال بالأرقام: النطاقات ⁦.0 – .63⁩ و⁦.64 – .127⁩ و⁦.128 – .191⁩ و⁦.192 – .255⁩ أي ⁦192.168.1.0/26⁩ و⁦192.168.1.64/26⁩ و⁦192.168.1.128/26⁩ و⁦192.168.1.192/26⁩، في كل منها 62 عنوانًا صالحًا فالمجموع 4 × 62 = 248، مقابل 254 في الشبكة الواحدة — خسرنا 6 عناوين ثمنًا للعزل. خطأ شائع: أن الجهازين في حيّين مختلفين يتخاطبان مباشرة — لا؛ جهاز بعنوان ⁦.10⁩ في المحاسبة وآخر بعنوان ⁦.70⁩ في الهندسة يمر كلامهما عبر الموجِّه دائمًا. في الواقع: تُربط كل شبكة فرعية عادةً بشبكة محلية افتراضية ⁦VLAN⁩ خاصة بها في المحوّلات. سؤال سريع: ما أول عنوان صالح وآخر عنوان صالح في الشبكة ⁦192.168.1.64/26⁩؟ أ) من ⁦.64⁩ إلى ⁦.127⁩ ب) من ⁦.65⁩ إلى ⁦.126⁩ ج) من ⁦.65⁩ إلى ⁦.127⁩. الجواب: ب — ⁦.64⁩ عنوان الشبكة و⁦.127⁩ عنوان البث، فيبقى ⁦.65⁩ إلى ⁦.126⁩ أي 62 عنوانًا.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "one",
        "title": "One huge network",
        "narration": "The idea: in one big network every device shares a single broadcast domain, so any broadcast message reaches everyone: on stage eight devices numbered .10 to .17 all light up together when one message is sent. Worked example: the /24 mask means 24 network bits and 8 host bits, i.e. 2 to the power 8 = 256 addresses (mask 255.255.255.0), of which only 254 are usable by devices because two are reserved. Common mistake: that a bigger network is always better because it fits more devices — no; the wider the broadcast domain, the more messages every device must hear for nothing. In real life: many home routers ship with exactly one such 192.168.1.0/24 network, whose broadcast address is 192.168.1.255.",
        "duration": 11
      },
      {
        "id": "borrow",
        "title": "Borrowing bits",
        "narration": "The idea: we slide the divider between the network part and the host part to the right, borrowing bits from the host so they become part of the network: on stage a 32-cell bar whose line slides from bit 24 to 25 and then 26 while two cells change color. Worked example: from /24, i.e. mask 255.255.255.0, one bit gives /25, i.e. mask 255.255.255.128 and two subnets of 128 addresses (×2 ÷2); two bits give /26, i.e. mask 255.255.255.192 and four subnets of 64 addresses (×4 ÷4). Common mistake: that the number after the slash is the number of devices — no; it is the number of network bits, and the address count is 2 to the power (32 − that number), so /26 means 6 host bits, i.e. 64 addresses. In real life: this slash notation is CIDR, described in RFC 4632, which replaced the old classes A, B and C.",
        "duration": 12
      },
      {
        "id": "math",
        "title": "The law of borrowed bits",
        "narration": "The idea: subnetting creates no new addresses, it only redraws the borders, and the arithmetic is the three lines the panel shows: two borrowed bits, then the division, then the multiplication check. On stage the panel shows the arithmetic in three successive lines: the borrowed-bits line, then the division line, then the multiplication check. Worked example: two bits give 2 to the power 2 = 4 subnets; 256 ÷ 4 = 64 addresses per subnet; and 4 × 64 = 256, so the original returns whole, with the resulting mask /26, i.e. 255.255.255.192. Common mistake: that four subnets means four times the addresses, 4 × 256 — no; the total stays 256, and all that changed is that the original was divided into neighborhoods. In real life: tools such as ipcalc do this arithmetic for you, and worth memorizing: /27 means 32 addresses, /28 means 16, and /30 means 4, which suits a link between two routers with just two devices.",
        "duration": 13
      },
      {
        "id": "reserved",
        "title": "The two reserved addresses",
        "narration": "The idea: every subnet has two addresses that are never given to a device: its first address names the network itself, and its last is the broadcast to everyone: on stage the first subnet's bar, its first cell red, its last cell violet and the usable green part between them. Worked example: in the first subnet 192.168.1.0/26 the address 192.168.1.0 is reserved for the network and 192.168.1.63 for broadcast, leaving 64 − 2 = 62 addresses from .1 to .62. Common mistake: that all 64 addresses can be given to devices — no; a device given the broadcast address would listen to everyone's messages, and one given the network address would leave the router unsure what it refers to. In real life: the AWS cloud reserves 5 addresses in every subnet, not just two, so compute 64 − 5 = 59 when planning for it.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "The new neighborhood map",
        "narration": "The idea: the result is independent neighborhoods, each with its own broadcast domain and a router joining them: on stage four subnets — accounting, engineering, admin and guests — around one router, and the broadcast pulse in accounting never leaves it. Worked example: the ranges are .0 – .63, .64 – .127, .128 – .191 and .192 – .255 (192.168.1.0/26, 192.168.1.64/26, 192.168.1.128/26 and 192.168.1.192/26), each with 62 usable addresses, so the total is 4 × 62 = 248 against 254 in the single network — 6 addresses lost as the price of isolation. Common mistake: that two devices in different neighborhoods talk directly — no; a device at .10 in accounting and another at .70 in engineering always have their traffic pass through the router. In real life: each subnet is usually tied to its own VLAN in the switches. Quick check: what are the first and last usable addresses in the network 192.168.1.64/26? A) .64 to .127 B) .65 to .126 C) .65 to .127. Answer: B — .64 is the network address and .127 the broadcast, leaving .65 to .126, i.e. 62 addresses.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "مؤشر القناع ينزلق عبر شريط البتات فينقسم إلى أربع شبكات فرعية تتوهج تباعًا، وعنوانا الشبكة والبث يظلان مظللين في كل قسم.",
    "en": "A mask cursor slides across the bit bar splitting it into four subnets that glow in turn, with the network and broadcast addresses staying shaded in each section."
  }
};
