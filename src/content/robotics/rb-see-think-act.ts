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
          "narration": "الفكرة: ثلاث مراحل على حلقة واحدة — يحسّ فتفكّر فيعمل — ثم يعود سهم العالم إلى العين فيبدأ الدور من جديد؛ بلا سهم العودة لا توجد دورة أصلًا. على المسرح الحلقة في أنقى صورة: صندوق عين فصندوق حساب فصندوق محرك، وسهم العائد من العالم إلى العين يغلقها. مثال بالأرقام: 3 مراحل فقط (إحساس، تفكير، عمل) تكرر نفسها بلا توقف — والسهم العائد هو الحلقة الرابعة الخفية التي تُغلق الدورة. خطأ شائع: حفظ المراحل الثلاث بلا سهم العودة — الثلاثية وحدها خط مستقيم؛ الدورة تولد من العودة لا من الصناديق. في الواقع: كل درس قادم في هذا المقرر يتوسع في صندوق واحد من هذه الحلقة — المشغّلات في العمل، والحساسات في الإحساس، والتحكم والسلوك في التفكير.",
          "duration": 11
        },
        {
          "id": "blind",
          "title": "المكنسة العمياء",
          "narration": "الفكرة: بلا سهم العودة تنفّذ الحلقة ولا تسأل عن النتيجة — أول مفاجأة تصطدم بها بلا دفاع. على المسرح المكنسة تجري مسارها المبرمَج بلا نظرة، فيصدُم جسمها بالصندوق في منتصف المضمار. مثال بالأرقام: المسار المبرمج يمتد من 0.55 إلى 6.15 م، والصندوق يقطعه عند 3.7–4.2 م — فتصطدم المكنسة به منتصف المسار وتواصل كأن شيئًا لم يكن. خطأ شائع: ظن أن التنفيذ الدقيق للمسار يغني عن الإحساس — الدقة في خطةٍ عن عالمٍ قديم لا تنفع إن تغيّر العالم. في الواقع: غسالات الصحون القديمة مؤقّتٌ أعمى يدير الدورة كاملة مهما كان الحمل — حلقة مفتوحة في مطبخكم.",
          "duration": 12
        },
        {
          "id": "closed",
          "title": "الحلقة تُغلق",
          "narration": "الفكرة: المكنسة الحقيقية تغلق الحلقة: نبضة استشعار، فمقارنة بالمسار المطلوب، فخطأ صغير، فتصحيح لطيف — ثم من جديد. على المسرح الشريط الأحمر يتقلص دورة بعد دورة حتى يلتصق المسار الفعلي بالمطلوب. مثال بالأرقام: شريط الخطأ على الشاشة يبدأ عريضًا بعد تجاوز الصندوق (عند 4.2 م) ويتقلص دورة بعد دورة حتى يبلغ الصفر عند نهاية المضمار (6.15 م) فيلتصق المسار الفعلي بالمطلوب. خطأ شائع: انتظار التصحيح الكبير الواحد — الدقة تُصنع من آلاف التصحيحات الصغيرة المتلاحقة لا من قرار واحد عبقري. في الواقع: روبوتات المستودعات تمزج الكاميرا والليدار ووحدة القياس بالقصور في كل دورة من دورات هذه الحلقة.",
          "duration": 12
        },
        {
          "id": "clock",
          "title": "ساعة الحلقة",
          "narration": "الفكرة: للحلقة إيقاع يُقاس بتردد التحكم — كم دورة مكتملة في الثانية — والقرار المتأخر قرارٌ عن عالم قديم. على المسرح سلّم الترددات يصعد أمامكم: 5 هرتز للمكنسة، ثم 50 للسيارة، ثم 8000 دورة في الثانية لتيار المحرك. مثال بالأرقام: سُلّم الشاشة يتكلم بالأرقام: 5 Hz تكفي المكنسة المنزلية، و50 Hz للسيارة الذاتية، و8 kHz تدير حلقة تيار المحرك. خطأ شائع: ظن أن الذكاء الأقوى يحتاج حلقة أبطأ — الحلقة السريعة الرخيصة تهزم البطيئة العبقرية لأن التأخير يتحول اصطدامًا. في الواقع: حلقة تيار المحرك عند 8 kHz تجري على متحكم إشارات رقمية (DSP) مخصص أصغر من راحة اليد.",
          "duration": 12
        },
        {
          "id": "bodies",
          "title": "أجساد مختلفة، دورة واحدة",
          "narration": "الفكرة: ثلاثة أجساد متجاورة — مكنسة تتفادى قدم الأريكة، وروفر يختار طريقه بين الحواجز، وذراع تعاونية تتراجع عند كل لمسة بشرية — وتحتها جميعًا الدورة ذاتها. على المسرح ثلاثة أجساد تعمل جنبًا إلى جنب: مكنسة تتفادى القدم وروفر يختار طريقه وذراع تتراجع عند اللمسة. مثال بالأرقام: جسم المكنسة 0.40 م وذاع الذراع التعاونية يُحسب في نافذة 0.95 م — أجساد مختلفة جداً ودورة واحدة لا تتغير. خطأ شائع: ظنّ أن كل جسد يحمل حلقة مختلفة — الأجساد تتغير والدورة واحدة: إحساس فتفكير فعمل فعودة. في الواقع: على الحدود البحثية تتعلم نماذج الرؤية واللغة والعمل الحلقة كلها من طرف إلى طرف في نموذج واحد. سؤال سريع: أي عنصر يحوّل التنفيذ إلى حلقة؟ أ) المحرك ب) سهم العودة من العالم إلى العين ج) صندوق التفكير — الجواب: ب.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "spine",
          "title": "The loop everything is built on",
          "narration": "The idea: three phases on one ring — it senses, then thinks, then acts — and the world's arrow returns to the eye so the turn starts anew; without the return arrow there is no cycle at all. On stage the cycle in its purest form: a sense box, a think box, an act box, with the return arrow from the world closing the ring. Worked example: just 3 phases (sense, think, act) repeat without pause — and the return arrow is the hidden fourth stroke that closes the loop. Common mistake: memorising the three phases without the return arrow — the trio alone is a straight line; the cycle is born from the return, not the boxes. In real life: every coming lesson in this course expands one box of this loop — actuators into Act, sensors into Sense, control and behavior into Think.",
          "duration": 11
        },
        {
          "id": "blind",
          "title": "The blind vacuum",
          "narration": "The idea: with no return arrow the loop executes and never asks about the result — the first surprise hits it defenseless. On stage the vacuum runs its programmed path without a glance and its body strikes the box mid-track. Worked example: the programmed lane runs from 0.55 to 6.15 m and the box cuts it at 3.7–4.2 m — the vacuum slams into it mid-route and carries on as if nothing happened. Common mistake: assuming faithful execution of the path removes the need for sensing — precision about an old world is useless once the world changes. In real life: old dishwashers are blind timers that run the whole cycle whatever the load — an open loop in your kitchen.",
          "duration": 12
        },
        {
          "id": "closed",
          "title": "Closing the loop",
          "narration": "The idea: the real vacuum closes the loop: a sensing pulse, a comparison with the desired path, a small error, a gentle correction — then again. On stage the red strip shrinks cycle after cycle until the actual path hugs the commanded one. Worked example: the error bar on screen starts wide after passing the box (at 4.2 m) and shrinks cycle after cycle until it hits zero at the end of the lane (6.15 m), the actual path hugging the target. Common mistake: waiting for the one big correction — precision is manufactured by thousands of small consecutive fixes, not one brilliant decision. In real life: warehouse robots blend camera, lidar and wheel odometry into every single cycle of this loop.",
          "duration": 12
        },
        {
          "id": "clock",
          "title": "The loop's clock",
          "narration": "The idea: the loop has a rhythm measured by the control frequency — how many completed cycles per second — and a late decision is a decision about an old world. On stage the frequency ladder climbs in front of you: 5 Hz for the vacuum, 50 for the car, thousands for the motor-current loop. Worked example: the screen's ladder speaks in numbers: 5 Hz suffices for the home vacuum, 50 Hz for the self-driving car, and 8 kHz drives a motor current loop. Common mistake: assuming stronger intelligence needs a slower loop — the fast cheap loop beats the slow brilliant one, because delay turns into collision. In real life: the 8 kHz motor current loop runs on a dedicated DSP smaller than your palm.",
          "duration": 12
        },
        {
          "id": "bodies",
          "title": "Different bodies, one loop",
          "narration": "The idea: three bodies side by side — a vacuum dodging a sofa leg, a rover picking its way between obstacles, a collaborative arm easing away at every human touch — and under them all runs the same cycle. On stage three bodies work side by side: a vacuum dodging a leg, a rover picking its way, an arm easing off at a touch. Worked example: the vacuum's body is 0.40 m and the cobot arm is fitted in a 0.95 m window — very different bodies, one unchanged loop. Common mistake: thinking each body carries a different loop — the bodies change and the cycle is one: sense, think, act, return. In real life: on the research frontier, vision-language-action models learn the whole loop end to end inside one model. Quick check: which element turns execution into a loop? a) the motor b) the return arrow from the world to the eye c) the think box — Answer: b.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "عين تتوهج فتغذّي صندوقًا يفكّر فمحركًا يدور، وسهم يعود من العالم إلى العين في دورة لا تنقطع",
      "en": "An eye glows and feeds a thinking box, a motor turns, and an arrow returns from the world to the eye in an unbroken cycle"
    }
  };
