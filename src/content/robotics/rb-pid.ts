/* ============================================================
   rb-pid — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbPid: BilingualConcept = {
    "meta": {
      "id": "rb-pid",
      "module": "robotics",
      "phase": 1,
      "order": 4,
      "minutes": 8,
      "difficulty": 3
    },
    "ar": {
      "title": "التحكم المغلق و PID",
      "tagline": "المصحّح الذي يبقي الروبوت على المسار",
      "overview": [
        "افتح ثلاجة بيتك: لا يوجد فيها مهندس يضبط البرودة، بل منظم تافه يقيس الحرارة كل لحظة ويشغّل الضاغط عندما ترتفع عن المطلوب. هذا هو التحكم المغلق: قِس، قارن بالمطلوب، صحّح، وكرّر. الروبوت يفعل الشيء نفسه عشرات المرات في الثانية لكل مفصل وكل عجلة.",
        "الفرق بين «ما أريد» و«ما أقيسه» يسمى الخطأ (Error). المتحكم يأخذ هذا الخطأ ويحسب أمر التصحيح من ثلاث زوايا معًا: التناسب P يعاقب الخطأ الحالي بقوة، التكامل I يراكم خطأ الماضي الصغير الذي لا ينتهي، والاشتقاق D يستشعر سرعة تغير الخطأ ويكبح قبل التجاوز.",
        "القاعدة العملية: زيادة P تجعل الاستجابة أسرع لكنها تهزّ النظام، وزيادة I تلغي الانحراف الدائم لكنها تبطئ الاستقرار، وزيادة D تخمد التذبذب لكنها تضخّم الضجيج. ضبط هذه الثلاثة على ورق هو الرياضيات، وعلى الروبوت هو الفن — ولذلك نحاكيه هنا قبل أن نلمس حديدًا حقيقيًا."
      ],
      "analogy": {
        "title": "السيارة تحت المطر",
        "text": "السائق الحقيقي لا يحدد زاوية المقود مرة واحدة وينام؛ يستمر بتصحيح المسار حسب ما تراه عيناه كل لحظة — عينك هي الحساس، ذراعك هو المتحكم، والمقود هو المشغّل"
      },
      "keyTerms": [
        {
          "term": "Setpoint",
          "ar": "القيمة المطلوبة",
          "definition": "الهدف الذي يريد النظام الوصول إليه والبقاء عنده"
        },
        {
          "term": "Error",
          "ar": "الخطأ",
          "definition": "الفريق اللحظي بين القيمة المطلوبة والقيمة المقيسة"
        },
        {
          "term": "Overshoot",
          "ar": "التجاوز",
          "definition": "أن يعتدي النظام الهدف ثم يعود إليه — علامة على P قوي أو D ضعيف"
        },
        {
          "term": "Steady-state error",
          "ar": "خطأ الحالة المستقرة",
          "definition": "فرق صغير يبقى للأبد إذا لم يصحّحه حد التكامل I"
        },
        {
          "term": "Tuning",
          "ar": "الضبط",
          "definition": "اختيار معاملات P و I و D لكل روبوت حسب كتلته ومحركاته"
        }
      ],
      "realWorld": [
        "مكيف بيتك منظم تشغيل/إيقاف بسيط بحلقة مغلقة؛ خوارزمية PID نفسها تشغّل 95% من حلقات التحكم الصناعية",
        "روبوت ذاتي التوازن يظل منتصبًا بحلقة PID تعمل مئات المرات في الثانية على قراءة الجايروسكوب",
        "ذراع جراحي روبوتي يضبط قوة لمسته بحلقة مغلقة حتى لا يسحق النسيج"
      ]
    },
    "en": {
      "title": "Closed-Loop Control & PID",
      "tagline": "The corrector that keeps a robot on track",
      "overview": [
        "Open your fridge at home: no engineer sits inside tuning the cold. A humble regulator measures temperature every instant and switches the compressor on when it drifts above target. That is closed-loop control: measure, compare, correct, repeat. A robot runs the same loop dozens of times per second for every joint and every wheel.",
        "The gap between what you want and what you measure is the error. The controller turns that error into a correction from three angles at once: Proportional P punishes the current error, Integral I accumulates the small past error that never quite dies, Derivative D senses how fast the error is changing and brakes before overshoot.",
        "The practical rule: more P makes the response faster but shakes the system, more I removes permanent drift but slows settling, more D damps oscillation but amplifies noise. Tuning the three on paper is math; on a real robot it is craft — which is exactly why we simulate it here before touching metal."
      ],
      "analogy": {
        "title": "Driving in the rain",
        "text": "A real driver does not set the steering wheel once and sleep; they keep correcting against what their eyes report every instant — your eyes are the sensor, your arms the controller, the wheel the actuator"
      },
      "keyTerms": [
        {
          "term": "Setpoint",
          "ar": "القيمة المطلوبة",
          "definition": "The target value the system should reach and hold"
        },
        {
          "term": "Error",
          "ar": "الخطأ",
          "definition": "The instantaneous gap between setpoint and measurement"
        },
        {
          "term": "Overshoot",
          "ar": "التجاوز",
          "definition": "When the system passes the target then swings back — a strong P or weak D signature"
        },
        {
          "term": "Steady-state error",
          "ar": "خطأ الحالة المستقرة",
          "definition": "A small residual gap that lasts forever unless the I term corrects it"
        },
        {
          "term": "Tuning",
          "ar": "الضبط",
          "definition": "Choosing P, I and D gains for each robot's mass and motors"
        }
      ],
      "realWorld": [
        "A home AC is an on/off closed loop; the PID algorithm itself runs about 95% of industrial control loops",
        "A self-balancing robot stays upright with a PID loop reading its gyroscope hundreds of times per second",
        "A surgical robot tunes its grip force through a closed loop so it never crushes tissue"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "what",
          "title": "ما الحلقة المغلقة؟",
          "narration": "الهدف يدخل إلى المتحكم، المتحكم يأمر الروبوت، الروبوت يتحرك، الحساس يقيس النتيجة ويعيدها — أربع بطاقات في حلقة واحدة مغلقة.",
          "duration": 12
        },
        {
          "id": "error",
          "title": "الخطأ هو الوقود",
          "narration": "المتحكم لا يرى العالم؛ يرى رقما واحدًا: الفرق بين المطلوب والمقيس. كل قراره مشتق من هذا الرقم.",
          "duration": 10
        },
        {
          "id": "pid",
          "title": "ثلاثة مصححات في وقت واحد",
          "narration": "P يدفع بقوة الخطأ الحالي، I يراكم ذكرى الأخطاء الصغيرة، D يتوقع مصير الخطأ ويكبح مبكرًا — الثلاثة تجتمع في أمر واحد.",
          "duration": 12
        },
        {
          "id": "tuning",
          "title": "لماذا يهتز الروبوت؟",
          "narration": "إذا زاد P وحده تجاوز الروبوت الهدف وارتد حوله مثل سيارة على جليد؛ D هو المكبح الذي يهدّئ الاهتزاز.",
          "duration": 10
        },
        {
          "id": "everywhere",
          "title": "أين تجدها؟",
          "narration": "من ثلاجة بيتك إلى ذراع على المريخ — الحلقة المغلقة هي أكثر خوارزمية تحكم تشغيلًا في التاريخ، وPID قلبها النابض.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "what",
          "title": "What is the closed loop?",
          "narration": "The target enters the controller, the controller commands the robot, the robot moves, the sensor measures and feeds it back — four cards in one closed loop.",
          "duration": 12
        },
        {
          "id": "error",
          "title": "Error is the fuel",
          "narration": "The controller cannot see the world; it sees one number: the gap between wanted and measured. Every decision derives from it.",
          "duration": 10
        },
        {
          "id": "pid",
          "title": "Three correctors at once",
          "narration": "P pushes by the current error, I accumulates the memory of small errors, D predicts where the error is heading and brakes early — the three merge into one command.",
          "duration": 12
        },
        {
          "id": "tuning",
          "title": "Why does the robot shake?",
          "narration": "Too much P alone and the robot overshoots and rings around the target like a car on ice; D is the damper that calms the ringing.",
          "duration": 10
        },
        {
          "id": "everywhere",
          "title": "Where you meet it",
          "narration": "From your fridge to an arm on Mars — the closed loop is history's most-run control algorithm, and PID is its beating heart.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "دورة كاملة تتكرر: قياس، خطأ، تصحيح، حركة — والروبوت يقرّب تدريجيًا من الهدف ويستقر عنده",
      "en": "One full cycle repeating: measure, error, correct, move — the robot converges on the target and settles there"
    }
  };
