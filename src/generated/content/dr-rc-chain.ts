/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-rc-chain — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drRcChain: BilingualConcept = {
  "meta": {
    "id": "dr-rc-chain",
    "module": "drones",
    "phase": 5,
    "order": 2,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "سلسلة الأوامر",
    "tagline": "من قبضة الطيّار إلى دوران المحرك",
    "overview": [
      "حين يحرك الطيار عصا التحكم بيد، تبدأ رحلة للأمر عبر سلسلة كاملة قبل أن يصبح دوران مروحة. المرسال RC Transmitter في يد الطيار على الأرض يبث الأمر موجات راديو تصل إلى المستقبِل RC Receiver على متن الطائرة. يستلم المستقبِل الأمر ويسلمه إلى متحكم الطيران FC الذي يعالجه ويوزعه. ومن FC تنطلق الإشارة إلى وحدات ESC فتدير المحركات بالسرعة المطلوبة.",
      "بين عناصر السلسلة قواعد لا غنى عنها. المرسال والمستقبِل يجب أن يكونا من الشركة نفسها أو من العلبة نفسها، لأن اقترانهما هو ما يتيح لهما قراءة بعضهما البعض. وتتصل العناصر بلغات إشارات مختلفة: PWM إشارة سريعة تناسب قيادة المحركات بين ESC والمحرك، وPPM إشارة أدق في النقل، وحين يختلف الطرفان في اللغة يظهر جسر اسمه PPM Encoder يحول بين المستقبِل والمتحكم. أما توصيل المستقبِل بالمتحكم فيجري تسلسليًا serial في خط واحد منظم.",
      "القنوات هي عدد الأوامر المستقلة التي يحملها المرسال، ومرسل FlySky الشهير يحمل ست قنوات في متناول اليد. والأكثر إثارة أن السلسلة ليست باتجاه واحد: بيانات مثل إحداثيات GPS تعود من الطائرة إلى الأرض عبر المرسال نفسه، فتكون العلاقة أخذًا وردًا لا أمرًا صرفًا. ورغم كل هذا التطور يبقى التحكم اليدوي بالريموت أساسيًا لا يُستغنى عنه. في الحالات الطارئة يعود كل شيء إلى يد الطيار وعصويه."
    ],
    "analogy": {
      "title": "الويتر ورئيس المطبخ",
      "text": "في مطعم مزدحم لا يصرخ الزبون في الطباخ مباشرة، بل يقول للويتر، والويتر يوصل الطلب إلى رئيس المطبخ الذي يوزعه على محطات الطهي، ثم تعود الأطباق نفسها إلى الطاولة — أخذ ورد في الاتجاهين. عصا الطيار هي الزبون، والمرسل هو الويتر، وFC رئيس المطبخ، ووحدات ESC محطات الطهي، والمحركات الطهاة أنفسهم. وإن اضطرب المطبخ عاد الويتر ليطمئنكم بنفسه — هذا هو التحكم اليدوي عند الطوارئ."
    },
    "keyTerms": [
      {
        "term": "RC Transmitter",
        "ar": "المرسل",
        "definition": "جهاز بيد الطيار على الأرض يبث الأوامر موجات راديو، وFlySky نموذجًا بست قنوات."
      },
      {
        "term": "RC Receiver",
        "ar": "المستقبِل",
        "definition": "جهاز على متن الطائرة يستقبل أوامر المرسال ويسلمها إلى متحكم الطيران FC."
      },
      {
        "term": "Channel",
        "ar": "القناة",
        "definition": "مسار أمر مستقل داخل المرسال؛ ست قنوات تعني ستة أوامر يمكن التحكم بها في وقت واحد."
      },
      {
        "term": "PWM",
        "ar": "تعديل عرض النبضة",
        "definition": "إشارة سريعة تناسب قيادة المحركات، وهي لغة الإشارة بين ESC والمحرك."
      },
      {
        "term": "PPM",
        "ar": "تعديل موضع النبضة",
        "definition": "نوع إشارات أدق من PWM في نقل الأوامر بين المستقبِل والمتحكم."
      },
      {
        "term": "PPM Encoder",
        "ar": "محوّل الإشارة",
        "definition": "وسيط يحول إشارات المستقبِل إلى الصيغة التي يفهمها متحكم الطيران حين تختلف اللغتان."
      }
    ],
    "realWorld": [
      "مرسل FlySky من أشهر مرسلات الهواة ويعمل بست قنوات في متناول اليد.",
      "الإشارة بين ESC والمحركات تكون PWM لسرعتها، بينما ينقل PPM الأوامر بين المستقبِل والمتحكم بدقة أعلى، ويجسر PPM Encoder بين اللغتين.",
      "يستقبل FC بيانات GPS من الطائرة ويعيدها عبر المستقبِل والمرسل إلى الأرض، فالعلاقة بين المرسال والمستقبِل ثنائية الاتجاه."
    ]
  },
  "en": {
    "title": "The Command Chain",
    "tagline": "From the pilot's sticks to motor spin",
    "overview": [
      "When the pilot moves the control stick, the command begins a journey through a whole chain before it becomes a spinning propeller. The RC Transmitter in the pilot's hand on the ground broadcasts the command as radio waves that reach the RC Receiver aboard the aircraft. The receiver takes the command and hands it to the flight controller FC, which processes and distributes it. From FC the signal flows to the ESC units, which spin the motors at the demanded speed.",
      "Between the chain's elements stand rules nobody skips. Transmitter and receiver must come from the same company or the same box, because their pairing is what lets them read each other. The elements also speak different signal languages: PWM, a fast signal suiting motor drive, runs between ESC and motor, while PPM is the more precise transport, and when the two ends differ in language a bridge called the PPM Encoder converts between receiver and controller. The receiver-to-controller link itself runs serially over one tidy line.",
      "Channels are the count of independent commands a transmitter carries, and the famous FlySky transmitter carries six channels in the palm of the hand. More striking still, the chain is not one-way: data such as GPS coordinates returns from the aircraft to the ground over the transmitter itself, making the relationship give-and-take rather than bare commands. And through all this progress, manual control with the remote remains essential and irreplaceable. In emergencies everything returns to the pilot's hands and sticks."
    ],
    "analogy": {
      "title": "The waiter and the head chef",
      "text": "In a busy restaurant the customer never shouts at the cook directly: he tells the waiter, the waiter carries the order to the head chef who distributes it to the cooking stations, and the dishes come back to the table — give and take in both directions. The pilot's stick is the customer, the transmitter is the waiter, FC is the head chef, the ESC units are the stations, and the motors are the cooks themselves. And if the kitchen falls into chaos, the waiter comes back to reassure you personally — that is manual control at emergencies."
    },
    "keyTerms": [
      {
        "term": "RC Transmitter",
        "ar": "Transmitter",
        "definition": "The device in the pilot's hand on the ground broadcasting commands as radio waves — FlySky being a six-channel example."
      },
      {
        "term": "RC Receiver",
        "ar": "Receiver",
        "definition": "The device aboard the aircraft that receives the transmitter's commands and hands them to FC."
      },
      {
        "term": "Channel",
        "ar": "Channel",
        "definition": "One independent command path inside the transmitter; six channels mean six commands controllable at once."
      },
      {
        "term": "PWM",
        "ar": "Pulse width modulation",
        "definition": "The fast signal suiting motor drive — the language between ESC and motor."
      },
      {
        "term": "PPM",
        "ar": "Pulse position modulation",
        "definition": "A more precise signal type than PWM for carrying commands between receiver and controller."
      },
      {
        "term": "PPM Encoder",
        "ar": "Signal converter",
        "definition": "The intermediary converting the receiver's signals into the format the flight controller understands when languages differ."
      }
    ],
    "realWorld": [
      "The FlySky transmitter is among hobbyists' most popular and works with six channels in the palm of the hand.",
      "The signal between ESC units and motors is PWM for its speed, while PPM carries commands between receiver and controller with higher precision, with the PPM Encoder bridging the two languages.",
      "FC takes GPS data from the aircraft and returns it through the receiver and transmitter to the ground — the transmitter–receiver relationship is bidirectional."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "chain",
        "title": "السلسلة كاملة من اليد إلى المحرك",
        "narration": "نتبع النقطة الزرقاء: تنطلق من عصا المرسال في يد الطيار، تعبر موجات الراديو إلى المستقبِل على متن الطائرة، ثم إلى FC، ثم إلى وحدات ESC الأربع، وأخيرًا تدير المحركات. خمس محطات متتالية في أقل من لمحة.",
        "duration": 12
      },
      {
        "id": "pairing",
        "title": "القنوات والاقتران",
        "narration": "المرسال والمستقبِل يظهران داخل العلبة الواحدة: الاقتران هو ما يجعلهما يقرآن بعضهما، ومن دونه لا يصل أمر. وعلى شاشة المرسال ست قنوات مضاءة لمرسل FlySky — ستة أوامر مستقلة تحت إصبعكم.",
        "duration": 11
      },
      {
        "id": "signals",
        "title": "PWM وPPM والمحوّل",
        "narration": "بين ESC والمحرك تتدفق نبضات PWM السريعة، وبين المستقبِل وFC تسير نبضات PPM الأدق. حين لا يفهم أحد الطرفين لغة الآخر يظهر PPM Encoder جسرًا بينهما يحوّل الإشارة جيئة وذهابًا.",
        "duration": 12
      },
      {
        "id": "downlink",
        "title": "عودة البيانات للأرض",
        "narration": "الآن يجري سهم أخضر بالاتجاه المعاكس: إحداثيات GPS تخرج من الطائرة عبر المستقبِل والمرسل إلى شاشة صغيرة بيد الطيار. السلسلة تعمل أخذًا وردًا — أوامر تصعد وبيانات تنزل.",
        "duration": 11
      },
      {
        "id": "manual",
        "title": "لماذا يبقى التحكم اليدوي",
        "narration": "تخفت الأنظمة الآلية جميعها فجأة ويبقى الضوء مسلطًا على المرسال وحده. في الحالات الطارئة يعود القرار إلى عصوي الطيار مباشرة عبر السلسلة نفسها — لهذا يظل التحكم اليدوي أساسيًا مهما تطورت الطائرة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "chain",
        "title": "The full chain, from hand to motor",
        "narration": "We follow the blue dot: it leaves the transmitter's stick in the pilot's hand, crosses the radio waves to the receiver aboard, then FC, then the four ESC units, and finally spins the motors. Five stations in sequence within a blink.",
        "duration": 12
      },
      {
        "id": "pairing",
        "title": "Channels and pairing",
        "narration": "Transmitter and receiver appear inside one box: pairing is what lets them read each other, and without it no command arrives. On the transmitter's screen six channels glow for the FlySky — six independent commands under your finger.",
        "duration": 11
      },
      {
        "id": "signals",
        "title": "PWM, PPM and the converter",
        "narration": "Fast PWM pulses flow between ESC and motor, while the more precise PPM pulses travel between receiver and FC. When one end cannot speak the other's language, the PPM Encoder appears as a bridge converting the signal both ways.",
        "duration": 12
      },
      {
        "id": "downlink",
        "title": "Data returns to the ground",
        "narration": "A green arrow now runs the opposite way: GPS coordinates leave the aircraft through the receiver and transmitter to a small screen in the pilot's hand. The chain works give-and-take — commands climb while data descends.",
        "duration": 11
      },
      {
        "id": "manual",
        "title": "Why manual control stays",
        "narration": "All the automated systems dim at once and the light stays on the transmitter alone. In emergencies the decision returns straight to the pilot's sticks over this very chain — which is why manual control remains essential no matter how advanced the aircraft.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "نبضة الأمر تصعد السلسلة من المرسال إلى المحركات وسهم بيانات GPS ينزل بجانبها",
    "en": "A command pulse climbs the chain from transmitter to motors while a GPS data arrow descends beside it"
  }
};
