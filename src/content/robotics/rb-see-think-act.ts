/* ============================================================
   rb-see-think-act — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbSeeThinkAct: BilingualConcept = {
    "meta": {
      "id": "rb-see-think-act",
      "module": "robotics",
      "phase": 1,
      "order": 1,
      "minutes": 6,
      "difficulty": 1
    },
    "ar": {
      "title": "حلقة الإحساس والتفكير والعمل",
      "tagline": "نبض كل روبوت: حلقة واحدة تتكرر بلا توقف",
      "overview": [
        "كل روبوت ستقابلونه في هذا المقرر — ومنه تبدأ رحلتنا — هو حلقة واحدة لا سكربتًا: يحسّ بعينٍ مستشعرة، ويفكّر بحاسوب يقرر، ويتحرّك بمشغّلات تنفّذ، ثم يحسّ من جديد بما صنعته حركته. أشهر خطأ يبدأ به المبتدئون أنهم يتخيلون الروبوت يقرر مرة واحدة كخريطة انسيابية ثم ينفّذ؛ والحقيقة أن الروبوت يقرر ويصحّح باستمرار — حلقة الإحساس والتفكير والعمل هي العمود الفقري لهذا المقرر كله: درس المشغّلات فتح صندوق العمل، ودرس الحساسات فتح صندوق الإحساس، ودرسا التحكم والسلوك سيدخلان صندوق التفكير.",
        "ولنمشي بالحلقة على روبوت ملموس واحد: مكنستكم المنزلية. تقف قدم كرسي في طريقها فتقرأ حساساتها العائق (إحساس)، فتقارن موضعها بالمسار المخطط وتقرر الانحراف (تفكير)، فتنفّذ عجلاتها الانعطافة (عمل) — ثم تحسّ مرة أخرى: هل صار الطريق صافيًا؟ كل نبضة من نبضات الحلقة سؤال ثلاثي متكرر، والدقة لا تأتي من قرار واحد عبقري بل من آلاف التصحيحات الصغيرة المتلاحقة.",
        "وللحلقة إيقاع يحكم مصير الروبوت كله: تردد التحكم — كم دورة مكتملة في الثانية؟ بضع دورات تكفي المكنسة، وعشرات تكفي السيارة الذاتية، وآلاف تُدير حلقة تيار المحرك. والقاعدة الصادمة للمبتدئين: الحلقة السريعة الرخيصة تهزم الحلقة البطيئة العبقرية، لأن من يفكر ببطء يقرر عن عالم قديم تغيّر منذ لحظة — وكل تأخير في الإحساس أو التفكير أو العمل يتحول في النهاية اصطدامًا. لهذا يهندس الروبوتيون زمن الحلقة قبل أن يهندسوا ذكاءها."
      ],
      "analogy": {
        "title": "أنتم في مباراة تنس",
        "text": "في المباراة لا تحسبون مسار الكرة بعشر معادلات ثم تضربون؛ تقرأون إشارة صغيرة، تتحركون، فتصححون قبل أن تلمس الكرة الأرض — دورة قصيرة سريعة تتكرر مئات المرات. من يفكر طويلًا يضرب هواءً: الكرة تجاوزته. هكذا الروبوت: الحلقة القصيرة السريعة تهزم العبقرية البطيئة"
      },
      "keyTerms": [
        {
          "term": "Sense–Think–Act",
          "ar": "الإحساس والتفكير والعمل",
          "definition": "الدورة الجوهرية لكل روبوت: حساسات تقرأ، وحاسوب يقرر، ومشغّلات تنفّذ، ثم تعود الدورة"
        },
        {
          "term": "Feedback",
          "ar": "التغذية الراجعة",
          "definition": "إعادة قياس نتيجة الفعل وتغذية الحاسوب بها لتصحيح الخطوة التالية"
        },
        {
          "term": "Open loop",
          "ar": "الحلقة المفتوحة",
          "definition": "تنفيذ بلا عودة: يتحرك الروبوت ولا يسأل عن النتيجة — أي خطأ يتضخم بلا تصحيح"
        },
        {
          "term": "Closed loop",
          "ar": "الحلقة المغلقة",
          "definition": "الحساس يقيس النتيجة والمقارنة بالمطلوب تصحّح كل دورة — أساس كل تحكم روبوتي"
        },
        {
          "term": "Control frequency",
          "ar": "تردد التحكم",
          "definition": "عدد دورات الحلقة المكتملة في الثانية؛ إيقاع القرار الروبوتي"
        },
        {
          "term": "Latency",
          "ar": "التأخير",
          "definition": "الزمن بين قراءة العالم وتنفيذ القرار عنه؛ كل تأخير يعني قرارًا عن عالم قديم"
        }
      ],
      "realWorld": [
        "المنظّف الروبوتي الذي يمشي في بيتكم يعيش هذه الحلقة باستمرار: يرسم خريطة الأوضة ويحدّثها ويتفادى الأثاث المنقول — بمزيج مسحٍ وعدّ عجلات لا يتوقف",
        "روبوتات المستودعات ذاتية التنقل تمزج قراءات الكاميرا والليدار ووحدة القياس بالقصور في كل دورة من دورات الحلقة، فتنقل الأصناف دون سائق",
        "على الحدود البحثية تتعلم نماذج الرؤية واللغة والعمل الحلقة كلها من طرف إلى طرف — الإحساس والتفكير والعمل تذوب في نموذج واحد يترجم الصورة والأمر اللغوي إلى حركة"
      ]
    },
    "en": {
      "title": "The Sense–Think–Act Loop",
      "tagline": "The pulse of every robot: one loop, forever",
      "overview": [
        "Every robot you will meet in this course — and where our journey begins — is one loop, not a script: it senses with a sensing eye, thinks with a deciding computer, acts with executing actuators, then senses again what its motion did. The most common beginner mistake is imagining a robot that decides once, like a flowchart, and then executes; the truth is a robot that decides and corrects continuously. The Sense–Think–Act loop is the spine of this whole course: the actuators lesson opens the Act box, the sensors lesson opens the Sense box, and the control and behavior lessons will enter the Think box.",
        "Let us walk the loop through one concrete robot: your home vacuum. A chair leg stands in its way, its sensors read the obstacle (sense), it compares its position with the planned path and decides to swerve (think), its wheels execute the turn (act) — then it senses again: is the path clear now? Every pulse of the loop is a repeated three-part question, and precision comes not from one brilliant decision but from thousands of small consecutive corrections.",
        "The loop has a rhythm that decides the robot's fate: control frequency — how many complete cycles per second? A few cycles suffice for the vacuum, tens for the self-driving car, thousands drive a motor current loop. And the rule that startles beginners: a fast cheap loop beats a slow brilliant one, because whoever thinks slowly decides about an old world that changed moments ago — and every delay in sensing, thinking or acting ends up as a collision. This is why robot engineers optimize loop time before they optimize its intelligence."
      ],
      "analogy": {
        "title": "You, in a tennis match",
        "text": "In a rally you do not compute the ball's path with ten equations before hitting; you read a small cue, you move, you correct before the ball touches the ground — a short fast cycle repeated hundreds of times. Whoever thinks too long hits air: the ball has passed. That is the robot: the short fast loop beats the slow genius"
      },
      "keyTerms": [
        {
          "term": "Sense–Think–Act",
          "ar": "الإحساس والتفكير والعمل",
          "definition": "Every robot's essential cycle: sensors read, a computer decides, actuators execute — then the cycle repeats"
        },
        {
          "term": "Feedback",
          "ar": "التغذية الراجعة",
          "definition": "Re-measuring the outcome of an action and feeding it back to the computer to correct the next step"
        },
        {
          "term": "Open loop",
          "ar": "الحلقة المفتوحة",
          "definition": "Execution with no return: the robot moves and never asks about the result — any error grows uncorrected"
        },
        {
          "term": "Closed loop",
          "ar": "الحلقة المغلقة",
          "definition": "The sensor measures the outcome and the comparison with the target corrects every cycle — the basis of robotic control"
        },
        {
          "term": "Control frequency",
          "ar": "تردد التحكم",
          "definition": "The number of complete loop cycles per second; the rhythm of robotic decision-making"
        },
        {
          "term": "Latency",
          "ar": "التأخير",
          "definition": "The time between reading the world and acting on the reading; every delay is a decision about an old world"
        }
      ],
      "realWorld": [
        "The robot vacuum wandering your home lives this loop continuously: it maps the room, keeps the map updated and dodges moved furniture — with a never-resting mix of scanning and wheel counting",
        "Autonomous warehouse robots fuse camera, LiDAR and IMU readings in every single loop cycle, moving goods with no driver",
        "On the research frontier, vision-language-action models learn the entire loop end to end — sensing, thinking and acting dissolving into one model that turns an image and a spoken command into motion"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "spine",
          "title": "الحلقة التي يُبنى عليها كل شيء",
          "narration": "أمامكم الدورة في أنقى صورة: عين تتوهج، فسهم يدخل صندوق التفكير، فسهم يخرج إلى محرك يتحرك، فسهم يعود من العالم إلى العين. هذه الحلقة هي عمود المقرر كله: كل درس قادم سيتوسع في صندوق واحد منها — والعودة هي السر: بلا سهم العودة لا توجد دورة أصلًا.",
          "duration": 11
        },
        {
          "id": "blind",
          "title": "المكنسة العمياء",
          "narration": "خذوا مكنستكم المنزلية مثالًا واتخيلوها بلا عودة: مسار مبرمج تكرره بلا تحقق. تحركت قدم الكرسي بعد تشغيلها فتصطدم بها وتواصل كأن شيئًا لم يكن — الحلقة المفتوحة تنفّذ ولا تسأل عن النتيجة، وثقتها العمياء تنتظر أول مفاجأة.",
          "duration": 12
        },
        {
          "id": "closed",
          "title": "الحلقة تُغلق",
          "narration": "المكنسة الحقيقية تغلق الحلقة: نبضة استشعار، فمقارنة بالمسار المطلوب، فخطأ صغير، فتصحيح لطيف. راقبوا شريط الخطأ يتقلص مع كل دورة حتى يلتصق المسار الفعلي بالمطلوب — التغذية الراجعة تصنع الدقة لحظة بلحظة.",
          "duration": 12
        },
        {
          "id": "clock",
          "title": "ساعة الحلقة",
          "narration": "الشاشة تعرض ساعة الحلقة: بضع دورات في الثانية تكفي المكنسة، وعشرات تكفي السيارة الذاتية، وآلاف تُدير حلقة تيار المحرك. والقاعدة الحاكمة: حلقة سريعة بسيطة الذكاء تتفوق على حلقة بطيئة عبقرية — لأن القرار المتأخر قرارٌ عن عالم قديم، والتأخير يتحول اصطدامًا.",
          "duration": 12
        },
        {
          "id": "bodies",
          "title": "أجساد مختلفة، دورة واحدة",
          "narration": "ثلاثة أجساد متجاورة: مكنسة تتفادى قدم الأريكة، وروبوت استكشاف يختار طريقه بين الحواجز، وذراع تعاونية تتراجع عند كل لمسة بشرية. تحت الجلود الثلاثة تعمل الدورة ذاتها — وفي الدروس القادمة ندخل إلى الصناديق واحدة واحدة: المشغّلات، فالحساسات، فالتصحيح، فالسلوك.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "spine",
          "title": "The loop everything is built on",
          "narration": "Before you is the cycle in its purest form: a sensing eye glows, an arrow enters the thinking box, an arrow leaves toward a moving motor, and an arrow returns from the world to the eye. This loop is the spine of the whole course: every coming lesson expands one of its boxes — and the return arrow is the secret: without it there is no cycle at all.",
          "duration": 11
        },
        {
          "id": "blind",
          "title": "The blind vacuum",
          "narration": "Take your home vacuum and imagine it with no return: a programmed path repeated without checking. The chair leg moved after it started, so it strikes it and continues as if nothing happened — the open loop executes and never asks about the result, its blind confidence waiting for the first surprise.",
          "duration": 12
        },
        {
          "id": "closed",
          "title": "Closing the loop",
          "narration": "The real vacuum closes the loop: a sensing pulse, a comparison with the desired path, a small error, a gentle correction. Watch the error bar shrink with every cycle until the actual path hugs the target — feedback manufactures precision moment by moment.",
          "duration": 12
        },
        {
          "id": "clock",
          "title": "The loop's clock",
          "narration": "The screen shows the loop's clock: a few cycles per second suffice for the vacuum, tens for the self-driving car, thousands drive a motor current loop. And the governing rule: a fast loop with simple brains beats a slow brilliant one — because a late decision is a decision about an old world, and delay becomes collision.",
          "duration": 12
        },
        {
          "id": "bodies",
          "title": "Different bodies, one loop",
          "narration": "Three bodies side by side: a vacuum dodging a sofa leg, a rover picking its way between obstacles, a collaborative arm easing away at every human touch. Under all three skins runs the same cycle — and in the coming lessons we enter the boxes one by one: actuators, then sensors, then control, then behavior.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "عين تتوهج فتغذّي صندوقًا يفكّر فمحركًا يدور، وسهم يعود من العالم إلى العين في دورة لا تنقطع",
      "en": "An eye glows and feeds a thinking box, a motor turns, and an arrow returns from the world to the eye in an unbroken cycle"
    }
  };
