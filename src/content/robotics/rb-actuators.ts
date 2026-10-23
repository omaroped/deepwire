/* ============================================================
   rb-actuators — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbActuators: BilingualConcept = {
    "meta": {
      "id": "rb-actuators",
      "module": "robotics",
      "phase": 1,
      "order": 2,
      "minutes": 7,
      "difficulty": 2
    },
    "ar": {
      "title": "المشغّلات والمحركات",
      "tagline": "كيف يحوّل الروبوت الأمر إلى حركة",
      "overview": [
        "كل أمر يصدره حاسوب الروبوت — مهما بدا ذكيًا — ينتهي في النهاية كهرباء تجري في ملفات نحاسية فيدور عمود معدني. هذا هو المشغِّل: الجسر الوحيد بين القرار والحركة، وهو نصف أي روبوت على الإطلاق. في الدرس السابق رأينا صندوق «العمل» في حلقة الإحساس والتفكير والعمل؛ اليوم نفتح هذا الصندوق ونجد عائلات من المحركات تتزاحم، لكل منها شخصية مختلفة.",
        "ثلاث عائلات تسيطر على عالم الروبوتات: محرك التيار المستمر بالفرش، وهو الرخيص البسيط الذي تبدّل فرشه الفحمية التيار داخل الملفات وتتهالك مع الاستخدام. والمحرك بلا فرش، وهو الأقوى والأكفأ وأطولها عمرًا، لكنه يحتاج مضبوطًا إلكترونيًا (ESC) يبدّل التيار نيابة عن الفرش. والسيرفو، وهو علبة مغلقة فيها محرك صغير وعلبة تروس ودائرة تحكم بتغذية راجعة داخلية: تأمرك بالزاوية لا بالدوران فيقف عندها بدقة.",
        "والقاعدة التي تحكم الاختيار: هل تريدون دورانًا حرًا أم توجيهًا دقيقًا؟ محركا التيار المستمر — بالفرش وبلا فرش — يدوران بلا حدود ولا يعرفان زاويتهما، وإن أردتما معرفة الموضع فستحتاجان حساسًا خارجيًا يغلق الحلقة، وهذا درسنا القادم عن الحساسات. أما السيرفو فيغلق حلقة الموضع داخل العلبة نفسها. انتبهوا للمفهوم الخادع: المحرك وحده لا يعرف مكانه أبدًا."
      ],
      "analogy": {
        "title": "مروحة السقف والمصعد",
        "text": "مروحة السقف تدور ساعات طويلة ولا تعرف زاوية أي ريشة — هكذا محرك التيار المستمر بلا قارئ زوايا. والمصعد يعرف طابقه ويتوقف عنده بدقة لأن علبة تروس وحساسات تقيس موقعه لحظة بلحظة — هكذا السيرفو بمغذّيّاته الراجعة الداخلية. والمراوح الحديثة الأقوى التي بلا فرش تحتاج دائرة إلكترونية تبدّل التيار حيث كانت الفرش تبدّله"
      },
      "keyTerms": [
        {
          "term": "Actuator",
          "ar": "المشغِّل",
          "definition": "عضو الحركة الذي يحوّل أمر الحاسوب إلى قوة في العالم الفيزيائي"
        },
        {
          "term": "DC brushed motor",
          "ar": "محرك التيار المستمر بالفرش",
          "definition": "محرك رخيص بسيط يقوده سلكان؛ فرشه الفحمية تبدّل التيار وتتهالك مع الزمن"
        },
        {
          "term": "Brushless motor",
          "ar": "المحرك بلا فرش",
          "definition": "محرك قوي كفء طويل العمر لأن لا فرش فيه؛ يحتاج مضبوطًا إلكترونيًا يبدّل التيار"
        },
        {
          "term": "ESC (Electronic Speed Controller)",
          "ar": "المضبوط الإلكتروني",
          "definition": "دائرة تُبدّل التيار بين ملفات المحرك بلا فرش وتتحكم بسرعة دورانه"
        },
        {
          "term": "Servo",
          "ar": "السيرفو",
          "definition": "علبة مغلقة فيها محرك وتروس وتغذية راجعة داخلية: تأمرك بالزاوية فيقف عندها"
        },
        {
          "term": "Torque",
          "ar": "عزم الدوران",
          "definition": "القوة الدورانية التي ينتجها المحرك؛ عزم أعلى يحمل أثقل أجسامًا"
        }
      ],
      "realWorld": [
        "المسيّرات تحلّق بأربعة محركات بلا فرش، ولكل محرك مضبوط إلكتروني يستقبل أوامر السرعة ويبدّل التيار آلاف المرات في الثانية",
        "روبوتات الفصول الدراسية في منظومات مثل LEGO وVEX تدير مفاصلها وأذرعها بسيرفوهات صغيرة تأمرها بالزاوية مباشرة",
        "أشهر مقررات الروبوتات الجامعية مثل MIT 2.12 تفتح بمحاضرة «المشغّلات والمحرّكات» — لأن المشغّلات نصف أي روبوت"
      ]
    },
    "en": {
      "title": "Actuators & Motors",
      "tagline": "How a robot turns a command into motion",
      "overview": [
        "Every command a robot's computer issues — however clever it looks — ends the same way: electricity flowing through copper coils, and a metal shaft turns. That is the actuator: the only bridge between decision and motion, and half of any robot. In the previous lesson you saw the Act box of the Sense–Think–Act loop; today we open that box and find families of motors crowding inside, each with its own personality.",
        "Three families dominate robotics: the brushed DC motor, the cheap simple workhorse whose carbon brushes switch the current inside its coils and wear out with use. The brushless motor, the strongest, most efficient and longest-lived, but it needs an electronic speed controller (ESC) to switch the current in the brushes' place. And the servo — a sealed box holding a small motor, a gearbox, and a control circuit with internal feedback: you command it by angle, not by spin, and it holds that angle precisely.",
        "The rule that governs the choice: do you want free spinning or precise aiming? Brushed and brushless DC motors spin freely and have no idea of their own angle — if you want to know their position you need an external sensor to close the loop, which is exactly our next lesson on sensors. The servo closes the position loop inside its own box. Beware the seductive misconception: a motor by itself never knows where it is."
      ],
      "analogy": {
        "title": "The ceiling fan and the elevator",
        "text": "A ceiling fan spins for hours and has no idea what angle any blade points at — that is a brushed DC motor with no angle reader. An elevator knows its floor and stops exactly there because a gearbox and sensors measure its position moment by moment — that is a servo with its internal feedback. And modern brushless fans need an electronic circuit to switch the current where the brushes used to"
      },
      "keyTerms": [
        {
          "term": "Actuator",
          "ar": "المشغِّل",
          "definition": "The organ of motion that converts a computer's command into force in the physical world"
        },
        {
          "term": "DC brushed motor",
          "ar": "محرك التيار المستمر بالفرش",
          "definition": "A cheap, simple motor driven by two wires; its carbon brushes switch the current and wear out over time"
        },
        {
          "term": "Brushless motor",
          "ar": "المحرك بلا فرش",
          "definition": "A strong, efficient, long-lived motor with no brushes; it needs an electronic controller to switch the current"
        },
        {
          "term": "ESC (Electronic Speed Controller)",
          "ar": "المضبوط الإلكتروني",
          "definition": "A circuit that switches current between the coils of a brushless motor and controls its speed"
        },
        {
          "term": "Servo",
          "ar": "السيرفو",
          "definition": "A sealed box of motor, gearbox and internal feedback: command it by angle and it holds that angle"
        },
        {
          "term": "Torque",
          "ar": "عزم الدوران",
          "definition": "The rotational force a motor produces; more torque lifts heavier loads"
        }
      ],
      "realWorld": [
        "Remote-control cars and camera gimbals spin their brushless motors through an electronic speed controller that switches the current thousands of times per second",
        "Classroom robot platforms like LEGO and VEX move their joints and arms with small servos commanded directly by angle",
        "Famous university robotics courses like MIT 2.12 open with an Actuators and Drives lecture — because actuators are half of any robot"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "convert",
          "title": "الأمر يصير دورانًا",
          "narration": "كل أمر ينهي رحلته كهرباء في ملفات فيدور عمود — هذه هي حصة «العمل» من حلقة الروبوت. العائلات الثلاث تتفق على هذه اللحظة الأخيرة وتختلف في كل ما بعدها.",
          "duration": 10
        },
        {
          "id": "brushed",
          "title": "الرخيص المُجِدّ",
          "narration": "محرك التيار المستمر بالفرش: سلكان يشغّلانه وثمنه زهيد، ولهذا يسكن كل شيء. لكن فرشه الفحمية تبدّل التيار بلمسٍ مادي وتنجرح مع كل دورة — عمرها محسوم بالتآكل.",
          "duration": 11
        },
        {
          "id": "brushless",
          "title": "القوي الكفء",
          "narration": "المحرك بلا فرش يسحب التآكل من المعادلة: أقوى وأكفأ وأهدأ. لكنه أعمى عن نفسه، ويحتاج مضبوطًا إلكترونيًا (ESC) يبدّل التيار بين ملفاته نيابة عن الفرش الغائبة.",
          "duration": 11
        },
        {
          "id": "servo",
          "title": "الدقيق الذي يعرف زاويته",
          "narration": "السيرفو ليست محركًا فحسب: محرك صغير، وعلبة تروس، وحساس داخلي يغلق حلقة الموضع داخل العلبة نفسها. تأمرك بزاوية فيتحرك إليها ويقف عندها — بلا أي حساس خارجي.",
          "duration": 12
        },
        {
          "id": "choose",
          "title": "كيف تختار عائلتك؟",
          "narration": "لا عائلة تفوز دائمًا: دوران حر بأقل ثمن فالفرش؛ قوة وكفاءة وعمر فبلا فرش؛ زوايا دقيقة بلا قياس خارجي فسيرفو. والروبوت الحقيقي يمزج العائلات الثلاث في جسد واحد.",
          "duration": 12
        }
      ],
      "en": [
        {
          "id": "convert",
          "title": "A command becomes rotation",
          "narration": "Every command ends its journey as electricity in coils and a shaft turns — this is the robot's Act share of the loop. The three families agree on this final instant and differ in everything after it.",
          "duration": 10
        },
        {
          "id": "brushed",
          "title": "The cheap workhorse",
          "narration": "The brushed DC motor: two wires drive it and it costs almost nothing, which is why it lives everywhere. But its carbon brushes switch the current by physical contact and get wounded with every turn — their lifetime is decided by abrasion.",
          "duration": 11
        },
        {
          "id": "brushless",
          "title": "The strong and efficient one",
          "narration": "The brushless motor removes abrasion from the equation: stronger, more efficient, quieter. But it is blind to itself and needs an electronic speed controller (ESC) to switch current between its coils in place of the missing brushes.",
          "duration": 11
        },
        {
          "id": "servo",
          "title": "The precise one that knows its angle",
          "narration": "A servo is not just a motor: a small motor, a gearbox, and an internal sensor that closes the position loop inside the box itself. Command it by angle and it moves there and holds — with no external sensor at all.",
          "duration": 12
        },
        {
          "id": "choose",
          "title": "Choosing your family",
          "narration": "No family always wins: free rotation at the lowest price, choose brushed; strength, efficiency and lifetime, choose brushless; precise angles with no external measuring, choose servo. A real robot mixes all three families in one body.",
          "duration": 12
        }
      ]
    },
    "loop": {
      "ar": "محركات ثلاثة تتنفس بالتناوب: فرش يدور بلا توقف، وبلا فرش يسرع ويستقر، وسيرفو يلتفت إلى الزاوية المطلوبة ويقف عندها بدقة",
      "en": "Three motors breathe in turn: a brushed one spins without stopping, a brushless one speeds and settles, a servo turns to the commanded angle and holds it precisely"
    }
  };
