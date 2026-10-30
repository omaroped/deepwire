/* ============================================================
   CONTENT-RBT-A — Quiz banks for robotics concepts batch A
   (rb-laws, rb-timeline, rb-service, rb-questions,
   rb-see-think-act, rb-perception).
   5 questions each: 3 mcq + 1 ordering + 1 matching, bilingual,
   teaching explanations.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const ROBOTICS_A_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- rb-see-think-act ---------------- */
  "rb-see-think-act": [
    {
      id: "rb-see-think-act-q1",
      conceptId: "rb-see-think-act",
      type: "mcq",
      prompt: {
        ar: "ما العنصر الذي يحوّل سلسلة أوامر إلى «حلقة» فعلية؟",
        en: "Which element turns a chain of commands into an actual \"loop\"?",
      },
      options: {
        ar: [
          "عودة قياس نتيجة الفعل إلى المستشعرات — التغذية الراجعة",
          "زيادة عدد المحركات",
          "سرعة الاتصال بالإنترنت",
          "لون هيكل الروبوت",
        ],
        en: [
          "The measured result of the action returning to the sensors — feedback",
          "Adding more motors",
          "Internet connection speed",
          "The robot's body color",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "زيادة عدد المحركات تقوّي الفعل لكنها لا تُعيد قياسًا إلى المستشعرات — تبقى الأوامر خطًا مفتوحًا لا حلقة.",
        "سرعة الاتصال لا تقيس الأثر ولا تقارنه بالمطلوب، فلا يُغلق السهم العائد الدائرة أبدًا وتبقى الأوامر خطًا مفتوحًا.",
        "لون هيكل الروبوت لا علاقة له بالقياس ولا بالتصحيح، فتبقى الأوامر خطًا مفتوحًا لا حلقة.",
        ],
        en: [
        "",
        "More motors strengthen the act, but nothing is measured and returned to the sensors — commands stay an open line, not a loop.",
        "Connection speed neither measures the effect nor compares it with the target, so the returning arrow never closes the circle — commands stay an open line.",
        "Body color plays no part in measuring or correcting, so the commands remain an open line, not a loop.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "السهم العائد يغلق الدائرة: يقيس الأثر فيقارن بالمطلوب فيصحّح — وبلا عودة تبقى الأوامر خطًا مفتوحًا لا حلقة.",
        en: "The returning arrow closes the circle: measure the effect, compare with the target, correct — without the return, commands remain an open line, not a loop.",
      },
    },
    {
      id: "rb-see-think-act-q2",
      conceptId: "rb-see-think-act",
      type: "mcq",
      prompt: {
        ar: "روبوت يكرر مساره المبرمج دون أي تحقق من نتيجته — ما نوع حلقته؟",
        en: "A robot repeats its programmed path without checking the result — what kind of loop is that?",
      },
      options: {
        ar: [
          "حلقة مفتوحة (Open-Loop)",
          "حلقة مغلقة (Closed-Loop)",
          "حلقة احتمالية",
          "حلقة كمومية",
        ],
        en: [
          "An open loop",
          "A closed loop",
          "A probabilistic loop",
          "A quantum loop",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "الحلقة المغلقة تتطلب قياسًا للنتيجة وتصحيحًا على ضوئه، والروبوت هنا لا يتحقق من شيء — أمانه من القفص لا من التصحيح.",
        "لا احتمال ولا حظ في مسار مبرمج يُكرر كما هو؛ الناقص هو قياس النتيجة، وحلقة بلا قياس تُسمى مفتوحة.",
        "«الحلقة الكمومية» اسم منمق لا يشرح شيئًا: التنفيذ بلا قياس حلقة مفتوحة، وأول عائق جديد يصدمه الروبوت بلا توقف.",
        ],
        en: [
        "",
        "A closed loop demands measuring the result and correcting on its basis; this robot checks nothing — its safety comes from the cage, not correction.",
        "No chance or probability governs a programmed path repeated as-is; what's missing is measuring the outcome — a loop without measurement is open.",
        "A \"quantum loop\" is a fancy label explaining nothing: executing without measuring is an open loop, and the first new obstacle is struck without pause.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التنفيذ بلا قياس للنتيجة حلقة مفتوحة: أمانها بالقفص لا بالتصحيح، وأول عائق جديد يصدمه الروبوت بلا توقف.",
        en: "Executing without measuring the outcome is open-loop: its safety comes from a cage, not correction, and the first new obstacle is struck without pause.",
      },
    },
    {
      id: "rb-see-think-act-q3",
      conceptId: "rb-see-think-act",
      type: "mcq",
      prompt: {
        ar: "ماذا يعني أن تردد التحكم في روبوت هو 100 هرتز؟",
        en: "What does a control frequency of 100 hertz mean for a robot?",
      },
      options: {
        ar: [
          "تكتمل دورة ارَ–فكّر–تحرّك لديه مئة مرة في الثانية",
          "أنه يحمل مئة مستشعر",
          "أنه يستهلك مئة واط من الكهرباء",
          "أن وزنه مئة كيلوغرام",
        ],
        en: [
          "A full see–think–act cycle completes one hundred times per second",
          "It carries a hundred sensors",
          "It consumes a hundred watts",
          "It weighs a hundred kilograms",
        ],
      },
      wrongWhy: {
        ar: [
        "",
        "عدد المستشعرات مواصفة عتاد، أما الهرتز فيعدّ دورات ارَ–فكّر–تحرّك المكتملة في الثانية.",
        "استهلاك كهرباء بمئة واط شيء، وإيقاع الحلقة شيء آخر — التردد لا يتحدث عن الاستهلاك بل عن تكرار الدورة في الثانية.",
        "الوزن بالكيلوغرامات لا علاقة له بإيقاع الحلقة؛ المئة هنا عدد دورات متتالية في الثانية لا كيلوغرامات.",
        ],
        en: [
        "",
        "Sensor count is a hardware spec, while hertz counts completed see–think–act cycles per second.",
        "A hundred watts of consumption is one thing, the loop's rhythm is another — frequency is about cycle repetition per second, not consumption.",
        "Weight in kilograms has nothing to do with the loop's rhythm; the hundred counts consecutive cycles per second, not kilograms.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "التردد هو إيقاع الحلقة: كلما ارتفع صار التصحيح ألصق باللحظة، وقل أثر تغيّر العالم بين دورتين متتاليتين.",
        en: "Frequency is the loop's rhythm: the higher it is, the closer correction sticks to the moment, and the less the world changes between two consecutive cycles.",
      },
    },
    {
      id: "rb-see-think-act-q4",
      conceptId: "rb-see-think-act",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة ارَ–فكّر–تحرَّك كما تُنفَّذ فعلًا:",
        en: "Order the see–think–act cycle as it actually executes:",
      },
      items: {
        ar: [
          "المستشعرات تقرأ حالة العالم الحالية",
          "الحاسوب يفسّر القراءة ويقرر الحركة التالية",
          "المشغّلات تنفّذ الحركة في العالم الفيزيائي",
          "المستشعرات تلتقط نتيجة الحركة — التغذية الراجعة",
          "الحاسوب يقارن النتيجة بالمطلوب ويصحّح",
        ],
        en: [
          "Sensors read the world's current state",
          "The computer interprets the reading and decides the next motion",
          "Actuators execute the motion in the physical world",
          "Sensors capture the motion's result — feedback",
          "The computer compares result to target and corrects",
        ],
      },
      explanation: {
        ar: "هذه حلقة مغلقة: قراءة، فقرار، فتنفيذ، فرصد، فتصحيح — ثم تبدأ من جديد بلا توقف.",
        en: "This is a closed loop: read, decide, execute, observe, correct — then start again without stopping.",
      },
    },
    {
      id: "rb-see-think-act-q5",
      conceptId: "rb-see-think-act",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بتعريفه:",
        en: "Match each term to its definition:",
      },
      pairs: {
        ar: [
          { term: "Sensor", def: "عضو الإحساس: كاميرا أو ليدار أو مقياس دوران" },
          { term: "Actuator", def: "عضو الحركة: محرك ينفّذ قرار الحاسوب" },
          { term: "Feedback", def: "قياس نتيجة الفعل وإعادتها لتصحيح الخطوة التالية" },
          { term: "Control Frequency", def: "عدد دورات الحلقة المكتملة في الثانية" },
          { term: "Closed-Loop", def: "منظومة تصحّح نفسها بالتغذية الراجعة" },
        ],
        en: [
          { term: "Sensor", def: "The organ of sensing: camera, lidar or wheel encoder" },
          { term: "Actuator", def: "The organ of motion: a motor executing the computer's decision" },
          { term: "Feedback", def: "Measuring an action's result and returning it to correct the next step" },
          { term: "Control Frequency", def: "The number of complete loop cycles per second" },
          { term: "Closed-Loop", def: "A system that corrects itself through feedback" },
        ],
      },
      explanation: {
        ar: "المستشعر يقرأ، والمشغّل ينفّذ، والتغذية الراجعة تصل بينهما — والتردد هو نبض الدورة كلها.",
        en: "The sensor reads, the actuator executes, feedback bridges the two — and frequency is the pulse of the whole cycle.",
      },
    },
  ],
};
