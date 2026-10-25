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
          "narration": "خط الهدف ثابت على المخطط، والعربة تنطلق نحوه: الحساس يقيس الموضع كل نبضة زمن ثابتة dt ويرد الفرق إلى المتحكم، والمتحكم يأمر المحرك — حلقة مغلقة تدور عشرات المرات في الثانية.",
          "duration": 12
        },
        {
          "id": "error",
          "title": "الخطأ هو الوقود",
          "narration": "المتحكم لا يرى العالم؛ يرى منحنى واحدًا: الفرق بين الخط والواقع. حين يقفز الخطأ يشتعل أمر التصحيح، وحين يموت الخطأ يهدأ كل شيء — بلا خطأ لا وقود ولا حركة.",
          "duration": 10
        },
        {
          "id": "pid",
          "title": "ثلاثة مصححات في وقت واحد",
          "narration": "ثلاثة آثار متراكبة فوق المخطط تشرح الزمن: P قفزة تلاحق الخطأ الآن، وI منحدر يراكم ماضي الخطأ ما دام حيًّا، وD ومضة تستشعر سرعة تغيّره فتتوقع مصيره وتكبح قبل التجاوز — الثلاثة تجتمع في أمر واحد.",
          "duration": 12
        },
        {
          "id": "tuning",
          "title": "سباق الشريط: P وحده أم PID؟",
          "narration": "سباق الشريط: بـ P وحده تقف العربة تحت الخط بخطأ باقٍ يقارب ~33% من الهدف — عطب Kp/(Kp+k) على نبتة الدرس. أضِف I فيمحوه لكنها تعتدي الهدف نحو ~24% ثم تستقر. أضِف D فينقص زمن الاستقرار إلى نحو النصف ويهدأ المنحنى — أرقام مقروءة من محاكاة الدرس، الشكل أولًا.",
          "duration": 12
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
          "narration": "The setpoint is a fixed line on the plot and the cart launches toward it: the sensor measures position at every fixed dt tick and feeds the gap back, and the controller commands the motor — a closed loop running dozens of times per second.",
          "duration": 12
        },
        {
          "id": "error",
          "title": "Error is the fuel",
          "narration": "The controller cannot see the world; it sees one curve: the gap between the line and reality. When the error spikes the correction ignites, and when the error dies everything calms — no error, no fuel, no motion.",
          "duration": 10
        },
        {
          "id": "pid",
          "title": "Three correctors at once",
          "narration": "Three stacked traces tell the time story: P a spike chasing the error now, I a ramp accumulating the error's past as long as it lives, D a blip sensing how fast it changes — anticipating its fate and braking before overshoot — the three merge into one command.",
          "duration": 12
        },
        {
          "id": "tuning",
          "title": "The strip-chart race: P alone vs PID?",
          "narration": "The strip-chart race: with P alone the cart stalls below the line with a leftover gap near ~33% of the target — the Kp/(Kp+k) stall of this plant. Add I and the gap dies, but the cart overshoots ~24% before it settles. Add D and the settling time halves and the curve lies calm — numbers read off this lesson's sim, shape first.",
          "duration": 12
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
      "ar": "العربة تُطلق مرة واحدة في الدورة نحو خط الهدف: قفزة P تقتصد المسافة، منحدر I يمحو بقايا الخطأ، ومضة D تكبح التجاوز — المنحنى يلتقي الخط ويستقر مسطّحًا، ثم تُمسح الشريحة ويعود الانطلاق",
      "en": "One settle per cycle: the cart launches once toward the setpoint line — P's spike eats the distance, I's ramp wipes the leftover error, D's blip brakes the overshoot — the curve meets the line and lies flat, then the strip clears and the launch returns"
    },
    "motionIdeas": [
      {
        "id": "pid-settle",
        "ar": "العربة تسير على سلسلة الزمن نحو العلم مع كشف الأثر وتوالُف شرائح P/I/D",
        "en": "the cart rides the time cursor toward the flag while the trace reveals and the P/I/D bands act",
        "steps": []
      }
    ]
  };
