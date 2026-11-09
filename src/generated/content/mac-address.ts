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
      "حين يصل جهازكم إلى شبكة جديدة يأخذ عنوان IP جديدًا، لكن هناك عنوانًا آخر لا يكاد يتغير: عنوان MAC المحفور في بطاقة الشبكة منذ خرجت من المصنع. طوله 48 بتًا ويُكتب في ستة أزواج من رموز سداسية عشرية تفصل بينها نقطتان، مثل 3C:5A:B4:9F:1E:02. هذا العنوان لا يغادر شبكته المحلية أبدًا؛ فهو وسيلة التعارف داخل الحي وحده، بينما يتولى عنوان IP الرحلة الطويلة عبر العالم.",
      "ينقسم العنوان إلى نصفين لكل منهما حكاية: الأزواج الثلاثة الأولى تسمى معرِّف المنظمة (OUI) وتمنحه هيئة IEEE للشركة المصنعة، فمجرد قراءتها تكشف من صنع البطاقة؛ والأزواج الثلاثة الأخيرة رقم تسلسلي تخصصه الشركة نفسها لكل بطاقة، فيولد العنوان شبه فريد منذ المصنع. المبدِّلات — موزعات الشبكة المحلية — تعتمد على هذا العنوان في عملها: تقرأ عنوان MAC للوجهة وتسلّم الحزمة إلى المنفذ الصحيح مباشرة. أما عند عبور حدود الشبكة فيتكفل بروتوكول ترجمة العناوين (ARP) بمطابقة عنوان IP إلى عنوان MAC داخل الحي، ثم يُستبدل عنوان MAC عند كل موجِّه تعبره الحزمة في طريقها البعيد.",
      "لماذا لا يُستغنى عن العنوانين معًا؟ لأن لكل منهما مهمة لا يقوم بها الآخر: عنوان MAC هوية فيزيائية ترافق الجهاز أينما ذهب، وعنوان IP هوية منطقية تتغير مع كل شبكة — تمامًا كما يرافقكم رقم بطاقتكم حيث سافرتم بينما يتبدل عنوان سكنكم مع كل انتقال. لكن هذه الهوية الثابتة أثارت مخاوف الخصوصية: فأي هاتف يبحث عن شبكات Wi-Fi يبثّ عنوان MAC الخاص به في الهواء، فيمكن لمركز تجاري أن يتتبع زياراتكم عبر مستقبلاته. لهذا باتت الأجهزة الحديثة تستخدم تعشوئة عنوان MAC: توليد عنوان مؤقت لكل شبكة بدل بثّ الهوية الأصلية."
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
        "narration": "الفكرة: للجهاز عنوانان بمهمتين مختلفتين: عنوان IP يتبع الشبكة التي دخلتموها، وعنوان MAC يتبع بطاقة الجهاز نفسها: على المسرح بطاقة زرقاء يتبدل رقمها كلما انتقل الهاتف بين شبكة المنزل والمقهى والمكتب، وبطاقة ذهبية ثابتة تحمل ⁦3C:5A:B4:9F:1E:02⁩. مثال بالأرقام: تمر البطاقة الزرقاء بالأرقام ⁦192.168.1.20⁩ ثم ⁦10.0.0.5⁩ ثم ⁦172.16.8.14⁩ — ثلاثة عناوين IP، بينما يبقى عنوان MAC واحدًا ⁦3C:5A:B4:9F:1E:02⁩ في الشبكات الثلاث. خطأ شائع: أن عنوان MAC لا يمكن تغييره أبدًا — لا؛ هو مكتوب في عتاد البطاقة، لكن النظام قادر على استعمال عنوان آخر بدلًا منه كما سترون في الخطوة الأخيرة، فالصحيح أنه ثابت افتراضيًا. في الواقع: الأمر ⁦ip link⁩ في لينكس يعرض عنوان MAC لكل بطاقة شبكة في جهازكم.",
        "duration": 10
      },
      {
        "id": "format",
        "title": "ستة أزواج سداسية",
        "narration": "الفكرة: عنوان MAC سلسلة من 48 بتًا تُكتب للقراءة بالنظام السداسي العشري في ستة أزواج: على المسرح الأزواج ⁦3C⁩ و⁦5A⁩ و⁦B4⁩ و⁦9F⁩ و⁦1E⁩ و⁦02⁩، تحت كل زوج ثماني خانات مضيئة أو مطفأة هي بتاته، والمجموع ⁦6 × 8 = 48⁩ بتًا. مثال بالأرقام: الزوج الأول ⁦3C⁩ هو بالثنائي ⁦00111100⁩ أي أربع خانات مضيئة وقيمته العشرية 60، والزوج الأخير ⁦02⁩ هو ⁦00000010⁩ أي خانة مضيئة واحدة؛ ومجموع الاحتمالات اثنان مرفوعان للقوة 48، وهو ⁦281,474,976,710,656⁩ — أكثر من 281 تريليونًا. خطأ شائع: أن الحروف مثل C وB وF في العنوان خطأ لأن العناوين أرقام — لا؛ النظام السداسي العشري يستعمل 16 رمزًا: الأرقام من 0 إلى 9 والحروف من A إلى F، وزوج واحد منها يساوي بايتًا كاملًا. في الواقع: تكتب الأنظمة العنوان نفسه بفواصل مختلفة، نقطتين ⁦3C:5A:B4:9F:1E:02⁩ في لينكس وشرطات ⁦3C-5A-B4-9F-1E-02⁩ في ويندوز.",
        "duration": 11
      },
      {
        "id": "oui",
        "title": "نصف المصنع ونصف البطاقة",
        "narration": "الفكرة: خطٌّ فاصل يقسم العنوان نصفين: نصف يعرّف الشركة المصنعة ونصف يعرّف البطاقة نفسها: على المسرح ثلاثة أزواج خضراء ⁦3C:5A:B4⁩ تحمل وسم OUI، وثلاثة أزواج بنفسجية ⁦9F:1E:02⁩ تحمل وسم رقم البطاقة. مثال بالأرقام: 3 أزواج × 8 بتات = 24 بتًا للمصنع و24 بتًا للبطاقة، فيستطيع كل مصنع أن ينتج ⁦16,777,216⁩ بطاقة (اثنان مرفوعان للقوة 24) تحت معرِّفه الواحد. خطأ شائع: أن OUI يكشف صاحب الجهاز أو مكانه — لا؛ يكشف الشركة المصنعة فقط، أما من يستعمل البطاقة وأين هو فلا يظهر في العنوان. في الواقع: تمنح IEEE المعرِّفات للشركات وتنشر قائمتها علنًا، وأدوات مثل Wireshark تحوّل أول ثلاثة أزواج إلى اسم الشركة.",
        "duration": 12
      },
      {
        "id": "local",
        "title": "لا يغادر الحي",
        "narration": "الفكرة: داخل الشبكة المحلية يوصل المبدِّل الإطار بقراءة MAC الوجهة، وفي الطريق إلى الخارج يُستبدل MAC عند كل قفزة بينما يبقى IP كما هو: على المسرح جدول المبدِّل بسطرين: MAC الهاتف ⁦3C:5A:B4⁩ إلى منفذ ⁦2⁩ وMAC الحاسوب ⁦A4:E9:1C⁩ إلى منفذ ⁦5⁩، وإطار من الهاتف إلى الحاسوب، ثم إطاران نحو الإنترنت: MAC الهاتف ⁦3C:5A:B4⁩ إلى MAC الموجِّه ⁦68:11:7B⁩، ثم MAC الموجِّه إلى MAC البوابة ⁦E2:8F:44⁩، وتحتها شارة «عنوان IP ثابت عبر كل القفزات». مثال بالأرقام: الإطار الموجه إلى الحاسوب يخرج من المنفذ ⁦5⁩ فقط لا من المنفذ ⁦2⁩، وعلى الطريق إلى الإنترنت يتغير زوج MAC مرتين (قفزتان) بينما IP ثابت. خطأ شائع: أن عنوان MAC الهاتف يصل إلى الخادم البعيد على الإنترنت — لا؛ MAC لا يتجاوز وصلة واحدة، وكل موجِّه يكتب إطارًا جديدًا بعنوانَي MAC جديدين. في الواقع: كل عنوان يظهر على المسرح بأول ثلاثة من بايتاته الستة، وعناوينه الكاملة: ⁦3C:5A:B4:9F:1E:02⁩ و⁦A4:E9:1C:07:5D:33⁩ و⁦68:11:7B:2A:C4:90⁩ و⁦E2:8F:44:B1:06:7E⁩؛ وبروتوكول ARP هو الذي يسأل «من يملك عنوان IP هذا؟» ليعرف MAC المقابل داخل الشبكة المحلية.",
        "duration": 13
      },
      {
        "id": "privacy",
        "title": "هوية تستحق الستر",
        "narration": "الفكرة: الهاتف حين يبحث عن شبكات Wi-Fi يبثّ عنوانه لكل من يستمع، فصار عنوان MAC الثابت أثرًا يتبعه أينما ذهب، والحل أن يولّد الجهاز عنوانًا مؤقتًا مختلفًا لكل شبكة: على المسرح العنوان الأصلي ⁦3C:5A:B4:9F:1E:02⁩ في إطار أحمر، وتحته ثلاث شبكات لكل واحدة عنوانها العشوائي المؤقت: ⁦9E:7D:22:44:0A:11⁩ و⁦62:C1:08:9B:33:7F⁩ و⁦18:F4:5C:D2:81:9E⁩. مثال بالأرقام: 3 شبكات تعني 3 عناوين مختلفة، ولا يظهر العنوان الأصلي في أي منها، فمن يراقب شبكتين لا يستطيع أن يربط بينهما. خطأ شائع: أن العشوائية تخفي هويتكم عن الشبكة نفسها وعن حساباتكم — لا؛ هي تمنع فقط ربط جهازكم بين الشبكات عبر MAC ثابت، والعنوان الأصلي يبقى مسجلًا في عتاد البطاقة. في الواقع: يستعمل أندرويد 10 وiOS 14 عناوين عشوائية لكل شبكة افتراضيًا. سؤال سريع: انتقل هاتفكم من شبكة إلى أخرى وعشوائية MAC مفعّلة — أي هذه يبقى كما هو؟ أ) العنوان الظاهر للشبكة ب) العنوان الأصلي في عتاد البطاقة ج) الاثنان يتغيران. الجواب: ب — العتاد لا يتغير، والذي يتغير هو العنوان المؤقت الذي يُبَثّ لكل شبكة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "two",
        "title": "One device, two addresses",
        "narration": "The idea: a device has two addresses with two different jobs: the IP address follows the network you entered, while the MAC address follows the device's own card: on stage a blue card whose number flips as the phone moves between the home, café and office networks, and a gold card holding 3C:5A:B4:9F:1E:02 that never changes. Worked example: the blue card passes through 192.168.1.20, then 10.0.0.5, then 172.16.8.14 — three IP addresses, while the MAC stays one single 3C:5A:B4:9F:1E:02 across all three networks. Common mistake: that a MAC address can never be changed — no; it is written into the card's hardware, but the system can use another address in its place, as the last step shows, so the right statement is that it is fixed by default. In real life: the command ip link on Linux shows the MAC address of every network card in your machine.",
        "duration": 10
      },
      {
        "id": "format",
        "title": "Six hexadecimal pairs",
        "narration": "The idea: a MAC address is a 48-bit string written for reading in hexadecimal as six pairs: on stage the pairs 3C, 5A, B4, 9F, 1E and 02, under each pair eight lit or unlit cells that are its bits, and the total 6 × 8 = 48 bits. Worked example: the first pair 3C is 00111100 in binary, four lit cells, with the decimal value 60, and the last pair 02 is 00000010, one lit cell; the total of possibilities is two raised to the power 48, which is 281,474,976,710,656 — more than 281 trillion. Common mistake: that letters like C, B and F in an address are an error because addresses are numbers — no; hexadecimal uses 16 symbols: the digits 0 to 9 and the letters A to F, and one pair of them equals a whole byte. In real life: systems write the same address with different separators, colons 3C:5A:B4:9F:1E:02 on Linux and dashes 3C-5A-B4-9F-1E-02 on Windows.",
        "duration": 11
      },
      {
        "id": "oui",
        "title": "The maker half and the card half",
        "narration": "The idea: a dividing line cuts the address in two: one half names the manufacturer and the other names the card itself: on stage three green pairs 3C:5A:B4 labelled OUI and three violet pairs 9F:1E:02 labelled the card's number. Worked example: 3 pairs × 8 bits = 24 bits for the maker and 24 bits for the card, so each maker can produce 16,777,216 cards (two raised to the power 24) under its single identifier. Common mistake: that the OUI reveals who owns the device or where it is — no; it reveals only the manufacturer, and who uses the card and where does not appear in the address. In real life: the IEEE grants the identifiers to companies and publishes the list openly, and tools such as Wireshark turn the first three pairs into the company name.",
        "duration": 12
      },
      {
        "id": "local",
        "title": "It never leaves the neighborhood",
        "narration": "The idea: inside the local network the switch delivers the frame by reading the destination MAC, and on the way out the MAC is replaced at every hop while the IP stays as it is: on stage the switch table with two rows: phone MAC 3C:5A:B4 to port 2 and laptop MAC A4:E9:1C to port 5, a frame from the phone to the laptop, then two frames toward the internet: phone MAC 3C:5A:B4 to router MAC 68:11:7B, then router MAC to gateway MAC E2:8F:44, and beneath them the pill reading IP address fixed across every hop. Worked example: the frame addressed to the laptop leaves through port 5 only, not port 2, and on the way to the internet the MAC pair changes twice (two hops) while the IP stays fixed. Common mistake: that the phone's MAC address reaches the far server on the internet — no; a MAC never crosses more than one link, and every router writes a new frame with two new MAC addresses. In real life: each address is shown as the first 3 of its 6 bytes, the full ones being 3C:5A:B4:9F:1E:02, A4:E9:1C:07:5D:33, 68:11:7B:2A:C4:90 and E2:8F:44:B1:06:7E; and the ARP protocol is what asks \"who owns this IP address?\" to learn the matching MAC inside the local network.",
        "duration": 13
      },
      {
        "id": "privacy",
        "title": "An identity worth veiling",
        "narration": "The idea: when the phone scans for Wi-Fi networks it broadcasts its address to anyone listening, so a fixed MAC becomes a trail that follows it everywhere, and the fix is for the device to generate a different temporary address for each network: on stage the original address 3C:5A:B4:9F:1E:02 in a red frame, and beneath it three networks each with its own random temporary address: 9E:7D:22:44:0A:11, 62:C1:08:9B:33:7F and 18:F4:5C:D2:81:9E. Worked example: 3 networks mean 3 different addresses, and the original address appears in none of them, so someone watching two networks cannot link them. Common mistake: that randomization hides your identity from the network itself and from your accounts — no; it only stops your device being linked across networks by a fixed MAC, and the original address stays recorded in the card's hardware. In real life: Android 10 and iOS 14 use a random address per network by default. Quick check: your phone moves from one network to another with MAC randomization on — which of these stays the same? a) the address the network sees b) the original address in the card's hardware c) both change. Answer: b — the hardware does not change; what changes is the temporary address broadcast to each network.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "بطاقة شبكة تتوهج وعنوانها ينشطر بين ثبات نصف المصنع ودوران نصف البطاقة، وحزمة محلية تقفز بين منافذ المبدِّل وفق جدول العناوين.",
    "en": "A network card glows as its address splits — the maker half steady, the card half spinning — while a local packet hops between switch ports guided by the address table."
  }
};
