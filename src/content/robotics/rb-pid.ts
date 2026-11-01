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
          "title": "الحلقة المغلقة ومفهوم التغذية الراجعة",
          "narration": "الفكرة: تُقارن حلقة التحكم المغلقة بين القيمة الفعلية المقاسة والهدف المطلوب باستمرار، لتوليد أمر تصحيحي فوري يحافظ على ثبات النظام. على المسرح الحلقة بأربع محطات: الهدف ثم المتحكم فالروبوت فالحساس، والقياس يعود عبر الحافة الرابعة ليغلق الدائرة. مثال بالأرقام: يقيس المستشعر موضع العربة كل نبضة زمنية قدرها 0.05 ثانية، ويحسب الفرق عن خط الهدف الثابت عند 1.0 م لإرسال قوة دفع متجددة 20 مرة كل ثانية. خطأ شائع: ظنّ أن الحلقة تُقاس بمكوّناتها لا بدورتها — أمرٌ يخرج وقياسٌ يعود: ما لا يعود قياسه ليس حلقة مغلقة. في الواقع: تعمل وحدات التحكم المدمجة مثل STM32 أو Arduino بترددات تصل إلى مئات المرات في الثانية لتصحيح مواضع محركات السيرفو عبر المقاطعات الزمنية (Timer Interrupts).",
          "duration": 12
        },
        {
          "id": "error",
          "title": "الخطأ اللحظي كوقود للتحكم",
          "narration": "الفكرة: يعيش المتحكم على فارق الخطأ اللحظي e = r − y؛ فعندما يبتعد النظام عن الهدف يشتعل أمر التصحيح، وحين يتطابق معه يهدأ الجهد تمامًا. على المسرح الخطأ هو البطل: عند الذروة يشعل أمر التصحيح، ومع الاقتراب من خط الهدف يهدأ الجهد أمامكم. مثال بالأرقام: تنطلق العربة من موضع الصفر فيكون الخطأ في ذروته بقيمة 1.0 م، فيولد المتحكم أقصى قوة دفع أولية، ثم يتناقص الخطأ تدريجيًا كلما اقتربت العربة من هدف 1.0 م. خطأ شائع: افتراض أن المتحكم يحتاج لمعرفة طبيعة العالم الخارجي؛ فالمتحكم لا يرى سوى رقم الخطأ اللحظي ولا يعلم المسافة المطلقة. في الواقع: في روبوتات ROS 2 يُحسب الخطأ بمقارنة موضوع الهدف من nav2_msgs مع قراءات الملاحة اللحظية في مصفوفة /odom.",
          "duration": 14
        },
        {
          "id": "pid",
          "title": "تكامل التناسب والتكامل والاشتقاق معًا",
          "narration": "الفكرة: يجمع متحكم PID ثلاثة مصححات معًا: التناسب P لمعاقبة الخطأ الحاضر، والتكامل I لمحو خطأ الماضي المتراكم، والاشتقاق D لكبح سرعة التغير ومنع التجاوز. على المسرح المصححات الثلاثة تسهم في الأمر الواحد: التناسب فورًا، والتكامل يراكم، والاشتقاق يكبح. مثال بالأرقام: تتحد الحدود الثلاثة في أمر التحكم u = P + I + D؛ فعند بدء الحركة يسهم التناسب بـ 2.0 ويراكم التكامل تدريجيًا ليصل ذروته، بينما يتدخل الاشتقاق بقيمة سالبة تصل −0.99 لكبح السرعة. خطأ شائع: الاعتقاد بأن زيادة المعامل P وحدها كافية؛ فرفع P المفرط يؤدي لتذبذبات حادة واهتزازات قد تلحق ضررًا بالمفاصل الميكانيكية. في الواقع: توفر حزم التحكم مثل ros2_control مكتبات pid_controller جاهزة تقود المحركات بقيم Kp وKi وKd محسوبة رياضيًا.",
          "duration": 14
        },
        {
          "id": "tuning",
          "title": "سباق الضبط بين P وPID",
          "narration": "الفكرة: يوازن ضبط المعاملات بين سرعة الاستجابة واستقرارها؛ حيث يخلف التناسب وحده خطأً مستقرًا، ويولد التكامل تجاوُزًا، بينما يضمن الاشتقاق استقرارًا هادئًا. على المسرح ثلاث محاولات تتعاقب على المنحنى نفسه: التناسبي بخطئه المستقر، والمكاملي وحده بتجاوزه، والكامل PID باستقراره الهادئ. مثال بالأرقام: بمتحكم P وحده (Kp=2) تستقر العربة عند 0.67 م بخطأ مستقر 33%، وبإضافة I (Ki=0.8) يزول الخطأ لكن مع تجاوز 24% وزمن استقرار 15.25 ث، بينما يحقق PID (Kd=1.5) استقرارًا سريعًا في 7.3 ثوانٍ بلا أي تجاوز (0%). خطأ شائع: افتراض أن إضافة الحد التكاملي I يحل المشكلة دون ثمن؛ فالتكامل يراكم طاقة زائدة (Integrator Windup) تسبب قفزة وتجاوزًا للهدف ما لم يكبحها الاشتقاق. في الواقع: يعتمد مهندسو التحكم الصناعي خوارزميات الضبط الشهيرة مثل Ziegler-Nichols لتحديد قيم المعاملات المثالية للروبوتات.",
          "duration": 14
        },
        {
          "id": "everywhere",
          "title": "تطبيقات التحكم المغلق في الواقع",
          "narration": "الفكرة: تُعد حلقة التحكم المغلقة ومتحكمات PID العمود الفقري للأتمتة الصناعية وهندسة الروبوتات من ثلاجات المنازل إلى روبوتات الفضاء. على المسرح العربة تستقر داخل نطاق السماحية حول خط الهدف والدورة تواصل نبضها كل 0.05 ثانية. مثال بالأرقام: تنفذ الروبوتات حلقة التحكم كل 0.05 ثانية لتستقر العربة عند هدف 1.0 م بنطاق سماحية دقيق ±2%، محققة موثوقية تشغيل تفوق 95% في خطوط التصنيع المؤتمتة. خطأ شائع: ظنّ أن الضبط ينتهي عند التشغيل الأول — المعاملات تُعاد معايرتها كلما تغيّر الحمل أو الاحتكاك، فالضبط عهد لا خطوة. في الواقع: تعتمد منصات الطائرات المسيرة مثل PX4 وArduPilot حلقات PID متداخلة (Cascaded PID) للتحكم بمعدل الدوران وزاوية الميل والارتفاع في نفس اللحظة. سؤال سريع: لماذا يفشل متحكم التناسب (P-only) في إيصال العربة إلى هدف 1.0 م تمامًا؟ أ) لأن قوة النابض المقاوم k=1 تتعادل مع قوة الدفع فيتوقف المحرك عند خطأ متبقٍ ب) لأن الحساس يتوقف عن القراءة ج) لأن زمن المحاكاة ينتهي مبكرًا. الجواب: أ.",
          "duration": 15
        }
      ],
      "en": [
        {
          "id": "what",
          "title": "Closed loops and feedback control",
          "narration": "The idea: A closed feedback loop continuously compares actual system measurements against a target setpoint, generating immediate corrective commands to maintain stability. On stage the loop has four stations — target, controller, robot, sensor — and the measurement returns along the fourth edge to close the circle. Worked example: The position sensor samples the cart every fixed dt tick of 0.05 s, measuring the gap to the 1.0 m setpoint flag and updating actuator thrust 20 times per second. Common mistake: judging the loop by its parts instead of its round trip — a command goes out and a measurement comes back; whatever never reports back is not a closed loop. In real life: Embedded microcontrollers like STM32 or Arduino run timer interrupt routines at hundreds of hertz to correct servo positions in real time.",
          "duration": 12
        },
        {
          "id": "error",
          "title": "Instantaneous error as control fuel",
          "narration": "The idea: The controller feeds entirely on the instantaneous error gap e = r − y; when far from the setpoint correction peaks, and when on target force subsides. On stage the error is the protagonist: at its peak it ignites the correction, and as the cart nears the target line the effort calms in front of you. Worked example: Launching from position 0.0 m produces a peak initial error of 1.0 m driving maximum initial thrust, which progressively decays as the cart nears the 1.0 m flag. Common mistake: Assuming a feedback controller models the wider environment; it only observes the scalar error signal e(t) without knowing absolute coordinates. In real life: ROS 2 robots compute tracking error by subtracting /odom state feedback from geometry_msgs/PoseStamped targets issued by the Nav2 planner.",
          "duration": 14
        },
        {
          "id": "pid",
          "title": "Unifying proportional, integral, derivative terms",
          "narration": "The idea: A PID controller synthesizes three corrective terms: proportional P penalizing present error, integral I eliminating accumulated past error, and derivative D braking against future overshoot. On stage the three correctors contribute to one command: proportional acts at once, integral accumulates, derivative brakes. Worked example: The terms combine in the control law u = P + I + D; at launch P contributes 2.0, I ramps up past error, while D intervenes with negative braking up to −0.99 to prevent overshoot. Common mistake: Believing higher proportional gain P alone solves all errors; excessive P induces violent ringing oscillations that damage mechanical linkages. In real life: Robotic middleware like ros2_control ships tuned pid_controller plugins computing motor torques from configured Kp, Ki, and Kd parameters.",
          "duration": 14
        },
        {
          "id": "tuning",
          "title": "Tuning race from P to PID",
          "narration": "The idea: Gain tuning balances agility against settling stability: P alone leaves steady-state droop, I removes offset but adds overshoot, and D restores calm damping. On stage three attempts succeed one another on the same curve: P with its steady error, PI with its overshoot, PID with its calm settling. Worked example: With P-only (Kp=2) the cart stalls at 0.67 m with 33% steady-state error; adding I (Ki=0.8) eliminates droop but causes 24% overshoot settling in 15.25 s, whereas full PID (Kd=1.5) halts in 7.3 s with 0% overshoot. Common mistake: Assuming the integral term I solves steady-state error without side effects; I induces integrator windup causing overshoot unless damped by D. In real life: Automation engineers use standardized tuning heuristics like Ziegler-Nichols or Cohen-Coon to discover balanced PID gains for physical plants.",
          "duration": 14
        },
        {
          "id": "everywhere",
          "title": "Everyday applications of closed loops",
          "narration": "The idea: Closed-loop PID control forms the indispensable backbone of industrial automation and robotics, spanning home refrigeration up to interplanetary exploration rovers. On stage the cart settles inside the tolerance band around the setpoint line while the loop keeps its 0.05-second pulse. Worked example: Executing the control cycle every 0.05 s settles the cart on the 1.0 m setpoint within a tight ±2% tolerance band, reflecting the control engine driving over 95% of industrial automation. Common mistake: thinking tuning ends after the first run — gains are re-tuned whenever the load or friction changes; tuning is a tenure, not a step. In real life: Industrial servo drives and robot-arm joint controllers run cascaded PID loops at 400 Hz to concurrently govern motor current, joint velocity, and joint angle. Quick check: Why does a P-only controller fail to bring the spring-loaded cart to the 1.0 m setpoint? a) Opposing spring force k=1 balances proportional thrust causing the cart to stall with residual error b) The sensor ceases measurements c) The simulation clock expires prematurely. Answer: a.",
          "duration": 15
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
