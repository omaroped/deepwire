/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-libraries — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyLibraries: BilingualConcept = {
  "meta": {
    "id": "py-libraries",
    "module": "python",
    "phase": 4,
    "order": 5,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "المكتبات",
    "tagline": "الوقوف على أكتاف الآخرين",
    "overview": [
      "لماذا تُكتب البرامج في بايثون بأسطر قليلة حيث تحتاج لغات أخرى إلى مئات؟ لأنكم نادرًا ما تبدؤون من الصفر: المكتبة (Library) شيفرة كتبها آخرون واختبرها ملايين المستخدمين وغلّفوها في واجهة نظيفة تُستدعى بـ import بعد التنزيل. ومع اللغة نفسها تُسلَّم «البطاريات مرفقة»: مكتبة قياسية تنزل مع بايثون دون سؤال — datetime للتواريخ والوقت، و json لتحويل البيانات، و random للعشوائية.",
      "أما خارج المكتبة القياسية فيفتح لكم pip الأبواب: أداة سطر الأوامر التي تنزّل الحزم من المستودع العالمي PyPI حيث تنتظر مئات آلاف المكتبات الجاهزة، فتكتبون pip install requests فتنزل الحزمة بتبعياتها كلها ويصبح import requests في متناول شيفرتكم. ومع تعدد المشاريع تظهر البيئات الافتراضية (Virtual Environments): عزل لكل مشروع بحزمه وإصداراته الخاصة حتى لا يتصادم مشروع قديم مع جديد. ويحفظ ملف requirements قائمة حزم المشروع ليستطيع زميلكم إعادة بناء البيئة نفسها بأمر واحد.",
      "على هذه المنظومة يقف مجتمع بايثون كله: requests تجعل جلب صفحة ويب سطرًا واحدًا، و numpy تُجري حسابات ملايين الأرقام بسرعة تقارب اللغات المصرَّفة، و pandas تحوّل جداول البيانات إلى مادة مطياعة للتحليل. المكتبات هي سرّ هيمنة بايثون على الذكاء الاصطناعي وعلوم البيانات: الباحث لا يعيد ابتكار ضرب المصفوفات، بل يقف على أكتاف numpy ويبني فوقها. وحين تختارون مكتبة انظروا إلى وثائقها وحداثة إصداراتها وحجم مجتمعها — فهذه علامات مكتبة تُصان وتحيا."
    ],
    "analogy": {
      "title": "بيت الحكمة في بغداد",
      "text": "لم يبدأ علماء بغداد من الصفر: في بيت الحكمة تُترجم كتب الهند واليونان وفارس ثم يُبنى فوقها — أخذ الخوارزمي الحساب الهندي فصنع منه علم الجبر، وبنى من بعده على الجبر أجيال. تثبيت مكتبة هو ترجمة كتاب جاهز إلى مشروعكم: لا تعيدون اكتشاف الجبر بل تنزلونه بـ pip ثم تكتبون فصلكم الجديد. والبيئة الافتراضية هي رفُّكم الخاص في المكتبة: لكل مشروع كتبه التي يحتاجها فقط، لا خزانة بغداد كلها."
    },
    "keyTerms": [
      {
        "term": "Library",
        "ar": "المكتبة",
        "definition": "شيفرة جاهزة كتبها آخرون واختبروها وغلّفوها في واجهة تُستدعى بـ import."
      },
      {
        "term": "pip",
        "ar": "مدير الحزم",
        "definition": "أداة سطر الأوامر التي تنزّل مكتبات PyPI وتثبتها في بيئتكم."
      },
      {
        "term": "PyPI",
        "ar": "المستودع العالمي",
        "definition": "فهرس حزم بايثون العام الذي يضم مئات آلاف المكتبات المجانية."
      },
      {
        "term": "Standard Library",
        "ar": "المكتبة القياسية",
        "definition": "وحدات تنزل مع بايثون نفسها وتعمل بلا أي تثبيت."
      },
      {
        "term": "Virtual Environment",
        "ar": "البيئة الافتراضية",
        "definition": "عزل مستقل لمشروع واحد بحزمه وإصداراته الخاصة."
      },
      {
        "term": "requirements.txt",
        "ar": "ملف المتطلبات",
        "definition": "قائمة حزم المشروع تُحفظ ليُعاد بناء البيئة بأمر واحد."
      }
    ],
    "realWorld": [
      "يستضيف PyPI أكثر من 500 ألف مشروع وتُقاس تنزيلاته بمليارات الملفات شهريًا — فهو سوق المبرمجين الأول في منظومة بايثون.",
      "مكتبة numpy مكتوبة جوهرها بلغة C، ولهذا تضرب المصفوفات بسرعة تقارب اللغات المصرَّفة — وعليها بُنيت pandas و scikit-learn وغيرها.",
      "مكتبة requests من أكثر الحزم تنزيلًا في تاريخ بايثون: صفحة ويب كاملة تُجلب بسطر واحد requests.get(url) — وقد كتبها مؤلفها ليكون «HTTP للبشر»."
    ]
  },
  "en": {
    "title": "Libraries",
    "tagline": "Standing on the shoulders of others",
    "overview": [
      "Why do Python programs take a handful of lines where other languages need hundreds? Because you rarely start from zero: a library is code written by others, tested by millions of users, and wrapped in a clean interface called with import after installation. And with the language itself \"batteries are included\": a standard library arrives with Python without asking — datetime for dates and time, json for converting data, random for randomness.",
      "Beyond the standard library, pip opens the doors: the command-line tool that downloads packages from the global repository PyPI, where hundreds of thousands of ready libraries await — you write pip install requests and the package arrives with all its dependencies, after which import requests sits within your code's reach. As projects multiply, virtual environments appear: an isolation giving each project its own packages and versions so an old project never clashes with a new one. And the requirements file keeps the project's package list so a colleague can rebuild the exact environment with one command.",
      "On this system stands the entire Python community: requests fetches a web page in one line, numpy runs calculations over millions of numbers at speeds approaching compiled languages, and pandas turns data tables into pliable material for analysis. Libraries are the secret of Python's dominance in AI and data science: the researcher doesn't reinvent matrix multiplication but stands on numpy's shoulders and builds above. When you choose a library, look at its documentation, the freshness of its releases, and its community's size — the marks of a library that is maintained and alive."
    ],
    "analogy": {
      "title": "The House of Wisdom in Baghdad",
      "text": "Baghdad's scholars didn't start from zero: in the House of Wisdom the books of India, Greece and Persia were translated and then built upon — Al-Khwarizmi took Indian arithmetic and forged algebra from it, and generations after him built on algebra. Installing a library is translating a ready book into your project: you don't rediscover algebra, you download it with pip and then write your new chapter. And the virtual environment is your own shelf in that library: each project holds only the books it needs — not all of Baghdad's stacks."
    },
    "keyTerms": [
      {
        "term": "Library",
        "ar": "Library",
        "definition": "Ready code written and tested by others, wrapped in an interface called with import."
      },
      {
        "term": "pip",
        "ar": "Package manager",
        "definition": "The command-line tool that downloads PyPI libraries and installs them into your environment."
      },
      {
        "term": "PyPI",
        "ar": "The global repository",
        "definition": "Python's public package index hosting hundreds of thousands of free libraries."
      },
      {
        "term": "Standard Library",
        "ar": "Standard library",
        "definition": "Modules that ship with Python itself and work with no installation at all."
      },
      {
        "term": "Virtual Environment",
        "ar": "Virtual environment",
        "definition": "A separate isolation for one project with its own packages and versions."
      },
      {
        "term": "requirements.txt",
        "ar": "Requirements file",
        "definition": "The project's package list, saved so the environment can be rebuilt with one command."
      }
    ],
    "realWorld": [
      "PyPI hosts more than 500,000 projects and its downloads are measured in billions of files per month — the programmers' first marketplace of the Python ecosystem.",
      "numpy's core is written in C, which is why it multiplies matrices at speeds near compiled languages — and pandas, scikit-learn and more were built on top of it.",
      "requests is among the most downloaded packages in Python's history: a whole web page arrives with the single line requests.get(url) — its author wrote it to be \"HTTP for humans\"."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "stdlib",
        "title": "البطاريات مرفقة",
        "narration": "صندوق بايثون يُفتح أمامكم وتخرج منه وحدات جاهزة بلا تنزيل: datetime تعطي الوقت الآن، و json يحوّل البيانات، و random يقرر عشوائيًا. هذه المكتبة القياسية تسلَّمت مع اللغة نفسها — مئات الأدوات تعمل فورًا.",
        "duration": 10
      },
      {
        "id": "pypi",
        "title": "المستودع العالمي PyPI",
        "narration": "أمامكم سحابة المستودع العالمي: مئات آلاف المكتبات مصنّفة بالأسماء والوصف وعدد التنزيلات. اذكروا حاجتكم — رسمًا بيانيًا، طلب ويب، تعلّم آلة — لتجدوا عشرات المكتبات تنتظر اختياركم.",
        "duration": 11
      },
      {
        "id": "pip",
        "title": "pip install ينزّل",
        "narration": "الأمر pip install requests يُنفَّذ الآن: الحزمة تُسحب من المستودع ومعها كل تبعياتها، وتستقر داخل بيئة المشروع. دقيقة واحدة تفصلكم عن شيفرة جرّبها ملايين المطورين قبلكم.",
        "duration": 11
      },
      {
        "id": "use",
        "title": "من import إلى الاستخدام",
        "narration": "بعد التثبيت يصبح requests مواطنًا في شيفرتكم: السطر import requests يجلبها، ثم r = requests.get(url) يجلب صفحة الويب في سطر واحد. هكذا يُبنى فوق أكتاف الآخرين: أنتم تكتبون سطر المعنى، والمكتبة تكتب آلاف أسطر الآلية.",
        "duration": 11
      },
      {
        "id": "venv",
        "title": "البيئة الافتراضية تعزل",
        "narration": "مشروعان متجاوران أمامكم: القديم يحتاج إصدارًا قديمًا والجديد يريد الأحدث — البيئة الافتراضية لكلٍّ منهما رفٌّ مغلق لا يرى الآخر. وملف requirements يسجل القائمة فيستطيع زميلكم إعادة بناء الرف نفسه بأمر واحد — التعاون يصبح وصفة قابلة للتنفيذ.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "stdlib",
        "title": "Batteries included",
        "narration": "Python's box opens before you and ready modules emerge with no download: datetime gives the time right now, json converts data, random decides by chance. This is the standard library that shipped with the language itself — hundreds of tools working instantly.",
        "duration": 10
      },
      {
        "id": "pypi",
        "title": "The global repository PyPI",
        "narration": "Before you is the repository's cloud: hundreds of thousands of libraries classified by name, description and download counts. Name your need — a chart, a web request, machine learning — and you'll find dozens of libraries awaiting your choice.",
        "duration": 11
      },
      {
        "id": "pip",
        "title": "pip install downloads",
        "narration": "The command pip install requests is executing now: the package is pulled from the repository along with all its dependencies, settling inside the project's environment. One minute separates you from code millions of developers ran before you.",
        "duration": 11
      },
      {
        "id": "use",
        "title": "From import to usage",
        "narration": "After installation, requests becomes a citizen of your code: the line import requests fetches it, then r = requests.get(url) pulls the web page in a single line. That's building on others' shoulders: you write the line of meaning, the library writes thousands of lines of machinery.",
        "duration": 11
      },
      {
        "id": "venv",
        "title": "The virtual environment isolates",
        "narration": "Two neighboring projects are before you: the old one needs an old version, the new one the latest — each has a virtual environment, a closed shelf blind to the other. And the requirements file records the list so a colleague can rebuild the very shelf with one command — collaboration becomes an executable recipe.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "حزمة تُسحب من سحابة PyPI عبر pip لتستقر داخل بيئة افتراضية معزولة، ثم تُستدعى بـ import",
    "en": "A package is pulled from the PyPI cloud via pip to settle inside an isolated virtual environment, then called with import"
  }
};
