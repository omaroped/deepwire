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
      "تخيلوا أن تعملوا من مقهى في مدينة بعيدة وكأنكم تجلسون في مكتبكم: هذا بالضبط ما تفعله الشبكة الافتراضية الخاصة (VPN) — نفق مشفَّر يعبر الإنترنت العام ويصلكم بشبكتكم البعيدة. الفكرة المركزية هي التغليف (Encapsulation): حزمتكم الأصلية — بعنوانها الداخلي — تُختم داخل حزمة خارجية جديدة وجهتها بوابة VPN، فتسافر عبر الإنترنت مكتنفة بالتشفير، ثم تُفك عند البوابة وتواصل طريقها الداخلي كأنها وُلدت هناك. لمن على الطريق — مزود الخدمة، أو نقطة الواي فاي، أو المتلصص — لا يظهر سوى نفق مشفَّر إلى بوابة واحدة.",
      "وللأنفاق نوعان يغطيان معظم الاستخدامات: النفق البعيد (Remote Access) يمنح الموظف المتنقل عنوانًا داخليًا فتصل أدواته إلى خوادم الشركة وفق صلاحياته، والنفق بين المواقع (Site-to-Site) يصل فرعًا كاملًا بالمقر الرئيسي فيعمل الزميلان في الفرعين وكأنهما على الشبكة نفسها. وحماية النفق مسؤولية بروتوكول التشفير: IPsec حزمة المعايير الكلاسيكية في طبقة IP، وOpenVPN الرائج القائم على TLS، وWireGuard الوافد الجديد الأنيق. والحقيقة التي يجب أن تُقال بوضوح: التشفير يحميكم من عيون الطريق، لكنه ينقل الثقة إلى طرف النفق الآخر — فمزود الخدمة التجاري يرى وجهتكم الحقيقية تمامًا كما كان يراها مزودكم الأصلي.",
      "استخدمت المؤسسات هذه التقنية عقودًا لربط الفروع وحماية العاملين عن بُعد، ثم قفزت إلى الوعي العام عام 2020 حين أغلقت الجائحة المكاتب وتحول الملايين إلى العمل من بيوتهم عبر أنفاق شركاتهم. وشهدت البروتوكولات تطهيرًا تاريخيًا: PPTP العتيق الذي يعود إلى عام 1999 ثبتت هشاشته حتى أعلنت مايكروسوفت نفسها التخلي عنه عام 2012، بينما دخل WireGuard النواة الرسمية للينكس في مارس 2020 بنحو أربعة آلاف سطر من الكود فقط — جزء يسير من عشرات آلاف الأسطر في أسلافه. هكذا باتت الأنفاق أسرع وأبسط تدقيقًا وأسهل ثقة."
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
      "وفق قياسات Atlas VPN، قفز استخدام تطبيقات VPN في الولايات المتحدة بنحو 124% خلال مارس 2020 مقارنة بأوائل الشهر مع بدء العمل من المنزل.",
      "بروتوكول PPTP الذي وُثِّق عام 1999 ثبتت هشاشته فأعلنت مايكروسوفت نفسها التخلي عنه عام 2012، ولم يبق له وجود يُعتد به في المنتجات الجديدة.",
      "دخل WireGuard النواة الرسمية للينكس مع الإصدار 5.6 في مارس 2020، وتبنّته خدمات كبرى مثل Mullvad وWARP من Cloudflare."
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
        "narration": "هذا جهازكم في المقهى يحاول الوصول إلى خادم داخلي في شركتكم. انظروا إلى الحزمة وهي تعبر الشبكة العامة: عنوانها الظاهر مكشوف، ومحتواها مقروء — المتلصص على نقطة الواي فاي يرى كل شيء الآن.",
        "duration": 11
      },
      {
        "id": "seal",
        "title": "الختم والتغليف",
        "narration": "الآن تبدأ الشبكة الافتراضية عملها: الحزمة الأصلية تُغلَّف داخل حزمة خارجية جديدة، ووجهة الغلاف هي بوابة الشركة لا الخادم الداخلي. لاحظوا الحزمتين المتداخلتين على الشاشة — الداخلية نائمة داخل الخارجية.",
        "duration": 12
      },
      {
        "id": "tunnel",
        "title": "عبور النفق",
        "narration": "الحزمة المغلَّفة تعبر الإنترنت العام الآن، لكنها تحتمي بنفق مشفَّر: كل ما يراه المتلصص هو بايتات مبهمة تتجه إلى بوابة واحدة. راقبوا شريط التشفير الممتد على طول الطريق — لا فجوة فيه.",
        "duration": 11
      },
      {
        "id": "unwrap",
        "title": "الفتح عند البوابة",
        "narration": "الحزمة بلغت بوابة VPN عند حافة الشركة: الغلاف يُنزع، والتشفير يُفك، والحزمة الأصلية تُمرَّر إلى الشبكة الداخلية بعنوانها الأول. والرد يعود بالطريقة نفسها — يُغلَّف ويُشفَّر ثم يصل إليكم.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "أنفاق لكل حاجة",
        "narration": "المشهد الأخير يوسّع الكادر: موظف متنقل واحد في الأعلى عبر نفق Remote Access، وفرع كامل في الأسفل موصول بنفق Site-to-Site. كلاهما يعمل الآن على الشبكة نفسها وكأن المسافة لا وجود لها.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "open",
        "title": "An exposed road",
        "narration": "Here is your device at the café trying to reach an internal server at your company. Watch the packet cross the public network: its address is exposed, its contents readable — the snoop at the Wi-Fi hotspot sees everything right now.",
        "duration": 11
      },
      {
        "id": "seal",
        "title": "Sealing and wrapping",
        "narration": "Now the virtual private network goes to work: the original packet is wrapped inside a new outer packet, and the outer destination is the company gateway, not the internal server. Notice the two nested packets on screen — the inner one asleep inside the outer.",
        "duration": 12
      },
      {
        "id": "tunnel",
        "title": "Crossing the tunnel",
        "narration": "The wrapped packet now crosses the public internet, but sheltered inside an encrypted tunnel: all the snoop sees is scrambled bytes bound for a single gateway. Watch the encryption band stretching along the entire route — not one gap in it.",
        "duration": 11
      },
      {
        "id": "unwrap",
        "title": "Unwrapping at the gateway",
        "narration": "The packet has reached the VPN gateway at the company's edge: the wrapper is removed, the encryption undone, and the original packet is forwarded onto the internal network with its first address. The reply returns the same way — wrapped, encrypted, and carried back to you.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "A tunnel for every need",
        "narration": "The final scene widens the frame: a single traveling employee above via a Remote Access tunnel, and an entire branch below linked by a Site-to-Site tunnel. Both now operate on the same network as if distance didn't exist.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "حزمة داخلية تنغلق داخل غلاف مشفَّر وتعبر النفق بين مقهى وبوابة شركة، والمتلصص في المنتصف لا يرى سوى بايتات مبهمة.",
    "en": "An inner packet seals inside an encrypted wrapper and crosses the tunnel between café and company gateway, while the mid-path snoop sees nothing but scrambled bytes."
  }
};
