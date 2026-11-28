/* ============================================================
   عنوان IP (IP Address) — gold-standard content record
   Arabic-first, MSA, warm second-person-plural teaching voice.
   Latin tokens NEVER translate; parenthesized on first use.
   ============================================================ */

import type { BilingualConcept } from "../types";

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
        "تخيَّلوا مدينة ضخمة بلا لوحات عناوين إطلاقًا؛ لن يستطيع ساعي البريد إيصال أي رسالة مهما اجتهد. شبكات الحاسوب تعمل بالمبدأ نفسه: كل جهاز يتصل بالشبكة — حاسوبكم، هاتفكم، الطابعة، حتى الثلاجة الذكية — يحتاج عنوانًا فريدًا يُعرَّف به، وهذا العنوان هو عنوان الـIP. حين تفتحون موقعًا في المتصفح، تُرسَل طلباتكم إلى خادم بعيد، ثم تُعاد الإجابة إليكم تحديدًا لأن لجهازكم عنوانًا معروفًا ومميزًا عن ملايين الأجهزة الأخرى.",
        "الإصدار الرابع من بروتوكول الإنترنت (IPv4) — وهو الأكثر استخدامًا حتى اليوم — يمثِّل العنوان كأربعة أرقام تفصل بينها نقاط، مثل 192.168.1.10، ويسمى كل رقم منها ثُمانية لأنه يُخزَّن في ثمانية بتات. كل بت إما صفر أو واحد، مما يعني أن كل ثُمانية تأخذ قيمة من 0 إلى 255، وبذلك يمنحكم العنوان الكامل 32 بتًا أي ما يقارب 4.3 مليار احتمال. هذا الرقم بدا هائلًا في سبعينيات القرن الماضي، لكن انفجار الأجهزة المتصلة جعله اليوم ضيقًا، فجاء الإصدار السادس (IPv6) بعناوين من 128 بتًا تكفي نظريًا لكل حبة رمل على وجه الأرض.",
        "السر الحقيقي في عنوان الـIP أنه ليس رقمًا واحدًا بل جزءان مختلفان في المعنى: جزء الشبكة الذي يحدد الشارع الذي تسكنون فيه، وجزء المضيف الذي يحدد منزلكم داخل ذلك الشارع، والفاصل بينهما يُسمى قناع الشبكة. هذه القسمة هي أساس عمل الموجِّهات: فحين يصلها عنوان ما، تقرر بنظرة واحدة إلى جزء الشبكة هل الوجهة داخل شارعكم المحلي أم في طرفٍ من العالم، وتوجَّه الحزمة وفقًا لذلك."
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
        "العناوين التي تبدأ بـ 192.168.x.x أو تندرج تحت المدى 10.0.0.0/8 خاصة وخاصة بالشبكات المنزلية والمكتبية ولا تُوجَّه عبر الإنترنت العام إطلاقًا.",
        "العنوان 127.0.0.1 يسمى عنوان الارتداد: أي جهاز يستخدمه للحديث مع نفسه محليًا أثناء تطوير التطبيقات واختبارها."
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
          "narration": "الفكرة: عنوان الـIP هو هوية الشبكة التي تعرفكم بها: على المسرح بطاقة تحمل ⁦192.168.1.10⁩ فوق جهازكم الموصول بالموجِّه، وكل جهاز متصل يحمل بطاقة مماثلة لا تتكرر. مثال بالأرقام: عنوانكم ⁦192.168.1.10⁩ أربعة أرقام مفصولة بنقاط، والموجِّه المجاور يحمل عنوانًا من العائلة نفسها لكنه مختلف — فلا عنوانين متطابقين على شبكة واحدة. خطأ شائع: أن العنوان محفور في الجهاز كرقم تسلسلي يرافقه أينما ذهب — لا؛ الشبكة هي التي تمنح العنوان، وكل شبكة جديدة تمنحكم عنوانًا جديدًا. في الواقع: بروتوكول DHCP يمنح جهازكم عنوانه تلقائيًا لحظة اتصاله، وعنوان ⁦127.0.0.1⁩ مخصص لحديث الجهاز مع نفسه محليًا دون أن تغادر أي حزمة.",
          "duration": 10
        },
        {
          "id": "octets",
          "title": "أربع ثُمانيات",
          "narration": "الفكرة: العنوان أربع ثُمانيات تفصل بينها نقاط: على المسرح أربع بطاقات تحمل 192 و168 و1 و10، وكل بطاقة تسمى ثُمانية لأنها تُخزَّن في 8 بتات. مثال بالأرقام: فوق كل بطاقة المدى من 0 إلى 255، والسبب حسابي لا اصطلاحي: 8 بتات وكل بت إما 0 أو 1، وأكبر تركيب ممكن 11111111 وهو 255 بالضبط. خطأ شائع: أن الثُمانية قد تبلغ 256 — لا؛ التركيبات الممكنة 256 لكنها تبدأ من الصفر، فآخر قيمة صالحة هي 255. في الواقع: أوامر ipconfig في ويندوز وifconfig في لينكس تعرض لكم العنوان بهذه الخانات الأربع نفسها — الصيغة المعتمدة في كل شبكات IPv4.",
          "duration": 11
        },
        {
          "id": "binary",
          "title": "النظام الثنائي",
          "narration": "الفكرة: خلف كل ثُمانية 8 بتات: الثُمانية الأخيرة 10 تُكتب 00001010 — صف خلايا على المسرح مضاءة في موضعين فقط، وفوق كل خلية مضيئة وزنها. مثال بالأرقام: البتان المضيئان يحملان 8 و2، ولوحة الجمع أسفلهما تلخصها: ⁦8 + 2 = 10⁩ — هذا هو الرقم كله. خطأ شائع: قراءة 00001010 من اليسار كأن المواضع كلها متساوية — لا؛ لكل موضع وزن يتضاعف: 128 ثم 64 ثم 32 ثم 16 ثم 8 ثم 4 ثم 2 ثم 1، والمضيء هنا هو 8 و2. في الواقع: العناوين تسير داخل الشبكة 32 بتًا خامًا بلا نقاط، وأدوات التحليل مثل Wireshark تعرضها مفصولة بالنقاط فقط لتسهيل القراءة.",
          "duration": 12
        },
        {
          "id": "split",
          "title": "أين تنتهي الشبكة؟",
          "narration": "الفكرة: قناع الشبكة ⁦255.255.255.0⁩ ينزل تحت العنوان فيقسمه: أول 24 بت جزء الشبكة المشترك بين أهل الحي، وآخر 8 بتات جزء المضيف الخاص بجهازكم وحده. على المسرح القناع ينزلق تحت العنوان فتظهر بطاقة زرقاء عليها عنوان الشبكة، ويبقى ما تحته هوية المضيف وحدها. مثال بالأرقام: تطبيق القناع يصفّر بتات المضيف فيكتب عنوان الشبكة ⁦192.168.1.0⁩ في البطاقة الزرقاء، ويبقى 10 هوية جهازكم داخل هذا الشارع. خطأ شائع: أن ⁦255.255.255.0⁩ قطعة من العنوان تُرسل مع الطلب إلى الوجهة — لا؛ القناع يُقرأ محليًا فقط لتحديد حدود الشارع، والوجهة لا تراه أصلًا. في الواقع: نطاقات مثل ⁦192.168.x.x⁩ و⁦10.x.x.x⁩ محجوزة للشبكات الخاصة ولا تُوجَّه عبر الإنترنت العام، والموجِّه المنزلي هو من يوزعها على أجهزتكم.",
          "duration": 12
        },
        {
          "id": "try",
          "title": "جرِّبوا بأنفسكم",
          "narration": "الفكرة: انقروا أي بت في الصف: بتات المضيف تغيّر عنوان جهازكم وحده، وأي بت من الـ24 الأخرى ينقلكم إلى شبكة جديدة كليًا — وراقبوا الفرق. على المسرح صف الخانات مقسوم بنقطة إلى جزأين، وكل نقرة تقلب خانة واحدة وتعيد كتابة البطاقتين في الحال. مثال بالأرقام: غيّروا بتًا في آخر ثُمانية فيصير 8 أو 2 بدل 10 ويبقى عنوان الشبكة ⁦192.168.1.0⁩ كما هو؛ وبت في أول ثُمانية يقفز عنوان الشبكة نفسه. خطأ شائع: أن تغيير أي بت إعادة ترقيم — لا؛ بت واحد في جزء الشبكة شارع مختلف، والموجِّه يقرأ هذا الجزء وحده. في الواقع: جداول التوجيه تُحفظ بالشبكات لا بالأجهزة، ولهذا تدير NAT ملايين الأجهزة خلف عناوين عامة قليلة. سؤال سريع: نقرتم بتًا في أول ثُمانية — ماذا حدث؟ أ) تغيّر عنوان الجهاز داخل الشبكة ب) انتقل الجهاز إلى شبكة جديدة كليًا ج) لم يتغير شيء. الجواب: ب — بتات الشبكة هي هوية الشارع، وتغييرها شبكة مختلفة.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "what",
          "title": "What is an IP address?",
          "narration": "The idea: an IP address is the identity the network knows you by: on stage a card reads 192.168.1.10 above your device wired to the router, and every connected device carries a similar card that never repeats. Worked example: your address 192.168.1.10 is four dot-separated numbers, and the neighbouring router carries an address from the same family yet a different one — no two devices share one address on a network. Common mistake: that the address is engraved in the machine like a serial number that follows it everywhere — no; the network grants the address, and every new network grants you a new one. In real life: DHCP hands your device its address automatically the moment it connects, and 127.0.0.1 is reserved for a device talking to itself locally without any packet leaving.",
          "duration": 10
        },
        {
          "id": "octets",
          "title": "Four octets",
          "narration": "The idea: the address is four octets separated by dots: four cards on stage read 192, 168, 1 and 10, and each card is called an octet because it is stored in 8 bits. Worked example: above each card the range 0–255, and the limit is arithmetic, not convention: 8 bits, each 0 or 1, and the largest combination 11111111 is exactly 255. Common mistake: that an octet can reach 256 — no; there are 256 possible combinations but they start from zero, so the last valid value is 255. In real life: ipconfig on Windows and ifconfig on Linux show your address in these same four parts — the standard notation on every IPv4 network.",
          "duration": 11
        },
        {
          "id": "binary",
          "title": "The binary reality",
          "narration": "The idea: behind every octet sit 8 bits: the last octet, 10, is written 00001010 — a row of cells on stage lit in only two positions, each lit cell wearing its weight. Worked example: the two lit bits carry 8 and 2, and the sum panel beneath condenses them: 8 + 2 = 10 — that is the whole number. Common mistake: reading 00001010 from the left as if all positions weigh the same — no; every position doubles: 128, then 64, 32, 16, 8, 4, 2 and 1, and the lit ones here are 8 and 2. In real life: addresses travel inside the network as raw 32 bits with no dots; analysis tools like Wireshark show them dot-separated only for readability.",
          "duration": 12
        },
        {
          "id": "split",
          "title": "Where does the network end?",
          "narration": "The idea: the subnet mask 255.255.255.0 slides under the address and splits it: the first 24 bits are the network portion shared by the whole neighbourhood, and the last 8 bits are the host portion unique to your device. On stage the mask slides under the address and the blue card gains the network address, while what remains below is the host identity alone. Worked example: applying the mask zeroes the host bits and writes the network address 192.168.1.0 on the blue card, while 10 remains your device's identity on this street. Common mistake: that 255.255.255.0 is a piece of the address sent along with your request — no; the mask is read locally to mark where the street ends, and the destination never sees it. In real life: ranges like 192.168.x.x and 10.x.x.x are reserved for private networks and never routed across the public internet; your home router hands them out to your devices.",
          "duration": 12
        },
        {
          "id": "try",
          "title": "Try it yourself",
          "narration": "The idea: click any bit in the row: the eight host bits change only your device's address, while any of the other 24 bits moves you onto a brand-new network — watch the two cards. On stage the bit row is split by a dot into two parts, and every click flips one cell and rewrites the two cards at once. Worked example: flip one bit in the last octet and it reads 8 or 2 instead of 10 while the network address stays 192.168.1.0; one bit in the first octet and the network address itself jumps. Common mistake: that changing any bit just renumbers the device — no; a single bit in the network portion is a different street, and the router reads that portion alone. In real life: routing tables are stored per network, not per device, which is how NAT manages millions of devices behind a handful of public addresses. Quick check: you click one bit in the first octet — what happens? a) only the device's address changes within the network b) the device moves onto a brand-new network c) nothing changes. Answer: b — the network bits are the street's identity; changing them is a different network.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "مسار المسح يمر على بتات العنوان الـ32، ويتناوب توهج جزء الشبكة وجزء المضيف ليكشف القسمة الداخلية للعنوان.",
      "en": "A sweep cursor walks the 32 address bits while the network and host halves alternate glow, revealing the address's inner split."
    },
    "motionIdeas": [
      {
        "id": "octet-arrival",
        "ar": "الأجزاء الأربعة تهبط واحدًا تلو الآخر، وكل جزء رقم من 0 إلى 255 تحمله 8 بتات",
        "en": "the four octets drop in one at a time; each is one number from 0 to 255, held in 8 bits",
        "steps": [
          1
        ]
      }
    ]
  };
