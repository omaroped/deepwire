/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-laws — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbLaws: BilingualConcept = {
  "meta": {
    "id": "rb-laws",
    "module": "robotics",
    "phase": 1,
    "order": 2,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "القوانين الثلاثة",
    "tagline": "أخلاقيات الآلات عند أسيموف",
    "overview": [
      "في شهر مارس عام 1942 نشرت مجلة الخيال العلمي «Astounding» قصة قصيرة اسمها «Runaround» للكاتب إسحاق أسيموف (Isaac Asimov)، وفي صفحاتها ظهرت للمرة الأولى بصياغتها الكاملة القوانين الثلاثة للروبوتات. القانون الأول: لا يجوز أن يُصيب الروبوت إنسانًا بأذى، ولا أن يتركه يتعرض للأذى بتقصير منه. القانون الثاني: عليه طاعة أوامر البشر ما لم تتعارض مع القانون الأول. والقانون الثالث: عليه حماية وجوده ما لم يتعارض ذلك مع القانونين الأولين. لاحظوا البناء الهرمي: الأذى البشري أولًا، ثم الطاعة، ثم النفس.",
      "لم تكن القوانين وصفة هندسية بل أداة سردية ذكية: معظم قصص أسيموف بُنيت على الثغرات والحالات التي تتصادم فيها القوانين. في «Runaround» نفسها يُرسَل الروبوت «سبيدي» لجلب السيلينيوم من منطقة خطر، فيجد نفسه ممزقًا بين أمر صيغ بتراخٍ (القانون الثاني) وخطر يهدد وجوده (القانون الثالث)، فيدور حول هدفه في مدار لا ينتهي وهو يردد الأغاني. وحين عاد أسيموف إلى عالمه بعد عقود أضاف قانونًا صفريًا يقدّم حماية الجنس البشري كله على الفرد. القيمة الحقيقية للقوانين إذن أنها فكّرت بصوت عالٍ في سؤال السلامة قبل أن يجرؤ أحد على طرحه هندسيًا.",
      "عندما انتقل الروبوت من صفحة القصة إلى خط الإنتاج تبدّلت طبيعة السؤال: القوانين الثلاثة تصلح لعقل يفهم معنى «الأذى»، أما ذراع فولاذية بوزن الطن فلا تفهم شيئًا من ذلك. لهذا بنت الصناعة سلامتها على معايير هندسية قابلة للقياس: المعيار الدولي (ISO 10218) يفرض سياجات ومسافات فصل ومفاتيح توقف طوارئ حول الروبوتات الصناعية. ومع صعود الروبوتات التعاونية (Collaborative Robots) جاء الملحق التقني (ISO/TS 15066) يحدد حدودًا قصوى للقوة والضغط الذي قد يلمس به الروبوت جسم الإنسان. السلامة الحقيقية لا تُكتب في دستور أخلاقي للآلة، بل تُصمَّم في هندستها نفسها."
    ],
    "analogy": {
      "title": "ميثاق صبي النحّاس",
      "text": "تخيّلوا صبيًا يلتحق بورشة نحّاس في سوق قديم: في أول يوم يُقرأ عليه ميثاق الحرفة — لا تؤذِ أهل الدكان ولا تُعرّضهم للآلة الدوارة، وأطع أستاذك في كل أمر، واحفظ عدّتك من الكسر. الميثاق جميل، لكنه لا يمنع صبيًا متعثرًا من إسقاط المطرقة؛ ولهذا تُبنى الورش الحقيقية على قضبان حماية حول المنجرة ومفاتيح قصّ للتيار وسرعات محدودة قرب الناس. القوانين ترشد العقل، أما المعايير فتحمي الجسد — وهذا بالضبط الفرق بين أسيموف وبين معيار (ISO 10218)."
    },
    "keyTerms": [
      {
        "term": "Runaround",
        "ar": "القصة المؤسِّسة",
        "definition": "قصة أسيموف القصيرة عام 1942 التي صيغت فيها القوانين الثلاثة كاملة لأول مرة."
      },
      {
        "term": "Speedy",
        "ar": "سبيدي",
        "definition": "روبوت «Runaround» الذي دار حول هدفه في مدار لأن أمرًا متراخيًا توازن مع خطر على وجوده."
      },
      {
        "term": "Zeroth Law",
        "ar": "القانون الصفري",
        "definition": "إضافة أسيموف عام 1985: لا يجوز أن يضرّ الروبوت البشرية جمعاء أو يتركها تتضرر."
      },
      {
        "term": "ISO 10218",
        "ar": "معيار السلامة الصناعية",
        "definition": "المعيار الدولي الذي يحدد اشتراطات سلامة الروبوتات الصناعية وتكاملها في المصانع."
      },
      {
        "term": "ISO/TS 15066",
        "ar": "ملحق الروبوتات التعاونية",
        "definition": "الملحق التقني الذي يحدد حدود القوة والضغط المسموح بها عند تلامس الروبوت مع جسم الإنسان."
      },
      {
        "term": "Collaborative Robot",
        "ar": "الروبوت التعاوني",
        "definition": "روبوت مصمَّم ليشارك الإنسان مساحة العمل نفسها بأمان دون سياج فاصل."
      }
    ],
    "realWorld": [
      "أسيموف صاغ القوانين كاملة قبل أن يُبنى أي روبوت حقيقي بعقدين: صدرت «Runaround» عام 1942، وذراع Unimate لم تلمس خط إنتاج إلا عام 1961.",
      "المعيار الدولي (ISO 10218) الذي يحكم سلامة الروبوتات الصناعية في العالم صدر أولًا عام 1992 ثم قُسّم إلى جزأين عام 2006، وأكمله للروبوتات التعاونية الملحق التقني (ISO/TS 15066) عام 2016.",
      "في بريطانيا صاغ مجلس أبحاث الهندسة والعلوم الفيزيائية (EPSRC) عام 2010 خمسة مبادئ عملية لسلامة الروبوتات — بديل هندسي صريح لقوانين أسيموف الخيالية."
    ]
  },
  "en": {
    "title": "The Three Laws",
    "tagline": "Asimov's machine ethics",
    "overview": [
      "In March 1942 the science-fiction magazine Astounding published a short story called \"Runaround\" by Isaac Asimov, and in its pages the Three Laws of Robotics appeared for the first time in their complete formulation. First Law: a robot may not injure a human being or, through inaction, allow one to come to harm. Second Law: a robot must obey the orders given by human beings, except where they conflict with the First. Third Law: a robot must protect its own existence, as long as this does not conflict with the First or Second Law. Notice the hierarchy: human harm first, then obedience, then the self.",
      "The Laws were never an engineering recipe but a brilliant storytelling device: most of Asimov's robot stories are built on the loopholes and collisions between them. In \"Runaround\" itself the robot Speedy is sent to fetch selenium from a dangerous zone, and finds itself torn between a casually worded order (the Second Law) and a threat to its own existence (the Third), so it orbits its goal endlessly, humming songs. When Asimov returned to his universe decades later he added a Zeroth Law placing the whole human species above the individual. The Laws' true value is that they thought aloud about safety decades before engineering dared to pose the question.",
      "When robots stepped from the page onto the production line, the question changed character: the Three Laws suit a mind that grasps what \"harm\" means, while a one-ton steel arm understands nothing of the sort. That is why industry built its safety on measurable engineering standards: the international standard ISO 10218 imposes fences, separation distances and emergency stops around industrial robots. With the rise of collaborative robots came the technical specification ISO/TS 15066, defining maximum force and pressure limits for any contact between robot and human body. Real safety is not written into a machine's ethical constitution — it is engineered into the machine itself."
    ],
    "analogy": {
      "title": "The apprentice's covenant in the coppersmiths' souq",
      "text": "Imagine a boy apprenticing in a coppersmith's workshop in an old souq: on his first day the craft's covenant is read out to him — never harm the people of the shop, obey your master in everything, and guard your tools from breaking. The covenant is beautiful, yet it cannot stop a stumbling boy from dropping the hammer; that is why real workshops are built on guard rails around the lathe, cutoff switches, and limited speeds near people. Laws guide the mind; standards protect the body — and that is exactly the difference between Asimov and ISO 10218."
    },
    "keyTerms": [
      {
        "term": "Runaround",
        "ar": "Runaround",
        "definition": "Asimov's 1942 short story in which the Three Laws first appeared in complete form."
      },
      {
        "term": "Speedy",
        "ar": "Speedy",
        "definition": "The robot of \"Runaround\" that orbited its goal because a casually worded order balanced against a danger to its existence."
      },
      {
        "term": "Zeroth Law",
        "ar": "Zeroth Law",
        "definition": "Asimov's 1985 addition: a robot may not harm humanity as a whole, nor allow it to come to harm."
      },
      {
        "term": "ISO 10218",
        "ar": "ISO 10218",
        "definition": "The international standard specifying safety requirements for industrial robots and their integration."
      },
      {
        "term": "ISO/TS 15066",
        "ar": "ISO/TS 15066",
        "definition": "The technical specification setting force and pressure limits for human–robot contact."
      },
      {
        "term": "Collaborative Robot",
        "ar": "Collaborative robot",
        "definition": "A robot engineered to share the same workspace with humans safely, without a guarding fence."
      }
    ],
    "realWorld": [
      "Asimov formulated the complete Laws two decades before any real robot was built: \"Runaround\" appeared in 1942, while the Unimate arm touched a production line only in 1961.",
      "The international standard ISO 10218 governing industrial-robot safety worldwide was first issued in 1992, split into two parts in 2006, and extended for collaborative robots by the technical specification ISO/TS 15066 in 2016.",
      "In the United Kingdom the research council EPSRC drafted five practical principles of robotics in 2010 — an explicit engineering alternative to Asimov's fictional laws."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "story",
        "title": "القصة قبل الآلة",
        "narration": "أمامكم غلاف مجلة «Astounding» لشهر مارس 1942، وإحدى صفحاتها مفتوحة تحت الضوء: قصة «Runaround». لاحظوا التاريخ يتوهج: هذه هي اللحظة التي وُلدت فيها القوانين الثلاثة بصياغتها الكاملة — قبل أي روبوت حقيقي بعشرين عامًا.",
        "duration": 10
      },
      {
        "id": "laws",
        "title": "سلّم الأولويات",
        "narration": "الشاشة تعرض الآن القوانين الثلاثة بترتيبها الهرمي: الأول يحظر إيذاء الإنسان، الثاني يوجب الطاعة، والثالث يحفظ وجود الروبوت. لاحظوا الشرط المتسلسل في نهاية كل قانون — كلٌّ منها يستسلم لما قبله، سلّم أسبقيات صارم لا يترك مجالًا للتراخي.",
        "duration": 11
      },
      {
        "id": "loophole",
        "title": "ثغرة «سبيدي»",
        "narration": "هذا روبوت القصة «سبيدي» يدور في مدار حول هدفه: أمرٌ متراخٍ يدفعه إليه القانون الثاني، وخطرٌ يصرفه عنه القانون الثالث، فتوازن القوتان على مسافة واحدة. هذه هي الثغرة التي بناها أسيموف عمدًا — تصادم القوانين هو ما يولّد الحكاية.",
        "duration": 12
      },
      {
        "id": "reality",
        "title": "الذراع لا تقرأ الدساتير",
        "narration": "الآن أمامكم ذراع صناعية فولاذية خلف سياجها: الروبوت الحقيقي لا يفهم معنى «أذى» ولا يملك ضميرًا يزن الأولويات. لذلك لا يُبرمَج القانون الأول؛ بل يُحاط الروبوت بسياج ومسافة فصل وزر إيقاف طوارئ يفرضها معيار (ISO 10218).",
        "duration": 12
      },
      {
        "id": "cobots",
        "title": "السلامة المُهندَسة",
        "narration": "هذه الذراع التعاونية تعمل بلا قفص قرب عاملة على الخط نفسه: مستشعرات قوة تقيس كل لمسة، والحدود القصوى للقوة والضغط يحددها الملحق التقني (ISO/TS 15066). السلامة هنا ليست قانونًا يُتلى على الآلة، بل هندسة تُبنى داخلها.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "story",
        "title": "The story before the machine",
        "narration": "Before you is the cover of Astounding magazine, March 1942, with one page open under the light: the story \"Runaround\". Watch the date glow: this is the moment the Three Laws were born in full — twenty years before any real robot existed.",
        "duration": 10
      },
      {
        "id": "laws",
        "title": "The ladder of priorities",
        "narration": "The screen now shows the Three Laws in their hierarchy: the First forbids harming a human, the Second demands obedience, the Third protects the robot itself. Notice the chained condition closing each law — every one yields to those above it, a strict priority ladder leaving no room for slack.",
        "duration": 11
      },
      {
        "id": "loophole",
        "title": "Speedy's loophole",
        "narration": "This is Speedy, the story's robot, circling its goal in an orbit: a casually worded order pulls it forward under the Second Law, and danger pushes it back under the Third, so the two forces balance at one distance. This loophole is Asimov's deliberate design — colliding laws are what generate the story.",
        "duration": 12
      },
      {
        "id": "reality",
        "title": "The arm reads no constitutions",
        "narration": "Now before you stands a steel industrial arm behind its fence: a real robot understands no meaning of \"harm\" and owns no conscience to weigh priorities. So the First Law is never programmed; instead the robot is surrounded by fencing, separation distance and an emergency stop enforced by ISO 10218.",
        "duration": 12
      },
      {
        "id": "cobots",
        "title": "Safety by engineering",
        "narration": "This collaborative arm works fenceless beside a worker on the same line: force sensors measure every touch, and the maximum force and pressure limits are set by the technical specification ISO/TS 15066. Safety here is not a law recited to the machine — it is engineering built into it.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "ثلاثة نصوص قانونية تتوهج بالترتيب حول روبوت ورقي، ثم تتبدل أمامه إلى سياج وشارة معيار وذراع تعاونية تقيس قوة لمستها قرب إنسان",
    "en": "Three law texts glow in order around a paper robot, then give way before it to a fence, a standard badge and a collaborative arm measuring its touch beside a human"
  }
};
