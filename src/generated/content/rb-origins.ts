/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-origins — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbOrigins: BilingualConcept = {
  "meta": {
    "id": "rb-origins",
    "module": "robotics",
    "phase": 1,
    "order": 1,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "ما هو الروبوت؟",
    "tagline": "من الخيال إلى المصنع",
    "overview": [
      "قبل أن توجد روبوتات حقيقية بثلاثين عامًا، وُجدت الكلمة نفسها: أطلقها الكاتب التشيكي كارل تشابيك (Karel Čapek) في مسرحيته «R.U.R.» عام 1920، مقتبسًا من أخيه يوزف لفظة «روبوتا» (Robota) التشيكية القديمة التي تعني العمل القسري أو السخرة. وُلدت الكلمة إذن من قلقٍ أدبي: مسرحية تتخيل كائنات مصنوعة تعمل مكان البشر ثم تثور عليهم — لا من مختبر هندسي. وقد ظل هذا التوتر بين «الآلة الخادمة» و«الآلة المهدِّدة» ملازمًا لتاريخ الروبوتات كله، من الخيال إلى المصانع.",
      "عبر ثلاثينيات وأربعينيات القرن العشرين بنى أدب الخيال العلمي — وأشهرهم إسحاق أسيموف (Isaac Asimov) الذي صاغ قوانينه الثلاثة عام 1942 — تصورًا ذهنيًا للروبوت كآلة ذكية تشبه الإنسان. لكن أول روبوت حقيقي عمل في الصناعة عام 1961 كان شيئًا مختلفًا تمامًا: ذراع ميكانيكية ضخمة اسمها Unimate لا تشبه إنسانًا، لكنها تُحسّ وتُفكِّر وتتحرَّك. هذا هو التعريف العملي الذي اعتمدته معاهد الصناعة: الروبوت معالِج متعدد الأغراض قابل لإعادة البرمجة، يتحرك في محيطه ويؤثر فيه.",
      "التعريف الثلاثي «يُحِسّ ← يُفكِّر ← يت حرَّك» هو أداة التمييز الحاسمة: الغسالة تتحرك لكنها لا تحسّ بمحيطها، والمصعد يستشعر الأزرار لكنه لا يقرر شيئًا يتجاوز برنامجه الثابت. أما المكنسة الروبوتية فتحسّ بالعوائق وتخطط مسارها وتتصرف — ولهذا تُعدّ روبوتًا حقيقيًا رغم صغرها. بهذا الميزان نفهم لماذا لم تكن الذراع الصناعية الأولى مجرد ماكينة أخرى: كانت أول آلة في التاريخ تجمع الحس والتفكير والحركة في جسد واحد."
    ],
    "analogy": {
      "title": "البائع الجديد في السوق",
      "text": "تخيَّلوا بائعًا جديدًا التحق بفريق سوق مزدحم: لا يكفي أن يتحرك بين الأرفف (فالسلّم يتحرك)، ولا أن يرى البضائع (فالكاميرا ترى)، ولا أن يفكر بالأسعار (فالآلة الحاسبة تفكر). البائع الحقيقي هو من يفعل الثلاثة معًا لحظة بلحظة: يرى طلب الزبون، يفكر بالأفضل، ويمتد ليخدمه. الروبوت بالضبط هذا الكائن: حسٌ وقرارٌ وحركةٌ في دورة متصلة."
    },
    "keyTerms": [
      {
        "term": "Robota",
        "ar": "العمل القسري",
        "definition": "الجذر التشيكي القديم الذي وُلدت منه كلمة «روبوت» في مسرحية 1920."
      },
      {
        "term": "R.U.R.",
        "ar": "المسرحية المؤسِّسة",
        "definition": "مسرحية كارل تشابيك «عمال روسوم الشموليون» التي قدّمت الكلمة للعالم."
      },
      {
        "term": "Sense",
        "ar": "الإحساس",
        "definition": "قراءة العالم عبر مستشعرات: كاميرات، مفاوضات، مقاييس قوى."
      },
      {
        "term": "Think",
        "ar": "التفكير",
        "definition": "تفسير ما استُشعر واتخاذ قرار الحركة التالية — عقل الروبوت."
      },
      {
        "term": "Act",
        "ar": "الحركة",
        "definition": "تنفيذ القرار في العالم الفيزيائي عبر مشغِّلات ومحرِّكات."
      },
      {
        "term": "Unimate",
        "ar": "أونيميت",
        "definition": "أول روبوت صناعي في التاريخ؛ عمل في خط إنتاج جنرال موتورز عام 1961."
      }
    ],
    "realWorld": [
      "كلمة «روبوت» دخلت أكثر من مئة لغة في العالم دون ترجمة تقريبًا — إرث أدبي نادر لمصطلح تقني.",
      "مسرحية R.U.R. الأصلية كانت أول ظهور لكلمة، لكن أول استخدام لـ«الروبوتيات» (Robotics) جاء من أسيموف عام 1941 — وهو أقدم من مؤتمر الذكاء الاصطناعي نفسه بخمسة عشر عامًا.",
      "اليوم يُصنَّف «الروبوت» قانونيًا في بعض الدول لأغراض الجمارك والسلامة — والتعريف المعتمد يقوم على قابلية إعادة البرمجة لا على الشكل الإنساني."
    ]
  },
  "en": {
    "title": "What is a Robot?",
    "tagline": "From imagination to the factory floor",
    "overview": [
      "Thirty years before any real robot existed, the word itself did: Czech writer Karel Čapek launched it in his 1920 play R.U.R., borrowing from his brother Josef the old Czech word \"robota\" — forced labor. The word was thus born of literary anxiety: a play imagining manufactured beings who work in humanity's place and then revolt — not from an engineering lab. That tension between the serving machine and the threatening one has shadowed robotics' whole history, from fiction to factories.",
      "Through the 1930s and 40s, science fiction — most famously Isaac Asimov, who formulated his Three Laws in 1942 — built a mental image of the robot as a human-like intelligent machine. Yet the first real industrial robot, the arm called Unimate working in 1961, was something else entirely: a huge mechanical arm resembling no human, but one that senses, thinks and acts. That is the working definition industrial institutes adopted: a reprogrammable, multifunctional manipulator that moves in and affects its environment.",
      "The three-part test — sense, think, act — is the decisive discriminator: a washing machine moves but senses nothing of its surroundings; an elevator senses buttons but decides nothing beyond its fixed program. A robot vacuum, by contrast, senses obstacles, plans its route and acts on it — which is why it counts as a real robot despite its size. By this measure we understand why the first industrial arm was not just another machine: it was history's first device to fuse sensing, deciding and moving in one body."
    ],
    "analogy": {
      "title": "The new vendor in the market",
      "text": "Imagine a new vendor joining a crowded market team: it isn't enough to move between shelves (ladders move), nor to see the goods (cameras see), nor to think about prices (calculators think). A real vendor does all three continuously: sees the customer's request, thinks about the best response, and reaches out to serve. A robot is precisely that creature — sensing, deciding and moving in one continuous loop."
    },
    "keyTerms": [
      {
        "term": "Robota",
        "ar": "Robota",
        "definition": "The old Czech root meaning forced labor, from which \"robot\" was coined in 1920."
      },
      {
        "term": "R.U.R.",
        "ar": "R.U.R.",
        "definition": "Čapek's play \"Rossum's Universal Robots\" that introduced the word to the world."
      },
      {
        "term": "Sense",
        "ar": "Sense",
        "definition": "Reading the world through sensors: cameras, encoders, force gauges."
      },
      {
        "term": "Think",
        "ar": "Think",
        "definition": "Interpreting what was sensed and deciding the next motion — the robot's mind."
      },
      {
        "term": "Act",
        "ar": "Act",
        "definition": "Executing the decision in the physical world via actuators and motors."
      },
      {
        "term": "Unimate",
        "ar": "Unimate",
        "definition": "History's first industrial robot; worked a GM production line in 1961."
      }
    ],
    "realWorld": [
      "The word \"robot\" has entered over a hundred languages almost untranslated — a rare literary legacy for a technical term.",
      "R.U.R. premiered the word, but \"robotics\" itself first appeared in Asimov's 1941 story — fifteen years before the AI conference that named artificial intelligence.",
      "Several countries now classify robots legally for customs and safety purposes — and the accepted definition rests on reprogrammability, not human-like shape."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "word",
        "title": "الكلمة قبل الآلة",
        "narration": "ROBOTA — العمل القسري بالتشيكية القديمة. وُلدت الكلمة في مسرحية R.U.R. عام 1920 على يد كارل تشابيك، اقتبسها أخيه يوزف. لاحظوا: الكلمة سبقت الآلة بأربعة عقود كاملة.",
        "duration": 10
      },
      {
        "id": "fiction",
        "title": "ثلاثة عقود من الخيال",
        "narration": "1920: المسرحية تقدِّم الكلمة. 1942: أسيموف يصوغ القوانين الثلاثة. 1950: الخيال العلمي يعجّ بالآلات الذكية. 1956: مؤتمر دارتموث يولِّد مصطلح الذكاء الاصطناعي. كل هذا حدث قبل أن يلمس روبوت حقيقي أي خط إنتاج.",
        "duration": 11
      },
      {
        "id": "definition",
        "title": "التعريف العملي",
        "narration": "الروبوت آلة تجمع ثلاث قدرات: يُحِسّ بمستشعراته، يُفكِّر بحسابه، ويتحرَّك بمشغِّلاته. تعريف معاهد الصناعة أدق: معالِج متعدد الأغراض قابل لإعادة البرمجة يؤثر في محيطه. الثلاثة معًا — لا واحدة تكفي.",
        "duration": 12
      },
      {
        "id": "counts",
        "title": "من يُعدّ روبوتًا؟",
        "narration": "اختبروا بالميزان الثلاثي: الغسالة تتحرك فقط — ليست روبوتًا. المصعد يستشعر فقط — ليس روبوتًا. الذراع الصناعية تحسّ وتفكر وتتحرك — روبوت كامل. والمكنسة الروبوتية؟ تحسّ وتخطط وتتحرك: روبوت حقيقي رغم صغرها.",
        "duration": 12
      },
      {
        "id": "reality",
        "title": "من الخيال إلى الواقع",
        "narration": "واحد وأربعون عامًا فصلت مسرحية براغ عن خط الإنتاج في نيوجيرسي: عام 1961 بدأت ذراع Unimate العمل في مصنع جنرال موتورز. الفكرة انتظرت حتى نضجت المحركات والمستشعرات والحسابات — ثم غيّرت الصناعة إلى الأبد.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "word",
        "title": "The word before the machine",
        "narration": "ROBOTA — forced labor in old Czech. Born in the 1920 play R.U.R. by Karel Čapek, coined by his brother Josef. Note: the word preceded the machine by four full decades.",
        "duration": 10
      },
      {
        "id": "fiction",
        "title": "Three decades of fiction",
        "narration": "1920: the play introduces the word. 1942: Asimov formulates the Three Laws. 1950: science fiction teems with intelligent machines. 1956: Dartmouth coins artificial intelligence. All before any real robot touched a production line.",
        "duration": 11
      },
      {
        "id": "definition",
        "title": "The working definition",
        "narration": "A robot fuses three capabilities: sensing with sensors, thinking with computation, acting with actuators. The industrial definition is precise: a reprogrammable, multifunctional manipulator affecting its environment. All three together — never one alone.",
        "duration": 12
      },
      {
        "id": "counts",
        "title": "Who counts as a robot?",
        "narration": "Apply the three-part test: the washing machine only moves — not a robot. The elevator only senses — not a robot. The industrial arm senses, thinks and moves — fully a robot. And the robot vacuum? It senses, plans and moves: a real robot despite its size.",
        "duration": 12
      },
      {
        "id": "reality",
        "title": "From fiction to reality",
        "narration": "Forty-one years separate Prague's stage from New Jersey's production line: in 1961 the Unimate arm began work at a General Motors plant. The idea waited for motors, sensors and computation to mature — then changed industry forever.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "شريط زمني يضيء محطات الكلمة والقوانين والذكاء الاصطناعي وأول ذراع صناعية",
    "en": "A timeline lighting the word, the laws, AI and the first industrial arm"
  }
};
