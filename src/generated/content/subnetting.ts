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
        "narration": "أمامكم شبكة واحدة ضخمة بقناع /24: 256 عنوانًا داخل نطاق بث واحد. لاحظوا الرسالة الحمراء: بمجرد إرسالها تضيء كل بطاقات الأجهزة معًا، لأن الجميع يسمع كل شيء. هذا هو الاضطراب الذي جاء التقسيم ليعالجه.",
        "duration": 11
      },
      {
        "id": "borrow",
        "title": "استعارة البتات",
        "narration": "الآن قناع الشبكة يتحرك: نستعير بتين من جزء المضيف ونضيفهما إلى جزء الشبكة. شاهدوا خط الفاصل وهو ينزاح يمينًا بتًا فبتًا؛ مع كل بت ينتقل، يتضاعف عدد الشبكات الفرعية ويصغر حجمها إلى النصف.",
        "duration": 12
      },
      {
        "id": "math",
        "title": "قانون البتات المستعارة",
        "narration": "بتان مستعاران يعنيان أربع شبكات فرعية. القناع أصبح /26 وكل شبكة فرعية تضم 64 عنوانًا. تتبعوا الحساب على اللوحة: 256 ÷ 4 = 64، وعدد الشبكات مضروبًا في حجمها يعيد دائمًا الأصل — لا عناوين جديدة، بل حدود أعيد رسمها.",
        "duration": 13
      },
      {
        "id": "reserved",
        "title": "العنوانان المحجوزان",
        "narration": "في كل شبكة فرعية عنوانان محجوزان: الأول هو عنوان الشبكة نفسها، والآخر هو عنوان البث — انظروا إلى الشبكة الأولى: 192.168.1.0 محجوز، و192.168.1.63 محجوز، فيبقى للأجهزة 62 عنوانًا صالحًا.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "خريطة الأحياء الجديدة",
        "narration": "ها هي النتيجة النهائية: أربع شبكات فرعية — للمحاسبة، والهندسة، والإدارة، والضيوف — لكلٍّ سياجها وبطاقتها. حزمة من قسم المحاسبة لا تعود تُسمَع في قسم الهندسة، والموجِّه يتعامل مع كل حي كوحدة مستقلة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "one",
        "title": "One huge network",
        "narration": "Before you is one huge /24 network: 256 addresses inside a single broadcast domain. Watch the red broadcast message: the moment it is sent, every device card lights up together, because everyone hears everything. That is the chaos subnetting exists to cure.",
        "duration": 11
      },
      {
        "id": "borrow",
        "title": "Borrowing bits",
        "narration": "Now the mask moves: we borrow two bits from the host portion and hand them to the network portion. Watch the dividing line slide right one bit at a time; with each bit that crosses, the number of subnets doubles and their size halves.",
        "duration": 12
      },
      {
        "id": "math",
        "title": "The law of borrowed bits",
        "narration": "Two borrowed bits mean four subnets. The mask is now /26 and each subnet holds 64 addresses. Follow the panel's arithmetic: 256 ÷ 4 = 64, and subnets times size always returns the original — no new addresses, just redrawn borders.",
        "duration": 13
      },
      {
        "id": "reserved",
        "title": "The two reserved addresses",
        "narration": "Each subnet reserves two addresses: its own network address and its broadcast address — look at the first subnet: 192.168.1.0 is reserved and 192.168.1.63 is reserved, leaving 62 usable addresses for devices.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "The new neighborhood map",
        "narration": "Here is the final result: four subnets — accounting, engineering, administration, and guests — each with its own fence and card. A packet from accounting is no longer heard in engineering, and the router treats each neighborhood as an independent unit.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "مؤشر القناع ينزلق عبر شريط البتات فينقسم إلى أربع شبكات فرعية تتوهج تباعًا، وعنوانا الشبكة والبث يظلان مظللين في كل قسم.",
    "en": "A mask cursor slides across the bit bar splitting it into four subnets that glow in turn, with the network and broadcast addresses staying shaded in each section."
  }
};
