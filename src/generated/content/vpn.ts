/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept vpn — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const vpn: BilingualConcept = {
  "meta": {
    "id": "vpn",
    "module": "networking",
    "phase": 3,
    "order": 5,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "الشبكة الافتراضية الخاصة VPN",
    "tagline": "نفق خاص عبر شبكة عامة",
    "overview": [
      "تخيلوا أن تعملوا من مقهى في مدينة بعيدة وكأنكم تجلسون في مكتبكم: هذا بالضبط ما تفعله الشبكة الافتراضية الخاصة (VPN) — نفق مشفَّر يعبر الإنترنت العام ويصلكم بشبكتكم البعيدة. الفكرة المركزية هي التغليف: حزمتكم الأصلية — بعنوانها الداخلي — تُختم داخل حزمة خارجية جديدة وجهتها بوابة VPN، فتسافر عبر الإنترنت مكتنفة بالتشفير، ثم تُفك عند البوابة وتواصل طريقها الداخلي كأنها وُلدت هناك. لمن على الطريق — مزود الخدمة، أو نقطة الواي فاي، أو المتلصص — لا يظهر سوى نفق مشفَّر إلى بوابة واحدة.",
      "وللأنفاق نوعان يغطيان معظم الاستخدامات: النفق البعيد يمنح الموظف المتنقل عنوانًا داخليًا فتصل أدواته إلى خوادم الشركة وفق صلاحياته، والنفق بين المواقع يصل فرعًا كاملًا بالمقر الرئيسي فيعمل الزميلان في الفرعين وكأنهما على الشبكة نفسها. وحماية النفق مسؤولية بروتوكول التشفير: IPsec حزمة المعايير الكلاسيكية في طبقة IP، وOpenVPN الرائج القائم على TLS، وWireGuard الوافد الجديد الأنيق. والحقيقة التي يجب أن تُقال بوضوح: التشفير يحميكم من عيون الطريق، لكنه ينقل الثقة إلى طرف النفق الآخر — فمزود الخدمة التجاري يرى وجهتكم الحقيقية تمامًا كما كان يراها مزودكم الأصلي.",
      "استخدمت المؤسسات هذه التقنية عقودًا لربط الفروع وحماية العاملين عن بُعد، ثم قفزت إلى الوعي العام عام 2020 حين أغلقت الجائحة المكاتب وتحول الملايين إلى العمل من بيوتهم عبر أنفاق شركاتهم. وشهدت البروتوكولات تطهيرًا تاريخيًا: بروتوكول الأنفاق من نقطة إلى نقطة العتيق الذي يعود إلى عام 1999 ثبتت هشاشته حتى أعلنت مايكروسوفت نفسها التخلي عنه عام 2012، بينما دخل WireGuard النواة الرسمية للينكس في مارس 2020 بنحو أربعة آلاف سطر من الكود فقط — جزء يسير من عشرات آلاف الأسطر في أسلافه. هكذا باتت الأنفاق أسرع وأبسط تدقيقًا وأسهل ثقة."
    ],
    "analogy": {
      "title": "المصفحة البنكية عبر شوارع المدينة",
      "text": "أرسلوا بريدًا عاديًا من مقهاكم إلى الإدارة فيُقرأ في كل صندوق تمر به؛ هذا هو الإنترنت المجرد. أما VPN فهو أن تختموا وثيقتكم السرية في مظروف، ثم تسلّموه لسيارة مصفحة تابعة للبنك: تجوب الشوارع المزدحمة والجميع يراها، لكن لا أحد يعرف محتواها ولا عنوانها النهائي — فقط حارس بوابة البنك يفتحها ويوصلها إلى صاحبها في الداخل. عنوان المرسل الظاهر هو مقر البنك لا مقهاكم، وعند العودة تسلك الردود المصفحة نفسها بالاتجاه المعاكس."
    },
    "keyTerms": [
      {
        "term": "Tunnel",
        "ar": "النفق",
        "definition": "ممر مشفَّر تعبره الحزم كاملة بين طرفين عبر شبكة عامة."
      },
      {
        "term": "Encapsulation",
        "ar": "التغليف",
        "definition": "لفّ الحزمة الأصلية بترويسات خارجية جديدة حتى تعبر الإنترنت بوجهة البوابة."
      },
      {
        "term": "IPsec",
        "ar": "حزمة أمان IP",
        "definition": "مجموعة معايير IETF تؤمّن الأنفاق في طبقة IP للمواقع والعملاء."
      },
      {
        "term": "WireGuard",
        "ar": "واير جارد",
        "definition": "بروتوكول أنفاق حديث بنحو أربعة آلاف سطر، شهير ببساطته وسرعته."
      },
      {
        "term": "VPN Gateway",
        "ar": "بوابة VPN",
        "definition": "الطرف الذي ينهي النفق ويفك التغليف ويمرر الحزم إلى الشبكة الداخلية."
      }
    ],
    "realWorld": [
      "وفق قياسات «أتلس»، قفز استخدام تطبيقات VPN في الولايات المتحدة بنحو 124% خلال مارس 2020 مقارنة بأوائل الشهر مع بدء العمل من المنزل.",
      "بروتوكول الأنفاق من نقطة إلى نقطة الذي وُثِّق عام 1999 ثبتت هشاشته فأعلنت مايكروسوفت نفسها التخلي عنه عام 2012، ولم يبق له وجود يُعتد به في المنتجات الجديدة.",
      "دخل WireGuard النواة الرسمية للينكس مع الإصدار 5.6 في مارس 2020، وتبنّته خدمات كبرى مثل «مولفاد» و«وورب» من Cloudflare."
    ]
  },
  "en": {
    "title": "Virtual Private Network",
    "tagline": "A private tunnel over a public network",
    "overview": [
      "Imagine working from a café in a distant city as if you were sitting at your office desk: that is precisely what a Virtual Private Network (VPN) does — an encrypted tunnel crossing the public internet and connecting you to your faraway network. The central idea is Encapsulation: your original packet — with its internal destination address — is sealed inside a new outer packet addressed to the VPN gateway, travels across the internet wrapped in encryption, and is unwrapped at the gateway to continue its internal journey as if born there. To anyone on the path — the ISP, the Wi-Fi hotspot, a snoop — nothing shows but an encrypted tunnel to a single gateway.",
      "Two tunnel types cover most uses: the Remote Access tunnel grants a traveling employee an internal address so their tools reach company servers under their privileges, while the Site-to-Site tunnel links an entire branch to headquarters so two colleagues work as if on one network. Guarding the tunnel is the encryption protocol's job: IPsec, the classic standards suite at the IP layer; OpenVPN, the TLS-based favorite; and WireGuard, the elegant newcomer. And one truth deserves plain words: encryption protects you from eyes on the road, but it transfers trust to the other end of the tunnel — a commercial provider sees your true destination exactly as your original ISP did.",
      "Enterprises ran this technology for decades to link branches and protect remote workers, and it leapt into public awareness in 2020 when the pandemic closed offices and millions switched to working from home over corporate tunnels. The protocols went through a historic cleansing: ancient PPTP, documented in 1999, proved fragile enough that Microsoft itself deprecated it in 2012, while WireGuard entered the official Linux kernel in March 2020 with roughly four thousand lines of code — a fraction of the tens of thousands in its predecessors. Tunnels thereby became faster, easier to audit, and easier to trust."
    ],
    "analogy": {
      "title": "The armored bank van through city streets",
      "text": "Send ordinary mail from your café to headquarters and it can be read at every box it passes; that is the bare internet. A VPN is sealing your confidential document in an envelope and handing it to the bank's armored van: it roams crowded streets and everyone sees it, but no one knows its contents or final address — only the guard at the bank gate opens it and delivers it to its recipient inside. The visible sender address is the bank's headquarters, not your café, and on the way back the replies ride the same armored van in the opposite direction."
    },
    "keyTerms": [
      {
        "term": "Tunnel",
        "ar": "Tunnel",
        "definition": "An encrypted passage through which whole packets travel between two ends across a public network."
      },
      {
        "term": "Encapsulation",
        "ar": "Encapsulation",
        "definition": "Wrapping the original packet in new outer headers so it crosses the internet bound for the gateway."
      },
      {
        "term": "IPsec",
        "ar": "IP security suite",
        "definition": "A set of IETF standards securing tunnels at the IP layer for sites and clients."
      },
      {
        "term": "WireGuard",
        "ar": "WireGuard",
        "definition": "A modern tunneling protocol of roughly four thousand lines, famed for simplicity and speed."
      },
      {
        "term": "VPN Gateway",
        "ar": "VPN gateway",
        "definition": "The endpoint that terminates the tunnel, unwraps the packets, and forwards them onto the internal network."
      }
    ],
    "realWorld": [
      "According to Atlas VPN measurements, US VPN usage jumped about 124% during March 2020 compared with the start of the month, as work-from-home began.",
      "PPTP, documented in 1999, proved so fragile that Microsoft itself deprecated it in 2012, and it no longer seriously appears in new products.",
      "WireGuard entered the official Linux kernel with release 5.6 in March 2020, and major services adopted it — including Mullvad and Cloudflare's WARP."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "open",
        "title": "طريق مكشوف",
        "narration": "الفكرة: دون VPN تعبر الحزمة الشبكة العامة كما هي، فيقرأ كل من يتنصت عليها ما فيها: على المسرح حزمة من جهازكم في المقهى إلى خادم داخلي في الشركة، وعليها مكتوب ⁦GET /report · 10.0.1.20 ← 10.0.5.7⁩، والمتلصص على الواي فاي يرى كل شيء. مثال بالأرقام: ثلاثة أشياء مقروءة في الحزمة: المصدر ⁦10.0.5.7⁩ والوجهة ⁦10.0.1.20⁩ والطلب ⁦GET /report⁩. خطأ شائع: أن العنوان ⁦10.0.1.20⁩ يمكن الوصول إليه من المقهى مباشرة — لا؛ هو عنوان خاص داخل الشركة لا يُوجَّه عبر الإنترنت العام، ولهذا يلزم نفق. في الواقع: على شبكة واي فاي مفتوحة غير مشفَّرة يستطيع أي جهاز قريب التقاط ما يمر بها بأداة مثل ⁦Wireshark⁩.",
        "duration": 11
      },
      {
        "id": "seal",
        "title": "الختم والتغليف",
        "narration": "الفكرة: الـVPN يضع الحزمة الأصلية داخل حزمة خارجية جديدة وجهتها بوابة الشركة لا الخادم، فلا يرى الطريق إلا الغلاف: على المسرح حزمتان متداخلتان، الخارجية نحو ⁦203.0.113.7⁩ (بوابة VPN) والداخلية نائمة داخلها نحو ⁦10.0.1.20⁩. مثال بالأرقام: حزمة واحدة بعنوانين: وجهة الغلاف ⁦203.0.113.7⁩ وهي التي يقرؤها كل موجِّه في الطريق، ووجهة الداخل ⁦10.0.1.20⁩ وهي مخفية؛ ومصدر الغلاف هو العنوان العام للمقهى ⁦198.51.100.23⁩، وغلاف ⁦WireGuard⁩ حزمة ⁦UDP⁩ إلى المنفذ ⁦51820⁩. خطأ شائع: أن الغلاف يغيّر الحزمة الأصلية — لا؛ تبقى كما هي بعنوانها ومحتواها، ويُضاف حولها غلاف فقط. في الواقع: ⁦WireGuard⁩ يغلّف الحزم داخل ⁦UDP⁩ ومنفذه الافتراضي ⁦51820⁩، وتفعل ⁦IPsec⁩ و⁦OpenVPN⁩ الشيء نفسه بأشكال مختلفة.",
        "duration": 12
      },
      {
        "id": "tunnel",
        "title": "عبور النفق",
        "narration": "الفكرة: النفق ليس كابلًا خاصًا، بل مسار عبر الإنترنت نفسه لكن محتواه مشفَّر من أوله إلى آخره: على المسرح شريط تشفير يمتد على طول الطريق بين المقهى والبوابة دون فجوة، والمتلصص لا يرى إلا بايتات مبهمة. مثال بالأرقام: كان المتلصص يقرأ 3 أشياء في الخطوة الأولى (⁦10.0.5.7⁩ و⁦10.0.1.20⁩ و⁦GET /report⁩)، والآن يقرأ صفرًا منها، ويبقى أمامه وجهة واحدة هي ⁦203.0.113.7⁩، في الترويسة الخارجية المقروءة ⁦198.51.100.23⁩ ← ⁦203.0.113.7⁩ · ⁦UDP⁩ ⁦51820⁩. خطأ شائع: أن الـVPN يجعل صاحبه مجهولًا تمامًا — لا؛ الشبكة ما زالت ترى أنكم تتصلون بالبوابة ⁦203.0.113.7⁩ وتعرف حجم الحزم وتوقيتها، والمخفي هو المحتوى والوجهة الحقيقية. في الواقع: ⁦WireGuard⁩ يشفّر بخوارزمية ⁦ChaCha20⁩ بينما يستخدم ⁦IPsec⁩ غالبًا ⁦AES⁩.",
        "duration": 11
      },
      {
        "id": "unwrap",
        "title": "الفتح عند البوابة",
        "narration": "الفكرة: عند البوابة ينتهي النفق: يُنزع الغلاف ويُفك التشفير وتُمرَّر الحزمة الأصلية إلى الشبكة الداخلية بعنوانها الأول، ويعود الرد بالطريقة نفسها. على المسرح الغلاف يُنزع عند بطاقة البوابة فتظهر الحزمة الداخلية بعنوانها الأول وتكمل طريقها، ويعود سهم الرد إلى البوابة ليُغلَّف من جديد. مثال بالأرقام: غلاف واحد يُنزع عند ⁦203.0.113.7⁩، فيصير العنوانان عنوانًا واحدًا وتخرج حزمة وجهتها ⁦10.0.1.20⁩، ثم يُغلَّف الرد مرة ثانية ويعود إلى المقهى. خطأ شائع: أن الرد يعود من الخادم إلى المقهى مباشرة — لا؛ يعود إلى البوابة أولًا لتغلّفه وتشفّره ثم يصلكم. في الواقع: حين تتصلون بشبكة جامعتكم أو شركتكم من البيت عبر برنامج VPN، فهذا الفتح والتغليف يتم عند بوابتها.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "أنفاق لكل حاجة",
        "narration": "الفكرة: فكرة النفق نفسها تخدم حاجتين: موظف متنقل واحد ينضم إلى شبكة الشركة، وفرع كامل يتصل بها دائمًا، فتبدو الشبكات كأن المسافة بينها غير موجودة. مثال بالأرقام: نفقان على المسرح: نفق الوصول البعيد يصل جهازًا واحدًا (1) بالشركة، ونفق الموقعين يصل شبكة فرع كاملة بها، وكلاهما يعمل في الوقت نفسه. خطأ شائع: أن الـVPN يسرّع الاتصال أو يحميكم من الفيروسات — لا؛ هو يؤمّن المسار فقط ويضيف غلافًا قد يزيد الكلفة قليلًا. في الواقع: الموظف يشغّل برنامجًا على جهازه، أما الفرع فيُضبط النفق بين موجِّهه وبوابة الشركة فلا يحتاج موظفوه إلى شيء. سؤال سريع: موظف متنقل واحد يريد دخول شبكة الشركة من مقهى، أي نفق يناسبه؟ أ) نفق الموقعين ب) نفق الوصول البعيد ج) لا يحتاج نفقًا. الجواب: ب — نفق الوصول عن بعد لجهاز واحد، أما نفق الموقعين فيصل شبكة كاملة.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "open",
        "title": "An exposed road",
        "narration": "The idea: without a VPN the packet crosses the public network as-is, so anyone eavesdropping reads what is in it: on stage a packet from your device at the café to an internal company server, labelled ⁦10.0.5.7 → 10.0.1.20 · GET /report⁩, and the Wi-Fi snoop sees everything. Worked example: three readable things in the packet: the source ⁦10.0.5.7⁩, the destination ⁦10.0.1.20⁩ and the request ⁦GET /report⁩. Common mistake: that ⁦10.0.1.20⁩ can be reached directly from the café — no; it is a private address inside the company that is not routed across the public internet, which is why a tunnel is needed. In real life: on an open, unencrypted Wi-Fi network any nearby device can capture what passes, with a tool such as ⁦Wireshark⁩.",
        "duration": 11
      },
      {
        "id": "seal",
        "title": "Sealing and wrapping",
        "narration": "The idea: the VPN places the original packet inside a new outer packet addressed to the company gateway, not the server, so the road sees only the wrapper: on stage two nested packets, the outer one toward ⁦203.0.113.7⁩ (the VPN gateway) and the inner one asleep inside it toward ⁦10.0.1.20⁩. Worked example: one packet, two addresses: the wrapper's destination ⁦203.0.113.7⁩ is what every router on the path reads, and the inside destination ⁦10.0.1.20⁩ is hidden; the wrapper's source is the café's public address ⁦198.51.100.23⁩, and a WireGuard wrapper is a ⁦UDP⁩ packet to port ⁦51820⁩. Common mistake: that the wrapper changes the original packet — no; it stays as it was, address and contents, and a wrapper is merely added around it. In real life: ⁦WireGuard⁩ wraps packets inside ⁦UDP⁩ with the default port ⁦51820⁩, and ⁦IPsec⁩ and ⁦OpenVPN⁩ do the same in different forms.",
        "duration": 12
      },
      {
        "id": "tunnel",
        "title": "Crossing the tunnel",
        "narration": "The idea: the tunnel is not a private cable but a path across the same internet whose contents are encrypted end to end: on stage an encryption band runs the whole road between café and gateway with no gap, and the snoop sees only scrambled bytes. Worked example: the snoop read 3 things in step one (⁦10.0.5.7⁩, ⁦10.0.1.20⁩ and ⁦GET /report⁩); now he reads zero of them, and one destination remains in front of him: ⁦203.0.113.7⁩, in the readable outer header ⁦198.51.100.23 → 203.0.113.7 · UDP 51820⁩. Common mistake: that a VPN makes you fully anonymous — no; the network still sees you talking to the gateway ⁦203.0.113.7⁩ and still knows packet sizes and timing; what is hidden is the content and the real destination. In real life: ⁦WireGuard⁩ encrypts with the ⁦ChaCha20⁩ cipher while ⁦IPsec⁩ most often uses ⁦AES⁩.",
        "duration": 11
      },
      {
        "id": "unwrap",
        "title": "Unwrapping at the gateway",
        "narration": "The idea: the tunnel ends at the gateway: the wrapper comes off, the encryption is undone, and the original packet is forwarded onto the internal network with its first address, while the reply returns the same way. On stage the wrapper comes off at the gateway card, the inner packet appears with its first address and carries on, and the reply arrow returns to the gateway to be wrapped again. Worked example: one wrapper is removed at ⁦203.0.113.7⁩, so two addresses become one and a packet leaves addressed to ⁦10.0.1.20⁩; then the reply is wrapped a second time and returns to the café. Common mistake: that the reply goes from the server straight back to the café — no; it returns to the gateway first, which wraps and encrypts it before it reaches you. In real life: when you connect to your university or company network from home through a VPN program, this unwrapping and wrapping happens at its gateway.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "A tunnel for every need",
        "narration": "The idea: the same tunnel idea serves two needs: a single traveling employee joining the company network, and a whole branch linked permanently, so the networks behave as if the distance between them did not exist. Worked example: two tunnels on stage: a ⁦Remote Access⁩ tunnel joins one device (1) to the company, and a ⁦Site-to-Site⁩ tunnel joins an entire branch network to it, both working at the same time. Common mistake: that a VPN speeds up the connection or shields you from viruses — no; it secures the path only and adds a wrapper that can cost slightly more. In real life: the employee runs a program on their device, while for a branch the tunnel is configured between its router and the company gateway, so its staff need do nothing. Quick check: one traveling employee wants into the company network from a café — which tunnel fits? a) ⁦Site-to-Site⁩ b) ⁦Remote Access⁩ c) no tunnel needed. Answer: b — remote access serves a single device, while ⁦Site-to-Site⁩ joins a whole network.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "حزمة داخلية تنغلق داخل غلاف مشفَّر وتعبر النفق بين مقهى وبوابة شركة، والمتلصص في المنتصف لا يرى سوى بايتات مبهمة.",
    "en": "An inner packet seals inside an encrypted wrapper and crosses the tunnel between café and company gateway, while the mid-path snoop sees nothing but scrambled bytes."
  },
  "motionIdeas": [
    {
      "id": "shared-ground",
      "ar": "عبارة (على الشبكة نفسها) تظهر أخيرًا بعد النفقين — الطرفان صارا كأنهما على شبكة واحدة",
      "en": "the caption (on the same network) fades in last, after both tunnels — the far ends now behave as one network",
      "steps": []
    }
  ]
};
