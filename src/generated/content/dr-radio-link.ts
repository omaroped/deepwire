/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-radio-link — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drRadioLink: BilingualConcept = {
  "meta": {
    "id": "dr-radio-link",
    "module": "drones",
    "phase": 6,
    "order": 1,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "رابط الراديو",
    "tagline": "موجات 2.4 و5.8 غيغاهرتز تحمل الأوامر",
    "overview": [
      "بين الأرض والطائرة يمد رابط الراديو RF الجسر الذي تعبره الأوامر صعودًا والبيانات نزولًا، وهو وسيلة الاتصال الأكثر استخدامًا في الطائرات المسيرة اليوم. توجد بدائل مثل الواي فاي، لكن من يتعلم هذا المجال يبدأ بالراديو أولًا ثم يتوسع بعده. يظهر المصطلح اختصارًا على أجهزة التحكم وعلب المعدات، فحين تقرؤون RF فاعلموا أن الحديث عن هذا النوع من التحكم. الرابط كله يقوم على موجات تردداتها معروفة وهوائيات توجهها بعناية.",
      "يعمل الرابط الأشيع على ترددين شائعين في السوق، ويحمل الغيغاهرتز معنى بسيطًا: عدد الدورات التي تتمها الموجة في الثانية الواحدة. وتستخدم الطائرات المسيرة هوائيات موجهة أحادية الاتجاه تركز الإشارة نحو وجهة محددة بدل بثها في كل اتجاه. المدى الذي تُنقل عليه البيانات يتوقف على قوة الإشارة وجودة هوائيي الإرسال والاستقبال. وتبقى مشكلة التداخل من أصعب مشاكل الاتصالات اللاسلكية وأكثرها إلحاحًا في الميدان.",
      "لهذا يعتمد أصحاب المهمات البعيدة على أجهزة تليترية يعلن صانعوها مدى يصل إلى أربعين كيلومترًا للهواة والطلاب. في المناطق المقيدة يهبط المدى الفعلي إلى نحو عشرة كيلومترات، فلا بد من حساب الواقع لا الأرقام المكتوبة على العلبة. والقناة نفسها ثنائية الاتجاه: بيانات تنزل إلى الأرض — السرعة وضغط الهواء والموقع ومستوى البطارية والارتفاع — وأوامر تصعد إلى الطائرة — السرعة والارتفاع والخطة. أما بث الفيديو FPV فيجري على رابط منفصل له جهاز استقباله الأرضي الخاص."
    ],
    "analogy": {
      "title": "المؤذن والحراسة اللاسلكية",
      "text": "قديمًا كان المؤذن يصعد المئذنة فيرفع صوته بالأذان فيسمعه الحي كله — بثٌّ في كل الاتجاهات بلا تمييز. أما راديو الطائرة فأقرب إلى اتصال لاسلكي موجه بين حارسين على طرفي الميدان: كل طرف بجهازه، وكل منهما يعتمد على قوة إشارته واتجاه هوائه في بلوغ الطرف الآخر. وإن تكلم جهاز ثالث على القناة نفسها تعاركت الأصوات وتشوشت الرسالة — وهذا هو التداخل بعينه."
    },
    "keyTerms": [
      {
        "term": "RF",
        "ar": "موجات الراديو",
        "definition": "وسيلة الاتصال الأكثر استخدامًا في الطائرات المسيرة، واختصارها يظهر على أجهزة التحكم."
      },
      {
        "term": "GHz",
        "ar": "الغيغاهرتز",
        "definition": "وحدة التردد التي تعني عدد الدورات التي تتمها الموجة في الثانية الواحدة."
      },
      {
        "term": "2.4 GHz",
        "ar": "التردد الشائع الأول",
        "definition": "أحد الترددين الشائعين للتحكم اللاسلكي في السوق، ويظهر على أغلفة الأجهزة."
      },
      {
        "term": "5.8 GHz",
        "ar": "التردد الشائع الثاني",
        "definition": "التردد الشائع الثاني، وغالبًا ما يعمل عليه رابط التليترية."
      },
      {
        "term": "Directional Antenna",
        "ar": "الهوائي الموجه",
        "definition": "هوائي أحادي الاتجاه يركز الإشارة نحو وجهة محددة فيمد المدى بدل نشر البث في كل جهة."
      },
      {
        "term": "Interference",
        "ar": "التداخل",
        "definition": "تعارض الإشارات على القناة نفسها، ومن أصعب مشاكل الاتصالات اللاسلكية حلًا."
      }
    ],
    "realWorld": [
      "يعمل التحكم اللاسلكي الشائع على ترددي 2.4 و5.8 غيغاهرتز، وغالبًا ما يعمل التليترية على 5.8.",
      "أجهزة تليترية للهواة تُباع بمدى معلن يصل إلى 40 كم، لكن المدى الفعلي في المناطق المقيدة يهبط إلى نحو 10 كم.",
      "بث FPV للفيديو يجري على رابط منفصل عن رابط التحكم، بجهاز إرسال على الطائرة ومستقبِل أرضي خاص به."
    ]
  },
  "en": {
    "title": "The Radio Link",
    "tagline": "2.4 and 5.8 GHz waves carrying commands",
    "overview": [
      "Between ground and aircraft, the radio link RF stretches the bridge that commands climb across and data descends over — today's most used means of communication in drones. Alternatives exist, such as Wi-Fi, but whoever learns this field starts with radio first and expands afterward. The acronym appears on controllers and equipment boxes, so whenever you read RF, know the talk is about this type of control. The whole link rests on waves of familiar frequencies and carefully aimed antennas.",
      "The most common link runs on two familiar market frequencies, and the gigahertz carries a plain meaning: the number of cycles a wave completes in a single second. Drones use directional single-way antennas that focus the signal toward a specific target instead of broadcasting it in every direction. The range over which data travels depends on signal strength and the quality of the sending and receiving antennas. Interference remains one of the hardest problems in wireless communication and the most pressing in the field.",
      "That is why owners of far missions rely on telemetry devices whose makers declare a range reaching forty kilometers for hobbyists and students. In restricted regions the effective range drops to about ten kilometers, so we must budget for reality rather than the numbers printed on the box. The channel itself is bidirectional: data descends to the ground — speed, air pressure, position, battery level, altitude — while commands climb to the aircraft — speed, altitude and the plan. As for FPV video, it streams on a separate link with its own ground receiver."
    ],
    "analogy": {
      "title": "The muezzin and the radio watch",
      "text": "Long ago the muezzin climbed the minaret and raised the call so the whole neighborhood heard it — a broadcast in every direction with no targeting. A drone's radio is closer to a directed radio exchange between two guards at opposite ends of the field: each with his device, each relying on his signal's strength and his antenna's aim to reach the other. And if a third device speaks on the same channel, the voices collide and the message scrambles — that is interference itself."
    },
    "keyTerms": [
      {
        "term": "RF",
        "ar": "Radio waves",
        "definition": "The most used communication means in drones; its acronym appears on control equipment."
      },
      {
        "term": "GHz",
        "ar": "Gigahertz",
        "definition": "The frequency unit meaning the number of cycles a wave completes in one second."
      },
      {
        "term": "2.4 GHz",
        "ar": "First common frequency",
        "definition": "One of the two common frequencies for wireless control in the market, printed on device boxes."
      },
      {
        "term": "5.8 GHz",
        "ar": "Second common frequency",
        "definition": "The second common frequency, on which the telemetry link usually operates."
      },
      {
        "term": "Directional Antenna",
        "ar": "Directional antenna",
        "definition": "A single-direction antenna focusing the signal toward a specific target, extending range instead of spreading it."
      },
      {
        "term": "Interference",
        "ar": "Interference",
        "definition": "Signals colliding on the same channel — among the hardest wireless problems to solve."
      }
    ],
    "realWorld": [
      "Common wireless control operates on the 2.4 and 5.8 GHz frequencies, with the telemetry link usually running on 5.8.",
      "Hobbyist telemetry devices sell with a declared range up to 40 km, but the effective range in restricted regions drops to about 10 km.",
      "FPV video streams on a link separate from control, with a transmitter on the aircraft and its own dedicated ground receiver."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "rf",
        "title": "الراديو الرابط الأشيع",
        "narration": "تظهر قناة RF كأعرض جسر بين الأرض والطائرة، وتتضاءل بدائله — كالواي فاي — إلى جسور ثانوية بجانبه. لاحظوا الإشارات تعبر في الاتجاهين معًا: أوامر تصعد وبيانات تنزل.",
        "duration": 11
      },
      {
        "id": "freq",
        "title": "الترددات ومعناها",
        "narration": "على لوحة الراديو يضيء رقمان: 2.4 و5.8 غيغاهرتز. الموجة المرسومة تُكمل دوراتها في الثانية أمامكم — الغيغاهرتز ليس سوى عدّاد لهذه الدورات، وشارة التليترية تستقر عادة عند 5.8.",
        "duration": 12
      },
      {
        "id": "antenna",
        "title": "الهوائيات والمدى",
        "narration": "الهوائي الموجه يظهر كمخروط ضوء مركّز نحو الطائرة بدل دائرة منتشرة. المؤشران أسفل الشاشة يتحدثان لحظيًا: قوة الإشارة وجودة الهوائي معًا تمدان شريط المدى أو تقلصانه.",
        "duration": 12
      },
      {
        "id": "interference",
        "title": "التداخل",
        "narration": "إشارة ثانية تدخل القناة نفسها فتتكسر موجتا الرابط أمامها وتظهر خطوط تشويش على القراءات. حل التداخل يحتاج خبرة ميدانية حقيقية — ليس مفتاحًا واحدًا نضغطه فيختفي.",
        "duration": 11
      },
      {
        "id": "two-way",
        "title": "قناة ثنائية الاتجاه وFPV",
        "narration": "الموجة تنشطر إلى مسارين: نازل يحمل السرعة وضغط الهواء والموقع ومستوى البطارية والارتفاع، وصاعد يحمل أوامر السرعة والارتفاع والخطة. وعلى رابط جانبي مستقل يجري بث فيديو FPV إلى مستقبِل أرضي خاص.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "rf",
        "title": "Radio, the most common link",
        "narration": "The RF channel appears as the widest bridge between ground and aircraft, while its alternatives — like Wi-Fi — shrink to secondary bridges beside it. Notice signals crossing in both directions at once: commands climbing and data descending.",
        "duration": 11
      },
      {
        "id": "freq",
        "title": "The frequencies and their meaning",
        "narration": "Two numbers light up on the radio panel: 2.4 and 5.8 gigahertz. The drawn wave completes its cycles per second before your eyes — gigahertz is simply a counter of those cycles, and the telemetry badge usually settles on 5.8.",
        "duration": 12
      },
      {
        "id": "antenna",
        "title": "Antennas and range",
        "narration": "The directional antenna appears as a cone of light focused at the aircraft instead of a spreading circle. The two gauges below the screen update live: signal strength and antenna quality together stretch or shrink the range bar.",
        "duration": 12
      },
      {
        "id": "interference",
        "title": "Interference",
        "narration": "A second signal enters the same channel and the link's two waves shatter before it, with static lines appearing across the readings. Solving interference takes real field experience — it is not one switch we press and it vanishes.",
        "duration": 11
      },
      {
        "id": "two-way",
        "title": "A two-way channel, plus FPV",
        "narration": "The wave splits into two paths: a descending one carrying speed, air pressure, position, battery level and altitude, and a climbing one carrying speed, altitude and plan commands. On a separate side link, FPV video streams to its own ground receiver.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "موجة RF تصعد بالأوامر وتنزل بالبيانات بين هوائيين موجهين وقراءة قوة الإشارة تتذبذب على الشاشة",
    "en": "An RF wave climbs with commands and descends with data between two directional antennas as a signal-strength reading flickers on screen"
  }
};
