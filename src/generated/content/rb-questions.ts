/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-questions — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbQuestions: BilingualConcept = {
  "meta": {
    "id": "rb-questions",
    "module": "robotics",
    "phase": 2,
    "order": 1,
    "minutes": 6,
    "difficulty": 2
  },
  "ar": {
    "title": "الأسئلة الثلاثة",
    "tagline": "أين أنا؟ ماذا حولي؟ ماذا أفعل؟",
    "overview": [
      "قفوا مع روبوت على عتبة الاستقلالية قبل أن يخطو خطوة واحدة: ثلاثة أسئلة تسدّ عليه الطريق، ولا استقلالية قبل الإجابة عنها. السؤال الأول «أين أنا؟» هو تحديد الموقع (Localization): معرفة الموضع والاتجاه على الخريطة بدقة، لأن كل حساب لاحق يُبنى على هذه النقطة. ويجيب السؤال الثاني عن المحيط عبر الإدراك الحسّي (Perception) وبناء الخريطة (Mapping): ما الجدران والعوائق والأبواب، ومن يتحرك بينها الآن. أما السؤال الثالث فيجيب عنه التخطيط (Planning): أي مسار يوصل إلى الهدف، وأي حركة تنفّذه دون اصطدام.",
      "الأمر المدهش أن الأسئلة الثلاثة متشابكة لا متعاقبة: لا يمكن بناء خريطة صحيحة دون موقع معروف، ولا معنى لموقع إن لم يُطابَق مع معالم الخريطة، ولا خطة بلا الاثنين معًا. هذا التشابك أنجب أشهر مشكلة في علم الروبوتات: التموضع وبناء الخريطة في آن واحد (SLAM) — أن تعرف أين أنت وأنت ترسم المكان الذي تسير فيه، كمن يرسم جزيرته وهو يسبح حولها. وكل إجابة تُنتجها الدورة تُغذّي شقيقتيها: الموقع يصحّح الخريطة، والخريطة تثبّت الموقع، والاثنتان تفتحان للخطة طريقها. الاستقلالية ليست جوابًا واحدًا بل دورة أسئلة لا تنقطع.",
      "في سيارات (Waymo) ذاتية القيادة تدور الأسئلة الثلاثة عشرات المرات في الثانية: تحدّد المركبة موقعها على خرائط مسبقة الدقة بالسنتيمتر، ثم تُدرك المارة والدراجات والإشارات حولها، ثم تخطط مسارًا آمنًا بينها. وعلى سطح المريخ لا يملك مسبار (Perseverance) انتظار أوامر تبعد دقائق ضوئية، فيجيب بنفسه: يحدد موضعه بين الصخور، ويقرأ التضاريس أمامه، ويتفادى العقبات أثناء السير بنظام (AutoNav). وفي تحدي داربا الحضري عام 2007 أجابت مركبة (Boss) من جامعة كارنيغي ميلون عن الأسئلة الثلاثة وسط حركة مرورية حقيقية وفازت بجائزة المليونين — لحظة ولادة القيادة الذاتية في الشوارع."
    ],
    "analogy": {
      "title": "دليل القافلة",
      "text": "تخيّلوا دليلًا يقود قافلة في ليل الصحراء: أول ما يفعله أن يرفع عينه إلى النجوم فيحدد موقع القافلة بالنسبة إلى مسارها المعروف (أين أنا؟)، ثم يمسح الأفق من كثبان ورَكَبات ومضارب (ماذا حولي؟)، ثم يقرر أي الوِدْيان يعبر وأين يخيّم قبل الفجر (ماذا أفعل؟). إن أخطأ في قراءة النجوم أضلّ في فهم الأفق، وإن أخطأ في الأفق سار بقافلته نحو السبخة — الأسئلة الثلاثة عند الدليل، كما عند الروبوت، حبل واحد من ثلاث ضفائر."
    },
    "keyTerms": [
      {
        "term": "Localization",
        "ar": "تحديد الموقع",
        "definition": "حساب موضع الروبوت واتجاهه على الخريطة — جواب السؤال الأول."
      },
      {
        "term": "Perception",
        "ar": "الإدراك الحسّي",
        "definition": "تفسير قراءات المستشعرات لبناء صورة للمحيط — جواب السؤال الثاني."
      },
      {
        "term": "Mapping",
        "ar": "بناء الخريطة",
        "definition": "تمثيل المكان في نموذج يستطيع الروبوت أن يقارن عليه ما يرى."
      },
      {
        "term": "Planning",
        "ar": "التخطيط",
        "definition": "اختيار تسلسل الحركات الذي يوصل الروبوت إلى هدفه بأمان — جواب السؤال الثالث."
      },
      {
        "term": "SLAM",
        "ar": "التموضع وبناء الخريطة الآنيّان",
        "definition": "حل السؤالين الأول والثاني معًا: رسم الخريطة وتحديد الموقع عليها في وقت واحد."
      },
      {
        "term": "AutoNav",
        "ar": "الملاحة الذاتية",
        "definition": "نظام مسبار Perseverance الذي يخطط مساره على المريخ ويتفادى العقبات أثناء السير."
      }
    ],
    "realWorld": [
      "سيارات (Waymo) ذاتية القيادة تقدّم خدمة عمومية بلا سائق في ضواحي فينكس منذ عام 2020، وكل رحلة فيها دورة مستمرة من الأسئلة الثلاثة.",
      "مسبار (Perseverance) يستقبل أوامره مرة في اليوم المريخي ويجيب عن الأسئلة الثلاثة بنفسه أثناء السير عبر نظام (AutoNav)، لأن الإشارة بين الأرض والمريخ تستغرق حتى نحو عشرين دقيقة في كل اتجاه.",
      "في تحدي داربا الحضري عام 2007 قطعت مركبة (Boss) من جامعة كارنيغي ميلون نحو 88 كيلومترًا في حركة مدينة حقيقية وفازت بجائزة المليوني دولار — أول إجابة كاملة عن الأسئلة الثلاثة في الشارع."
    ]
  },
  "en": {
    "title": "The Three Questions",
    "tagline": "Where am I? What surrounds me? What should I do?",
    "overview": [
      "Stand with a robot on the threshold of autonomy before it takes a single step: three questions block its path, and there is no autonomy before answering them. The first — \"Where am I?\" — is localization: knowing position and heading on the map precisely, because every later computation stands on that point. The second concerns the surroundings and is answered by perception and mapping: which walls, obstacles and doors exist, and who is moving among them right now. The third is answered by planning: which path leads to the goal, and which motion executes it without collision.",
      "The marvelous part is that the three questions interlock rather than queue: no accurate map can be built without a known position, a position is meaningless unless matched to map landmarks, and no plan survives without both. This interlocking begat robotics' most famous problem — Simultaneous Localization and Mapping, or SLAM: knowing where you are while sketching the very place you walk through, like drawing an island while swimming around it. Each answer the cycle produces feeds its two siblings: the position corrects the map, the map anchors the position, and together they open the road for the plan. Autonomy is not one answer but an unbroken cycle of questions.",
      "Inside Waymo's self-driving cars the three questions spin dozens of times per second: the vehicle localizes itself on centimeter-accurate prior maps, then perceives the pedestrians, cyclists and signals around it, then plans a safe trajectory among them. On Mars, the Perseverance rover cannot wait for commands light-minutes away, so it answers by itself: locating its position among the rocks, reading the terrain ahead, and dodging hazards while driving with its AutoNav system. And at DARPA's 2007 Urban Challenge, Carnegie Mellon's vehicle Boss answered all three in live traffic and won the two-million-dollar prize — the moment autonomous driving was born in the streets."
    ],
    "analogy": {
      "title": "The caravan guide",
      "text": "Imagine a guide leading a caravan through desert night: his first act is to raise his eyes to the stars and fix the caravan's position against the known route (Where am I?), then sweep the horizon for dunes, riders and encampments (What is around me?), then decide which valley to cross and where to camp before dawn (What should I do?). Misread the stars and he misjudges the horizon; misjudge the horizon and he drives his caravan toward the salt flats — the three questions, for the guide as for the robot, are one rope of three braided strands."
    },
    "keyTerms": [
      {
        "term": "Localization",
        "ar": "Localization",
        "definition": "Computing the robot's position and heading on the map — the first question's answer."
      },
      {
        "term": "Perception",
        "ar": "Perception",
        "definition": "Interpreting sensor readings into a picture of the surroundings — the second question's answer."
      },
      {
        "term": "Mapping",
        "ar": "Mapping",
        "definition": "Representing the place in a model the robot can match its observations against."
      },
      {
        "term": "Planning",
        "ar": "Planning",
        "definition": "Choosing the sequence of motions that carries the robot to its goal safely — the third question's answer."
      },
      {
        "term": "SLAM",
        "ar": "SLAM",
        "definition": "Solving the first and second questions together: mapping the place while localizing on it, at once."
      },
      {
        "term": "AutoNav",
        "ar": "AutoNav",
        "definition": "The Perseverance rover's system that plans routes on Mars and dodges hazards while driving."
      }
    ],
    "realWorld": [
      "Waymo's robotaxis have offered a fully driverless public service in the Phoenix suburbs since 2020, and every ride is a continuous cycle of the three questions.",
      "Perseverance receives its commands once per Martian day and answers the three questions itself while driving through AutoNav, because a signal between Earth and Mars takes up to about twenty minutes each way.",
      "At DARPA's 2007 Urban Challenge, Carnegie Mellon's Boss covered about 88 kilometers in real city traffic and won the two-million-dollar prize — the first complete answer to the three questions in a street."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "first",
        "title": "أين أنا؟",
        "narration": "أمامكم روبوت صغير واقف عند مفترق ممرات، وفوقه خريطة المبنى تنبض بنقطة استفهام. السؤال الأول يضيء الآن: أين أنا على هذه الخريطة؟ لاحظوا كيف يتأرجح تقدير الموضع حول النقطة الحقيقية — بلا جواب دقيق هنا تنهار كل خطوة تالية.",
        "duration": 11
      },
      {
        "id": "second",
        "title": "ماذا حولي؟",
        "narration": "الروبوت يبدأ المسح الآن: نبضات ليدار ترسم جدران الممر وأبوابه وصندوقًا تُرك في المنتصف. هذه هي الخريطة تتجمع أمامكم نبضة بعد نبضة — السؤال الثاني يُجاب عنه لا بجملة بل بلوحة ترسم نفسها، وهنا يبدأ بناء الخريطة (Mapping).",
        "duration": 12
      },
      {
        "id": "third",
        "title": "ماذا أفعل؟",
        "narration": "أمام الروبوت الآن هدف بعيد في زاوية الخريطة، وبينهما الممر والصندوق والعقبات. المسار المرشَّح يظهر متوهجًا: تفادٍ للصندوق، انعطاف عند الزاوية، وصول عند الباب — السؤال الثالث هو التخطيط (Planning)، قرار المسار والحركة معًا.",
        "duration": 12
      },
      {
        "id": "loop",
        "title": "حبل من ثلاث ضفائر",
        "narration": "لاحظوا الأسهم الثلاثة تدور بين اللوحات: الموقع يغذّي الخريطة، والخريطة تصحّح الموقع، والاثنتان تسلّمان الخطة أرضًا صلبة. الأسئلة الثلاثة ليست محطات تمرّ مرة واحدة، بل دورة مغلقة تعود مع كل حركة — وهذا هو معنى الاستقلالية الحقيقي.",
        "duration": 12
      },
      {
        "id": "reality",
        "title": "من أريزونا إلى المريخ",
        "narration": "المشهد ينتقل إلى شارع حقيقي: سيارة (Waymo) تعبر مفترقًا مزدحمًا، ثم إلى المريخ حيث يتقدم (Perseverance) بين صخور حمراء. في الحالتين تدور الأسئلة ذاتها عشرات المرات في الثانية — من صحراء أريزونا إلى وادي جيزيرو، لا استقلالية إلا بإجابة مستمرة عن الثلاثة.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "first",
        "title": "Where am I?",
        "narration": "Before you a small robot stands at a corridor junction, with the building map pulsing above it under a question mark. The first question now lights up: where am I on this map? Watch the position estimate swing around the true point — without an accurate answer here, every step that follows collapses.",
        "duration": 11
      },
      {
        "id": "second",
        "title": "What is around me?",
        "narration": "The robot begins its scan now: lidar pulses draw the corridor's walls, its doors, and a box left in the middle. This is the map assembling itself before you, pulse after pulse — the second question is answered not with a sentence but with a self-drawing canvas, and here mapping begins.",
        "duration": 12
      },
      {
        "id": "third",
        "title": "What should I do?",
        "narration": "The robot now faces a distant goal in the map's corner, with corridor, box and obstacles between them. The candidate path glows into view: avoid the box, turn at the corner, arrive at the door — the third question is planning, the decision of path and motion together.",
        "duration": 12
      },
      {
        "id": "loop",
        "title": "One rope, three strands",
        "narration": "Watch the three arrows circle between the panels: position feeds the map, the map corrects the position, and both hand the plan solid ground. The three questions are not stations passed once — they are a closed cycle returning with every motion, and that is autonomy's true meaning.",
        "duration": 12
      },
      {
        "id": "reality",
        "title": "From Arizona to Mars",
        "narration": "The scene moves to a real street: a Waymo car crossing a busy intersection, then to Mars where Perseverance advances among red rocks. In both cases the same questions spin dozens of times per second — from Arizona's desert to Jezero crater, no autonomy without a continuous answer to all three.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "ثلاث لوحات متصلة بأسهم دائرية — نقطة موضع تتأرجح، وخريطة ترسم نفسها نبضة بعد نبضة، ومسار يتوهج من الروبوت إلى الهدف",
    "en": "Three panels joined by circling arrows — a position dot swinging, a map drawing itself pulse after pulse, and a path glowing from robot to goal"
  }
};
