/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept ports — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const ports: BilingualConcept = {
  "meta": {
    "id": "ports",
    "module": "networking",
    "phase": 1,
    "order": 3,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "المنافذ",
    "tagline": "أبواب الخدمات في جهازكم",
    "overview": [
      "عنوان الـIP يعرِّف جهازكم للشبكة، لكن الجهاز الواحد ليس بابًا واحدًا. ففي اللحظة نفسها قد يعمل فيه متصفح يفتح صفحة، ومكالمة مرئية جارية، ولعبة تتصل بخادمها. كيف تعرف الشبكة أي حزمة وصلت لأي برنامج؟ الجواب هو المنفذ (Port): رقم يُضاف إلى عنوان الـIP ليحدد الخدمة أو المحادثة المعنية داخل الجهاز. المنفذ رقم من 0 إلى 65535 لأنه يُخزَّن في 16 بتًا، وهو ما يتيح لجهاز واحد إجراء آلاف المحادثات المتوازية دون أن تختلط حزمة بأختها.",
      "تنتظم المنافذ في ثلاث مجموعات متتابعة: المنافذ المعروفة (Well-Known Ports) من 0 إلى 1023 محجوزة للخدمات الأساسية، فخادم الويب يستمع دائمًا تقريبًا على المنفذ 80 لصفحات HTTP والمنفذ 443 للنسخة المشفّرة HTTPS، ويستقر DNS على المنفذ 53 و SSH على المنفذ 22. تليها المنافذ المسجلة (Registered Ports) من 1024 إلى 49151 للبرمجيات والتطبيقات المعروفة، ثم المنافذ الديناميكية أو المؤقتة (Ephemeral Ports) من 49152 إلى 65535 التي يفتحها نظام التشغيل تلقائيًا للعميل عند بدء كل محادثة جديدة. وبهذا يحمل كل اتصال طرفين محددين بدقة: عنوان العميل ومنفذه المؤقت، وعنوان الخادم ومنفذه المعروف، ويُسمى هذا الزوج مقبسًا (Socket).",
      "المنافذ هي ما يجعل جهازكم كالمدينة الصغيرة: يستقبل نظام التشغيل الحزم الواردة ويوزعها على البرامج وفق أرقام منافذها، فلا تصل رسالة مكالمتكم إلى المتصفح أبدًا، ولا تختلط بيانات اللعبة بالبريد الإلكتروني. وهي كذلك لغة المهندسين في مسائل الحماية: جدار الحماية (Firewall) يسمح بمنافذ محددة ويحجب ما سواها، وفتح منفذ على خادم معناه إعلان خدمة أمام العالم كله. وحين يستهدف مهاجم أجهزتكم فإنه يبدأ بمسح المنافذ (Port Scanning) بحثًا عن باب موارب — ولهذا توصى كل الأنظمة بإغلاق ما لا حاجة إليه من المنافذ."
    ],
    "analogy": {
      "title": "العمارة ذات الأرقام",
      "text": "تخيَّلوا عمارة سكنية شاهقة: عنوان الـIP هو عنوان البناية أمام الشارع، لكن سكانها عشرات. رقم المنفذ هو رقم الشقة: يصل ساعي البريد أولًا إلى البناية الصحيحة، ثم يصعد إلى الشقة المحددة فيسلِّم الرسالة لصاحبها وحده. عامل الاستقبال — أي نظام التشغيل — يحمل سجلًّا بأرقام الشقق وسكانها، فيوزع البريد الوارد دون أن يخطئ الباب. وكلما ازدحمت العمارة ازدادت أرقام الشقق المطلوبة، تمامًا كما تزداد منافذكم المفتوحة كلما فتحتم تطبيقات أكثر."
    },
    "keyTerms": [
      {
        "term": "Port",
        "ar": "منفذ",
        "definition": "رقم من 0 إلى 65535 يحدد الخدمة أو المحادثة المعنية داخل الجهاز."
      },
      {
        "term": "Well-Known Ports",
        "ar": "المنافذ المعروفة",
        "definition": "المدى من 0 إلى 1023 المحجوز للخدمات الأساسية مثل HTTP و HTTPS و DNS."
      },
      {
        "term": "Socket",
        "ar": "المقبس",
        "definition": "زوج من عنوان IP ورقم منفذ يحدد طرفًا واحدًا في محادثة شبكية."
      },
      {
        "term": "Ephemeral Ports",
        "ar": "المنافذ المؤقتة",
        "definition": "منافذ يفتحها نظام التشغيل تلقائيًا في المدى 49152–65535 لكل محادثة عميل جديدة."
      },
      {
        "term": "Port Scanning",
        "ar": "مسح المنافذ",
        "definition": "فحص جهاز بحثًا عن منافذه المفتوحة، وهو الخطوة الأولى في أي هجوم أو تدقيق أمني."
      }
    ],
    "realWorld": [
      "أكثر من 95% من صفحات الويب التي يزورها مستخدمو Chrome حول العالم تُحمَّل اليوم عبر المنفذ 443 المشفّر، بعدما كان تصفح الإنترنت قبل عقد يمر غالبًا عبر المنفذ 80 المكشوف.",
      "المنفذ 22 محجوز لبروتوكول SSH منذ طلب مؤلفه تاتو يلونن تخصيصه عام 1995، وما زال البوابة الأولى التي يدخل منها المهندسون إلى إدارة الخوادم عن بُعد.",
      "محرك البحث Shodan يفحص الإنترنت على مدار الساعة مفهرسًا ملايين الأجهزة ذات المنافذ المفتوحة، حتى لُقِّب بمحرك بحث الأشياء المنسية المتصلة بالشبكة."
    ]
  },
  "en": {
    "title": "Ports",
    "tagline": "The doors to your device's services",
    "overview": [
      "An IP address identifies your device to the network — but a device is not a single door. At any moment your machine may be running a browser loading a page, a live video call, and a game talking to its server, all at once. How does the network know which packet belongs to which program? The answer is the Port: a number added to the IP address that pinpoints the specific service or conversation inside the device. A port ranges from 0 to 65535 because it is stored in 16 bits, which is what lets one machine hold thousands of parallel conversations without a single packet going astray.",
      "Ports fall into three consecutive groups: the Well-Known Ports from 0 to 1023 are reserved for core services — web servers listen on port 80 for HTTP and port 443 for encrypted HTTPS, while DNS sits on port 53 and SSH on port 22. Next come the Registered Ports from 1024 to 49151 for well-known software and applications, and finally the Ephemeral Ports from 49152 to 65535, which the operating system opens automatically for a client each time a new conversation starts. Every connection therefore carries two precisely identified endpoints: the client's address and temporary port, and the server's address and well-known port — a pairing called a Socket.",
      "Ports are what turn your device into a small city: the operating system receives incoming packets and hands each one to its program by port number, so your call's traffic never lands in the browser and game data never mixes with email. Ports are also the vocabulary engineers use for protection: a Firewall admits specific ports and blocks the rest, and opening a port on a server amounts to announcing a service to the whole world. When attackers target your devices they start with Port Scanning, hunting for a door left ajar — which is why every system is advised to close the ports it doesn't need."
    ],
    "analogy": {
      "title": "The apartment building",
      "text": "Picture a tall residential building: the IP address is the building's street address, but dozens live inside it. The port number is the apartment number: the mail carrier first reaches the right building, then climbs to the specified apartment and delivers the letter to its resident alone. The receptionist — your operating system — keeps a registry of apartment numbers and their occupants, distributing the incoming mail without ever knocking on the wrong door. And the busier the building gets, the more apartment numbers come into play — exactly like your open ports multiplying as you launch more apps."
    },
    "keyTerms": [
      {
        "term": "Port",
        "ar": "Port",
        "definition": "A number from 0 to 65535 identifying the specific service or conversation inside a device."
      },
      {
        "term": "Well-Known Ports",
        "ar": "Well-known ports",
        "definition": "The 0–1023 range reserved for core services like HTTP, HTTPS and DNS."
      },
      {
        "term": "Socket",
        "ar": "Socket",
        "definition": "The pair of an IP address and a port number naming one side of a network conversation."
      },
      {
        "term": "Ephemeral Ports",
        "ar": "Ephemeral ports",
        "definition": "Ports the OS opens automatically in 49152–65535 for each new client conversation."
      },
      {
        "term": "Port Scanning",
        "ar": "Port scanning",
        "definition": "Probing a device for open ports — the first step of any attack or security audit."
      }
    ],
    "realWorld": [
      "Over 95% of the web pages Chrome users load worldwide now travel over encrypted port 443, whereas a decade ago most browsing crossed the open port 80.",
      "Port 22 has been reserved for SSH since its author Tatu Ylönen requested the assignment in 1995, and it remains the first gateway engineers use to administer servers remotely.",
      "The search engine Shodan scans the internet around the clock, indexing millions of devices with open ports — earning it the nickname \"the search engine for forgotten connected things\"."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "why",
        "title": "جهاز واحد وخدمات كثيرة",
        "narration": "الفكرة: عنوان IP واحد يوصل الحزمة إلى الجهاز، لكن الجهاز يشغّل برامج كثيرة في وقت واحد، فيلزم رقم ثانٍ يحدد أي برنامج يستلمها: على المسرح حاسوب واحد عنوانه ⁦192.168.1.10⁩ وثلاث حزم تتجه إليه، كل حزمة إلى بطاقة برنامج مختلف: المتصفح ومكالمة الفيديو واللعبة. مثال بالأرقام: عنوان واحد وثلاثة برامج، أي أن ثلاث حزم تصل إلى ⁦192.168.1.10⁩ نفسه ثم تتفرق على ثلاثة أبواب: الأولى إلى ⁦192.168.1.10:51234⁩ للمتصفح، والثانية إلى ⁦192.168.1.10:5004⁩ لمكالمة الفيديو، والثالثة إلى ⁦192.168.1.10:27015⁩ للعبة. خطأ شائع: أن لكل برنامج عنوان IP خاصًا به — لا؛ عنوان الجهاز على هذه الشبكة واحد للجميع، والذي يميز البرامج بعضها عن بعض هو رقم المنفذ. في الواقع: حين تتصفحون موقعًا وتجرون مكالمة معًا، يفصل نظام التشغيل بين الاثنين بأرقام المنافذ وحدها.",
        "duration": 10
      },
      {
        "id": "number",
        "title": "رقم من 16 بتًا",
        "narration": "الفكرة: المنفذ رقم يُخزَّن في 16 خانة ثنائية (بت)، وكل خانة إما 0 أو 1، فعدد القيم الممكنة اثنان مرفوعان للقوة 16: على المسرح سجل من 16 خانة، وعدّاد كبير يصعد من 0 حتى ⁦65535⁩، وتحته المعادلة ⁦2^16 = 65,536⁩. مثال بالأرقام: ⁦65,536⁩ قيمة تبدأ من 0 وتنتهي عند ⁦65535⁩، لأن العدّ يبدأ من الصفر فتكون القيمة الأخيرة أقل من العدد الكلي بواحد. خطأ شائع: أن آخر رقم في المدى هو 65536 — لا؛ الصفر قيمة أيضًا، فآخر رقم تتسع له 16 خانة هو 65535. في الواقع: رأس كل حزمة TCP أو UDP يحمل منفذ المصدر ومنفذ الوجهة، وكل منهما حقل من 16 بتًا.",
        "duration": 10
      },
      {
        "id": "wellknown",
        "title": "الأبواب المعروفة",
        "narration": "الفكرة: الأرقام من 0 إلى 1023 محجوزة للخدمات المشهورة، فيعرف أي جهاز أي باب يطرق دون أن يسأل أحدًا: على المسرح أربعة أبواب مضيئة تحمل ⁦80⁩ و⁦443⁩ و⁦53⁩ و⁦22⁩، وخلفها أبواب باهتة بأرقام مثل ⁦21⁩ و⁦25⁩ و⁦110⁩ و⁦143⁩ و⁦389⁩ و⁦993⁩. مثال بالأرقام: الباب ⁦80⁩ للويب HTTP، و⁦443⁩ للويب المشفّر HTTPS، و⁦53⁩ لاستعلامات DNS، و⁦22⁩ لجلسات SSH — وكلها أصغر من 1023، أي داخل المدى المعروف. خطأ شائع: أن الرقم هو الذي يجعل البرنامج ما هو، فكل ما يعمل على الباب 80 ويب بالضرورة — لا؛ هذه اتفاقيات متعارف عليها وليست قانونًا، ويمكن لخادم أن يستمع على منفذ آخر. في الواقع: حين تفتحون عنوانًا يبدأ بـHTTPS دون ذكر رقم، يتصل المتصفح بالمنفذ ⁦443⁩ تلقائيًا لأنه الرقم المتفق عليه.",
        "duration": 12
      },
      {
        "id": "socket",
        "title": "المقبس الكامل",
        "narration": "الفكرة: العنوان وحده لا يعرّف طرف المحادثة؛ يلزم زوج من عنوان ومنفذ يسمى المقبس: على المسرح الخادم عند ⁦93.184.216.34⁩ على المنفذ الثابت ⁦443⁩، والعميل عند ⁦192.168.1.10⁩ على المنفذ المؤقت ⁦51234⁩، وبينهما شريحة مكتوب فيها ⁦93.184.216.34:443 · 192.168.1.10:51234⁩. مثال بالأرقام: مقبس الخادم ⁦93.184.216.34:443⁩ ومقبس العميل ⁦192.168.1.10:51234⁩، فتتعرّف المحادثة بعنوانين ومنفذين. خطأ شائع: أن منفذ العميل يساوي منفذ الخادم أو يُحفظ سلفًا — لا؛ منفذ الخادم ثابت معروف، أما منفذ العميل ⁦51234⁩ فيختاره نظام التشغيل وقت الاتصال من مدى مؤقت. في الواقع: توصي IANA بأن تكون المنافذ المؤقتة بين ⁦49152⁩ و⁦65535⁩، و⁦51234⁩ يقع في هذا المدى، ولذلك يختلف الرقم من اتصال إلى آخر.",
        "duration": 12
      },
      {
        "id": "dispatch",
        "title": "التوزيع عند الوصول",
        "narration": "الفكرة: حين تصل الحزمة ينظر نظام التشغيل إلى منفذ الوجهة ويبحث عنه في سجل المنافذ ليعرف أي برنامج يستلمها: على المسرح ثلاثة أسطر في السجل: ⁦51234⁩ للمتصفح و⁦5004⁩ لمكالمة الفيديو و⁦27015⁩ للعبة، والحزمة العائدة موجهة إلى ⁦51234⁩ فتُسلَّم للمتصفح وحده. مثال بالأرقام: غيّروا المنفذ الوارد من ⁦51234⁩ إلى ⁦5004⁩ فتنتقل الحزمة إلى مكالمة الفيديو، وإلى ⁦27015⁩ فتذهب إلى اللعبة — والعنوان ⁦192.168.1.10⁩ لم يتغير. خطأ شائع: أن الحزمة تصل إلى كل البرامج ثم يلتقط كل برنامج ما يخصه — لا؛ يسلّمها نظام التشغيل إلى برنامج واحد فقط بحسب المنفذ. في الواقع: ⁦27015⁩ هو المنفذ المعتاد لخوادم ألعاب Steam، و⁦5004⁩ منفذ شائع لبث الصوت والصورة بتقنية RTP. سؤال سريع: وصلت حزمة إلى ⁦192.168.1.10⁩ ووجهتها المنفذ ⁦27015⁩ — من يستلمها؟ أ) المتصفح ب) مكالمة الفيديو ج) اللعبة. الجواب: ج — المنفذ ⁦27015⁩ مربوط في السجل باللعبة، والعنوان وحده لا يحدد البرنامج.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "why",
        "title": "One device, many services",
        "narration": "The idea: one IP address gets the packet to the device, but the device runs many programs at once, so a second number must say which program receives it: on stage one computer at 192.168.1.10 and three packets heading to it, each to a different program card: the browser, the video call and the game. Worked example: one address and three programs, so three packets reach the same 192.168.1.10 and then fan out to three doors: one to 192.168.1.10:51234 for the browser, one to 192.168.1.10:5004 for the video call and one to 192.168.1.10:27015 for the game. Common mistake: that every program has its own IP address — no; the device has one address on this network for everyone, and what tells the programs apart is the port number. In real life: when you browse a site and take a call at the same time, the operating system separates the two by port numbers alone.",
        "duration": 10
      },
      {
        "id": "number",
        "title": "A 16-bit number",
        "narration": "The idea: a port is a number stored in 16 binary digits (bits), each either 0 or 1, so the number of possible values is two raised to the power 16: on stage a 16-cell register, a large counter climbing from 0 to 65535, and beneath it the equation 2^16 = 65,536. Worked example: 65,536 values that start at 0 and end at 65535, because counting begins at zero so the last value is one less than the total. Common mistake: that the last number in the range is 65536 — no; zero is a value too, so the last number 16 bits can hold is 65535. In real life: the header of every TCP or UDP packet carries a source port and a destination port, each a 16-bit field.",
        "duration": 10
      },
      {
        "id": "wellknown",
        "title": "The well-known doors",
        "narration": "The idea: the numbers 0 to 1023 are reserved for famous services, so any device knows which door to knock on without asking anyone: on stage four lit doors carry 80, 443, 53 and 22, and behind them dim doors numbered 21, 25, 110, 143, 389 and 993. Worked example: door 80 is for web HTTP, 443 for encrypted web HTTPS, 53 for DNS queries and 22 for SSH sessions — all below 1023, inside the well-known range. Common mistake: that the number makes the program what it is, so anything on door 80 must be the web — no; these are agreed conventions, not law, and a server can listen on another port. In real life: when you open an HTTPS address without naming a number, the browser connects to port 443 automatically because that is the agreed one.",
        "duration": 12
      },
      {
        "id": "socket",
        "title": "The full socket",
        "narration": "The idea: an address alone does not identify a conversation endpoint; you need an address-and-port pair called a socket: on stage the server at 93.184.216.34 on the fixed port 443, the client at 192.168.1.10 on the temporary port 51234, and between them a chip reading 93.184.216.34:443 · 192.168.1.10:51234. Worked example: the server socket is 93.184.216.34:443 and the client socket is 192.168.1.10:51234, so the conversation is identified by two addresses and two ports. Common mistake: that the client port equals the server port or is known in advance — no; the server port is fixed and well known, while the client port 51234 is picked by the operating system at connection time from a temporary range. In real life: IANA suggests temporary ports between 49152 and 65535, and 51234 sits in that range, which is why the number differs from one connection to the next.",
        "duration": 12
      },
      {
        "id": "dispatch",
        "title": "Dispatch on arrival",
        "narration": "The idea: when the packet arrives, the operating system reads the destination port and looks it up in its port registry to learn which program receives it: on stage three registry rows: 51234 for the browser, 5004 for the video call and 27015 for the game, and the returning packet is addressed to 51234, so it is handed to the browser alone. Worked example: change the incoming port from 51234 to 5004 and the packet moves to the video call; change it to 27015 and it goes to the game — while the address 192.168.1.10 never changed. Common mistake: that the packet reaches every program and each one picks out what is its own — no; the operating system hands it to exactly one program, by port. In real life: 27015 is the usual port for Steam game servers, and 5004 is a common port for streaming audio and video with RTP. Quick check: a packet arrives at 192.168.1.10 addressed to port 27015 — who receives it? a) the browser b) the video call c) the game. Answer: c — port 27015 is tied to the game in the registry, and the address alone does not decide the program.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "صف من الأبواب المرقّمة من 0 إلى 65535، وحزم ملوّنة تتهادى نحو الباب الصحيح فيتفتح ويتوهج، بينما ترتد الحزم الشاردة عن الأبواب المغلقة.",
    "en": "A row of numbered doors from 0 to 65535; colored packets drift toward the right door, which opens and glows, while stray packets bounce off the closed ones."
  }
};
