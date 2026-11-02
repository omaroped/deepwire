/* ============================================================
   CONTENT-RBT-B — Quiz banks for robotics concepts batch B
   (rb-localization, rb-cognition, rb-middleware, rb-distributed,
   rb-transparency, rb-scaling, rb-architectures).
   5 questions each: 3 mcq + 1 ordering + 1 matching, bilingual,
   teaching explanations. FL29 GAP-1 r2 (Director 22:30 + 23:19): the
   rb-localization mcq q1/q2 were labelled «اقرأ الصورة»/"Read the
   picture", but the quiz component has NO image slot (schema
   BaseQuestion carries prompt/explanation only) — the label promised
   pixels the page does not render, so the label is DROPPED and the
   questions stay honest step-state recall (not counted toward the
   §8 picture-question requirement; a msgs/ line asks the quiz owner
   for the slot). One digit style per locale: AR renders
   Arabic-Indic everywhere in these questions, EN Western.
   ============================================================ */

import type { QuizQuestion } from "@/lib/quiz/types";

export const ROBOTICS_B_QUIZZES: Record<string, QuizQuestion[]> = {
  /* ---------------- rb-localization ---------------- */
  "rb-localization": [
    {
      /* q1 — step-3 recall (FL29 GAP-1 r2: the «اقرأ الصورة» label is
         dropped — the quiz component has no image slot, so the label
         promised pixels the page does not render; Director 22:30/23:19).
         Pinned to the s3 state in docs/evidence/D/FL29/guided/
         rb-localization-s3-{ar,en}-1440.png — dashed range rays leave
         the robot toward the numbered beacons, most ticks faded, a few
         glow heavy. AR carries Arabic-Indic digits only (one digit
         style per locale, R6). */
      id: "rb-localization-q1",
      conceptId: "rb-localization",
      type: "mcq",
      prompt: {
        ar: "في الخطوة ٣ (الرصد): شعاعات متقطعة تمدّها يد الروبوت نحو المعلّمات المرقّمة، ومعظم الجسيمات خافتة وعدد قليل منها ثقيل ومضيء. لماذا خفت معظمها وثقل ذلك القليل؟",
        en: "In step 3 (sensing): dashed rays reach from the robot toward the numbered landmarks, most particles have faded and a few stand heavy and glowing. Why did most fade while that few grew heavy?",
      },
      options: {
        ar: [
          "لأن مسافاتها المتوقعة إلى المعلمات الأربع تطابق ما قاسه الروبوت فعلًا",
          "لأنها جسيمات قديمة تنتهي صلاحيتها كلما طال الزمن",
          "لأنها الأقرب إلى المعلم ١ وحده، فرفع الحلّال وزنها",
          "لأن الحلّال يخفيها عمدًا لتوفير قوة الحساب",
        ],
        en: [
          "Their predicted distances to the four landmarks match what the robot actually measured",
          "They are old particles whose validity expires as time passes",
          "They are the closest to landmark 1 alone, so the solver raised their weight",
          "The solver hides them on purpose to save compute",
        ],
      },
      wrongWhy: {
        ar: [
          "",
          "الزمن لا يمنح صلاحية: الوزن يُكتسب بمطابقة المسافات المتوقعة لما قاسه الروبوت، لا بمرور الوقت.",
          "معلم واحد لا يكفي: يثقل الجسيم فقط حين تطابق مسافاته المتوقعة القياسات إلى المعلمات الأربع جميعًا.",
          "الحلّال لا يخفي شيئًا لتوفير الحساب: إنه يخفف فقط الجسيمات التي خالفت القياس في مسافاتها المتوقعة.",
        ],
        en: [
          "",
          "Age plays no role: weight is earned by matching the predicted distances to what the robot measured, not by staying valid over time.",
          "One landmark is not enough: a particle grows heavy only when its predicted ranges agree with all four measured distances.",
          "Nothing is hidden to save compute: the solver only lightens particles whose predictions contradict the measurement.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الوزن ثمنُ المطابقة: الجسيم الذي تنبأ بمسافات قريبة من ٢٫٩٥ و٥٫٢٦ و٥٫٤٤ و٣٫٥٥ أمتار إلى المعلمات الأربع يثقل، وما خالفها يخفت. لا صلاحية بالزمن، ولا وزن لقرب معلم واحد، ولا اقتصاد حساب في القرار.",
        en: "Weight is the price of agreement: a particle predicting ranges near 2.95, 5.26, 5.44 and 3.55 metres to the four landmarks grows heavy; a contradiction fades. Not expiry by time, not closeness to one landmark, not compute thrift.",
      },
    },
    {
      /* q2 — step-4 recall (FL29 GAP-1 r2: label dropped, same reason as
         q1). Pinned to the s4 state in docs/evidence/D/FL29/guided/
         rb-localization-s4-en-1440.png — empty room, dense cluster under
         the dashed violet BeliefEllipse at the robot, chip "error 12 cm ·
         60% within 28 cm" / «الخطأ ١٢ سم · ٦٠٪ ضمن ٢٨ سم». Typos fixed
         (تحتقطه → تحتضنه، المنشرة → المنتشرة), stem digits Arabic-Indic
         (٤ / ٢) matching the chip's ١٢/٦٠/٢٨ — one digit style per locale. */
      id: "rb-localization-q2",
      conceptId: "rb-localization",
      type: "mcq",
      prompt: {
        ar: "في الخطوة ٤ (إعادة الاشتقاق): معظم الغرفة خاوية، وحول الروبوت عنقود كثيف تحتضنه هالة بيضاوية بنفسجية متقطعة، وتحته شارة «الخطأ ١٢ سم · ٦٠٪ ضمن ٢٨ سم». ماذا حدث بين هذه الحالة وحالة الخطوة ٢ المنتشرة؟",
        en: "In step 4 (resampling): most of the room is empty, a dense cluster hugs the robot under a dashed violet ellipse, and the chip reads «error 12 cm · 60% within 28 cm». What happened between this state and the spread one of step 2?",
      },
      options: {
        ar: [
          "يحذفها وينسخ مكانها نسخًا من الجسيمات الثقيلة فتتقلص السحابة حول الأرجح",
          "يرفع وزنها تدريجيًا حتى تستعيد منافستها في الدورة التالية",
          "يوزّعها من جديد على مواضع عشوائية في كل أنحاء الغرفة",
          "يحتفظ بها احتياطًا وتُستأنف عند الرصد التالي",
        ],
        en: [
          "It deletes them and copies heavy particles in their place, contracting the cloud onto the likeliest",
          "It raises their weight gradually until they compete again next cycle",
          "It re-scatters them to random positions across the whole room",
          "It archives them for the next sensing round",
        ],
      },
      wrongWhy: {
        ar: [
          "",
          "إعادة الاشتقاق لا تعيد تأهيل الأوزان: الجسيم الخافت يُحذف ولا يُرفع وزنه لينافس في الدورة التالية.",
          "عمل الخطف هو من يعيد الانتشار العشوائي، أما إعادة الاشتقاق فتحذف وتنسخ حول الأرجح فحسب.",
          "لا أرشيف: الجسيم الخافت انتهى دوره ومعرفته كلها جاءت من الرصد، فلا يُستأنف شيء عند الرصد التالي.",
        ],
        en: [
          "",
          "Resampling never rehabilitates weights: faint particles are removed, not retrained to compete again next cycle.",
          "Random re-spread is the kidnap's job; resampling only deletes and copies, crowding the cloud around the likeliest.",
          "No archive exists: the faint particle has finished its role and all its knowledge came from sensing, so nothing resumes at the next sensing round.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "من حالة الانتشار إلى حالة التقارب: الرصد وزن الجسيمات بمطابقة مسافات المعلمات، ثم إعادة الاشتقاق حذفت الخافت ونسخت الثقيل — يبقى العدد ٢٠٠ لكن النسخ تتكدس حول الأرجح تحت القطع الناقص. لا إعادة انتشار عشوائي — ذلك عمل الخطف.",
        en: "Sensing weighted the particles by matching landmark ranges; resampling dropped the faint and copied the heavy — the count stays 200 but copies crowd the likeliest under the ellipse. Random re-spread is the kidnap's job, not resampling's.",
      },
    },
    {
      id: "rb-localization-q3",
      conceptId: "rb-localization",
      type: "mcq",
      prompt: {
        ar: "ما دور كلٍّ من قياس المسافة (Odometry) والرصد في دورة ترشيح الجسيمات؟",
        en: "What role do odometry and sensing each play in the particle-filter cycle?",
      },
      options: {
        ar: [
          "العدّ يحرّك كل جسيم بالحركة نفسها مع ضجيج فتتبعثر السحابة، والرصد يوزنها بمطابقة المسافات المقيسة",
          "العدّ يصحّح الانحراف والرصد يحرّك الجسيمات — كلٌّ بعكس دوره الحقيقي",
          "كلاهما يوزن الجسيمات بالطريقة نفسها، فلا فرق جوهري بينهما",
          "الرصد يعوّض العدّ كليًا، فتغني مسافات المعلمات عن عدّ العجلات",
        ],
        en: [
          "Odometry moves every particle by the same motion plus noise, scattering the cloud; sensing weights them against the measured ranges",
          "Odometry corrects the drift and sensing moves the particles — each playing the other's role",
          "Both weight the particles the same way, so there is no real difference",
          "Sensing fully replaces odometry: landmark ranges make wheel counting unnecessary",
        ],
      },
      wrongWhy: {
        ar: [
          "",
          "العدّ لا يصحّح شيئًا — إنه يتنبأ بمواضع الجسيمات وينشرها فقط، أما الوزن فعمل الرصد وحده.",
          "الرصد وحده يزن الجسيمات، والعدّ يتنبأ بمواضعها وينشرها فحسب — فالفرق بينهما جوهري.",
          "لا يعوّض أحدهما الآخر: بلا حركة لا فرضيات جديدة تُختبر، فمسافات المعلمات لا تغني عن تحريك الجسيمات.",
        ],
        en: [
          "",
          "Odometry never corrects anything — it only predicts and spreads the particles; weighing is sensing's job alone.",
          "Only sensing weighs the particles; odometry merely predicts and spreads them — the difference between the two is fundamental.",
          "Neither replaces the other: without motion there are no new hypotheses to test, whatever the landmark ranges offer.",
        ],
      },
      correctIndex: 0,
      explanation: {
        ar: "الحركة تنبئ أين تذهب الجسيمات وتنشرها — وبعدها صار الخطأ ١٫٥ متر — والرصد يزنها بالمسافات فيهبط إلى ٠٫١٢ متر. ولا يعوّض أحدهما الآخر: بلا حركة لا فرضيات جديدة تُختبر، وبلا رصد لا يصحّح شيء مهما دقّ العدّ.",
        en: "Motion predicts where particles go and spreads them — error 1.5 metres after it; sensing weighs them by the ranges and the error falls to 0.12 metres. Neither replaces the other: no motion, no new hypotheses; no sensing, no correction.",
      },
    },
    {
      id: "rb-localization-q4",
      conceptId: "rb-localization",
      type: "ordering",
      prompt: {
        ar: "رتّبوا دورة ترشيح الجسيمات من أولها إلى آخرها:",
        en: "Order the particle-filter cycle from first to last:",
      },
      items: {
        ar: [
          "تحريك الجسيمات بحركة الروبوت فتتبعثر السحابة",
          "الرصد والوزن: مطابقة المسافات المقيسة بتنبؤات الجسيمات",
          "إعادة الاشتقاق: نسخ الثقيل وحذف الخفيف",
          "التقارب: انكماش السحابة حول الموضع الأرجح",
        ],
        en: [
          "Move the particles with the robot's motion so the cloud scatters",
          "Sense and weigh: match the measured ranges to the particles' predictions",
          "Resample: copy the heavy, drop the light",
          "Converge: the cloud contracts onto the likeliest pose",
        ],
      },
      explanation: {
        ar: "الدورة: حركة فتبعثر، رصد فوزن، اشتقاق فتتقلص، ثم تقارب — وتُعاد مع كل خطوة، وفي الحلقة يُخطف الروبوت كل دورة رابعة فتبدأ من جديد.",
        en: "The cycle: motion scatters, sensing weighs, resampling contracts, then convergence — repeated with every step; in the loop the robot is kidnapped every fourth cycle and it starts over.",
      },
    },
    {
      id: "rb-localization-q5",
      conceptId: "rb-localization",
      type: "matching",
      prompt: {
        ar: "طابقوا كل مصطلح بدوره في التموضع بترشيح الجسيمات:",
        en: "Match each term to its role in particle-filter localization:",
      },
      pairs: {
        ar: [
          { term: "قياس المسافة (Odometry)", def: "عدّ دورات العجلات لتحريك التقدير خطوة بخطوة — يقيس ولا يصحّح" },
          { term: "المعلم (Landmark)", def: "ميزة ثابتة معروفة تُقاس مسافاتها فتصحّح الاعتقاد" },
          { term: "إعادة الاشتقاق (Resampling)", def: "نسخ الجسيمات الثقيلة وحذف الخاففة فتتقلص السحابة" },
          { term: "حزمة (AMCL)", def: "التموضع التكيفي بأسلوب مونتي كارلو داخل (nav2) بنظام (ROS 2)" },
        ],
        en: [
          { term: "Odometry", def: "Counting wheel rotations to advance the estimate step by step — it measures, it never corrects" },
          { term: "Landmark", def: "A fixed known feature whose measured ranges correct the belief" },
          { term: "Resampling", def: "Copying heavy particles and dropping faint ones so the cloud contracts" },
          { term: "AMCL", def: "The adaptive Monte Carlo localization package in nav2, ROS 2" },
        ],
      },
      explanation: {
        ar: "الخلط الشائع: العدّ يحرّك التقدير ولا يصحّحه — التصحيح من مسافات المعلم؛ إعادة الاشتقاق تنسخ ما رجّحه الرصد ولا تصنع معلومة؛ و(AMCL) ليست خوارزمية جديدة بل الحزمة التي تشغّل الترشيح نفسه داخل (ROS 2).",
        en: "The confusions: odometry advances the estimate and never corrects it — correction comes from landmark ranges; resampling copies what sensing favoured, no new information; AMCL is the package running this very filter in ROS 2.",
      },
    },
  ],
};
