/* ============================================================
   rb-ai — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbAi: BilingualConcept = {
    "meta": {
      "id": "rb-ai",
      "module": "robotics",
      "phase": 3,
      "order": 3,
      "minutes": 8,
      "difficulty": 3
    },
    "ar": {
      "title": "الذكاء الاصطناعي في الروبوتات",
      "tagline": "من التعلم المعزز إلى نماذج الرؤية-اللغة-العمل",
      "overview": [
        "الروبوت الأول لم يتعلم شيئًا أبدًا: أونيميت عام 1961 كانت تعمل على خط جنرال موتورز بحركات مكتوبة سلفًا، وأي تغيير في المهمة يعني إعادة برمجة يدوية كاملة. هذه الفلسفة — السيناريو الثابت — حكمت الروبوتات عقودًا، وهي واضحة كالنظر لكنها هشّة: أي عالم يخرج عن السيناريو يوقف الروبوت تمامًا.",
        "ثم انتقل السؤال من «كيف نبرمج كل حالة؟» إلى «كيف نعلّم الروبوت أن يتدرب؟». في التعلم المعزز تجرب الشبكة العصبية آلاف المحاولات داخل المحاكاة: تُكافأ حين تقترب من الهدف وتُعاقب حين تفشل، فتتشكل ببطء سياسة حركة لم يكتبها أحد بيدِه. ولما كانت المحاكاة أرخص وأسرع وأكثر أمانًا من الحديد، صار التدريب في عوالم مزيفة — Gazebo وIsaac وغيرهما — ثم نقل المهارة إلى الروبوت الحقيقي (من المحاكاة إلى الواقع) خط الإنتاج المعتمد للجيل الجديد.",
        "والآن تجتمع الرؤية واللغة والحركة في نموذج واحد: نماذج الرؤية-اللغة-العمل (VLA) تأخذ صورة الكاميرا وأمرًا بلغة بشرية فتُخرج حركة مباشرة — روبوت واحد يفهم «أحضر الكوب الأزرق» ويستجيب، بدل برنامج لكل مهمة. لكن لا تلمسوا بعد ما يعد به الخيال: نموذج لغوي ضخم بلا جسد لا يقود روبوتًا، والقفزة الكبرى ما تزال في المختبرات — التحديات البحثية الكبرى في الذكاء المجسّد صارت تدور حول النماذج الأساسية، والروبوت الذي يفعل كل شيء ما يزال قادمًا."
      ],
      "analogy": {
        "title": "من حفظ القواعد إلى ممارسة اللغة",
        "text": "يمكنكم حفظ قواعد لغة أجنبية سطرًا سطرًا (برمجة)، أو السفر والعيش بين أصحابها فتتعلمون من المحاولة والتصحيح (تدريب) — الروبوتات عاشت عقودًا على القواعد المحفوظة وبدأت للتو في السفر"
      },
      "keyTerms": [
        {
          "term": "Policy",
          "ar": "السياسة",
          "definition": "قاعدة الحركة التي تشكلها الشبكة بنفسها من التجربة والمكافأة"
        },
        {
          "term": "Reward",
          "ar": "المكافأة",
          "definition": "إشارة النجاح التي توجّه التعلم: تقربت؟ نقطة. اصطدمت؟ خسارة"
        },
        {
          "term": "Sim-to-real",
          "ar": "من المحاكاة إلى الواقع",
          "definition": "بناء المهارة في عالم مزيف ثم نقلها إلى الروبوت الحقيقي"
        },
        {
          "term": "VLA",
          "ar": "نموذج الرؤية-اللغة-العمل",
          "definition": "نموذج واحد يحوّل الصورة والأمر اللغوي إلى حركة مباشرة"
        },
        {
          "term": "Foundation model",
          "ar": "النموذج الأساسي",
          "definition": "نموذج ضخم دُرّب على بيانات هائلة ثم يُكيَّف لمهام كثيرة"
        }
      ],
      "realWorld": [
        "أونيميت عام 1961 كانت أول روبوت صناعي: حركات مبرمجة سلفًا بلا أي تعلم — الجيل الذي حكم المصانع عقودًا",
        "التعلم المعزز للروبوتات مقرر جامعي قائم (Robot Learning في CMU)، ومحاكي Isaac Sim فُتح للمجتمع كله عام 2025",
        "تحديات الذكاء الاصطناعي المجسّد في مؤتمرات الرؤية الكبرى تدور اليوم حول النماذج الأساسية بدل خوارزمية مخصصة لكل مهمة"
      ]
    },
    "en": {
      "title": "AI in Robotics",
      "tagline": "From reinforcement learning to VLA models",
      "overview": [
        "The first robot never learned anything: Unimate in 1961 worked a General Motors line with pre-written motions, and any change of task meant a full manual reprogramming. That philosophy — the fixed script — ruled robots for decades; it is crystal clear and utterly brittle: any world that leaves the script stops the robot cold.",
        "Then the question moved from \"how do we program every case?\" to \"how do we let the robot train?\". In reinforcement learning a neural network tries thousands of attempts inside simulation: rewarded as it nears the goal, punished when it fails, until a motion policy slowly forms that no one ever wrote by hand. And because simulation is cheaper, faster and safer than metal, training in fake worlds — Gazebo, Isaac and their kin — then transferring the skill to the real robot (sim-to-real) became the accepted production line of the new generation.",
        "Now vision, language and motion meet in one model: Vision-Language-Action (VLA) models take a camera image and a human-language command and emit motion directly — one robot that understands \"bring the blue cup\" and responds, instead of a program per task. But do not touch what fiction promises just yet: a huge language model with no body does not drive a robot, and the great leap is still in the labs — the big embodied-AI research challenges now revolve around foundation models, and the robot that does everything is still on its way."
      ],
      "analogy": {
        "title": "From memorizing rules to speaking the language",
        "text": "You can memorize a foreign grammar line by line (programming), or travel and live among its speakers and learn from trial and correction (training) — robots spent decades on memorized rules and have only just begun to travel"
      },
      "keyTerms": [
        {
          "term": "Policy",
          "ar": "السياسة",
          "definition": "The motion rule the network shapes itself from experience and reward"
        },
        {
          "term": "Reward",
          "ar": "المكافأة",
          "definition": "The success signal steering learning: closer? a point. crashed? a loss"
        },
        {
          "term": "Sim-to-real",
          "ar": "من المحاكاة إلى الواقع",
          "definition": "Building the skill in a fake world, then moving it onto the real robot"
        },
        {
          "term": "VLA",
          "ar": "نموذج الرؤية-اللغة-العمل",
          "definition": "One model mapping an image and a language command straight to motion"
        },
        {
          "term": "Foundation model",
          "ar": "النموذج الأساسي",
          "definition": "A huge model trained on vast data, then adapted to many tasks"
        }
      ],
      "realWorld": [
        "Unimate in 1961 was history's first industrial robot: pre-programmed motions, zero learning — the generation that ruled factories for decades",
        "Reinforcement learning for robots is a standing university course (Robot Learning at CMU), and the Isaac Sim simulator opened to the whole community in 2025",
        "Embodied-AI challenges at the major vision conferences now center on foundation models instead of a bespoke algorithm per task"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "scripted",
          "title": "السيناريو الثابت",
          "narration": "1961: أونيميت على خط الإنتاج — كل حركة مكتوبة سلفًا، وأي تغيّر في العالم يوقفها تمامًا.",
          "duration": 12
        },
        {
          "id": "rl",
          "title": "التدريب بالمكافأة",
          "narration": "داخل المحاكاة تجرب الشبكة آلاف المحاولات: مكافأة عند التقرب، عقاب عند الفشل، فتشكل سياسة حركة.",
          "duration": 12
        },
        {
          "id": "sim2real",
          "title": "من المزيف إلى الحقيقي",
          "narration": "المهارة تُبنى في محاكاة آمنة وسريعة ثم تنقل إلى الحديد — هكذا يتدرب الروبوت بلا كسر ولا خوف.",
          "duration": 10
        },
        {
          "id": "vla",
          "title": "عين ولسان ويد",
          "narration": "نموذج واحد يأخذ الصورة والأمر اللغوي فيتحرك: «أحضر الكوب الأزرق» من دون برنامج لكل مهمة.",
          "duration": 12
        },
        {
          "id": "today",
          "title": "أين نحن الآن؟",
          "narration": "النماذج الأساسية تتصدّر التحديات البحثية الكبرى، والروبوت الذي يفعل كل شيء ما يزال قادمًا — بلا سينما.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "scripted",
          "title": "The fixed script",
          "narration": "1961: Unimate on the production line — every motion pre-written, and any change in the world stops it cold.",
          "duration": 12
        },
        {
          "id": "rl",
          "title": "Training by reward",
          "narration": "Inside simulation the network tries thousands of attempts: rewarded for closing in, punished for failing — until a motion policy forms.",
          "duration": 12
        },
        {
          "id": "sim2real",
          "title": "From fake to real",
          "narration": "The skill is built in a safe, fast simulation, then moved onto metal — that is how a robot trains without breaking or fear.",
          "duration": 10
        },
        {
          "id": "vla",
          "title": "Eye, tongue, hand",
          "narration": "One model takes the image and the language command and moves: \"bring the blue cup\" with no program per task.",
          "duration": 12
        },
        {
          "id": "today",
          "title": "Where we are now",
          "narration": "Foundation models lead the big research challenges, and the robot that does everything is still coming — no cinema involved.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "شريط زمني يجري: ذراع مبرمجة على خط إنتاج، فشبكة تتدرب في المحاكاة بالمكافأة، فروبوت ينقل مهارته إلى الواقع، ثم نموذج واحد يستقبل صورة وأمرًا لغويًا فيتحرك",
      "en": "A timeline running: a scripted arm on a production line, then a network training in simulation by reward, then a robot moving its skill into the real world, then one model taking an image and a language command and moving"
    }
  };
