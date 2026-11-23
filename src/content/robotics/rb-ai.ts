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
          "title": "أونيميت وهشاشة السيناريو الثابت",
          "narration": "الفكرة: تعمل أذرع المصانع التقليدية بحركات مكررة ومبرمجة سلفًا؛ وهي دقيقة للغاية في عالم ثابت لكنها عاجزة عند حدوث أي مفاجأة. على المسرح ذراع 1961 تلتقط ثلاثة صناديق في مواضعها الثابتة، فإذا انحرف الرابع قفت على الفراغ. مثال بالأرقام: تلتقط الذراع 3 صناديق متتالية بنجاح من الموضع 349 بكسل، وحين ينحرف الصندوق الرابع بمقدار 61 بكسل تعجز عن التكيف وتلتقط الفراغ. خطأ شائع: ظنّ أن الدقة العالية تعني ذكاءً — البرنامج المكتوب سلفًا لا يرى الانحراف أصلًا؛ الدقة بلا إحساس هشاشة. في الواقع: أول ذراع Unimate عام 1961 في مصنع General Motors كانت تنفذ مسارات مسجلة على أسطوانة مغناطيسية بلا أي حساسات تكيفية.",
          "duration": 12
        },
        {
          "id": "rl",
          "title": "التعلم المعزز وصياغة السياسة",
          "narration": "الفكرة: في التعلم المعزز (RL) يكتشف الروبوت مسار الحركة بالتجربة والخطأ؛ فيتلقى مكافأة رقمية كلما اقترب من الهدف وعقابًا عند الفشل حتى تتبلور سياسة الحركة. على المسرح آلاف المحاولات تتكاثر داخل المحاكاة: مكافأة عند التقرب وعقاب عند الاصطدام، والسياسة تتبلور. مثال بالأرقام: بعد 3 محاولات فاشلة تنتهي باصطدامات، تكتشف الشبكة مسارًا ناجحًا يمر عبر 5 مكافآت ليصل من نقطة البداية (215) إلى الهدف (742). خطأ شائع: الاعتقاد بأن الروبوت يتعلم ذكائيًا من أول محاولة؛ بل يحتاج ملايين الإطارات ودوال مكافأة مصممة بعناية فائقة لتفادي السلوكيات العشوائية. في الواقع: حزم مثل Stable-Baselines3 وRLlib تُدرّب خوارزميات PPO وSAC لقيادة مفاصل الأذرع الروبوتية في بيئات المحاكاة.",
          "duration": 14
        },
        {
          "id": "sim2real",
          "title": "من المحاكاة للواقع بتعشية النطاق",
          "narration": "الفكرة: التدريب في المحاكاة سريع ورخيص، لكن الفجوة مع الواقع تُفشل السياسة؛ لذا تُنوَّع الإضاءة والاحتكاك والكتل عشوائيًا لتصمد المهارة على الحديد الحقيقي. على المسرح المهارة تُبنى في محاكاة آمنة سريعة ثم تُنقل إلى الحديد، والمعاملات الثلاثة تتنوع عمدًا. مثال بالأرقام: تتدرب السياسة في المحاكاة الافتراضية عبر تنويع 3 معاملات (الضوء، والظلال، ومعامل الاحتكاك) ثم تُنقل بنجاح إلى الذراع الحقيقية. خطأ شائع: افتراض أن المحاكاة الفيزيائية تطابق الواقع تمامًا؛ فاختلافات الاحتكاك البسيطة وتأخير المحركات قد تسبب انهيار السياسة ما لم تُدرَّب باحتياط كافٍ. في الواقع: منصات NVIDIA Isaac Sim وGym تُولّد آلاف البيئات المتوازية مع تعشية النطاق لنقل تحكم الأيدي الميكانيكية إلى الواقع.",
          "duration": 14
        },
        {
          "id": "vla",
          "title": "نماذج الرؤية واللغة والعمل",
          "narration": "الفكرة: تجمع نماذج (VLA) الرؤية واللغة والتحكم الحركي في شبكة عصبية موحدة؛ فتستقبل صورة المشهد والأمر البشري لتُنتج زوايا المفاصل مباشرة. على المسرح نموذج واحد يستقبل الصورة والأمر اللغوي ويصدر زاويتي المفصلين 64° و38° مباشرة عند الكوب. مثال بالأرقام: يتدفق تيار الصور وأمر «أحضر الكوب الأزرق» إلى نموذج موحّد، فيصدر مباشرة زاويتا المفصلين — 64° و38° — الزاويتان نفسان اللتان يقف عندهما الذراع عند الكوب في المشهد، بلا أي خطوة وسيطة. خطأ شائع: أن النموذج الموحد يفهم الأمر كالبشر — هو يربط أنماطًا تعلّمها من ملايين الأمثلة؛ خارج توزيع تدريبه يرتجئ. في الواقع: نماذج Google RT-2 وOpenVLA تعتمد بنية المحولات لتحويل الرموز اللغوية والبصرية إلى مسارات حركة روبوتية دون وسائط برمجية منفصلة.",
          "duration": 13
        },
        {
          "id": "today",
          "title": "محطات تطور الذكاء المجسد",
          "narration": "الفكرة: تطورت الروبوتات عبر 4 محطات حاسمة: من سيناريو 1961 الصارم، إلى التعلم بالمكافأة، ثم النقل للواقع، وصولًا لنماذج VLA في طليعة أبحاث الذكاء المجسد. على المسرح خط التطور بأربع محطات يقرأ تباعًا: 1961 فالتعلم المعزز فالنقل للواقع فنماذج VLA اليوم. مثال بالأرقام: يمتد خط التطور عبر 4 محطات رئيسية توّجت اليوم بنماذج تضم مليارات المعاملات، مع بقاء فجوة بين العروض المعملية والاعتمادية الصناعية الصارمة. خطأ شائع: خلط العروض المعملية بالاعتمادية الصناعية — الفجوة بينهما هي العمل الحقيقي المتبقي، لا العرض المبهج. في الواقع: شركات الروبوتات مثل Figure وBoston Dynamics تختبر دمج النماذج التأسيسية في روبوتات شبيهة بالبشر لمهام اللوجستيات. سؤال سريع: ما الفائدة الجوهرية لتدريب الروبوت داخل المحاكاة بدل تدريبه مباشرة في المصنع؟ أ) المحاكاة تلغي الحاجة لأي حساسات ب) المحاكاة توفر ملايين المحاولات السريعة والآمنة دون استهلاك للمعدات أو مخاطر ج) المحاكاة تجعل الروبوت يتحدث لغات متعددة. الجواب: ب.",
          "duration": 15
        }
      ],
      "en": [
        {
          "id": "scripted",
          "title": "Unimate and scripted brittleness",
          "narration": "The idea: Classical industrial arms operate through pre-programmed repetitive trajectories; highly reliable in static setups but fragile when surprises occur. On stage the 1961 arm picks three boxes at their fixed spots and freezes on empty air when the fourth drifts. Worked example: The arm successfully picks 3 consecutive boxes from position 349 px, but misses completely into empty air when the fourth box arrives offset by 61 px. Common mistake: reading precision as intelligence — a pre-written program never sees the drift at all; precision without sensing is brittleness. In real life: History's first Unimate arm at General Motors in 1961 executed hardcoded steps recorded on magnetic drums with no adaptive sensors.",
          "duration": 12
        },
        {
          "id": "rl",
          "title": "Reinforcement learning and policy formation",
          "narration": "The idea: In reinforcement learning (RL) the robot discovers motion policies via trial and error; receiving numerical reward as it nears the goal and penalties on failure. On stage thousands of attempts multiply inside the simulation: reward for nearing the goal, loss on collision, and the policy crystallises. Worked example: Following 3 failed attempts ending in collisions, the network discovers a winning trajectory collecting 5 rewards from start point (215) to goal (742). Common mistake: Believing a robot learns intelligently on attempt one; training requires millions of frames and carefully tuned reward functions to avoid chaotic behaviors. In real life: Toolkits like Stable-Baselines3 and RLlib train PPO and SAC algorithms to control robotic arm joints in simulation.",
          "duration": 14
        },
        {
          "id": "sim2real",
          "title": "From simulation to reality with randomization",
          "narration": "The idea: Simulation training is safe and fast, but the reality gap breaks fragile policies; randomizing visual and dynamic physics hardens the skill for real metal. On stage the skill is built in a safe, fast simulation and moved onto metal, with the three parameters varied on purpose. Worked example: The policy trains in virtual simulation across 3 randomized factors (lighting, shadows, and friction coefficient) before successfully transferring to the physical arm. Common mistake: Assuming physics engines perfectly mirror reality; minor friction discrepancies and actuator latency ruin policies unless trained across diverse parameter bounds. In real life: NVIDIA Isaac Sim and Isaac Gym run thousands of parallel environments using Domain Randomization to deploy manipulation policies directly to real hardware.",
          "duration": 14
        },
        {
          "id": "vla",
          "title": "Vision-Language-Action foundation models",
          "narration": "The idea: Vision-Language-Action (VLA) models unify visual perception, natural language, and low-level motor control into a single end-to-end neural network. On stage one model takes the image and the spoken command and emits the two joint angles 64° and 38° straight at the cup. Worked example: The visual feed and the command \"bring the blue cup\" stream into one model, which directly generates the two joint angles — 64° and 38° — the very pose the arm holds at the cup in the scene, with no intermediate step. Common mistake: saying the unified model understands like a human — it connects patterns learned from millions of examples; outside its training distribution it guesses. In real life: Models like Google RT-2 and OpenVLA employ Transformer architectures to map multimodal tokens straight into joint trajectories without intermediate planning pipelines.",
          "duration": 13
        },
        {
          "id": "today",
          "title": "Evolutionary milestones of embodied AI",
          "narration": "The idea: Robotics advanced across 4 major milestones: 1961 hardcoded scripts, reinforcement learning, sim-to-real transfer, and multimodal VLA models. On stage the four-era timeline reads across: 1961, then reward learning, then sim-to-real, then today's VLA models. Worked example: The progression spans 4 milestones culminating in multi-billion parameter networks, though bridging laboratory demos to industrial reliability remains an active frontier. Common mistake: mixing lab demos with industrial reliability — the gap between them is the real remaining work, not the dazzling demo. In real life: Robotics ventures like Figure and Boston Dynamics integrate foundation models into humanoid robots for industrial material handling. Quick check: What is the primary advantage of training robots in simulation (Sim-to-Real) over direct factory floor learning? a) Simulation removes the need for physical sensors b) Simulation enables millions of rapid, collision-safe attempts with zero hardware wear c) Simulation allows robots to speak multiple human languages. Answer: b.",
          "duration": 15
        }
      ]
    },
    "loop": {
      "ar": "شريط زمني يجري: ذراع مبرمجة على خط إنتاج، فشبكة تتدرب في المحاكاة بالمكافأة، فروبوت ينقل مهارته إلى الواقع، ثم نموذج واحد يستقبل صورة وأمرًا لغويًا فيتحرك",
      "en": "A timeline running: a scripted arm on a production line, then a network training in simulation by reward, then a robot moving its skill into the real world, then one model taking an image and a language command and moving"
    },
    "motionIdeas": [
      {
        "id": "policy-glow",
        "ar": "وسط الأشباح الفاشلة تتوهج سياسة واحدة رابحة — السلوك المتعلَّم هو الذي يعيش",
        "en": "among the failed ghosts one winning policy glows — the learned behaviour is the one that lives",
        "steps": []
      },
      {
        "id": "vla-beat",
        "ar": "النموذج الواحد ينبض في المركز حيث تلتقي الصورة واللغة والحركة",
        "en": "the single model beats at the centre where image, language and motion meet",
        "steps": []
      }
    ]
  };
