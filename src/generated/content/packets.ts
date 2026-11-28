/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept packets — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const packets: BilingualConcept = {
  "meta": {
    "id": "packets",
    "module": "networking",
    "phase": 1,
    "order": 5,
    "minutes": 7,
    "difficulty": 1
  },
  "ar": {
    "title": "الحزم",
    "tagline": "كيف تسافر البيانات فعليًا",
    "overview": [
      "مهما كان الملف ضخمًا — فيلم بدقة أربعة آلاف بكسل أو تحديث نظام بحجم جيجابايتات — فإنه لا يسافر ككتلة واحدة. الشبكة تقسّم بياناتكم إلى وحدات صغيرة تسمى الحزم، كل حزمة قطعة مستقلة تحمل غلافًا يشرح وجهتها ومصدرها وموقعها من الرسالة. هذا التقسيم هو سر إنترنت قادر على خدمة مليارات المستخدمين في اللحظة نفسها: تتشارك الوصيلة الواحدة حزم الجميع بالتناوب، بدل أن تحجزها رسالة واحدة حتى تكتمل.",
      "تؤلَّف كل حزمة من قسمين: رأس يسبق الحمولة، والحمولة هي البيانات الفعلية — جزء من الصورة أو مقطع من الصوت. أما الرأس فيحمل معلومات التوجيه: عنواني المصدر والوجهة، ورقم الترتيب الذي يحدد موقع هذه القطعة ضمن الرسالة، وعداد مدة البقاء (TTL) ينقص عند كل موجِّه تعبره. والحكمة في هذا التصميم أن كل حزمة تُعامَل كمواطن مستقل: يقرأ الموجِّه رأسها فقط ويمررها إلى الطريق الأقل ازدحامًا، فتسلك حزم الرسالة الواحدة مسارات مختلفة وقد تصل بترتيب مختلف أو تتأخر إحداها. وعند الوجهة تتولى أرقام الترتيب إعادة رصف القطع في مواضعها، ويتولى البروتوكول الموثوق طلب ما ضاع منها من جديد.",
      "وُلدت فكرة تبديل الحزم في ستينيات القرن الماضي على يد بول باران ودونالد ديفيز، وكانت قلب شبكة أربانت التي انطلقت عام 1969، ثم صارت الأساس الذي يقف عليه الإنترنت كله. بدت الفكرة ثورية أمام شبكات الهاتف التي تحجز دائرة كاملة لكل مكالمة، لأنها حولت الاتصال إلى بريد ذكي: لا حجز مسبق، بل قطع تتدفق وتجد طريقها بنفسها. والنتيجة مذهلة الكيل: صفحة ويب واحدة قد تستهلك عشرات إلى مئات الحزم، وبث واحد بدقة أربعة آلاف بكسل يصلكم في شكل ما يقارب 2000 حزمة كل ثانية."
    ],
    "analogy": {
      "title": "الكتاب الممزّق إلى مظاريف",
      "text": "أراد صديقكم في مدينة أخرى نسخةً من كتاب مصوّر ثمين، لكن مكتب البريد لا يقبل إلا البطاقات الصغيرة. فستمزقون الكتاب صفحة صفحة، وتضعون كل صفحة في مظروف مستقل تكتبون عليه العنوانين ورقم الصفحة: «هذه الصفحة 3 من 40». ثم تسلّمون المظاريف لسعاة مختلفين؛ بعضها يسافر بالطائرة وبعضها بالسيارة، ولا يهم أيها وصل أولًا. عند الاستلام يرتب صديقكم الصفحات بأرقامها فيجمع الكتاب كاملًا، ويكتب إليكم: «مظروف رقم 17 لم يصل» — فتعيدون إرسال صفحته فقط."
    },
    "keyTerms": [
      {
        "term": "Packet",
        "ar": "الحزمة",
        "definition": "وحدة السفر الأساسية في الشبكات: رأس يحدد الوجهة وحمولة تحمل جزءًا من البيانات."
      },
      {
        "term": "Header",
        "ar": "الرأس",
        "definition": "القسم الأمامي من الحزمة؛ يحمل عنواني المصدر والوجهة ورقم الترتيب ومعلومات التوجيه."
      },
      {
        "term": "Payload",
        "ar": "الحمولة",
        "definition": "البيانات الفعلية التي تسافر لصالح التطبيق، مقابل معلومات التوجيه في الرأس."
      },
      {
        "term": "MTU",
        "ar": "وحدة النقل القصوى",
        "definition": "أكبر حمولة تستطيع حزمة واحدة حملها على الشبكة، ونحوها 1500 بايت في شبكات الإيثرنت."
      },
      {
        "term": "Sequence Number",
        "ar": "رقم الترتيب",
        "definition": "رقم يحفظ موقع الحزمة ضمن رسالتها ليعاد تجميع الرسالة بترتيبها الصحيح."
      },
      {
        "term": "TTL",
        "ar": "مدة البقاء",
        "definition": "عداد في رأس IP ينقصه كل موجِّه، وعند بلوغه الصفر تُتلف الحزمة كي لا تتيه إلى الأبد."
      }
    ],
    "realWorld": [
      "أول رسالة عبر أربانت في 29 أكتوبر 1969 كانت كلمة «لُو»: انهار النظام بعد حرفين من محاولة كتابة كلمة الدخول «لوجين» — فكانت أول كلمة سافرت على شكل حزم.",
      "حدّ 1500 بايت لحمولة الحزمة يعود إلى المعايير الأولى للإيثرنت مطلع ثمانينيات القرن الماضي، وما زال سائدًا اليوم بعد أكثر من أربعة عقود رغم قفزات السرعة.",
      "بث واحد بدقة أربعة آلاف بكسل بمعدل نحو 25 ميغابت في الثانية يصل جهازكم في شكل ما يقارب 2000 حزمة كل ثانية — تصل ويعاد رصفها دون أن تشعروا."
    ]
  },
  "en": {
    "title": "Packets",
    "tagline": "How data actually travels",
    "overview": [
      "No matter how huge the file — a 4K movie or a multi-gigabyte system update — it never travels as one block. The network slices your data into small units called Packets, each an independent piece carrying an envelope that explains its destination, source, and position within the message. This slicing is the secret of an internet able to serve billions of users at once: a single link carries everyone's packets in rotation instead of being reserved by one message until it completes.",
      "Every packet is built from two parts: a Header that precedes the Payload, and the payload itself — the actual data, one piece of the picture or a slice of the sound. The header carries routing information: source and destination addresses, a Sequence Number fixing this piece's place in the message, and a TTL counter that ticks down at every router it crosses. The wisdom of the design is that every packet is treated as an independent citizen: a router reads only its header and forwards it along the least congested path, so the packets of a single message may take different routes, arrive out of order, or lose one of their own. At the destination, the sequence numbers re-shelve the pieces into position, and the reliable protocol requests a fresh copy of whatever was lost.",
      "The idea of packet switching was born in the 1960s with Paul Baran and Donald Davies, became the beating heart of ARPANET when it launched in 1969, and grew into the foundation of the entire internet. It seemed revolutionary against telephone networks that reserved a full circuit for every call, because it turned communication into smart mail: no advance reservation — just pieces flowing and finding their own way. The result is astonishing in scale: a single web page may consume dozens to hundreds of packets, and a single 4K stream reaches your device as roughly 2,000 packets every second."
    ],
    "analogy": {
      "title": "The book torn into envelopes",
      "text": "A friend in another city wants a copy of a precious photo book, but the post office accepts only small cards. So you tear the book page by page, slip each page into its own envelope, and write on it both addresses plus the page number: \"this is page 3 of 40.\" Then you hand the envelopes to different carriers; some travel by plane and some by car, and it doesn't matter which arrives first. On arrival your friend sorts the pages by their numbers and rebuilds the whole book — then writes back: \"envelope 17 never came,\" and you resend that one page alone."
    },
    "keyTerms": [
      {
        "term": "Packet",
        "ar": "Packet",
        "definition": "The fundamental unit of network travel: a header naming the destination plus a payload carrying a piece of the data."
      },
      {
        "term": "Header",
        "ar": "Header",
        "definition": "The packet's front section; carries source and destination addresses, the sequence number and routing info."
      },
      {
        "term": "Payload",
        "ar": "Payload",
        "definition": "The actual data traveling on behalf of the application, as opposed to the header's routing information."
      },
      {
        "term": "MTU",
        "ar": "Maximum transmission unit",
        "definition": "The largest payload a single packet can carry on a network — about 1500 bytes on Ethernet."
      },
      {
        "term": "Sequence Number",
        "ar": "Sequence number",
        "definition": "A number preserving a packet's position within its message so the message reassembles in correct order."
      },
      {
        "term": "TTL",
        "ar": "Time to live",
        "definition": "A counter in the IP header each router decrements; at zero the packet is destroyed so it can't wander forever."
      }
    ],
    "realWorld": [
      "The first message over ARPANET on October 29, 1969 was the word LO: the system crashed two letters into typing LOGIN — making it the first word ever to travel as packets.",
      "The 1,500-byte payload limit dates back to Ethernet's earliest standards in the early 1980s and still dominates today, more than four decades later, despite leaps in speed.",
      "A single 4K stream at about 25 megabits per second reaches your device as roughly 2,000 packets every second — arriving and reassembling without your ever noticing."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "split",
        "title": "لا ملف يسافر كاملًا",
        "narration": "الفكرة: لا يسافر ملف كاملًا عبر الشبكة، بل يُقطَّع عند المرسل إلى قطع صغيرة كل واحدة حزمة مستقلة: على المسرح صورة تتحلل إلى 15 مربعًا (5 × 3)، كل مربع حزمة تسافر وحدها. مثال بالأرقام: 15 مربعًا على المسرح للتوضيح؛ أما صورة حقيقية حجمها 1 ميغابايت فتحتاج نحو 685 حزمة، لأن كل حزمة تحمل نحو 1460 بايتًا (مليون بايت ÷ ⁦1460⁩). خطأ شائع: أن الملف يسافر كتلة واحدة ثم يُقطَّع عند الوصول — لا؛ يُقطَّع عند المرسل، ويُجمَّع عند المستلم. في الواقع: أقصى حجم لحمولة إطار الإيثرنت عادةً 1500 بايت، ولهذا لا تتجاوز الحزمة هذا الحجم تقريبًا.",
        "duration": 10
      },
      {
        "id": "anatomy",
        "title": "تشريح الحزمة",
        "narration": "الفكرة: كل حزمة لها رأس ثم حمولة: الرأس هو المظروف الذي يقرؤه الموجِّه، والحمولة هي الرسالة التي لا تهم الطريق: على المسرح مكبِّرة تُظهر الرأس بثلاثة حقول وخلفه الحمولة بلون مغاير. مثال بالأرقام: الحقول الثلاثة: المصدر ⁦192.168.1.10⁩ والوجهة ⁦93.184.216.34⁩ ورقم الترتيب ⁦#7⁩. خطأ شائع: أن الحمولة هي التي توجّه الحزمة — لا؛ الموجِّه يقرأ الرأس وحده ولا يفتح الحمولة ليقرر. في الواقع: رأس ⁦IPv4⁩ لا يقل عن 20 بايتًا ورأس ⁦TCP⁩ لا يقل عن 20 أخرى، فيتبقى من 1500 بايت نحو 1460 للحمولة.",
        "duration": 11
      },
      {
        "id": "paths",
        "title": "كل حزمة تختار طريقها",
        "narration": "الفكرة: كل حزمة مواطن مستقل: تدخل سحابة الموجِّهات فيقرأ كل موجِّه رأسها ويقرر طريقها فورًا، وقد تسلك الحزم طرقًا مختلفة: على المسرح ثلاث حزم تسلك الأولى المسار العلوي والثانية المسار المستقيم في الوسط والثالثة المسار السفلي. مثال بالأرقام: 3 حزم و3 مسارات مختلفة، ولا يوجد مسار واحد تتبعه الثلاث معًا. خطأ شائع: أن الحزم المتتالية تسلك الطريق نفسه دائمًا — لا؛ كل موجِّه يقرر لكل حزمة على حدة، وقد يتغير الاختيار بين حزمة وأخرى. في الواقع: الأمر ⁦traceroute⁩ يُظهر مسار حزمة واحدة، لكن المسار قد يختلف في المرة التالية.",
        "duration": 12
      },
      {
        "id": "reorder",
        "title": "الوصول والترتيب",
        "narration": "الفكرة: الحزم تصل مبعثرة، ويعيد رقم الترتيب في الرأس كل قطعة إلى موضعها: على المسرح تصل الحزم بالترتيب #4 ثم #1 ثم #3 ثم #5 ثم #2، وتُرصف في خمسة مواضع من 1 إلى 5 حتى تكتمل الصورة. مثال بالأرقام: ترتيب الوصول 4 ثم 1 ثم 3 ثم 5 ثم 2، وترتيب الرصف 1 ثم 2 ثم 3 ثم 4 ثم 5. خطأ شائع: أن وصول الحزم مبعثرة يعني أنها تالفة — لا؛ هذا شائع وطبيعي، والرقم هو الذي يعيد الترتيب. في الواقع: ⁦TCP⁩ يرقّم البيانات في كل اتجاه ويرتّبها عند المستلم قبل تسليمها للتطبيق.",
        "duration": 12
      },
      {
        "id": "loss",
        "title": "الضياع وإعادة الإرسال",
        "narration": "الفكرة: الشبكة قد تفقد حزمة، فيلاحظ المستلم الفجوة في الأرقام، وينتظر مهلة قصيرة، ثم يطلب إعادة إرسال الحزمة الناقصة وحدها: على المسرح تصل 5 حزم هي #1 و#2 و#4 و#5 و#6، وينقص #3، فيُطلب من جديد وتسلك البديلة طريقًا جديدًا. مثال بالأرقام: وصل 5 من 6 حزم، والناقص #3 وحده؛ وبعد وصول البديلة يصبح العدد 6 من 6. خطأ شائع: أن الضياع يعني إعادة إرسال الملف كله من البداية — لا؛ تُعاد الحزمة الناقصة وحدها. في الواقع: ⁦TCP⁩ يعيد الإرسال عند انتهاء مهلة، أو أسرع من ذلك حين تصله ثلاثة إقرارات مكررة. سؤال سريع: وصلت الحزم 1 و2 و4 و5 و6، فماذا يُعاد؟ أ) كل الحزم ب) الحزمة #3 وحدها ج) لا شيء. الجواب: ب — الرقم الناقص هو #3 فتُعاد وحدها.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "split",
        "title": "No file travels whole",
        "narration": "The idea: a file never travels whole across the network; it is cut at the sender into small pieces, each an independent packet: on stage a picture dissolves into 15 tiles (5 × 3), each tile a packet traveling alone. Worked example: 15 tiles on stage for clarity; a real 1 MB picture needs about 685 packets, since each packet carries about 1460 bytes (مليون بايت ÷ ⁦1460⁩). Common mistake: that the file travels as one block and is cut up on arrival — no; it is cut at the sender and reassembled at the receiver. In real life: the largest Ethernet frame payload is typically 1500 bytes, which is why a packet stays about that size at most.",
        "duration": 10
      },
      {
        "id": "anatomy",
        "title": "Anatomy of a packet",
        "narration": "The idea: every packet has a header and a payload: the header is the envelope the router reads, and the payload is the letter the road does not care about: on stage a magnifier shows the header with three fields and the payload behind it in a different color. Worked example: the three fields: source ⁦192.168.1.10⁩, destination ⁦93.184.216.34⁩ and sequence number ⁦#7⁩. Common mistake: that the payload is what steers the packet — no; the router reads the header alone and does not open the payload to decide. In real life: an ⁦IPv4⁩ header is at least 20 bytes and a ⁦TCP⁩ header at least 20 more, leaving about 1460 of 1500 bytes for the payload.",
        "duration": 11
      },
      {
        "id": "paths",
        "title": "Every packet picks its path",
        "narration": "The idea: every packet is an independent citizen: it enters the router cloud, each router reads its header and decides its route at once, and packets may take different roads: on stage three packets, the first taking the upper path, the second the straight path through the middle and the third the lower path. Worked example: 3 packets and 3 different paths, with no single path all three follow together. Common mistake: that consecutive packets always take the same road — no; each router decides for every packet separately, and the choice can change from one packet to the next. In real life: the ⁦traceroute⁩ command shows the path of one packet, but the path may differ next time.",
        "duration": 12
      },
      {
        "id": "reorder",
        "title": "Arrival and ordering",
        "narration": "The idea: packets arrive scattered, and the sequence number in the header returns each piece to its place: on stage the packets arrive in the order #4, #1, #3, #5, #2 and are shelved into five slots from 1 to 5 until the picture completes. Worked example: arrival order 4, 1, 3, 5, 2 and shelving order 1, 2, 3, 4, 5. Common mistake: that packets arriving scattered means they are damaged — no; this is common and normal, and the number is what restores the order. In real life: ⁦TCP⁩ numbers data in each direction and orders it at the receiver before handing it to the application.",
        "duration": 12
      },
      {
        "id": "loss",
        "title": "Loss and retransmission",
        "narration": "The idea: the network can lose a packet, so the receiver notices the gap in the numbers, waits a short timeout, then asks for the missing packet alone to be sent again: on stage 5 packets arrive, #1, #2, #4, #5 and #6, with #3 missing, so it is requested again and the replacement takes a fresh route. Worked example: 5 of 6 packets arrived and #3 alone is missing; once the replacement lands the count becomes 6 of 6. Common mistake: that a loss means resending the whole file from the start — no; only the missing packet is resent. In real life: ⁦TCP⁩ retransmits after a timeout expires, or sooner when three duplicate acknowledgments arrive. Quick check: packets 1, 2, 4, 5 and 6 arrived — what is resent? a) all packets b) packet #3 alone c) nothing. Answer: b — the missing number is #3, so it alone is resent.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "قطار حزم مرقّمة يتفكك داخل سحابة الموجِّهات وتتفرق عرباته على المسارات، ثم تجتمع الحزم عند الوجهة فتُرصف بأرقامها حتى تكتمل الصورة.",
    "en": "A numbered packet train loosens inside the router cloud, its cars scatter across paths, then reunite at the destination and shelve into numeric order until the picture completes."
  }
};
