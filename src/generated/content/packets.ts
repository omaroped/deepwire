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
      "مهما كان الملف ضخمًا — فيلم بدقة 4K أو تحديث نظام بحجم جيجابايتات — فإنه لا يسافر ككتلة واحدة. الشبكة تقسّم بياناتكم إلى وحدات صغيرة تسمى الحزم (Packets)، كل حزمة قطعة مستقلة تحمل غلافًا يشرح وجهتها ومصدرها وموقعها من الرسالة. هذا التقسيم هو سر إنترنت قادر على خدمة مليارات المستخدمين في اللحظة نفسها: تتشارك الوصيلة الواحدة حزم الجميع بالتناوب، بدل أن تحجزها رسالة واحدة حتى تكتمل.",
      "تؤلَّف كل حزمة من قسمين: رأس (Header) يسبق الحمولة (Payload)، والحمولة هي البيانات الفعلية — جزء من الصورة أو مقطع من الصوت. أما الرأس فيحمل معلومات التوجيه: عنواني المصدر والوجهة، ورقم الترتيب (Sequence Number) الذي يحدد موقع هذه القطعة ضمن الرسالة، وعداد مدة البقاء (TTL) ينقص عند كل موجِّه تعبره. والحكمة في هذا التصميم أن كل حزمة تُعامَل كمواطن مستقل: يقرأ الموجِّه رأسها فقط ويمررها إلى الطريق الأقل ازدحامًا، فتسلك حزم الرسالة الواحدة مسارات مختلفة وقد تصل بترتيب مختلف أو تتأخر إحداها. وعند الوجهة تتولى أرقام الترتيب إعادة رصف القطع في مواضعها، ويتولى البروتوكول الموثوق طلب ما ضاع منها من جديد.",
      "وُلدت فكرة تبديل الحزم في ستينيات القرن الماضي على يد بول باران ودونالد ديفيز، وكانت قلب شبكة ARPANET التي انطلقت عام 1969، ثم صارت الأساس الذي يقف عليه الإنترنت كله. بدت الفكرة ثورية أمام شبكات الهاتف التي تحجز دائرة كاملة لكل مكالمة، لأنها حولت الاتصال إلى بريد ذكي: لا حجز مسبق، بل قطع تتدفق وتجد طريقها بنفسها. والنتيجة مذهلة الكيل: صفحة ويب واحدة قد تستهلك عشرات إلى مئات الحزم، وبث واحد بدقة 4K يصلكم في شكل ما يقارب 2000 حزمة كل ثانية."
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
      "أول رسالة عبر ARPANET في 29 أكتوبر 1969 كانت كلمة LO: انهار النظام بعد حرفين من محاولة كتابة LOGIN — فكانت أول كلمة سافرت على شكل حزم.",
      "حدّ 1500 بايت لحمولة الحزمة يعود إلى المعايير الأولى للإيثرنت مطلع ثمانينيات القرن الماضي، وما زال سائدًا اليوم بعد أكثر من أربعة عقود رغم قفزات السرعة.",
      "بث واحد بدقة 4K بمعدل نحو 25 ميغابت في الثانية يصل جهازكم في شكل ما يقارب 2000 حزمة كل ثانية — تصل ويعاد رصفها دون أن تشعروا."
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
        "narration": "الصورة الكبيرة على الشاشة تتحلل الآن أمام أعينكم إلى مربعات صغيرة: كل مربع حزمة مستقلة تسافر وحدها. ما تعرفونه «صورة واحدة» يقطع الطريق في الحقيقة عشرات الحزم المنفصلة.",
        "duration": 10
      },
      {
        "id": "anatomy",
        "title": "تشريح الحزمة",
        "narration": "حزمة واحدة تتوقف الآن تحت عدسة المكبِّرة: في مقدمتها الرأس (Header) بحقول مرسومة — المصدر والوجهة ورقم الترتيب — وخلفها الحمولة (Payload) بلون مغاير. الرأس هو المظروف، والحمولة هي الرسالة.",
        "duration": 11
      },
      {
        "id": "paths",
        "title": "كل حزمة تختار طريقها",
        "narration": "الحزم تدخل الآن سحابة الموجِّهات: انظروا كيف تسلك الأولى طريقًا شرقيًا والثانية غربيًا والثالثة طريقًا ثالثًا. لا توجد رحلة جماعية — كل حزمة مواطن مستقل يقرأ الموجِّه رأسه ويوجّهه فورًا.",
        "duration": 12
      },
      {
        "id": "reorder",
        "title": "الوصول والترتيب",
        "narration": "عند الوجهة تصل الحزم مبعثرة: الرابعة سبقت الأولى والثانية في المؤخرة. تظهر أرقام الترتيب الآن فوق كل حزمة، وتُرصف القطع في مواضعها واحدة بعد أخرى حتى تكتمل الصورة بلا فراغ.",
        "duration": 12
      },
      {
        "id": "loss",
        "title": "الضياع وإعادة الإرسال",
        "narration": "حزمة واحدة ضاعت في السحابة ولم تصل مع أخواتها. المتلقي ينتظر مهلة قصيرة ثم يطلب إعادة إرسالها، فتنطلق حزمة بديلة تسلك طريقًا جديدًا — وحين تصل، تكتمل الصورة أخيرًا.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "split",
        "title": "No file travels whole",
        "narration": "The large image on screen is now dissolving before your eyes into small tiles: each tile is an independent packet traveling alone. What you know as \"one picture\" actually crosses the network as dozens of separate packets.",
        "duration": 10
      },
      {
        "id": "anatomy",
        "title": "Anatomy of a packet",
        "narration": "A single packet now stops under the magnifying lens: at its front, the Header with its drawn fields — source, destination, sequence number — and behind it the Payload in a different color. The header is the envelope; the payload is the letter.",
        "duration": 11
      },
      {
        "id": "paths",
        "title": "Every packet picks its path",
        "narration": "The packets now enter the router cloud: watch the first take an eastern path, the second a western one, the third a route of its own. There is no group journey — each packet is an independent citizen whose header the router reads and forwards instantly.",
        "duration": 12
      },
      {
        "id": "reorder",
        "title": "Arrival and ordering",
        "narration": "At the destination the packets arrive scattered: the fourth beat the first, and the second trails behind. Sequence numbers now appear above each packet, and the pieces are shelved into position one after another until the picture completes with no gaps.",
        "duration": 12
      },
      {
        "id": "loss",
        "title": "Loss and retransmission",
        "narration": "One packet got lost in the cloud and never arrived with its sisters. The receiver waits a short timeout, then requests it again — a replacement packet sets out on a fresh route, and when it lands, the picture finally completes.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "قطار حزم مرقّمة يتفكك داخل سحابة الموجِّهات وتتفرق عرباته على المسارات، ثم تجتمع الحزم عند الوجهة فتُرصف بأرقامها حتى تكتمل الصورة.",
    "en": "A numbered packet train loosens inside the router cloud, its cars scatter across paths, then reunite at the destination and shelve into numeric order until the picture completes."
  }
};
