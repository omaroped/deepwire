/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept mac-address — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const macAddress: BilingualConcept = {
  "meta": {
    "id": "mac-address",
    "module": "networking",
    "phase": 1,
    "order": 4,
    "minutes": 5,
    "difficulty": 1
  },
  "ar": {
    "title": "عنوان MAC",
    "tagline": "البصمة الفيزيائية لبطاقة الشبكة",
    "overview": [
      "حين يصل جهازكم إلى شبكة جديدة يأخذ عنوان IP جديدًا، لكن هناك عنوانًا آخر لا يكاد يتغير: عنوان MAC (MAC Address) المحفور في بطاقة الشبكة (NIC) منذ خرجت من المصنع. طوله 48 بتًا ويُكتب في ستة أزواج من رموز سداسية عشرية تفصل بينها نقطتان، مثل 3C:5A:B4:9F:1E:02. هذا العنوان لا يغادر شبكته المحلية أبدًا؛ فهو وسيلة التعارف داخل الحي وحده، بينما يتولى عنوان IP الرحلة الطويلة عبر العالم.",
      "ينقسم العنوان إلى نصفين لكل منهما حكاية: الأزواج الثلاثة الأولى تسمى معرِّف المنظمة (OUI) وتمنحه هيئة IEEE للشركة المصنعة، فمجرد قراءتها تكشف من صنع البطاقة؛ والأزواج الثلاثة الأخيرة رقم تسلسلي تخصصه الشركة نفسها لكل بطاقة، فيولد العنوان شبه فريد منذ المصنع. المبدِّلات (Switches) — موزعات الشبكة المحلية — تعتمد على هذا العنوان في عملها: تقرأ عنوان MAC للوجهة وتسلّم الحزمة إلى المنفذ الصحيح مباشرة. أما عند عبور حدود الشبكة فيتكفل بروتوكول ترجمة العناوين (ARP) بمطابقة عنوان IP إلى عنوان MAC داخل الحي، ثم يُستبدل عنوان MAC عند كل موجِّه تعبره الحزمة في طريقها البعيد.",
      "لماذا لا يُستغنى عن العنوانين معًا؟ لأن لكل منهما مهمة لا يقوم بها الآخر: عنوان MAC هوية فيزيائية ترافق الجهاز أينما ذهب، وعنوان IP هوية منطقية تتغير مع كل شبكة — تمامًا كما يرافقكم رقم بطاقتكم حيث سافرتم بينما يتبدل عنوان سكنكم مع كل انتقال. لكن هذه الهوية الثابتة أثارت مخاوف الخصوصية: فأي هاتف يبحث عن شبكات Wi-Fi يبثّ عنوان MAC الخاص به في الهواء، فيمكن لمركز تجاري أن يتتبع زياراتكم عبر مستقبلاته. لهذا باتت الأجهزة الحديثة تستخدم تعشوئة العنوان (MAC Randomization): توليد عنوان مؤقت لكل شبكة بدل بثّ الهوية الأصلية."
    ],
    "analogy": {
      "title": "بطاقة الهوية وعنوان السكن",
      "text": "جهازكم كشخص يحمل بطاقة هوية صدرت يوم «ولادته» في المصنع: رقمها يرافقه أينما سافر، وأول خاناتها تدل على الجهة المصدرة كما يدل أول نصف عنوان MAC على الشركة المصنعة، وبقية الرقم يميزه عن كل الأجهزة التي خرجت من المصنع نفسه. أما عنوان IP فعنوان سكنٍ حاضر: يتبدل كلما انتقلتم إلى شبكة جديدة ولا صلة له ببطاقة الهوية. سكان الحي الواحد يتخاطبون بأرقام بطاقاتهم — عناوين MAC — بينما يكتب المرسل عبر المدن عنوان السكن على المظروف. وحين صارت الأجهزة تستخرج «بطاقة مؤقتة» لكل زيارة، لم يعد أحد قادرًا على تتبع تنقلاتكم من الرقم الأصلي وحده."
    },
    "keyTerms": [
      {
        "term": "MAC Address",
        "ar": "العنوان الفيزيائي",
        "definition": "رقم من 48 بتًا تحمله بطاقة الشبكة، يُستخدم للتعارف داخل الشبكة المحلية فقط."
      },
      {
        "term": "NIC",
        "ar": "بطاقة الشبكة",
        "definition": "القطعة التي تصل الجهاز بالشبكة سلكيًا أو لاسلكيًا، وهي حاملة عنوان MAC."
      },
      {
        "term": "OUI",
        "ar": "معرِّف المنظمة",
        "definition": "الأزواج الثلاثة الأولى من العنوان؛ تمنحها IEEE للشركة المصنعة فتكشف هويتها."
      },
      {
        "term": "Layer 2",
        "ar": "طبقة ربط البيانات",
        "definition": "طبقة العمل المحلية التي تدور فيها عناوين MAC وتوزيع المبدِّلات دون عبور إلى الإنترنت."
      },
      {
        "term": "ARP",
        "ar": "بروتوكول ترجمة العناوين",
        "definition": "بروتوكول يسأل داخل الحي: من يملك عنوان IP الفلاني؟ فيجيبه صاحبه بعنوان MAC."
      },
      {
        "term": "MAC Randomization",
        "ar": "تعشوئة العنوان",
        "definition": "ميزة حديثة تولّد عنوان MAC مؤقتًا لكل شبكة بدل بثّ الأصلي، حمايةً للخصوصية."
      }
    ],
    "realWorld": [
      "سجل معهد IEEE لمعرِّفات المصنعين يتجاوز اليوم 30 ألف مُدخَل، وكل مدخل يتيح لشركته إصدار نحو 16.7 مليون عنوان فريد من عائلتها.",
      "منذ iOS 14 عام 2020 تستخدم أجهزة آبل عنوان MAC عشوائيًا لكل شبكة Wi-Fi، وتلتزم أجهزة أندرويد الحديثة بالمبدأ نفسه منذ الإصدار 10.",
      "في عام 2013 كشفت تقارير صحفية أن متاجر أميركية — ومنها سلسلة نورديستروم — رصدت عناوين MAC لهواتف الزوار عبر مستقبلات Wi-Fi لقياس حركتهم داخل الأماكن، وهي الطريقة التي قضت عليها التعشوئة."
    ]
  },
  "en": {
    "title": "MAC Address",
    "tagline": "The physical fingerprint of your NIC",
    "overview": [
      "When your device joins a new network it receives a new IP address — but there is another address that hardly ever changes: the MAC Address, etched into the Network Interface Card (NIC) since it left the factory. It is 48 bits long, written as six pairs of hexadecimal digits separated by colons, such as 3C:5A:B4:9F:1E:02. This address never leaves its local network; it is how devices introduce themselves within the neighborhood alone, while the IP address handles the long journey across the world.",
      "The address splits into two halves, each with its own story: the first three pairs form the OUI, granted by the IEEE to the manufacturer, so simply reading them reveals who built the card; the last three pairs are a serial number the company itself assigns to each card, making the address effectively unique from birth. Switches — the distributors of a local network — rely on this address: they read the destination's MAC and hand the frame to the correct port directly. When traffic crosses the network's border, the Address Resolution Protocol (ARP) matches the IP address to a MAC inside the neighborhood, and the MAC is then replaced at every router the packet passes on its long way.",
      "Why keep both addresses? Because each carries a job the other cannot do: the MAC is a physical identity that follows the device wherever it goes, while the IP is a logical identity that changes with every network — just as your ID number follows you through every journey while your home address changes with every move. But that permanent identity raised privacy fears: any phone scanning for Wi-Fi broadcasts its MAC into the air, letting a shopping mall track your visits through its receivers. That is why modern devices adopted MAC Randomization: generating a temporary address per network instead of announcing the original one."
    ],
    "analogy": {
      "title": "The ID card and the home address",
      "text": "Your device is like a person carrying an ID card issued on the day of their \"birth\" at the factory: the number follows them wherever they travel, its opening digits reveal the issuing authority — just as an MAC's first half reveals its manufacturer — and the rest of the number distinguishes it from every device born at the same plant. The IP address, by contrast, is a current home address: it changes with every network you join and has nothing to do with the card. Neighbors on one street speak to each other by ID numbers — MAC addresses — while a sender across cities writes the home address on the envelope. And once devices started carrying a \"temporary card\" per visit, no one could trace your movements from the original number alone."
    },
    "keyTerms": [
      {
        "term": "MAC Address",
        "ar": "MAC address",
        "definition": "A 48-bit number carried by the network card, used for identification inside the local network only."
      },
      {
        "term": "NIC",
        "ar": "Network interface card",
        "definition": "The component that connects a device to the network, wired or wireless, and carries the MAC."
      },
      {
        "term": "OUI",
        "ar": "Organizationally unique identifier",
        "definition": "The address's first three pairs; granted by the IEEE to the manufacturer, revealing its identity."
      },
      {
        "term": "Layer 2",
        "ar": "Data link layer",
        "definition": "The local working layer where MAC addresses and switch forwarding live, without crossing to the internet."
      },
      {
        "term": "ARP",
        "ar": "Address Resolution Protocol",
        "definition": "The protocol that asks around the neighborhood: who owns this IP? — and gets the MAC as the answer."
      },
      {
        "term": "MAC Randomization",
        "ar": "MAC randomization",
        "definition": "A modern feature generating a temporary MAC per network instead of broadcasting the original, protecting privacy."
      }
    ],
    "realWorld": [
      "The IEEE's manufacturer-identifier registry now exceeds 30,000 entries, and each entry lets its company mint about 16.7 million unique addresses.",
      "Since iOS 14 in 2020, Apple devices use a randomized MAC per Wi-Fi network, and modern Android devices follow the same principle since version 10.",
      "In 2013, press reports revealed that US retailers — Nordstrom among them — used Wi-Fi receivers to read visitors' phone MAC addresses and measure foot traffic indoors, the very practice randomization has since defeated."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "two",
        "title": "عنوانان لجهاز واحد",
        "narration": "أمامكم الهاتف نفسه يحمل بطاقتين: بطاقة زرقاء بعنوان IP تتغير مع كل شبكة، وبطاقة ذهبية بعنوان MAC لم تتغير منذ خرج الجهاز من المصنع. لاحظوا كيف يتبدل الرقم الأزرق عند كل انتقال بينما يثبت الذهبي.",
        "duration": 10
      },
      {
        "id": "format",
        "title": "ستة أزواج سداسية",
        "narration": "يُفتح عنوان MAC الآن ويظهر: 3C:5A:B4:9F:1E:02 — ستة أزواج، كل زوج 8 بتات تُكتب برقمين سداسيين عشريين. المجموع 48 بتًا، أي ما يزيد على 281 تريليون احتمال مختلف.",
        "duration": 11
      },
      {
        "id": "oui",
        "title": "نصف المصنع ونصف البطاقة",
        "narration": "خطٌّ فاصل يقطع العنوان نصفين الآن: الأزواج الثلاثة الأولى هي معرِّف المنظمة (OUI) الممنوح من IEEE للشركة المصنعة، والثلاثة الأخيرة رقم البطاقة نفسها. بهذا التصميم يكفي النصف الأول لمعرفة من صنع الجهاز.",
        "duration": 12
      },
      {
        "id": "local",
        "title": "لا يغادر الحي",
        "narration": "الحزمة تتحرك الآن داخل الشبكة المحلية: المبدِّل يقرأ عنوان MAC للوجهة من جدوله ويسلّمها إلى المنفذ الصحيح فورًا. لكن حين تبلغ الحزمة الموجِّه متجهة إلى الإنترنت، يُستبدل عنوان MAC عند كل قفزة — انظروا كيف يتغير على كل وصلة بينما يثبت عنوان IP في مكانه.",
        "duration": 13
      },
      {
        "id": "privacy",
        "title": "هوية تستحق الستر",
        "narration": "الهاتف يبحث الآن عن شبكات Wi-Fi، وكل نبضة بحث تكشف عنوانه الأصلي لكل من يستمع. لهذا تتوهج ميزة التعشوئة: عنوان MAC مؤقت يولَد لكل شبكة، فلا يعود أحد قادرًا على تتبع خطواتكم بين الأحياء.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "two",
        "title": "One device, two addresses",
        "narration": "Here is the same phone carrying two cards: a blue card with an IP address that changes with every network, and a gold card with a MAC that has not changed since the device left the factory. Watch the blue number flip at every move while the gold one holds still.",
        "duration": 10
      },
      {
        "id": "format",
        "title": "Six hexadecimal pairs",
        "narration": "The MAC address opens up now: 3C:5A:B4:9F:1E:02 — six pairs, each pair 8 bits written as two hexadecimal digits. The total is 48 bits — more than 281 trillion possible values.",
        "duration": 11
      },
      {
        "id": "oui",
        "title": "The maker half and the card half",
        "narration": "A dividing line now cuts the address in two: the first three pairs are the OUI that the IEEE grants to the manufacturer, and the last three are the card's own number. With this design, the first half alone is enough to reveal who built the device.",
        "duration": 12
      },
      {
        "id": "local",
        "title": "It never leaves the neighborhood",
        "narration": "The packet now moves inside the local network: the switch reads the destination MAC from its table and delivers it to the correct port instantly. But when the packet reaches the router on its way to the internet, the MAC is replaced at every hop — watch it change on each link while the IP address stays fixed in place.",
        "duration": 13
      },
      {
        "id": "privacy",
        "title": "An identity worth veiling",
        "narration": "The phone is now scanning for Wi-Fi networks, and every probe broadcasts its original MAC to anyone listening. That is why randomization lights up: a temporary MAC is generated per network, and no one can follow your footsteps between neighborhoods anymore.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "بطاقة شبكة تتوهج وعنوانها ينشطر بين ثبات نصف المصنع ودوران نصف البطاقة، وحزمة محلية تقفز بين منافذ المبدِّل وفق جدول العناوين.",
    "en": "A network card glows as its address splits — the maker half steady, the card half spinning — while a local packet hops between switch ports guided by the address table."
  }
};
