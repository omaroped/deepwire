/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-distributed — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbDistributed: BilingualConcept = {
  "meta": {
    "id": "rb-distributed",
    "module": "robotics",
    "phase": 3,
    "order": 2,
    "minutes": 8,
    "difficulty": 3
  },
  "ar": {
    "title": "الأنظمة الموزعة",
    "tagline": "روبوتات متعددة، هدف واحد",
    "overview": [
      "هناك مهام لا يعالجها روبوت واحد مهما قوي: مسح مستودع كامل، أو نقل رفّ ثقيل، أو البحث في منطقة كارثية شاسعة. والحل هو النظام الموزع (Distributed System): عدة روبوتات مستقلة الحساب تتصل عبر شبكة وتتعاون على هدف واحد، فيغدو السرب كله — بالتعريف — شبكة حاسوبية تمشي على عجلات. والقسمة تمنح ثلاث هدايا: سرعة التوازي، ومتانة لا تسقط بسقوط فرد واحد، وتكلفة روبوتات صغيرة بدل عملاق وحيد. لكنها تفتح في المقابل صنفًا كاملًا من المشكلات الجديدة لا تعرفه الآلة المنفردة.",
      "أول ما يصطدم به السرب هو قناة الكلام نفسها: الشبكة اللاسلكية يتقلّص مداها بين الجدران، وتتأخر رسائلها، وتسقط حزمها — والروبوتات تتحرك فيتغير شكل الشبكة كله لحظة بلحظة. وفوق ذلك يقف سؤال التنظيم: من يقود؟ خيار الخادم المركزي يسهّل القرار لكنه يصنع نقطة سقوط واحدة، بينما التوزيع الكامل يبثّ القيادة في كل فرد — سرب (Swarm) تخرج نغمته الجماعية من قواعد محلية بسيطة يتّبعها كل فرد، كطائر في سرب يميل مع جيرانه فتتكوّن السحابة المنتظمة بلا قائد. وأصعب ما في الأمر بلوغ الإجماع (Consensus): أن تتفق الروبوتات كلها على قيمة واحدة — من يقود، أو من يغطي أي منطقة — عبر رسائل معرّضة للضياع والتأخير.",
      "ومن الأوراق البحثية إلى الميدان تدرّجت الفكرة سريعًا: أساطيل المستودعات تنسّق مئات العربات المتحركة، وسباق (DARPA SubT) دفع الفرق إلى أنفاق تحت أرضية صُمّمت شبكة الاتصال فيها نفسها لتكون رديئة — فكان إنشاء البنية التواصلية جزءًا من المهمة. ووراء الميدان تقوم نظرية أنيقة تدير الإجماع والاتفاق، اقتبست روحها من أسراب الطيور ومستعمرات النمل قبل أن تتحول إلى خوارزميات رياضية قابلة للإثبات. والنتيجة النهائية مفارقة جميلة: كلما صغرت أفراد السرب وزاد عددها، اقترب النظام من سلوك جهاز عصبيّ واحد عظيم لا من حشد آلات متناحرة."
    ],
    "analogy": {
      "title": "مجموعة العائلة تخطط للعرس",
      "text": "تخيَّلوا عائلة كبيرة تعدّ عرسًا ولا رئيس لها: كل فرع من فروعها يتكفل بمهمة — فرع للطعام وفرع للضيافة وفرع للنقل — ويلتقون جميعًا في مجموعة واتساب واحدة. وحين تسقط الشبكة في القرية البعيدة لا يتوقف العرس: كل فرع يواصل عمله وفق قواعد متفق عليها سلفًا حتى تعود الرسائل. وأصعب اللحظات؟ الاتفاق على الموعد النهائي بينما تصل الرسائل متأخرة أو متناقضة — وهذه بالضبط مشكلة الإجماع التي يهضمها السرب روبوتًا روبوتًا."
    },
    "keyTerms": [
      {
        "term": "Multi-Robot System",
        "ar": "نظام روبوتات متعددة",
        "definition": "منظومة من روبوتين أو أكثر تتعاون لإنجاز مهمة يصعب أو يستحيل أداؤها فرادى."
      },
      {
        "term": "Swarm",
        "ar": "السرب",
        "definition": "جماعة أفراد متشابهة بسيطة السلوك ينتظم سلوكها الجماعي من قواعد محلية بلا قائد مركزي."
      },
      {
        "term": "Consensus",
        "ar": "الإجماع",
        "definition": "اتفاق كل أفراد النظام على قيمة واحدة — هدفًا أو زعيمًا أو مهمة — عبر تبادل الرسائل رغم الضياع والتأخير."
      },
      {
        "term": "Decentralization",
        "ar": "اللامركزية",
        "definition": "توزيع القرار على الأفراد بدل تركيزه في خادم واحد يصنع نقطة فشل وحيدة."
      },
      {
        "term": "Task Allocation",
        "ar": "إسناد المهام",
        "definition": "توزيع المهام على أفراد الأسطول بحيث لا يزدحم اثنان على عمل واحد ولا يبقى عمل بلا صاحب."
      },
      {
        "term": "Latency",
        "ar": "زمن التأخير",
        "definition": "الزمن الذي تحتاجه الرسالة بين روبوتين؛ كلما ارتفع زاد خطر العمل بمعلومات قديمة."
      }
    ],
    "realWorld": [
      "تشغّل (Amazon) أكثر من 750,000 روبوت متحرك في مستودعاتها تنسّق بينها طبقة إدارة أسطيل تمنع التصادم وتوزّع مهام الرفع — أكبر أسطيل روبوتات في التاريخ التجاري.",
      "في عام 2014 جمع باحثو جامعة هارفارد 1,024 روبوت (Kilobot) صغيرًا في سرب حقيقي واحد شكّل أشكالًا هندسية — أكبر برهان وقتها على أن القواعد المحلية وحدها تكفي لانتظام جماعي.",
      "في تحدي (DARPA SubT) بين 2019 و2021 دخلت كتائب من الروبوتات الأرضية والطائرة أنفاقًا تنعدم فيها الشبكة عمدًا، فحملت الفرق عقد إرسال تُنشر خلفها لتصل إشاراتها إلى السطح."
    ]
  },
  "en": {
    "title": "Distributed Systems",
    "tagline": "Many robots, one goal",
    "overview": [
      "Some tasks defeat any single robot no matter how strong: sweeping an entire warehouse, hauling a heavy shelf, or searching a vast disaster zone. The answer is the distributed system: several robots with independent computation, linked by a network and cooperating on one goal — making the whole swarm, by definition, a computer network on wheels. The division grants three gifts: the speed of parallelism, a robustness that survives the loss of any individual, and the economics of many small robots instead of one giant. Yet it opens in exchange an entire class of problems the lone machine never knows.",
      "The first thing a swarm collides with is the talking channel itself: a wireless network whose range shrinks between walls, whose messages lag, whose packets drop — while the robots keep moving, reshaping the whole topology moment by moment. Above that stands the question of organization: who leads? A central server makes deciding easy but creates a single point of failure, while full decentralization plants leadership in every individual — a swarm whose collective tune emerges from simple local rules each member follows, like a bird in a flock banking with its neighbors until the ordered cloud forms with no leader at all. And hardest of all is reaching consensus: all the robots agreeing on one value — who leads, or who covers which region — over messages vulnerable to loss and delay.",
      "From research papers to the field, the idea climbed quickly: warehouse fleets coordinate hundreds of mobile platforms, and the DARPA SubT challenge pushed teams into tunnels where the communication network itself was deliberately degraded — building the connectivity backbone became part of the mission. Behind the field stands an elegant theory of agreement and consensus that borrowed its spirit from flocks of birds and ant colonies before hardening into provable mathematical algorithms. The final result is a beautiful paradox: the smaller the swarm's members and the greater their number, the closer the system behaves to one great nervous system rather than a squabbling crowd of machines."
    ],
    "analogy": {
      "title": "The family group plans the wedding",
      "text": "Picture a large family preparing a wedding with no chief: each branch takes one task — one for food, one for hospitality, one for transport — and they all meet in a single WhatsApp group. When the network drops in the faraway village the wedding does not stop: each branch keeps working by rules agreed in advance until the messages return. The hardest moment? Agreeing on the final date while messages arrive late or contradictory — precisely the consensus problem the swarm digests robot by robot."
    },
    "keyTerms": [
      {
        "term": "Multi-Robot System",
        "ar": "Multi-robot system",
        "definition": "A team of two or more robots cooperating on a task too hard or impossible to perform alone."
      },
      {
        "term": "Swarm",
        "ar": "Swarm",
        "definition": "A group of similar, behaviorally simple individuals whose collective order emerges from local rules with no central leader."
      },
      {
        "term": "Consensus",
        "ar": "Consensus",
        "definition": "All system members agreeing on one value — a goal, a leader, a task — over messages subject to loss and delay."
      },
      {
        "term": "Decentralization",
        "ar": "Decentralization",
        "definition": "Distributing decisions across individuals instead of concentrating them in one server that becomes a single point of failure."
      },
      {
        "term": "Task Allocation",
        "ar": "Task allocation",
        "definition": "Assigning tasks across the fleet so no two crowd onto one job and no job is left unclaimed."
      },
      {
        "term": "Latency",
        "ar": "Latency",
        "definition": "The time a message needs between two robots; the higher it grows, the greater the risk of acting on stale information."
      }
    ],
    "realWorld": [
      "Amazon operates more than 750,000 mobile robots in its warehouses, coordinated by a fleet layer that prevents collisions and distributes hauling tasks — the largest commercial robot fleet in history.",
      "In 2014 Harvard researchers assembled 1,024 tiny Kilobots into one real swarm that formed geometric shapes — at the time the strongest proof that local rules alone suffice for collective order.",
      "In the DARPA SubT challenge (2019–2021), teams of ground and aerial robots entered tunnels where connectivity was deliberately ruined; the robots carried comm nodes they dropped behind them to keep a signal path to the surface."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "many",
        "title": "مهمة أكبر من روبوت واحد",
        "narration": "أمامكم ساحة بحث واسعة تتلألأ فيها نقاط الأهداف، وروبوت واحد يتهادى بينها — لاحظوا المؤقّت: المهمة تحتاج أيامًا وهو فرد واحد. الآن يتوالى وصول روبوتات جديدة، والساحة نفسها تُقسم تلقائيًا بينهم — هذا هو الدافع الأول لكل نظام موزع.",
        "duration": 11
      },
      {
        "id": "network",
        "title": "قناة الكلام الهشّة",
        "narration": "خطوط الوصل المضيئة بين الروبوتات هي شبكتها، وكل رسالة تسافر نقطةً على الخط. راقبوا ما يحدث قرب الجدار الخرساني: الخط يهزل ثم ينقطع، وتتأخر الرسائل وتُفقد بعض الحزم — القناة التي تحمل التنسيق هي نفسها أول نقاط ضعفه.",
        "duration": 12
      },
      {
        "id": "centralized",
        "title": "حين يقود الخادم الواحد",
        "narration": "هذه الخطة المركزية: نجمة كاملة حول خادم واحد يوزّع المهام — قرارات ممتازة وإدارة سهلة. لكن انظروا الآن: نُصيب الخادم فتنسدل الشبكة كلها كدمية قُطعت خيوطها — نقطة فشل واحدة تكفي لإسقاط السرب بأكمله.",
        "duration": 11
      },
      {
        "id": "swarm",
        "title": "السرب بلا قائد",
        "narration": "وإليكم الطرف المقابل: لا خادم ولا قائد — كل روبوت يتبع ثلاث قواعد محلية مع جيرانه فقط: اقترب، لا تصطدم، مِل مع المجموعة. ومع ذلك انظروا إلى الشكل الجماعي الذي ينسج نفسه فوق الساحة — نظام واحد يظهر من قرارات فردية لا تعرف شيئًا عن الكلّ.",
        "duration": 13
      },
      {
        "id": "consensus",
        "title": "بلوغ الإجماع",
        "narration": "المشهد الأخير يختبر أصعب فصل: على الروبوتات الاتفاق على من يقود المجموعة القادمة. الأصوات تتنقل بين الأفراد وتتضخم مع كل جولة — لاحظوا كيف تتلاشى الأوزان الصغيرة وتستقر قيمة واحدة رغم ضياع بعض الرسائل في الطريق: هذا هو الإجماع، قلب كل نظام موزع ناجح.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "many",
        "title": "A task bigger than one robot",
        "narration": "Before you a wide search field glitters with target points and a single robot ambles between them — watch the timer: the task needs days, and there is only one. Now new robots stream in one after another, and the same field divides itself among them automatically — this is the first motive behind every distributed system.",
        "duration": 11
      },
      {
        "id": "network",
        "title": "The fragile talking channel",
        "narration": "The glowing links between the robots are their network, and every message travels it point by point. Watch what happens near the concrete wall: the link thins then breaks, messages lag and packets drop — the very channel that carries coordination is also its weakest point.",
        "duration": 12
      },
      {
        "id": "centralized",
        "title": "When one server leads",
        "narration": "This is the centralized plan: a full star around one server assigning tasks — excellent decisions, easy management. But watch now: we take out the server and the whole network slumps like a puppet with cut strings — a single point of failure is enough to drop the entire swarm.",
        "duration": 11
      },
      {
        "id": "swarm",
        "title": "The leaderless swarm",
        "narration": "And here is the opposite extreme: no server, no leader — each robot follows just three local rules with its neighbors: draw close, avoid collisions, bank with the group. Yet watch the collective shape weaving itself over the field — one system emerging from individual decisions that know nothing of the whole.",
        "duration": 13
      },
      {
        "id": "consensus",
        "title": "Reaching consensus",
        "narration": "The last scene tests the hardest chapter: the robots must agree on who leads the next formation. Votes travel between individuals and swell with each round — watch the small weights fade and a single value settle despite messages lost along the way. That is consensus, the beating heart of every successful distributed system.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "روبوتات السرب تتبادل الرسائل مع جيرانها القريبين فتتموج الكتلة وتلتئم على شكل جماعي واحد",
    "en": "Swarm robots keep exchanging messages with near neighbors as the flock ripples and settles into one collective shape"
  }
};
