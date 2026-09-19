/* ============================================================
   DR-CONTENT-B — Quiz banks for drones concepts batch B:
   dr-battery · dr-flight-time · dr-power-grid ·
   dr-flight-controller · dr-rc-chain · dr-control-modes ·
   dr-radio-link · dr-gcs · dr-build-to-fly
   5 questions each: 3 mcq + 1 ordering + 1 matching.
   Bilingual prompts/options/items/pairs + teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const DRONES_B_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- dr-battery ---------------- */
  "dr-battery": [
    {
      id: "dr-battery-q1",
      conceptId: "dr-battery",
      type: "mcq",
      prompt: {
        ar: "بطارية 6S — كم فولتًا تقدم عند امتلائها؟",
        en: "A 6S battery — how many volts does it deliver?",
      },
      options: {
        ar: ["22.2 فولت", "6 فولت", "3.7 فولت", "12 فولت"],
        en: ["22.2 V", "6 V", "3.7 V", "12 V"],
      },
      correctIndex: 0,
      explanation: {
        ar: "كل خلية S واحدة تمنح 3.7 فولت؛ ست خلايا على التوالي تجعل 6S بقيمة 22.2 فولت، و12S بطاريتا 6S مدمجتان في علبة واحدة.",
        en: "Each S cell gives 3.7 V; six cells in series make 6S equal 22.2 V, and 12S is two merged 6S packs in one case.",
      },
    },
    {
      id: "dr-battery-q2",
      conceptId: "dr-battery",
      type: "mcq",
      prompt: {
        ar: "إذا كانت أولويتكم زمن طيران أطول، فأي قيمة C تختارون؟",
        en: "If longer flight time is your priority, which C value do you choose?",
      },
      options: {
        ar: ["قيمة C أقل", "قيمة C أعلى", "لا علاقة لـ C بالزمن", "أعلى قيمة متاحة دائمًا"],
        en: ["A lower C value", "A higher C value", "C has no relation to time", "Always the highest available"],
      },
      correctIndex: 0,
      explanation: {
        ar: "كلما انخفض معدل التفريغ C طال زمن الطيران، وكلما ارتفع زادت السرعة — لا قيمة «أفضل» مطلقة بل تفضيل يتبع المهمة.",
        en: "The lower the C-rate the longer the flight; higher C feeds speed — no absolute best, only a mission-driven preference.",
      },
    },
    {
      id: "dr-battery-q3",
      conceptId: "dr-battery",
      type: "mcq",
      prompt: {
        ar: "لماذا يحتاج الكوادكوبتر عادة بطارية 6S واحدة؟",
        en: "Why does a quadcopter typically need a single 6S battery?",
      },
      options: {
        ar: [
          "بطارية واحدة يجب أن تغذي المحركات الأربعة بجهد كبير",
          "لأن 6S أخف وزنًا من 4S دائمًا",
          "لأن ESC لا يقبل غير 6S أبدًا",
          "لأن الجناح الثابت لا يستطيع استخدام 6S",
        ],
        en: [
          "One battery must feed four motors with substantial voltage",
          "Because 6S is always lighter than 4S",
          "Because an ESC never accepts anything but 6S",
          "Because a fixed-wing cannot use 6S",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الكواد يعمل غالبًا ببطارية واحدة، فيلزمه جهد 6S لتشغيل محركاته الأربعة معًا، بينما الجناح الثابت مرن ويقبل 4S فأكثر.",
        en: "A quad usually runs a single battery, so it needs 6S voltage to drive its four motors together, while fixed-wing flexes from 4S up.",
      },
    },
    {
      id: "dr-battery-q4",
      conceptId: "dr-battery",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا عوامل اختيار البطارية بترتيب ورودها في الدرس:",
        en: "Order the battery-choice factors as the lesson presents them:",
      },
      items: {
        ar: ["السعة mAh", "معدل التفريغ C", "عدد الخلايا S", "الوزن"],
        en: ["Capacity in mAh", "Discharge rate C", "Cell count S", "Weight"],
      },
      explanation: {
        ar: "العوامل الأربعة تُقرأ بهذا الترتيب: السعة أولًا لأنها زمن الطيران، ثم C، ثم S الذي يحدد الجهد، وأخيرًا الوزن الذي يلاحق كل زيادة.",
        en: "The four factors read in this order: capacity first as flight time, then C, then S which sets voltage, and finally weight chasing every increase.",
      },
    },
    {
      id: "dr-battery-q5",
      conceptId: "dr-battery",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "mAh", def: "كمية الشحن المخزنة، وعلى أساسها يُحسب زمن الطيران" },
          { term: "C-Rate", def: "سرعة تفريغ البطارية؛ أدنى تعني زمنًا أطول وأعلى تعني سرعة أكبر" },
          { term: "S", def: "عدد الخلايا على التوالي، وكل خلية تمنح 3.7 فولت" },
          { term: "LiPo", def: "ليثيوم بوليمر: الأشيع، كثافة طاقة عالية ووزن خفيف" },
          { term: "LiIon", def: "ليثيوم أيون: أأمن وعمر أطول ويتحمل الاستخدام الكثيف" },
        ],
        en: [
          { term: "mAh", def: "Stored charge; flight time is computed from it" },
          { term: "C-Rate", def: "Discharge speed; lower means longer time, higher means more speed" },
          { term: "S", def: "Cells in series; each cell gives 3.7 V" },
          { term: "LiPo", def: "Lithium polymer: most common, high energy density, light" },
          { term: "LiIon", def: "Lithium ion: safer, longer-lived, tolerates heavy use" },
        ],
      },
      explanation: {
        ar: "المصطلحات الخمسة بطاقة هوية أي بطارية: السعة والتفريغ والخلايا والكيمياء، ومنها يتقرر أثرها على الزمن والسرعة والأمان.",
        en: "The five terms are any battery's ID card: capacity, discharge, cells and chemistry — deciding time, speed and safety.",
      },
    },
  ],

  /* ---------------- dr-flight-time ---------------- */
  "dr-flight-time": [
    {
      id: "dr-flight-time-q1",
      conceptId: "dr-flight-time",
      type: "mcq",
      prompt: {
        ar: "زمن الطيران بالدقائق يساوي؟",
        en: "Flight time in minutes equals?",
      },
      options: {
        ar: ["60 × Ah ÷ A", "Ah ÷ 60 × A", "A ÷ Ah × 60", "60 × A ÷ Ah"],
        en: ["60 × Ah ÷ A", "Ah ÷ 60 × A", "A ÷ Ah × 60", "60 × A ÷ Ah"],
      },
      correctIndex: 0,
      explanation: {
        ar: "البسط هو السعة بالأمبير في الساعة والمقام التيار المسحوب، والستون تحوّل النتيجة إلى دقائق. إن كانت السعة mAh فاقسموها على 1000 أولًا.",
        en: "Numerator is amp-hour capacity, denominator is drawn current, and the 60 converts to minutes. If capacity is in mAh, divide by 1000 first.",
      },
    },
    {
      id: "dr-flight-time-q2",
      conceptId: "dr-flight-time",
      type: "mcq",
      prompt: {
        ar: "بطارية 10000mAh وطائرة تسحب 21A — كم الزمن النظري؟",
        en: "A 10000 mAh battery, aircraft drawing 21 A — what is the theoretical time?",
      },
      options: {
        ar: ["نحو 28.5 دقيقة", "نحو 48 دقيقة", "نحو 14 دقيقة", "نحو 10 دقائق"],
        en: ["About 28.5 minutes", "About 48 minutes", "About 14 minutes", "About 10 minutes"],
      },
      correctIndex: 0,
      explanation: {
        ar: "10000mAh تساوي 10Ah؛ ثم 60×10÷21 = نحو 28.5 دقيقة. الرقم 14 لا يظهر إلا بعد تطبيق معامل الأمان.",
        en: "10000 mAh is 10 Ah; then 60×10÷21 = about 28.5 minutes. The 14 figure appears only after applying the safety factor.",
      },
    },
    {
      id: "dr-flight-time-q3",
      conceptId: "dr-flight-time",
      type: "mcq",
      prompt: {
        ar: "كيف نستخرج زمن الطيران المضمون من النتيجة النظرية؟",
        en: "How do we derive the guaranteed flight time from the theoretical result?",
      },
      options: {
        ar: ["نقسم النتيجة على 2", "نضاعف النتيجة", "نطرح 10 دقائق", "نتركها كما هي"],
        en: ["Divide the result by 2", "Double the result", "Subtract 10 minutes", "Leave it as is"],
      },
      correctIndex: 0,
      explanation: {
        ar: "معامل الأمان يقسم على اثنين لمواجهة الرياح والوزن غير المحسوب: 28.5 دقيقة نظرية تصبح 14 دقيقة مضمونة في الميدان.",
        en: "The safety factor halves the number to absorb wind and uncounted weight: 28.5 theoretical minutes become 14 guaranteed in the field.",
      },
    },
    {
      id: "dr-flight-time-q4",
      conceptId: "dr-flight-time",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا خطوات حساب زمن الطيران:",
        en: "Order the flight-time computation steps:",
      },
      items: {
        ar: [
          "قراءة سعة البطارية بالمللي أمبير في الساعة",
          "تحويل السعة إلى أمبير في الساعة بالقسمة على 1000",
          "جمع تيار المحركات وتيار الإلكترونيات",
          "تطبيق القانون 60×Ah÷A",
          "قسمة الناتج على 2 لمعامل الأمان",
        ],
        en: [
          "Read the battery capacity in milliamp-hours",
          "Convert capacity to amp-hours by dividing by 1000",
          "Sum motor current and electronics current",
          "Apply the law 60×Ah÷A",
          "Halve the result for the safety factor",
        ],
      },
      explanation: {
        ar: "الحساب تسلسل منظم: سعة، ثم تحويل وحدة، ثم تيار، ثم قانون، ثم معامل أمان — وكل خطوة تُغذّي التي بعدها.",
        en: "The computation is an ordered chain: capacity, unit conversion, current, the law, then the safety factor — each step feeding the next.",
      },
    },
    {
      id: "dr-flight-time-q5",
      conceptId: "dr-flight-time",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "Ah", def: "كل 1000mAh تساوي واحدة منها، وهي وحدة الحساب المريحة" },
          { term: "Current Draw", def: "مجموع تيار المحركات والإلكترونيات أثناء الطيران" },
          { term: "Safety Factor", def: "قسمة الزمن النظري على 2 لضمان حد أدنى" },
          { term: "Data Sheet", def: "جدول الشركة الذي تُقرأ منه تيارات المحرك" },
          { term: "Endurance", def: "أقصى زمن تبقيه الطائرة في الجو" },
        ],
        en: [
          { term: "Ah", def: "Every 1000 mAh equals one of these — the comfortable unit for the math" },
          { term: "Current Draw", def: "The combined current of motors and electronics in flight" },
          { term: "Safety Factor", def: "Halving the theoretical time to guarantee a floor" },
          { term: "Data Sheet", def: "The manufacturer's table motor currents are read from" },
          { term: "Endurance", def: "The longest time an aircraft can stay aloft" },
        ],
      },
      explanation: {
        ar: "قانون واحد ومصطلحات تخدمه: وحدة السعة، والمقام، والحماية، ومصدر الأرقام، والنتيجة النهائية.",
        en: "One law and the terms serving it: the capacity unit, the denominator, the protection, the data source, and the final result.",
      },
    },
  ],

  /* ---------------- dr-power-grid ---------------- */
  "dr-power-grid": [
    {
      id: "dr-power-grid-q1",
      conceptId: "dr-power-grid",
      type: "mcq",
      prompt: {
        ar: "ما وظيفة لوح PDB في شبكة الطاقة؟",
        en: "What is the PDB board's job in the power grid?",
      },
      options: {
        ar: [
          "يستقبل خط البطارية ويوزعه على وحدات ESC والإلكترونيات",
          "يشحن البطارية أثناء الطيران",
          "يبث أوامر التحكم إلى المحركات",
          "يقيس الضغط الجوي للطائرة",
        ],
        en: [
          "Receives the battery line and distributes it to ESC units and electronics",
          "Charges the battery during flight",
          "Broadcasts control commands to the motors",
          "Measures the aircraft's air pressure",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "PDB لوحة توزيع: يجمع الخط الرئيس من البطارية ثم يفرعه إلى ESC الأربعة وبقية الإلكترونيات — نظير لوحة الكهرباء في البيت.",
        en: "The PDB is the distribution board: it gathers the battery's main line then branches it to the four ESCs and electronics — the house panel's twin.",
      },
    },
    {
      id: "dr-power-grid-q2",
      conceptId: "dr-power-grid",
      type: "mcq",
      prompt: {
        ar: "كيف نُخزّن البطارية عند التوقف عن استخدامها؟",
        en: "How do we store a battery when use pauses?",
      },
      options: {
        ar: ["بشحنة بين 10 و50 بالمئة تقريبًا", "ممتلئة تمامًا", "فارغة إلى الصفر", "بأي حالة دون فرق"],
        en: ["At roughly 10–50 percent charge", "Completely full", "Drained to zero", "Any state, no difference"],
      },
      correctIndex: 0,
      explanation: {
        ar: "التخزين الممتلئ والتفريغ الكامل كلاهما يقصّر العمر؛ النطاق الآمن بين 10 و50 بالمئة تقريبًا، ويوصَل إليه بتفريغ شاحن iMax نفسه.",
        en: "Full storage and full drain both shorten life; the safe band is roughly 10–50 percent, reached by discharging on the iMax charger itself.",
      },
    },
    {
      id: "dr-power-grid-q3",
      conceptId: "dr-power-grid",
      type: "mcq",
      prompt: {
        ar: "بطارية 10000mAh بتصنيف 25C — ما أقصى تيار تستطيع تسليمه؟",
        en: "A 10000 mAh battery rated 25C — what maximum current can it deliver?",
      },
      options: {
        ar: ["250A", "25A", "40A", "2500A"],
        en: ["250 A", "25 A", "40 A", "2500 A"],
      },
      correctIndex: 0,
      explanation: {
        ar: "نحوّل 10000mAh إلى 10Ah ثم نضرب في C: 10×25 = 250A، وهي أعلى بكثير من 40A المطلوبة فالتوافق سليم.",
        en: "Convert 10000 mAh to 10 Ah then multiply by C: 10×25 = 250 A, far above the required 40 A — compatibility holds.",
      },
    },
    {
      id: "dr-power-grid-q4",
      conceptId: "dr-power-grid",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا مسار الطاقة من المصدر إلى الدوران:",
        en: "Order the power path from source to spin:",
      },
      items: {
        ar: ["البطارية", "لوح توزيع الطاقة PDB", "وحدات ESC", "المحركات"],
        en: ["Battery", "PDB distribution board", "ESC units", "Motors"],
      },
      explanation: {
        ar: "الطاقة تسير في خط واحد: البطارية تدفع، وPDB يوزع، وESC يتحكم بالسرعة، والمحرك يدير — وفرع PM يغذي FC على جانب الخط.",
        en: "Power travels one line: the battery pushes, PDB distributes, ESC governs speed, the motor spins — with the PM branch feeding FC beside the line.",
      },
    },
    {
      id: "dr-power-grid-q5",
      conceptId: "dr-power-grid",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "PDB", def: "لوح يستقبل خط البطارية ويوزعه على الأطراف" },
          { term: "PM", def: "وحدة تمرر خط البطارية إلى متحكم الطيران" },
          { term: "iMax", def: "شاحن يجمع الشحن والتفريغ في جهاز واحد" },
          { term: "Storage Charge", def: "مستوى حفظ بين 10 و50 بالمئة تقريبًا" },
          { term: "Voltage Matching", def: "اشتراط S مشتركة بين البطارية وESC والمحرك" },
        ],
        en: [
          { term: "PDB", def: "The board taking the battery line and distributing it to the branches" },
          { term: "PM", def: "The unit routing the battery line to the flight controller" },
          { term: "iMax", def: "The charger combining charging and discharging in one device" },
          { term: "Storage Charge", def: "The storage level between roughly 10 and 50 percent" },
          { term: "Voltage Matching", def: "The shared-S requirement across battery, ESC and motor" },
        ],
      },
      explanation: {
        ar: "شبكة الطاقة عناصرها قليلة لكن أدوارها حاسمة: التوزيع والتغذية والشحن والتخزين والتوافق.",
        en: "The power grid has few elements yet decisive roles: distribution, feeding, charging, storage and compatibility.",
      },
    },
  ],

  /* ---------------- dr-flight-controller ---------------- */
  "dr-flight-controller": [
    {
      id: "dr-flight-controller-q1",
      conceptId: "dr-flight-controller",
      type: "mcq",
      prompt: {
        ar: "بمَ يختلف متحكم الطيران FC عن لوحة Arduino؟",
        en: "How does the flight controller FC differ from an Arduino board?",
      },
      options: {
        ar: [
          "حساسات طيران مدمجة وبرمجيات جاهزة من الشركة",
          "معالج أسرع فقط",
          "لا فرق بينهما إطلاقًا",
          "الفرق في حجم اللوحة فقط",
        ],
        en: [
          "Built-in flight sensors and ready manufacturer firmware",
          "Only a faster processor",
          "No difference at all",
          "Only the board's size",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "FC مايكرو كنترولر في جوهره مثل Arduino، لكن عليه حساسات طيران وفي ذاكرته برمجيات جاهزة نزلتها الشركة قبل البيع — يصلكم جاهزًا للطيران.",
        en: "FC is at heart a microcontroller like Arduino, but carries flight sensors and ready firmware the manufacturer flashed before sale — it arrives flight-ready.",
      },
    },
    {
      id: "dr-flight-controller-q2",
      conceptId: "dr-flight-controller",
      type: "mcq",
      prompt: {
        ar: "أي حساس يقيس معدل الدوران حول المحاور الثلاثة؟",
        en: "Which sensor measures rotation rate around the three axes?",
      },
      options: {
        ar: ["الجيروسكوب", "الباروميتر", "المغنيتومتر", "مقياس التسارع"],
        en: ["Gyroscope", "Barometer", "Magnetometer", "Accelerometer"],
      },
      correctIndex: 0,
      explanation: {
        ar: "الجيروسكوب حساس الدوران، ومقياس التسارع للتسارع على المحاور، والباروميتر للضغط والارتفاع النسبي، والمغنيتومتر للاتجاه.",
        en: "The gyroscope handles rotation, the accelerometer measures acceleration on the axes, the barometer reads pressure for altitude, the magnetometer gives heading.",
      },
    },
    {
      id: "dr-flight-controller-q3",
      conceptId: "dr-flight-controller",
      type: "mcq",
      prompt: {
        ar: "ما النطاق السعري التقريبي لمتحكم Pixhawk؟",
        en: "What is Pixhawk's approximate price range?",
      },
      options: {
        ar: ["150 إلى 200 دولار", "50 إلى 80 دولارًا", "500 إلى 600 دولار", "أقل من 50 دولارًا"],
        en: ["150 to 200 dollars", "50 to 80 dollars", "500 to 600 dollars", "Under 50 dollars"],
      },
      correctIndex: 0,
      explanation: {
        ar: "Pixhawk يتصدر الترشيحات بين 150 و200 دولار تقريبًا، ويليه BetaFlight وDJI NAZA عند ضيق الميزانية — وأهم المواصفات عدد الحساسات والمعالجات.",
        en: "Pixhawk tops recommendations at roughly 150–200 dollars, with BetaFlight and DJI NAZA behind it — the key specs being sensor count and processors.",
      },
    },
    {
      id: "dr-flight-controller-q4",
      conceptId: "dr-flight-controller",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا حساسات FC من الحركة إلى الموقع:",
        en: "Order FC's sensors from motion to position:",
      },
      items: {
        ar: [
          "الجيروسكوب: معدل الدوران",
          "مقياس التسارع: التسارع على المحاور",
          "الباروميتر: الارتفاع النسبي من الضغط",
          "المغنيتومتر: الاتجاه من المجال المغناطيسي",
          "GPS: الموقع على الكرة الأرضية",
        ],
        en: [
          "Gyroscope: rotation rate",
          "Accelerometer: acceleration on the axes",
          "Barometer: relative altitude from pressure",
          "Magnetometer: heading from the magnetic field",
          "GPS: position on the globe",
        ],
      },
      explanation: {
        ar: "الحساسات تتدرج من الأدق محليًا إلى الأوسع عالميًا: دوران، فتسارع، فارتفاع، فاتجاه، فموقع — وكلها تصب في FC.",
        en: "The sensors climb from the locally finest to the globally widest: rotation, acceleration, altitude, heading, position — all flowing into FC.",
      },
    },
    {
      id: "dr-flight-controller-q5",
      conceptId: "dr-flight-controller",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "FC", def: "العقل الذي يجمع المعالج والحساسات والبرمجيات الجاهزة" },
          { term: "Firmware", def: "أكواد الشركة الجاهزة المنزّلة على الكرت قبل بيعه" },
          { term: "Accelerometer", def: "يرصد التسارع والاتجاه والحركة النسبية على المحاور" },
          { term: "Barometer", def: "يستخرج الارتفاع النسبي من الضغط الجوي" },
          { term: "Magnetometer", def: "يقرأ المجال المغناطيسي الأرضي لتحديد الاتجاه" },
        ],
        en: [
          { term: "FC", def: "The brain combining processor, sensors and ready firmware" },
          { term: "Firmware", def: "The manufacturer's ready code flashed onto the board before sale" },
          { term: "Accelerometer", def: "Tracks acceleration, direction and relative motion on the axes" },
          { term: "Barometer", def: "Derives relative altitude from air pressure" },
          { term: "Magnetometer", def: "Reads Earth's magnetic field to determine heading" },
        ],
      },
      explanation: {
        ar: "خمسة مصطلحات تصف عقل الطائرة: الكرت نفسه، وبرمجياته، وثلاثة من أشهر حساساته — وبقية الطاقم يكمل الصورة.",
        en: "Five terms describe the drone's brain: the board itself, its firmware, and three of its most famous sensors — the rest of the crew completes the picture.",
      },
    },
  ],

  /* ---------------- dr-rc-chain ---------------- */
  "dr-rc-chain": [
    {
      id: "dr-rc-chain-q1",
      conceptId: "dr-rc-chain",
      type: "mcq",
      prompt: {
        ar: "ما الترتيب الصحيح للأمر من يد الطيار إلى المحرك؟",
        en: "What is the command's correct order from the pilot's hand to the motor?",
      },
      options: {
        ar: [
          "المرسل ثم المستقبِل ثم FC ثم ESC ثم المحرك",
          "المستقبِل ثم المرسل ثم ESC ثم FC",
          "FC ثم المرسل ثم المستقبِل ثم المحرك",
          "المرسل ثم ESC ثم المستقبِل ثم المحرك",
        ],
        en: [
          "Transmitter → Receiver → FC → ESC → Motor",
          "Receiver → Transmitter → ESC → FC",
          "FC → Transmitter → Receiver → Motor",
          "Transmitter → ESC → Receiver → Motor",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الأمر يبثه المرسال موجات راديو، فيستلمه المستقبِل ويسلمه لـ FC الذي يعالجه ويوزعه على ESC، ثم تدير المحركات.",
        en: "The transmitter broadcasts the command as radio waves; the receiver hands it to FC, which processes and distributes it to the ESCs, and the motors spin.",
      },
    },
    {
      id: "dr-rc-chain-q2",
      conceptId: "dr-rc-chain",
      type: "mcq",
      prompt: {
        ar: "ما وظيفة PPM Encoder؟",
        en: "What does the PPM Encoder do?",
      },
      options: {
        ar: [
          "جسر يحوّل إشارات المستقبِل إلى الصيغة التي يفهمها FC",
          "يضاعف عدد قنوات المرسال",
          "يشحن بطارية الطائرة",
          "يبث فيديو FPV إلى الأرض",
        ],
        en: [
          "A bridge converting receiver signals into the format FC understands",
          "It doubles the transmitter's channel count",
          "It charges the aircraft battery",
          "It streams FPV video to the ground",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "PWM لغة ESC والمحرك لسرعتها، وPPM أدق لنقل الأوامر؛ فإذا اختلف الطرفان في اللغة دخل PPM Encoder جسرًا بينهما.",
        en: "PWM is the ESC–motor language for speed, PPM is the more precise command transport; when the two ends differ, the PPM Encoder bridges them.",
      },
    },
    {
      id: "dr-rc-chain-q3",
      conceptId: "dr-rc-chain",
      type: "mcq",
      prompt: {
        ar: "كم قناة يقدم مرسل FlySky؟",
        en: "How many channels does the FlySky transmitter offer?",
      },
      options: {
        ar: ["ست قنوات", "أربع قنوات", "ثماني قنوات", "قناتان"],
        en: ["Six channels", "Four channels", "Eight channels", "Two channels"],
      },
      correctIndex: 0,
      explanation: {
        ar: "FlySky مرسل شهير للهواة بست قنوات؛ والقناة مسار أمر مستقل، فست قنوات تعني ستة أوامر تحت الإصبع. والاقتران يشترط مرسلًا ومستقبِلًا من الشركة نفسها.",
        en: "FlySky is a famous hobbyist transmitter with six channels; a channel is one independent command path. Pairing requires transmitter and receiver from the same company.",
      },
    },
    {
      id: "dr-rc-chain-q4",
      conceptId: "dr-rc-chain",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا رحلة الأمر عبر السلسلة كاملة:",
        en: "Order the command's journey through the full chain:",
      },
      items: {
        ar: [
          "قبضة الطيار تحرك عصا المرسال",
          "موجات الراديو تحمل الأمر إلى المستقبِل",
          "FC يعالج الأمر ويوزعه",
          "وحدات ESC تضبط القدرة",
          "المحركات تدور بالسرعة المطلوبة",
        ],
        en: [
          "The pilot's grip moves the transmitter stick",
          "Radio waves carry the command to the receiver",
          "FC processes and distributes it",
          "ESC units set the power",
          "Motors spin at the demanded speed",
        ],
      },
      explanation: {
        ar: "السلسلة خمس محطات متتالية؛ أي قطع فيها يقطع الأمر كله — من اليد إلى الدوران في لحظة واحدة.",
        en: "The chain is five stations in sequence; a break at any of them cuts the whole command — from hand to spin in one instant.",
      },
    },
    {
      id: "dr-rc-chain-q5",
      conceptId: "dr-rc-chain",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "RC Transmitter", def: "جهاز بيد الطيار يبث الأوامر موجات راديو" },
          { term: "RC Receiver", def: "جهاز على متن الطائرة يستلم الأوامر ويسلمها لـ FC" },
          { term: "Channel", def: "مسار أمر مستقل داخل المرسال" },
          { term: "PWM", def: "إشارة سريعة لقيادة المحرك من ESC" },
          { term: "Serial", def: "التوصيل التسلسلي بين المستقبِل والمتحكم" },
        ],
        en: [
          { term: "RC Transmitter", def: "The device in the pilot's hand broadcasting commands as radio waves" },
          { term: "RC Receiver", def: "The device aboard the aircraft taking commands and handing them to FC" },
          { term: "Channel", def: "One independent command path inside the transmitter" },
          { term: "PWM", def: "The fast signal driving the motor from the ESC" },
          { term: "Serial", def: "The serial wiring between receiver and controller" },
        ],
      },
      explanation: {
        ar: "مصطلحات السلسلة ترويها بنفسها: من يبث، ومن يستلم، وكيف تُعدّ الأوامر، وبأي لغة تُقاد المحركات، وكيف يتصل الطرفان.",
        en: "The chain's terms tell its own story: who broadcasts, who receives, how commands are counted, in which language motors are driven, and how the ends connect.",
      },
    },
  ],

  /* ---------------- dr-control-modes ---------------- */
  "dr-control-modes": [
    {
      id: "dr-control-modes-q1",
      conceptId: "dr-control-modes",
      type: "mcq",
      prompt: {
        ar: "أي نمط يليق بمهمة تبعد نحو 100 كم عن الطيار؟",
        en: "Which mode suits a mission about 100 km from the pilot?",
      },
      options: {
        ar: [
          "الذاتي عبر محطة التحكم والتليترية",
          "اليدوي بالريموت فقط",
          "المبرمج بكود محمّل على الريموت",
          "لا نمط يصلح لهذه المسافة",
        ],
        en: [
          "Autonomous via the ground station and telemetry",
          "Manual with the remote alone",
          "Programmed with code loaded on the remote",
          "No mode fits this distance",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الريموت لا يبلغ هذه المسافات؛ المهمات البعيدة تعتمد التليترية — وأجهزة الهواة مداها المعلن 40 كم ونحو 10 كم فعليًا في المناطق المقيدة.",
        en: "A remote never reaches such distances; far missions lean on telemetry — hobbyist devices declare 40 km, effectively about 10 km in restricted regions.",
      },
    },
    {
      id: "dr-control-modes-q2",
      conceptId: "dr-control-modes",
      type: "mcq",
      prompt: {
        ar: "أين تُحمَّل الأكواد المسبقة في التحكم المبرمج؟",
        en: "Where is pre-written code loaded in programmed control?",
      },
      options: {
        ar: [
          "على كرت مدمج مع كرت الطيران",
          "على الريموت بيد الطيار",
          "على شاشة المحطة الأرضية",
          "على وحدات ESC",
        ],
        en: [
          "Onto a companion board alongside the flight board",
          "Onto the remote in the pilot's hand",
          "Onto the ground station's screen",
          "Onto the ESC units",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "المبرمج ينزل أكوادًا مسبقة على كرت مدمج بجانب كرت الطيران، فتنفذ الطائرة الأوامر تلقائيًا حتى مع انقطاع كل اتصال بالخارج.",
        en: "Programmed mode loads pre-written code onto a companion board beside the flight board, so the aircraft executes commands even with every link gone.",
      },
    },
    {
      id: "dr-control-modes-q3",
      conceptId: "dr-control-modes",
      type: "mcq",
      prompt: {
        ar: "كيف يُصنَّف الذكاء الاصطناعي بين أنماط التحكم؟",
        en: "How is artificial intelligence classified among control modes?",
      },
      options: {
        ar: [
          "امتداد طبيعي للنمط المبرمج",
          "نمط رابع مستقل تمامًا",
          "بديل عن اليدوي فقط",
          "برنامج في المحطة الأرضية فقط",
        ],
        en: [
          "A natural extension of the programmed mode",
          "A fully separate fourth mode",
          "A replacement for manual only",
          "Ground-station software only",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الذكاء الاصطناعي كود يتخذ قرارات أذكى في اللحظة نفسها — امتداد للنمط المبرمج لا نمط رابع منفصل عنه.",
        en: "AI is code making smarter decisions in the same instant — an extension of the programmed mode, not a separate fourth one.",
      },
    },
    {
      id: "dr-control-modes-q4",
      conceptId: "dr-control-modes",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا سلّم الاستقلالية في أنماط التحكم:",
        en: "Order the autonomy ladder of control modes:",
      },
      items: {
        ar: [
          "التحكم اليدوي بالريموت",
          "التحكم الذاتي عبر المحطة والتليترية",
          "التحكم المبرمج بأكواد مسبقة",
          "امتداد الذكاء الاصطناعي للقرارات اللحظية",
        ],
        en: [
          "Manual control with the remote",
          "Autonomous via the station and telemetry",
          "Programmed with pre-written code",
          "Artificial intelligence extending into instant decisions",
        ],
      },
      explanation: {
        ar: "سلّم الاستقلالية يصعد: يد على العصا، فخطة من محطة، فكود مسبق، فقرارات لحظية ذكية — والطائرة في كل درجة هي نفسها.",
        en: "The autonomy ladder climbs: a hand on the sticks, a plan from a station, pre-written code, then intelligent instant decisions — the aircraft stays the same at every step.",
      },
    },
    {
      id: "dr-control-modes-q5",
      conceptId: "dr-control-modes",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "Manual", def: "عصا الريموت واستجابة فورية بمهارة الطيار" },
          { term: "Autonomous", def: "إدارة من محطة التحكم الأرضية عبر التليترية" },
          { term: "Programmed", def: "أكواد مسبقة على كرت مدمج تنفّذ تلقائيًا" },
          { term: "Telemetry", def: "رابط البيانات نازلًا والأوامر صاعدة" },
          { term: "GCS", def: "برنامج وحاسوب يخططان المهمة ويوجّهانها" },
        ],
        en: [
          { term: "Manual", def: "The remote's sticks with instant response built on pilot skill" },
          { term: "Autonomous", def: "Management from the ground station over telemetry" },
          { term: "Programmed", def: "Pre-written code on a companion board executing automatically" },
          { term: "Telemetry", def: "The link carrying data down and commands up" },
          { term: "GCS", def: "The software and computer that plan and steer the mission" },
        ],
      },
      explanation: {
        ar: "الأنماط الثلاثة مصادر أوامر لا طائرات مختلفة: يد، ومحطة، وكرت أكواد — والتليترية هو الجسر الذي يخدم الثاني منها.",
        en: "The three modes are command sources, not different aircraft: a hand, a station, a code board — with telemetry as the bridge serving the second.",
      },
    },
  ],

  /* ---------------- dr-radio-link ---------------- */
  "dr-radio-link": [
    {
      id: "dr-radio-link-q1",
      conceptId: "dr-radio-link",
      type: "mcq",
      prompt: {
        ar: "ماذا يقيس الغيغاهرتز؟",
        en: "What does gigahertz measure?",
      },
      options: {
        ar: [
          "عدد الدورات التي تتمها الموجة في الثانية",
          "قوة بطارية الطائرة",
          "سرعة الطائرة الأرضية",
          "طول الهوائي بالمتر",
        ],
        en: [
          "The number of cycles a wave completes per second",
          "The aircraft battery's strength",
          "The aircraft's ground speed",
          "The antenna's length in meters",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الغيغاهرتز وحدة تردد: عدّاد دورات الموجة في الثانية الواحدة؛ ولذلك تُكتب قيم مثل 2.4 و5.8 على أجهزة الراديو.",
        en: "Gigahertz is a frequency unit: a counter of wave cycles per second — which is why values like 2.4 and 5.8 appear on radio gear.",
      },
    },
    {
      id: "dr-radio-link-q2",
      conceptId: "dr-radio-link",
      type: "mcq",
      prompt: {
        ar: "على أي تردد يعمل رابط التليترية غالبًا؟",
        en: "On which frequency does the telemetry link usually run?",
      },
      options: {
        ar: ["5.8 غيغاهرتز", "2.4 كيلوهرتز", "60 غيغاهرتز", "10 ميجاهرتز"],
        en: ["5.8 GHz", "2.4 kHz", "60 GHz", "10 MHz"],
      },
      correctIndex: 0,
      explanation: {
        ar: "الترددان الشائعان في السوق هما 2.4 و5.8 غيغاهرتز، وغالبًا ما يستقر رابط التليترية على 5.8 منهما.",
        en: "The two common market frequencies are 2.4 and 5.8 GHz, and the telemetry link usually settles on 5.8 of the pair.",
      },
    },
    {
      id: "dr-radio-link-q3",
      conceptId: "dr-radio-link",
      type: "mcq",
      prompt: {
        ar: "جهاز تليترية معلَن مداه 40 كم — ما مداه الفعلي في منطقة مقيدة؟",
        en: "A telemetry device rated 40 km — what is its effective range in a restricted region?",
      },
      options: {
        ar: ["نحو 10 كم", "40 كم كاملة", "100 كم", "5 كيلومترات فقط"],
        en: ["About 10 km", "The full 40 km", "100 km", "Only 5 km"],
      },
      correctIndex: 0,
      explanation: {
        ar: "الرقم المكتوب على العلبة شرط مثالي؛ في المناطق المقيدة يهبط إلى نحو 10 كم، فحسبوا الواقع قبل تخطيط المهمة.",
        en: "The box's number assumes ideal conditions; in restricted regions it drops to about 10 km — budget for reality before planning the mission.",
      },
    },
    {
      id: "dr-radio-link-q4",
      conceptId: "dr-radio-link",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا جريان القناة ثنائية الاتجاه:",
        en: "Order the two-way channel's flow:",
      },
      items: {
        ar: [
          "الأمر يُكتب على الحاسوب الأرضي",
          "يصعد عبر التليترية موجات راديو",
          "تتلقاه الطائرة وتنفذه",
          "تعود بيانات السرعة والموقع والبطارية نازلة",
          "تظهر القراءات على شاشة المحطة",
        ],
        en: [
          "The command is typed on the ground computer",
          "It climbs over telemetry radio waves",
          "The aircraft receives and executes it",
          "Speed, position and battery data return downward",
          "The readings appear on the station's screen",
        ],
      },
      explanation: {
        ar: "القناة ثنائية الاتجاه: أوامر تصعد وبيانات تنزل — وبث الفيديو FPV يجري على رابط منفصل بمستقبِل أرضي خاص.",
        en: "The channel is bidirectional: commands climb and data descends — while FPV video runs on a separate link with its own ground receiver.",
      },
    },
    {
      id: "dr-radio-link-q5",
      conceptId: "dr-radio-link",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "RF", def: "رابط الراديو، وسيلة الاتصال الأشيع للطائرات المسيرة" },
          { term: "GHz", def: "عدد دورات الموجة في الثانية" },
          { term: "Directional Antenna", def: "هوائي يركّز الإشارة نحو وجهة واحدة فيمد المدى" },
          { term: "Interference", def: "تعارض إشارات على القناة نفسها" },
          { term: "FPV", def: "بث فيديو مباشر على رابط منفصل عن التحكم" },
        ],
        en: [
          { term: "RF", def: "The radio link, the most used means of drone communication" },
          { term: "GHz", def: "The wave's cycles per second" },
          { term: "Directional Antenna", def: "An antenna focusing the signal at one target to extend range" },
          { term: "Interference", def: "Signals colliding on the same channel" },
          { term: "FPV", def: "Live video streaming on a link separate from control" },
        ],
      },
      explanation: {
        ar: "مفردات الرابط: الوسيلة نفسها، ووحدة قياسها، وهوائيها الموجه، وعدوها التداخل، ورابط الفيديو المستقل عنها.",
        en: "The link's vocabulary: the medium itself, its unit, its directional antenna, its enemy interference, and its separate video link.",
      },
    },
  ],

  /* ---------------- dr-gcs ---------------- */
  "dr-gcs": [
    {
      id: "dr-gcs-q1",
      conceptId: "dr-gcs",
      type: "mcq",
      prompt: {
        ar: "إلى أي منظومة ينتمي برنامج Mission Planner؟",
        en: "Which ecosystem does Mission Planner belong to?",
      },
      options: {
        ar: ["ArduPilot", "PX4", "DJI", "FlySky"],
        en: ["ArduPilot", "PX4", "DJI", "FlySky"],
      },
      correctIndex: 0,
      explanation: {
        ar: "Mission Planner تابع لعائلة ArduPilot، وQGroundControl تابع لعائلة PX4، وBetaFlight الثالث الشهير — وكلها مفتوحة المصدر بدرجة كبيرة.",
        en: "Mission Planner belongs to the ArduPilot family, QGroundControl to the PX4 family, and BetaFlight is the third famous one — all largely open source.",
      },
    },
    {
      id: "dr-gcs-q2",
      conceptId: "dr-gcs",
      type: "mcq",
      prompt: {
        ar: "ماذا يفعل أمر RTL؟",
        en: "What does the RTL command do?",
      },
      options: {
        ar: [
          "يعيد الطائرة تلقائيًا إلى نقطة إقلاعها",
          "يوقف المحركات فورًا في الهواء",
          "يرفع سرعة الطائرة إلى أقصاها",
          "يغيّر تردد رابط الراديو",
        ],
        en: [
          "Returns the aircraft automatically to its launch point",
          "Stops the motors mid-air instantly",
          "Raises the aircraft to maximum speed",
          "Changes the radio link's frequency",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "RTL اختصار Return To Launch: أمر في تخطيط المسار يرسم خط عودة مستقيمًا إلى نقطة الإقلاع، ويُطلب يدويًا أو عند الطوارئ.",
        en: "RTL stands for Return To Launch: a path-planning command drawing a straight return line to the launch point, requested manually or at emergencies.",
      },
    },
    {
      id: "dr-gcs-q3",
      conceptId: "dr-gcs",
      type: "mcq",
      prompt: {
        ar: "ماذا يحدث بعد وصل التليترية الأرضية بالحاسوب عبر USB وقبل أول طيران؟",
        en: "What happens after the ground telemetry connects over USB, before the first flight?",
      },
      options: {
        ar: [
          "يتعرّف البرنامج على المحركات والحساسات وكل شيء",
          "تقلع الطائرة فورًا تلقائيًا",
          "يبدأ شحن البطارية عبر USB",
          "تُحذف الخريطة من الواجهة",
        ],
        en: [
          "The software recognizes the motors, sensors and everything",
          "The aircraft takes off immediately",
          "The battery starts charging over USB",
          "The map is deleted from the interface",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "قبل الطيران توصَل التليترية بـUSB ثم يُضغط اتصال: يتعرف البرنامج على المحركات والحساسات وكل شيء — ويبقى الريموت اليدوي صمام الأمان.",
        en: "Before flight, telemetry connects over USB then the software recognizes motors, sensors and everything — with the manual remote remaining the safety valve.",
      },
    },
    {
      id: "dr-gcs-q4",
      conceptId: "dr-gcs",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا خطوات تجهيز محطة التحكم الأرضية:",
        en: "Order the ground control station setup steps:",
      },
      items: {
        ar: [
          "وصل التليترية الأرضية بالحاسوب عبر USB",
          "اختيار البرنامج وفتح الواجهة",
          "رسم نقاط المسار ومناطق المنع على الخريطة",
          "الاتصال بالطائرة ومتابعة القراءات اللحظية",
          "تعديل المسار أثناء الرحلة عند الحاجة",
        ],
        en: [
          "Connect the ground telemetry to the computer over USB",
          "Choose the software and open the interface",
          "Draw waypoints and no-fly zones on the map",
          "Connect to the aircraft and watch live readings",
          "Reroute mid-flight when needed",
        ],
      },
      explanation: {
        ar: "تسلسل المحطة: وصلة، فبرنامج، فخطة، فاتصال حي، فتعديل — وقراءات pitch وroll والسرعات ومستوى البطارية تصاحب كل خطوة.",
        en: "The station's sequence: a link, software, a plan, a live connection, then rerouting — with pitch, roll, speeds and battery readings accompanying every step.",
      },
    },
    {
      id: "dr-gcs-q5",
      conceptId: "dr-gcs",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "GCS", def: "برنامج وتليترية أرضية وحاسوب يديرون الطائرة" },
          { term: "Path Planning", def: "رسم نقاط المسار ومناطق المنع على الخريطة" },
          { term: "RTL", def: "أمر العودة التلقائية إلى نقطة الإقلاع" },
          { term: "QGroundControl", def: "واجهة تحكم مفتوحة المصدر تابعة لـ PX4" },
          { term: "BetaFlight", def: "برنامج الضبط مفتوح المصدر لمراقبة الأداء" },
        ],
        en: [
          { term: "GCS", def: "Software, ground telemetry and a computer managing the aircraft" },
          { term: "Path Planning", def: "Drawing waypoints and no-fly zones on the map" },
          { term: "RTL", def: "The automatic return-to-launch-point command" },
          { term: "QGroundControl", def: "The open-source control interface belonging to PX4" },
          { term: "BetaFlight", def: "The open-source tuning and monitoring program" },
        ],
      },
      explanation: {
        ar: "محطة التحكم مصطلحات مترابطة: منصة العمل، وتخطيط المسار، وأمر العودة، وواجهتا برنامج من أشهر الواجهات مفتوحة المصدر.",
        en: "The station's terms interlock: the work platform, route planning, the return command, and two of the most famous open-source interfaces.",
      },
    },
  ],

  /* ---------------- dr-build-to-fly ---------------- */
  "dr-build-to-fly": [
    {
      id: "dr-build-to-fly-q1",
      conceptId: "dr-build-to-fly",
      type: "mcq",
      prompt: {
        ar: "أي طريقة تصنيع هي الأقوى وتصلح لمحركات الوقود؟",
        en: "Which construction method is the strongest and suits fuel engines?",
      },
      options: {
        ar: [
          "الخشب مع فايبر جلاس وسيخان كربون",
          "الطباعة ثلاثية الأبعاد بـ LW-PLA",
          "الفلين بالمكينة الحرارية",
          "الطباعة بـ ABS فقط",
        ],
        en: [
          "Wood with fiberglass and carbon rods",
          "3D printing in LW-PLA",
          "Hot-wire-cut foam",
          "Printing in ABS alone",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "تركيب الخشب والفايبر جلاس والسيخان الكربون هو الأقوى على الإطلاق ويستحمل محركات الوقود؛ أما الطباعة فأفضل ما فيها سهولة التنفيذ.",
        en: "Wood with fiberglass and carbon rods is the strongest build of all and tolerates fuel engines; printing's best feature is ease of execution.",
      },
    },
    {
      id: "dr-build-to-fly-q2",
      conceptId: "dr-build-to-fly",
      type: "mcq",
      prompt: {
        ar: "كم تصميمًا تقريبيًا تضم مكتبة GrabCAD؟",
        en: "Roughly how many designs does the GrabCAD library hold?",
      },
      options: {
        ar: ["نحو 14 مليون", "نحو 14 ألفًا", "نحو 140 مليون", "نحو مليون"],
        en: ["About 14 million", "About 14 thousand", "About 140 million", "About one million"],
      },
      correctIndex: 0,
      explanation: {
        ar: "GrabCAD مكتبة تصاميم هندسية جاهزة تضم نحو 14 مليون تصميم، وفيها آلاف تصاميم الطائرات المسيرة نقطة انطلاق بلا تصميم من الصفر.",
        en: "GrabCAD is a ready engineering-design library holding about 14 million designs, thousands of them drones — a starting point with no design from scratch.",
      },
    },
    {
      id: "dr-build-to-fly-q3",
      conceptId: "dr-build-to-fly",
      type: "mcq",
      prompt: {
        ar: "كيف يصل خط البطارية إلى متحكم الطيران FC في المعمارية الكاملة؟",
        en: "How does the battery line reach FC in the full architecture?",
      },
      options: {
        ar: ["عبر وحدة الطاقة PM", "عبر المستقبِل RC مباشرة", "عبر التليترية الجوية", "عبر كاميرا FPV"],
        en: ["Through the power module PM", "Through the RC receiver directly", "Through the airborne telemetry", "Through the FPV camera"],
      },
      correctIndex: 0,
      explanation: {
        ar: "خط البطارية الرئيس يغذي PDB فيوزّعه على ESC والمحركات، ويمر فرع منه عبر PM إلى FC — والفرعان من المصدر نفسه.",
        en: "The main battery line feeds PDB for the ESCs and motors, and a branch passes through PM to FC — both branches from the same source.",
      },
    },
    {
      id: "dr-build-to-fly-q4",
      conceptId: "dr-build-to-fly",
      type: "ordering",
      prompt: {
        ar: "رتِّبوا رحلة بناء الطائرة من القرار إلى الإقلاع:",
        en: "Order the aircraft build journey from decision to takeoff:",
      },
      items: {
        ar: [
          "اختيار طريقة التصنيع ومادتها",
          "تنفيذ الهيكل طباعةً أو قطعًا أو تركيبًا",
          "تركيب منظومة الطاقة من البطارية إلى المحركات",
          "وصل RC والتليترية وكاميرا FPV",
          "فحص كل شيء ثم أول إقلاع",
        ],
        en: [
          "Choose the construction method and material",
          "Build the frame by printing, cutting or assembly",
          "Install the power system from battery to motors",
          "Wire RC, telemetry and the FPV camera",
          "Check everything, then first takeoff",
        ],
      },
      explanation: {
        ar: "البناء تسلسل: قرار المادة، فهيكل، فطاقة، فاتصالات، فإقلاع — وكل خطوة تبني على التي قبلها حتى لحظة دوران المحركات.",
        en: "Building is a sequence: a material decision, a frame, power, communications, takeoff — each step built on the previous until the motors spin.",
      },
    },
    {
      id: "dr-build-to-fly-q5",
      conceptId: "dr-build-to-fly",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "LW-PLA", def: "أشهر مواد الطباعة لهياكل الطائرات: خفيف وسهل" },
          { term: "GrabCAD", def: "مكتبة تضم نحو 14 مليون تصميم جاهز" },
          { term: "Fiberglass", def: "غلاف ليفي يمنح هيكل الخشب قوة عالية جدًا" },
          { term: "Carbon Rod", def: "قضيب يربط خشبات الجناح بصلابة شديدة" },
          { term: "FPV Camera", def: "تبث الفيديو مباشرة إلى مستقبِل أرضي مستقل" },
        ],
        en: [
          { term: "LW-PLA", def: "The most famous printing material for airframes: light and easy" },
          { term: "GrabCAD", def: "A library holding about 14 million ready designs" },
          { term: "Fiberglass", def: "A fibrous sheath granting wooden frames very high strength" },
          { term: "Carbon Rod", def: "A spar tying the wing's wooden ribs with great stiffness" },
          { term: "FPV Camera", def: "Streams video straight to an independent ground receiver" },
        ],
      },
      explanation: {
        ar: "مواد التصنيع ومصادر التصاميم وعناصر البث — ثلاث مجموعات تصنع الطائرة قبل أن يصنعها الإقلاع.",
        en: "Build materials, design sources and broadcast elements — three groups that make the aircraft before takeoff does.",
      },
    },
  ],
};
