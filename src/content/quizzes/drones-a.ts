/* ============================================================
   DR-CONTENT-A — Quiz banks for drones concepts batch A:
   dr-anatomy · dr-types · dr-quad-dynamics · dr-four-forces
   dr-sky-conditions · dr-brushless · dr-esc-pwm · dr-propulsion-choice
   5 questions each: 3 mcq + 1 ordering + 1 matching.
   Bilingual prompts/options/items/pairs + teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const DRONES_A_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- dr-anatomy ---------------- */
  "dr-anatomy": [
    {
      id: "dr-anatomy-q1",
      conceptId: "dr-anatomy",
      type: "mcq",
      prompt: {
        ar: "كم عدد الأنظمة الأساسية التي تتكوّن منها الطائرة المسيرة؟",
        en: "How many core subsystems make up a drone?",
      },
      options: {
        ar: ["خمسة أنظمة", "ثلاثة أنظمة", "سبعة أنظمة", "نظامان اثنان"],
        en: ["Five subsystems", "Three subsystems", "Seven subsystems", "Two subsystems"],
      },
      correctIndex: 0,
      explanation: {
        ar: "الهيكل والدفع والطاقة والتحكم والاتصالات: خمسة أنظمة تعمل معًا في اللحظة نفسها، ولا يطير أيٌّ منها وحده.",
        en: "Frame, propulsion, power, control and communications: five systems working together at once — none of them flies alone.",
      },
    },
    {
      id: "dr-anatomy-q2",
      conceptId: "dr-anatomy",
      type: "mcq",
      prompt: {
        ar: "أي المكونات التالية ينتمي إلى نظام الدفع (Propulsion)؟",
        en: "Which of these components belongs to the propulsion system?",
      },
      options: {
        ar: ["متحكم السرعة (ESC)", "مستقبِل الراديو", "لوحة توزيع الطاقة", "حساسات متحكم الطيران"],
        en: ["The ESC (speed controller)", "The radio receiver", "The power distribution board", "The flight controller's sensors"],
      },
      correctIndex: 0,
      explanation: {
        ar: "نظام الدفع ثلاثي: المحرك والمروحة وESC. المستقبِل من الاتصالات، والتوزيع من الطاقة، والحساسات من التحكم.",
        en: "Propulsion is a trio: motor, propeller and ESC. The receiver is communications, distribution is power, sensors are control.",
      },
    },
    {
      id: "dr-anatomy-q3",
      conceptId: "dr-anatomy",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة أمر الطيّار من يده إلى المحرك:",
        en: "Order the pilot's command on its way from hand to motor:",
      },
      items: {
        ar: [
          "يحرّك الطيّار عصا التحكم في جهاز الإرسال",
          "يصل الأمر لاسلكيًا إلى مستقبِل الطائرة",
          "يمرّر المستقبِل الأمر إلى متحكم الطيران",
          "يصدر متحكم الطيران أوامر السرعة والدوران",
          "ينفّذ نظام الدفع الأمر فيدور المحرك",
        ],
        en: [
          "The pilot moves the stick on the transmitter",
          "The command arrives by radio at the aircraft's receiver",
          "The receiver passes the command to the flight controller",
          "The flight controller issues speed and spin orders",
          "The propulsion system executes and the motor spins",
        ],
      },
      explanation: {
        ar: "السلسلة صاعدة من الأرض: عصا فموجة فمستقبِل فمتحكم طيران فدفع. كل حلقة نظام من الأنظمة الخمسة.",
        en: "The chain climbs from the ground: stick, wave, receiver, flight controller, propulsion. Every link is one of the five systems.",
      },
    },
    {
      id: "dr-anatomy-q4",
      conceptId: "dr-anatomy",
      type: "mcq",
      prompt: {
        ar: "ما الوظيفة الأساسية لنظام الاتصالات في الطائرة المسيرة؟",
        en: "What is the communications system's core duty on a drone?",
      },
      options: {
        ar: [
          "ربط الطائرة بالأرض: الأوامر تصعد والبيانات والفيديو يهبطان",
          "توزيع طاقة البطارية على المحركات",
          "حفظ اتزان الطائرة بتغيير سرعات المحركات",
          "حمل الكاميرا والحمولة الميكانيكية",
        ],
        en: [
          "Linking aircraft to ground: commands up, data and video down",
          "Distributing battery power to the motors",
          "Keeping the aircraft balanced by changing motor speeds",
          "Carrying the camera and mechanical payload",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الاتصالات صوت السماء وأذنها: مستقبِل الأوامر والتليترية وبثّ FPV معًا. التوزيع للطاقة والاتزان للتحكم.",
        en: "Communications is the sky's voice and ear: command receiver, telemetry and FPV stream together. Distribution is power, balance is control.",
      },
    },
    {
      id: "dr-anatomy-q5",
      conceptId: "dr-anatomy",
      type: "matching",
      prompt: {
        ar: "طابقوا كل نظام بدوره:",
        en: "Match each subsystem to its role:",
      },
      pairs: {
        ar: [
          { term: "Frame", def: "العظام التي تحمل كل المكونات وتُصنع من PLA أو كربون فايبر" },
          { term: "نظام الدفع", def: "المحرك والمروحة ومتحكم السرعة (ESC)" },
          { term: "نظام الطاقة", def: "البطارية وشبكة توزيع الجهد على الجميع" },
          { term: "Flight Controller", def: "العقل الذي يقرأ الحساسات ويصدر الأوامر" },
          { term: "التليترية", def: "قناة تبادل البيانات بين الأرض والسماء" },
        ],
        en: [
          { term: "Frame", def: "The skeleton carrying every component, made of PLA or carbon fiber" },
          { term: "Propulsion system", def: "Motor, propeller and the ESC" },
          { term: "Power system", def: "The battery and voltage distribution network for all" },
          { term: "Flight controller", def: "The brain reading sensors and issuing commands" },
          { term: "Telemetry", def: "The data-exchange channel between ground and sky" },
        ],
      },
      explanation: {
        ar: "خريطة الأنظمة الخمسة: ما يحمل (الهيكل)، وما يعمل (الدفع)، وما يغذّي (الطاقة)، وما يقرر (التحكم)، وما يوصل (الاتصالات).",
        en: "The five-system map: what carries (frame), what works (propulsion), what feeds (power), what decides (control), what connects (comms).",
      },
    },
  ],

  /* ---------------- dr-types ---------------- */
  "dr-types": [
    {
      id: "dr-types-q1",
      conceptId: "dr-types",
      type: "mcq",
      prompt: {
        ar: "أي عائلة تقلع عموديًا من مكانها وتثبت تحويمًا فوق نقطة واحدة؟",
        en: "Which family lifts off vertically from its spot and holds hover over one point?",
      },
      options: {
        ar: ["متعدد المراوح (Multirotor)", "الجناح الثابت (Fixed-Wing)", "الإقلاع العمودي (VTOL)", "المناطيد"],
        en: ["Multirotor", "Fixed-wing", "VTOL", "Airships"],
      },
      correctIndex: 0,
      explanation: {
        ar: "متعدد المراوح — بأربعه أو ستّه أو ثمانيته — يرفع نفسه عموديًا ويتخصص بالتحويم الدقيق فوق الهدف.",
        en: "The multirotor — four, six or eight props — lifts itself vertically and specializes in precise hover over the target.",
      },
    },
    {
      id: "dr-types-q2",
      conceptId: "dr-types",
      type: "mcq",
      prompt: {
        ar: "من أين يأتي الرفع في طائرات الجناح الثابت؟",
        en: "Where does lift come from on a fixed-wing aircraft?",
      },
      options: {
        ar: [
          "من الجناح نفسه حين يمرّ الهواء على وجهيه",
          "من مراوح تعمل بلا توقف لرفع الجسم",
          "من دوران المحركات قطريًّا مقابل قطري",
          "من قوة سحب الأرض عند الإقلاع",
        ],
        en: [
          "From the wing itself as air passes over its two faces",
          "From props working nonstop to lift the body",
          "From motors spinning diagonally against diagonally",
          "From ground pull at takeoff",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الرفع يولّده شكل الجناح لا المروحة: لهذا لا تحتاج الطائرة مراوح رفع دائمة، ولهذا يطول زمن طيرانها.",
        en: "Lift comes from wing shape, not the prop: that is why no continuous lifting props are needed, and why flight time stretches.",
      },
    },
    {
      id: "dr-types-q3",
      conceptId: "dr-types",
      type: "ordering",
      prompt: {
        ar: "رتّبوا أطوار مهمة توصيل لطائرة VTOL:",
        en: "Order the phases of a VTOL delivery mission:",
      },
      items: {
        ar: [
          "تقلع الطائرة عموديًا من نقطة ضيقة",
          "تتحول إلى الطيران الأمامي بجناحها",
          "تقطع المسافة الطويلة نحو الهدف",
          "تحوّم فوق نقطة التسليم بدقة",
          "تهبط عموديًا عند الوجهة",
        ],
        en: [
          "The aircraft takes off vertically from a tight spot",
          "It transitions to forward flight on its wing",
          "It covers the long distance to the target",
          "It hovers precisely over the drop point",
          "It lands vertically at the destination",
        ],
      },
      explanation: {
        ar: "رحلة VTOL ثلاثية الطور: عمودي في البداية والنهاية، وجناح ثابت في المسافة الطويلة بينهما.",
        en: "A VTOL flight has three phases: vertical at start and finish, fixed-wing across the long stretch between.",
      },
    },
    {
      id: "dr-types-q4",
      conceptId: "dr-types",
      type: "mcq",
      prompt: {
        ar: "لماذا يطول زمن طيران الجناح الثابت مقارنة بمتعدد المراوح؟",
        en: "Why does a fixed-wing fly longer than a multirotor?",
      },
      options: {
        ar: [
          "لأن الرفع يأتي من الجناح فلا تُستهلك طاقة رفع مستمرة",
          "لأن بطارياته أكبر دائمًا من بطاريات الكواد",
          "لأنه أخف لأنه بلا محركات على الإطلاق",
          "لأنه يطير أبطأ فيوفّر الطاقة",
        ],
        en: [
          "Because lift comes from the wing, so no continuous lifting energy is spent",
          "Because its battery is always bigger than a quad's",
          "Because it is lighter with no motors at all",
          "Because it flies slower and saves energy",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "متعدد المراوح يحرق طاقته في البقاء نفسه، أما الجناح فيولّد الرفع من شكله مجانًا — وهذا هو سرّ المدى.",
        en: "A multirotor burns energy just to stay up; the wing generates lift from shape for free — that is the range secret.",
      },
    },
    {
      id: "dr-types-q5",
      conceptId: "dr-types",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "UAV", def: "طائرة بلا طيّار على متنها تُدار عن بُعد أو تطير ذاتيًا" },
          { term: "Multirotor", def: "أربع أو ست أو ثماني مراوح مع إقلاع عمودي وتحويم" },
          { term: "Fixed-Wing", def: "الرفع من الجناح وزمن الطيران الأطول" },
          { term: "VTOL", def: "يجمع الإقلاع العمودي مع طيران الجناح الثابت" },
          { term: "Payload", def: "ما تحمله الطائرة فوق وزنها من كاميرا أو طرود أو رشّ" },
        ],
        en: [
          { term: "UAV", def: "An aircraft with no pilot aboard, flown remotely or autonomously" },
          { term: "Multirotor", def: "Four, six or eight props with vertical takeoff and hover" },
          { term: "Fixed-Wing", def: "Lift from the wing and the longest flight times" },
          { term: "VTOL", def: "Combines vertical takeoff with fixed-wing flight" },
          { term: "Payload", def: "What the aircraft carries beyond its weight: camera, parcels, spray" },
        ],
      },
      explanation: {
        ar: "المصطلحات الخمسة ترسم شجرة العائلات: التعريف، والمتخصصة في التحويم، والجوّاد البعيد، والهجين، والحمولة التي تقرر الاختيار.",
        en: "The five terms draw the family tree: the definition, the hovering specialist, the long-range racer, the hybrid, and the payload that decides.",
      },
    },
  ],

  /* ---------------- dr-quad-dynamics ---------------- */
  "dr-quad-dynamics": [
    {
      id: "dr-quad-dynamics-q1",
      conceptId: "dr-quad-dynamics",
      type: "mcq",
      prompt: {
        ar: "المحركان المتجاوران في الكوادكوبتر يدوران...",
        en: "Two neighboring motors on a quadcopter spin...",
      },
      options: {
        ar: ["باتجاهين متعاكسين", "بالاتجاه نفسه", "أحدهما ثابت لا يدور", "حسب أوامر الثروتل فقط"],
        en: ["In opposite directions", "In the same direction", "One stays still", "According to throttle only"],
      },
      correctIndex: 0,
      explanation: {
        ar: "المتجاوران متعاكسان دائمًا، والمحركات القطرية المتقابلة تدور بالاتجاه نفسه — توزيع يحفظ الاتزان الدوراني.",
        en: "Neighbors are always opposed, and facing diagonal motors spin the same way — a layout that preserves rotational balance.",
      },
    },
    {
      id: "dr-quad-dynamics-q2",
      conceptId: "dr-quad-dynamics",
      type: "mcq",
      prompt: {
        ar: "أردتم ميل الطائرة نحو اليمين (Roll) — ماذا يفعل متحكم الطيران؟",
        en: "You want the aircraft to roll right — what does the flight controller do?",
      },
      options: {
        ar: [
          "يزيد سرعة محركات الجهة اليسرى وينقص اليمنى بالقيمة نفسها",
          "يزيد سرعة المحركات الأربعة معًا",
          "ينقص الأمامية ويزيد الخلفية بالقيمة نفسها",
          "يزيد قطريًّا وينقص القطري المقابل",
        ],
        en: [
          "Raises the left side's motors and lowers the right by the same value",
          "Raises all four motors together",
          "Lowers the front and raises the rear by the same value",
          "Raises one diagonal and lowers the opposite",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "زيادة محركات جهة ترفع تلك الجهة فيميل الجسم للجهة المقابلة. عكس الإجابة الثالثة هو البيتش، والرابعة هي الياو.",
        en: "Raising one side's motors lifts that side, tilting the body toward the other. The third answer is pitch; the fourth is yaw.",
      },
    },
    {
      id: "dr-quad-dynamics-q3",
      conceptId: "dr-quad-dynamics",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خطوات طلعة كوادكوبتر من الثبات إلى الدوران:",
        en: "Order the steps of a quadcopter flight from rest to rotation:",
      },
      items: {
        ar: [
          "يزيد الثروتل سرعة المحركات الأربعة فترتفع الطائرة",
          "تتساوى السرعات مجددًا فتتحوّم الطائرة متزنة",
          "ينقص البيتش الأمامية ويزيد الخلفية فتنطلق للأمام",
          "يوازن الرول الجهات بزيادة ونقص متساويين في المسار",
          "يزيد الياو قطريًّا وينقص المقابل فيدور الجسم عموديًا",
        ],
        en: [
          "Throttle raises all four motor speeds and the aircraft climbs",
          "Speeds equalize again and the aircraft hovers balanced",
          "Pitch lowers the front and raises the rear, driving forward",
          "Roll balances the sides with equal rise and fall along the path",
          "Yaw raises one diagonal and lowers the opposite, spinning the body vertically",
        ],
      },
      explanation: {
        ar: "التسلسل المنطقي للحركات: ارتفاع إجمالي، ثم اتزان، ثم انطلاق أمامي، ثم موازنة، ثم دوران — كل خطوة بقانون الزيادة والنقصان.",
        en: "The motions' logical sequence: total climb, then balance, then forward drive, then side trimming, then rotation — each step by the rise-and-fall law.",
      },
    },
    {
      id: "dr-quad-dynamics-q4",
      conceptId: "dr-quad-dynamics",
      type: "mcq",
      prompt: {
        ar: "ما القاعدة الذهبية التي تحكم كل حركات الكوادكوبتر؟",
        en: "What is the golden rule governing every quadcopter motion?",
      },
      options: {
        ar: ["الزيادة تساوي النقصان دائمًا", "الزيادة ضعف النقصان", "الاتزان أهم من الاتجاه", "المحركات المتجاورة تتغير معًا"],
        en: ["The increase always equals the decrease", "The increase is double the decrease", "Balance matters more than direction", "Neighboring motors change together"],
      },
      correctIndex: 0,
      explanation: {
        ar: "كل ميل يزيد جهة وينقص المقابلة بالقيمة نفسها حفاظًا على قوة الرفع الكلية — ومتحكم الطيران ينفّذها لا الطيّار.",
        en: "Every tilt raises one side and lowers the opposite by the same value to preserve total lift — executed by the flight controller, not the pilot.",
      },
    },
    {
      id: "dr-quad-dynamics-q5",
      conceptId: "dr-quad-dynamics",
      type: "matching",
      prompt: {
        ar: "طابقوا كل حركة بوصفها:",
        en: "Match each motion to its description:",
      },
      pairs: {
        ar: [
          { term: "Throttle", def: "زيادة سرعة المحركات الأربعة معًا فترتفع الطائرة" },
          { term: "Roll", def: "زيادة جهة ونقص المقابلة بالقيمة نفسها فيميل الجسم جانبيًا" },
          { term: "Pitch", def: "نقص الأمامية وزيادة الخلفية فتنطلق الطائرة للأمام" },
          { term: "Yaw", def: "زيادة قطري ونقص القطري المقابل فيدور الجسم عموديًا" },
          { term: "CW / CCW", def: "اتجاها الدوران المتعاكسان للمحركات المتجاورة" },
        ],
        en: [
          { term: "Throttle", def: "Raising all four motor speeds so the aircraft climbs" },
          { term: "Roll", def: "Raising one side and lowering the opposite equally, tilting sideways" },
          { term: "Pitch", def: "Lowering the front and raising the rear, driving the aircraft forward" },
          { term: "Yaw", def: "Raising one diagonal and lowering the opposite, rotating the body vertically" },
          { term: "CW / CCW", def: "The opposing spin directions of neighboring motors" },
        ],
      },
      explanation: {
        ar: "أربع حركات وأربع وصفات: الجميع معًا، جهة مقابل جهة، أمام مقابل خلف، قطري مقابل قطري — والمتجاوران متعاكسان دائمًا.",
        en: "Four motions, four recipes: all together, side against side, front against rear, diagonal against diagonal — neighbors forever opposed.",
      },
    },
  ],

  /* ---------------- dr-four-forces ---------------- */
  "dr-four-forces": [
    {
      id: "dr-four-forces-q1",
      conceptId: "dr-four-forces",
      type: "mcq",
      prompt: {
        ar: "كيف تنشأ قوة الرفع (Lift)؟",
        en: "How does lift arise?",
      },
      options: {
        ar: [
          "من فرق الضغط بين وجهي الجناح: العلوي أسرع وأقل ضغطًا",
          "من محرك يرفع الطائرة عموديًا كالمراوح",
          "من دوران الحراشف على الذيل",
          "من قوة رد فعل الأرض عند الإقلاع",
        ],
        en: [
          "From the pressure difference between the wing's two faces: upper faster, lower pressure",
          "From a motor lifting the aircraft vertically like props",
          "From spinning flaps on the tail",
          "From ground reaction force at takeoff",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الهواء يمرّ أسرع فوق السطح العلوي المنحني فيقل ضغطه، ويرتفع الضغط تحته، فيدفع الفرق الجناح إلى الأعلى.",
        en: "Air passes faster over the curved upper surface so its pressure drops, pressure below rises, and the difference pushes the wing up.",
      },
    },
    {
      id: "dr-four-forces-q2",
      conceptId: "dr-four-forces",
      type: "mcq",
      prompt: {
        ar: "في ذيل V: إذا نزلت الحرشفة (Elevon) نحو الأسفل فإن الطائرة...",
        en: "On a V-tail: when the elevon moves down, the aircraft...",
      },
      options: {
        ar: [
          "ترتفع لأن الهواء يضرب سطح الحرشفة فيرتفع المقدَّم",
          "تنزل لأن وزنها يزداد فجأة",
          "تدور حول محورها العمودي",
          "تفقد سرعتها وتتوقف",
        ],
        en: [
          "Rises, because air strikes the elevon's face and the nose lifts",
          "Descends, because its weight suddenly grows",
          "Rotates around its vertical axis",
          "Loses speed and stops",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "نزول الحرشفة يعرض سطحًا أكبر لضرب الهواء فيرتفع المقدَّم؛ وارتفاعها يعمل العكس فينخفض. هكذا تُقاد الطائرة من ذيلها.",
        en: "Lowering the elevon exposes more face to the airstrike so the nose rises; raising it does the opposite. That is how the tail steers.",
      },
    },
    {
      id: "dr-four-forces-q3",
      conceptId: "dr-four-forces",
      type: "ordering",
      prompt: {
        ar: "رتّبوا مسار توليد الرفع في نفق الهواء:",
        en: "Order the birth of lift inside the wind tunnel:",
      },
      items: {
        ar: [
          "يمرّ الهواء على وجهي الجناح معًا",
          "يتسارع الهواء فوق السطح العلوي المنحني",
          "يقلّ الضغط فوق الجناح ويرتفع تحته",
          "يولّد الفرق سهم الرفع نحو الأعلى",
          "يقابل الدفعُ السحبَ ويوازن الرفعُ الوزنَ",
        ],
        en: [
          "Air flows over both faces of the wing",
          "The air accelerates over the curved upper surface",
          "Pressure above the wing drops while below it rises",
          "The difference births the upward lift arrow",
          "Thrust faces drag, and lift balances weight",
        ],
      },
      explanation: {
        ar: "السلسلة فيزيائية بحتة: مرور فتسارع ففرق ضغط فرفع، ثم تتوازن القوى الأربع فيطير الجسم مستقيمًا.",
        en: "The chain is pure physics: flow, acceleration, pressure gap, lift — then the four forces balance and the body flies straight.",
      },
    },
    {
      id: "dr-four-forces-q4",
      conceptId: "dr-four-forces",
      type: "mcq",
      prompt: {
        ar: "طائرتان متطابقتان: الأولى تحمل 4 كيلوغرامات والثانية 10 — أيهما تجذبها قوة الوزن أكبر؟",
        en: "Two identical aircraft: one carries 4 kilograms, the other 10 — which feels greater weight?",
      },
      options: {
        ar: ["الثانية، فالوزن يزداد مع الحمولة", "الأولى لأنها أخف فتتحرك أسرع", "متساويتان لأن الجاذبية ثابتة", "لا وزن لأي منهما فوق الأرض"],
        en: ["The second, since weight grows with payload", "The first, being lighter it moves faster", "Equal, since gravity is constant", "Neither has weight above the ground"],
      },
      correctIndex: 0,
      explanation: {
        ar: "قوة الوزن تجذب الطائرة بكل ما عليها: كل حمولة إضافية تزيد الجذب وتطلب رفعًا أكبر من الجناح.",
        en: "Weight pulls on the aircraft with everything aboard: every added payload deepens the pull and demands more lift from the wing.",
      },
    },
    {
      id: "dr-four-forces-q5",
      conceptId: "dr-four-forces",
      type: "matching",
      prompt: {
        ar: "طابقوا كل قوة أو جزء بوصفه:",
        en: "Match each force or part to its description:",
      },
      pairs: {
        ar: [
          { term: "Lift", def: "ينشأ من فرق الضغط بين وجهي الجناح" },
          { term: "Drag", def: "مقاومة تزداد كلما زادت سرعة الطائرة" },
          { term: "Thrust", def: "القوة الأمامية التي تعوّض السحب" },
          { term: "Weight", def: "جاذبية الأرض على الطائرة وكل حمولتها" },
          { term: "Elevon", def: "حرشفة ذيل V: نزولها يرفع مقدَّم الطائرة" },
        ],
        en: [
          { term: "Lift", def: "Born from the pressure difference between the wing's faces" },
          { term: "Drag", def: "Resistance that grows with the aircraft's speed" },
          { term: "Thrust", def: "The forward force compensating drag" },
          { term: "Weight", def: "Earth's gravity on the aircraft and all its payload" },
          { term: "Elevon", def: "The V-tail flap: lowering it raises the aircraft's nose" },
        ],
      },
      explanation: {
        ar: "القوى الأربع تتصارع في خطّين: رفع مقابل وزن، ودفع مقابل سحب — والحرشفة هي يد الطيار في المعركة.",
        en: "The four forces contend on two lines: lift against weight, thrust against drag — and the elevon is the pilot's hand in the battle.",
      },
    },
  ],

  /* ---------------- dr-sky-conditions ---------------- */
  "dr-sky-conditions": [
    {
      id: "dr-sky-conditions-q1",
      conceptId: "dr-sky-conditions",
      type: "mcq",
      prompt: {
        ar: "قلة كثافة الهواء تعني للطائرة...",
        en: "Thinner air means for the aircraft...",
      },
      options: {
        ar: ["رفعًا ودفعًا أقل", "رفعًا أكبر بلا تغيير في الدفع", "وزنًا أقل للطائرة", "سرعة رياح أقل دومًا"],
        en: ["Less lift and less thrust", "More lift with unchanged thrust", "A lighter aircraft", "Always slower winds"],
      },
      correctIndex: 0,
      explanation: {
        ar: "الجنيحات والمراوح تجد جزيئات أقل تعمل عليها، فيقل الرفع والدفع المولَّدان معًا في الهواء الخفيف.",
        en: "Wings and props find fewer molecules to work on, so both generated lift and thrust shrink in thin air.",
      },
    },
    {
      id: "dr-sky-conditions-q2",
      conceptId: "dr-sky-conditions",
      type: "mcq",
      prompt: {
        ar: "كيف تدخل درجة الحرارة في حسابات الطيران؟",
        en: "How does temperature enter the flight math?",
      },
      options: {
        ar: [
          "تؤثر على كثافة الهواء فيتغير الرفع والدفع",
          "تسخّن المحرك فيرتفع معامل KV",
          "تغيّر وزن البطارية مباشرة",
          "لا علاقة لها بأداء الطائرة",
        ],
        en: [
          "It changes air density, so lift and thrust change",
          "It heats the motor raising its KV",
          "It directly changes the battery's weight",
          "It has no bearing on aircraft performance",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الحرارة تتمدد بالجزيئات فتتباعد: كثافة أقل ثم رفع ودفع أقل — سلسلة أثر تبدأ من الثرمومتر وتنتهي عند الجناح.",
        en: "Heat expands the molecules apart: lower density, then less lift and thrust — a chain that starts at the thermometer and ends at the wing.",
      },
    },
    {
      id: "dr-sky-conditions-q3",
      conceptId: "dr-sky-conditions",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خطوات التأهب لمهمة في يوم متقلب:",
        en: "Order the steps of preparing for a mission on a shifting day:",
      },
      items: {
        ar: [
          "قراءة كثافة الهواء ودرجة الحرارة",
          "فحص الرياح والأمطار والضباب والرؤية",
          "تعديل الدفع المتوقع وأوامر التحكم",
          "محاكاة التصميم في ANSYS",
          "اتخاذ قرار الإقلاع أو التأجيل",
        ],
        en: [
          "Reading air density and temperature",
          "Checking winds, rain, fog and visibility",
          "Adjusting expected thrust and control commands",
          "Simulating the design in ANSYS",
          "Deciding to launch or postpone",
        ],
      },
      explanation: {
        ar: "الطيّار الحصيف يقرأ أولًا ويعدّل ثانيًا ويحاكي ثالثًا ويقرر آخرًا — الجو يدخل الحساب قبل أن يدخل الإقلاع.",
        en: "The wise pilot reads first, adjusts second, simulates third, decides last — weather enters the math before takeoff does.",
      },
    },
    {
      id: "dr-sky-conditions-q4",
      conceptId: "dr-sky-conditions",
      type: "mcq",
      prompt: {
        ar: "أي هذه تضرّ بالرؤية وتزيد مقاومة الهواء معًا؟",
        en: "Which of these harms visibility and raises air resistance at once?",
      },
      options: {
        ar: ["الأمطار والضباب والثلوج", "الحرارة والكثافة", "شكل الجناح وزاويته", "مواد PLA وكربون فايبر"],
        en: ["Rain, fog and snow", "Temperature and density", "Wing shape and angle", "PLA and carbon fiber"],
      },
      correctIndex: 0,
      explanation: {
        ar: "الطقس السيئ ضربة مزدوجة: يبتلع الرؤية ويصعّد المقاومة. أما الشكل والزاوية والمواد فهي أدوات التصميم لا الجو.",
        en: "Bad weather is a double strike: it swallows visibility and raises resistance. Shape, angle and materials are design tools, not weather.",
      },
    },
    {
      id: "dr-sky-conditions-q5",
      conceptId: "dr-sky-conditions",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "Air Density", def: "جزيئات الهواء في حجم معيّن؛ قلّتها تخفض الرفع والدفع" },
          { term: "Angle of Attack", def: "زاوية التقاء الجناح بمجرى الهواء، أساسية للرفع" },
          { term: "ANSYS", def: "برنامج محاكاة بنتائج تتجاوز دقتها 80 في المئة" },
          { term: "PLA", def: "مادة هيكل رخيصة تُشكَّل بالطباعة ثلاثية الأبعاد" },
          { term: "Carbon Fiber", def: "مادة هيكل خفيفة قوية للأداء الأعلى" },
        ],
        en: [
          { term: "Air Density", def: "Air molecules per volume; thinning it cuts lift and thrust" },
          { term: "Angle of Attack", def: "The wing's meeting angle with the airstream, essential to lift" },
          { term: "ANSYS", def: "Simulation software with accuracy above 80 percent" },
          { term: "PLA", def: "A cheap frame material shaped by 3D printing" },
          { term: "Carbon Fiber", def: "A light strong frame material for higher performance" },
        ],
      },
      explanation: {
        ar: "المصطلحات توزّع الأدوار: ما يحمله الجو، وما يصنعه التصميم، وما يختبره البرنامج، ومما يُبنى الهيكل.",
        en: "The terms split the roles: what weather carries, what design shapes, what software tests, and what the frame is built from.",
      },
    },
  ],

  /* ---------------- dr-brushless ---------------- */
  "dr-brushless": [
    {
      id: "dr-brushless-q1",
      conceptId: "dr-brushless",
      type: "mcq",
      prompt: {
        ar: "لماذا لا يصلح المحرك الكلاسيكي ذو الفرش للطائرات المسيرة؟",
        en: "Why is the classic brushed motor unfit for drones?",
      },
      options: {
        ar: [
          "لأن فرشه وفحماته التلامسية لا تتحمل دورانًا سريعًا",
          "لأنه أثقل من البراشلس دائمًا",
          "لأنه يعمل بالوقود لا بالكهرباء",
          "لأن معامل KV فيه مرتفع جدًا",
        ],
        en: [
          "Because its contacting brushes and carbon pads cannot bear fast rotation",
          "Because it is always heavier than brushless",
          "Because it runs on fuel, not electricity",
          "Because its KV constant is far too high",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التلامس المباشر يولّد احتكاكًا وشرارات وتآكلًا. والطائرات تحتاج لفاتات عالية جدًا في الثانية يفوقها عمر أي فرش.",
        en: "Direct contact breeds friction, sparks and wear. Aircraft need very high revolutions per second that outlive any brush.",
      },
    },
    {
      id: "dr-brushless-q2",
      conceptId: "dr-brushless",
      type: "mcq",
      prompt: {
        ar: "ما الذي يدور في المحرك عديم الفرش (Brushless)؟",
        en: "What spins inside a brushless motor?",
      },
      options: {
        ar: [
          "الروتور بمغناطيساته حول ستاتور ثابت الملفات",
          "الستاتور بملفاته حول مغناطيسات ثابتة",
          "الفحمات حول أسطوانة دوّارة",
          "المروحة حول البطارية مباشرة",
        ],
        en: [
          "The rotor with its magnets around a stationary coil-wound stator",
          "The stator with its coils around fixed magnets",
          "The carbon pads around a rotating cylinder",
          "The propeller around the battery directly",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الستاتور ثابت بملفات نحاس، والروتور دائر بمغناطيساته حوله بلا أي تلامس — ومن المحرك تخرج ثلاثة أطوار.",
        en: "The stator stays fixed with copper coils; the rotor spins its magnets around it with zero contact — and three phases leave the motor.",
      },
    },
    {
      id: "dr-brushless-q3",
      conceptId: "dr-brushless",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خطوات عمل المحرك عديم الفرش:",
        en: "Order the working steps of the brushless motor:",
      },
      items: {
        ar: [
          "يستقبل الستاتور الثابت التيار في ملفات النحاس",
          "تتناوب الأطوار الثلاثة تغذية الملفات",
          "يتبدل المجال المغناطيسي جاذبًا مغناطيسات الروتور",
          "يدور الروتور حول الستاتور بلا أي تلامس",
          "يخرج الدوران إلى المروحة فتولّد الرفع",
        ],
        en: [
          "The stationary stator receives current in its copper coils",
          "The three phases alternate feeding the coils",
          "The magnetic field flips, pulling the rotor's magnets",
          "The rotor spins around the stator with no contact",
          "The spin reaches the propeller, which generates thrust",
        ],
      },
      explanation: {
        ar: "السلسلة بلا لمسة واحدة: تيار فتناوب أطوار فمجال متبدل فدوران بلا تلامس — ثم رفع في المروحة.",
        en: "A chain without a single touch: current, alternating phases, flipping field, contactless spin — then thrust at the propeller.",
      },
    },
    {
      id: "dr-brushless-q4",
      conceptId: "dr-brushless",
      type: "mcq",
      prompt: {
        ar: "ماذا يعني معامل KV في المحرك؟",
        en: "What does a motor's KV constant mean?",
      },
      options: {
        ar: [
          "عدد دورات المحرك عن كل فولت واحد يصله",
          "عدد الفولتات في بطارية الطائرة",
          "وزن المحرك مقاسًا بالغرام",
          "عدد الأطوار الخارجة من المحرك",
        ],
        en: [
          "The motor's revolutions for every single volt it receives",
          "The number of volts in the aircraft's battery",
          "The motor's weight measured in grams",
          "The number of phases leaving the motor",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "KV دورات لكل فولت: قليلُه عزم ورفع، وكثيرُه سرعة، والمحرك الأكبر بالمعامل نفسه يمنح رفعًا أعلى.",
        en: "KV is revolutions per volt: low means torque and thrust, high means speed — and a bigger motor at the same constant gives more thrust.",
      },
    },
    {
      id: "dr-brushless-q5",
      conceptId: "dr-brushless",
      type: "matching",
      prompt: {
        ar: "طابقوا كل جزء أو معامل بدوره:",
        en: "Match each part or constant to its role:",
      },
      pairs: {
        ar: [
          { term: "Stator", def: "الجزء الثابت الذي يحمل ملفات النحاس" },
          { term: "Rotor", def: "الجزء الدائر الذي يحمل المغناطيسات" },
          { term: "Phase", def: "أحد الأسلاك الثلاثة المتناوبة في تغذية الملفات" },
          { term: "KV", def: "عدد الدورات عن كل فولت واحد" },
          { term: "Thrust", def: "قوة الرفع التي يولّدها المحرك مع مروحته" },
        ],
        en: [
          { term: "Stator", def: "The stationary part carrying the copper coils" },
          { term: "Rotor", def: "The spinning part carrying the magnets" },
          { term: "Phase", def: "One of the three wires alternating coil feed" },
          { term: "KV", def: "Revolutions delivered per single volt" },
          { term: "Thrust", def: "The lifting force the motor generates with its prop" },
        ],
      },
      explanation: {
        ar: "تشريح المحرك كاملًا: ثابتٌ يُغذّى، ودائرٌ يُجذب، وثلاثة أطوار تتبادل، ومعامل يقرر الميزان، ورفعٌ يُحصَّل.",
        en: "The motor's full anatomy: a stationary fed part, a spinning pulled part, three alternating phases, a constant that sets the balance, and thrust delivered.",
      },
    },
  ],

  /* ---------------- dr-esc-pwm ---------------- */
  "dr-esc-pwm": [
    {
      id: "dr-esc-pwm-q1",
      conceptId: "dr-esc-pwm",
      type: "mcq",
      prompt: {
        ar: "كم سلكًا يربط متحكم السرعة (ESC) بالمحرك عديم الفرش؟",
        en: "How many wires join the ESC to the brushless motor?",
      },
      options: {
        ar: ["ثلاثة أسلاك هي الأطوار", "سلكان اثنان فقط", "أربعة أسلاك", "سلك إشارة واحد"],
        en: ["Three wires — the phases", "Only two wires", "Four wires", "A single signal wire"],
      },
      correctIndex: 0,
      explanation: {
        ar: "من جهة المحرك ثلاثة أسلاك أطوار، ومن جهة البطارية سلكان، ومن جهة متحكم الطيران سطر إشارة رقيق واحد.",
        en: "Toward the motor run three phase wires, toward the battery two wires, and from the flight controller one thin signal line.",
      },
    },
    {
      id: "dr-esc-pwm-q2",
      conceptId: "dr-esc-pwm",
      type: "mcq",
      prompt: {
        ar: "ما الذي يحدد سرعة المحرك في تقنية PWM؟",
        en: "What sets the motor's speed under PWM?",
      },
      options: {
        ar: [
          "نسبة زمن التغذية داخل كل دورة زمنية",
          "لون أسلاك الأطوار الثلاثة",
          "عدد خلايا البطارية وحده",
          "حجم مروحة المحرك وحده",
        ],
        en: [
          "The share of ON time inside each time cycle",
          "The color of the three phase wires",
          "The battery's cell count alone",
          "The motor's propeller size alone",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "PWM يغذّي ويوقف بتناوب: النبضة العريضة طاقة أكثر فدوران أسرع، والنبضة الضيقة دوران هادئ — البطارية لا تتغير.",
        en: "PWM feeds and rests in alternation: a wide pulse means more energy and faster spin, a narrow one calm rotation — the battery never changes.",
      },
    },
    {
      id: "dr-esc-pwm-q3",
      conceptId: "dr-esc-pwm",
      type: "ordering",
      prompt: {
        ar: "رتّبوا رحلة النبضة حتى تصير دورانًا:",
        en: "Order the pulse's journey until it becomes rotation:",
      },
      items: {
        ar: [
          "يستقبل سطر الإشارة نبضة PWM من متحكم الطيران",
          "يقيس متحكم السرعة زمن التغذية داخل الدورة",
          "يغذّي الأطوار الثلاثة تتابعًا مدروسًا",
          "يستجيب المحرك بتغيير سرعة دورانه",
          "يتغيّر رفع المروحة فورًا تبعًا للسرعة",
        ],
        en: [
          "The signal line receives a PWM pulse from the flight controller",
          "The ESC measures the ON time within the cycle",
          "It feeds the three phases in a measured sequence",
          "The motor answers by changing its spin rate",
          "The propeller's thrust shifts instantly with speed",
        ],
      },
      explanation: {
        ar: "النبضة ترسم الطريق: تُستقبل فتُقاس فتُوزَّع فتُنفَّذ — من سطر رقيق إلى رفع تحسه الطائرة كلها.",
        en: "The pulse draws the road: received, measured, distributed, executed — from a thin wire to thrust the whole aircraft feels.",
      },
    },
    {
      id: "dr-esc-pwm-q4",
      conceptId: "dr-esc-pwm",
      type: "mcq",
      prompt: {
        ar: "من أين يأتي سطر الإشارة الذي يقرأه متحكم السرعة؟",
        en: "Where does the signal line read by the ESC come from?",
      },
      options: {
        ar: ["من متحكم الطيران (Flight Controller)", "من البطارية مباشرة", "من كاميرا FPV", "من جهاز التليترية"],
        en: ["From the flight controller", "Directly from the battery", "From the FPV camera", "From the telemetry unit"],
      },
      correctIndex: 0,
      explanation: {
        ar: "متحكم الطيران هو مصدر الأوامر: يرسل النبضات على سطر الإشارة، ومتحكم السرعة ينفّذها على الأطوار الثلاثة.",
        en: "The flight controller is the order's source: it sends pulses down the signal line, and the ESC executes them on the three phases.",
      },
    },
    {
      id: "dr-esc-pwm-q5",
      conceptId: "dr-esc-pwm",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "ESC", def: "الوسيط الذي يوفّر الطاقة ويضبط سرعة المحرك" },
          { term: "PWM", def: "تعديل عرض النبضة لضبط السرعة بالزمن" },
          { term: "Duty Cycle", def: "نسبة زمن التغذية إلى زمن الدورة الكاملة" },
          { term: "Signal Line", def: "السلك الرقيق الحامل لأوامر متحكم الطيران" },
          { term: "Servo", def: "موتور يحرّك الحراشف بزوايا بين 90 و180 درجة" },
        ],
        en: [
          { term: "ESC", def: "The middleman supplying energy and governing motor speed" },
          { term: "PWM", def: "Pulse width modulation — setting speed through time" },
          { term: "Duty Cycle", def: "The ratio of ON time to the full cycle" },
          { term: "Signal Line", def: "The thin wire carrying the flight controller's orders" },
          { term: "Servo", def: "A motor moving flaps through 90 to 180 degree angles" },
        ],
      },
      explanation: {
        ar: "منظمومة القيادة كاملة: وسيط ينفّذ، وتقنية تضبط، ونسبة تقيس، وسطر يوصل، وسيرفو يميل — كلها بلسان النبضة.",
        en: "The whole command chain: a middleman executing, a technique adjusting, a ratio measuring, a wire carrying, a servo tilting — all in the pulse's tongue.",
      },
    },
  ],

  /* ---------------- dr-propulsion-choice ---------------- */
  "dr-propulsion-choice": [
    {
      id: "dr-propulsion-choice-q1",
      conceptId: "dr-propulsion-choice",
      type: "mcq",
      prompt: {
        ar: "هيكل بوزن 500 غرام مع بطارية مقدَّرة بـ1500 غرام — ما مجموع ميزانية الوزن؟",
        en: "A 500-gram frame with an estimated 1500-gram battery — what is the total weight budget?",
      },
      options: {
        ar: ["كيلوغرامان تقريبًا", "كيلوغرام واحد", "ثلاثة كيلوغرامات", "1500 غرام"],
        en: ["About two kilograms", "One kilogram", "Three kilograms", "1500 grams"],
      },
      correctIndex: 0,
      explanation: {
        ar: "500 + 1500 = 2000 غرام أي كيلوغرامان. البطارية تقدير لأن سعتها قرار لاحق قد يتبدل فيتبدل الوزن معها.",
        en: "500 + 1500 = 2000 grams, about two kilograms. The battery is an estimate because capacity is a later decision that can shift the weight.",
      },
    },
    {
      id: "dr-propulsion-choice-q2",
      conceptId: "dr-propulsion-choice",
      type: "mcq",
      prompt: {
        ar: "ما مغزى قاعدة 2:1 (الرفع ضعف الوزن)؟",
        en: "What is the point of the 2:1 rule (thrust at twice the weight)?",
      },
      options: {
        ar: [
          "أن تتحوّم الطائرة عند نحو نصف قدرتها فيطول عمر المحركات",
          "أن تطير الطائرة بسرعة مضاعفة دائمًا",
          "أن تحمل حمولة تساوي ضعف وزنها",
          "أن تسحب أمبيرات ضعف سعة متحكم السرعة",
        ],
        en: [
          "The aircraft hovers at about half its power, extending motor life",
          "The aircraft always flies at double speed",
          "It carries payload equal to twice its weight",
          "It draws amps at twice the ESC's rating",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المحرك الذي يعمل دومًا بكامل قوته يُستهلك سريعًا؛ والتحويم على النصف يخدم طويلًا — قاعدة عمرية قبل أن تكون قاعدة أداء.",
        en: "A motor always working at full power wears out fast; hovering at half serves long — a lifespan rule before a performance rule.",
      },
    },
    {
      id: "dr-propulsion-choice-q3",
      conceptId: "dr-propulsion-choice",
      type: "ordering",
      prompt: {
        ar: "رتّبوا خطوات اختيار منظومة الدفع من الميزان إلى السيرفو:",
        en: "Order the propulsion-choice steps from scale to servo:",
      },
      items: {
        ar: [
          "جمع ميزانية الوزن: الهيكل وتقدير البطارية",
          "تطبيق قاعدة الرفع ضعف الوزن",
          "موازنة معامل KV وحجم المحرك",
          "اختيار المراوح من جدول الداتا-شيت",
          "اختيار ESC بهامش فوق أمبير المحرك ثم السيرفو للحراشف",
        ],
        en: [
          "Gathering the weight budget: frame plus battery estimate",
          "Applying the thrust-at-double-weight rule",
          "Balancing the KV constant and motor size",
          "Choosing propellers from the datasheet table",
          "Picking the ESC above the motor's amps, then the flap servo",
        ],
      },
      explanation: {
        ar: "السلسلة تبدأ من الميزان لا من المتجر: وزن فقاعدة فمحرك فمراوح فمتحكم سرعة — كل خطوة تُقرأ من سابقتها.",
        en: "The chain starts at the scale, not the shop: weight, rule, motor, props, ESC — each step read from the one before.",
      },
    },
    {
      id: "dr-propulsion-choice-q4",
      conceptId: "dr-propulsion-choice",
      type: "mcq",
      prompt: {
        ar: "محرك يسحب 70 أمبير مع مراوح 14 بوصة — أي متحكم سرعة (ESC) تختارون؟",
        en: "A motor drawing 70 amps on 14-inch props — which ESC do you choose?",
      },
      options: {
        ar: ["بين 80 و100 أمبير بهامش أمان", "70 أمبير بالضبط", "60 أمبير لتوفير الوزن", "لا يهم ما دام KV مناسبًا"],
        en: ["Between 80 and 100 amps as headroom", "Exactly 70 amps", "60 amps to save weight", "It doesn't matter if KV fits"],
      },
      correctIndex: 0,
      explanation: {
        ar: "قاعدة الهامش: ESC أعلى من السحب الأقصى. ويجب أن يدعم المحرك والمتحكم معًا عدد خلايا البطارية (S) نفسه.",
        en: "The margin rule: ESC above maximum draw. And both motor and controller must support the same battery cell count (S).",
      },
    },
    {
      id: "dr-propulsion-choice-q5",
      conceptId: "dr-propulsion-choice",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "Thrust-to-Weight Ratio", def: "قاعدة الرفع ضعف الوزن والتحويم عند النصف" },
          { term: "KV", def: "معامل الدورات لكل فولت يُقدَّر من وزن الطائرة" },
          { term: "Datasheet", def: "جدول الرفع وسحب الأمبير مع أحجام المراوح" },
          { term: "Servo", def: "محرك الحراشف بعزم مناسب وزوايا بين 90 و180 درجة" },
          { term: "Torque", def: "عزم الدوران الذي تطلبه المراوح الكبيرة والحراشف" },
        ],
        en: [
          { term: "Thrust-to-Weight Ratio", def: "The thrust-at-double-weight rule with hover at half" },
          { term: "KV", def: "The revolutions-per-volt constant estimated from aircraft weight" },
          { term: "Datasheet", def: "The table of thrust and amp draw across prop sizes" },
          { term: "Servo", def: "The flap motor with suitable torque and 90 to 180 degree angles" },
          { term: "Torque", def: "The twisting force big props and flaps demand" },
        ],
      },
      explanation: {
        ar: "هندسة الاختيار أدواتها: قاعدة تحدد الهدف، ومعامل يوازن، وجدول يشهد، وموتور ينفّذ، وعزم يقرر الصلابة.",
        en: "The tools of choice engineering: a rule setting the target, a constant balancing, a table testifying, a motor executing, torque deciding strength.",
      },
    },
  ],
};
