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
        "title": "الوقوف على أكتاف الآخرين",
        "narration": "الفكرة: المكتبة شيفرة كتبها غيرك، تستدعيها بأسطر قليلة فتصل إلى ما كان يحتاج منك أسطرًا كثيرة. على المسرح مبرمج وحيد في الأسفل، وثلاث بطاقات تكوّن درجًا من الأكتاف، وتصعد عليها نقطة حتى تبلغ الرف العالي. مثال بالأرقام: بين المبرمج والرف 3 بطاقات، ولا يبدأ أحد من الصفر لأن كل بطاقة منها شيفرة جاهزة. خطأ شائع: يظن مبتدئٌ أنه يكتب كل دالة بنفسه من الصفر، والصحيح أنه يبحث أولًا عن مكتبة جاهزة يستدعيها بـ⁦import⁩ — فجذر العدد سطر واحد بـ⁦math.sqrt(16)⁩ بدل دالة تُكتب من جديد. في الواقع: المكتبة القياسية نفسها شيفرة بايثون عادية، فالوحدة ⁦random⁩ ملف اسمه ⁦random.py⁩ داخل مجلد بايثون.",
        "duration": 10
      },
      {
        "id": "pypi",
        "title": "البطاريات مرفقة",
        "narration": "الفكرة: بايثون تأتيك ومعها وحدات جاهزة تسمى المكتبة القياسية، فتعمل بعد ⁦import⁩ دون أي تنزيل. على المسرح رف عليه ⁦math⁩ و⁦random⁩ و⁦datetime⁩، ثم يظهر السطران ⁦import math⁩ و⁦print(math.sqrt(16))⁩ وتخرج النتيجة ⁦4.0⁩. مثال بالأرقام: على الرف 3 وحدات وعدد ما نُزّل منها 0، وجذر 16 يعطي ⁦4.0⁩. خطأ شائع: يظن مبتدئٌ أنه يكتب ⁦math.sqrt(16)⁩ مباشرة دون سطر الاستيراد، والصحيح أن الاسم لا يُعرف فيظهر ⁦NameError: name 'math' is not defined⁩. في الواقع: الوحدتان ⁦json⁩ و⁦datetime⁩ تأتيان مع بايثون كذلك ولا تحتاجان تثبيتًا.",
        "duration": 11
      },
      {
        "id": "pip",
        "title": "التثبيت من المستودع العالمي",
        "narration": "الفكرة: الأمر ⁦pip install requests⁩ يجلب مكتبة خارجية من المستودع العالمي إلى بيئتك، فتصير جاهزة للاستيراد. على المسرح الأمر يُكتب في الطرفية وسحابة المستودع تُنزّل الحزمة بشريط تقدم، ثم تستقر الشارة ⁦requests⁩ بين حزم البيئة وتظهر العبارة ⁦Successfully installed requests⁩. مثال بالأرقام: أمر واحد يثبّت حزمة واحدة، وفي الإصدار 2.34.2 تعتمد ⁦requests⁩ على 4 حزم أخرى هي ⁦certifi⁩ و⁦charset_normalizer⁩ و⁦idna⁩ و⁦urllib3⁩. خطأ شائع: يظن مبتدئٌ أن ⁦pip install requests⁩ سطر يُكتب داخل ملف بايثون، والصحيح أنه أمر طرفية، وكتابته في الملف تعطي ⁦SyntaxError: invalid syntax⁩. في الواقع: ⁦pip⁩ ينزّل من المستودع العالمي ⁦PyPI⁩ افتراضيًا.",
        "duration": 11
      },
      {
        "id": "use",
        "title": "عمالقة المجتمع",
        "narration": "الفكرة: المكتبات الكبيرة تختصر عملًا ضخمًا في استدعاء من سطر واحد. على المسرح ثلاث بطاقات، في كل واحدة سطر استدعاء: ⁦requests.get(url)⁩ وبجانبه كرة أرضية، و⁦np.matmul(A, B)⁩ وبجانبه شبكة، و⁦pd.read_csv(file)⁩ وبجانبه جدول. مثال بالأرقام: 3 مكتبات في 3 أسطر، لكل واحدة علامة صح بعد نجاح عملها. خطأ شائع: يظن مبتدئٌ أن ⁦requests.get(url)⁩ تعمل بعد التثبيت وحده، والصحيح أنه بلا سطر ⁦import requests⁩ يظهر ⁦NameError: name 'requests' is not defined⁩. في الواقع: المكتبات الثلاث ⁦requests⁩ و⁦numpy⁩ و⁦pandas⁩ ليست في المكتبة القياسية، فتحتاج تثبيتًا بـ⁦pip⁩.",
        "duration": 11
      },
      {
        "id": "venv",
        "title": "مجتمع بايثون خلفك",
        "narration": "الفكرة: تحت برنامجك مجتمع كبير من المكتبات، وكل مكتبة تُثبَّت ثم تُستورد قبل أن تعمل. على المسرح بطاقة ⁦برنامجك⁩ في الوسط تضيء، وتتصل بها نجوم المكتبات بخيوط واحدًا بعد آخر، وتحتها عبارة «المجتمع يقف خلفك». مثال بالأرقام: 8 نجوم و8 خيوط تنتهي كلها عند بطاقة واحدة. خطأ شائع: يظن مبتدئٌ أن ⁦import⁩ وحده يجلب المكتبة من الإنترنت، والصحيح أنه لا يثبّت شيئًا، فإن لم تكن مثبتة ظهر ⁦ModuleNotFoundError: No module named 'requests'⁩. في الواقع: يمكن أن يجمع برنامج واحد وحدة قياسية مثل ⁦math⁩ ومكتبة مثبتة مثل ⁦requests⁩ جنبًا إلى جنب. سؤال سريع: ماذا يحدث عند ⁦import requests⁩ إن لم تُثبَّت المكتبة؟ أ) تُنزَّل تلقائيًا ب) ⁦ModuleNotFoundError⁩ ج) ⁦NameError⁩. الجواب: ب — ⁦import⁩ يبحث عن المكتبة المثبّتة ولا ينزّلها، ولهذا نبدأ بـ⁦pip install⁩.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "stdlib",
        "title": "Standing on others' shoulders",
        "narration": "The idea: A library is code someone else wrote, which you call in a few lines to reach what would take you many lines. On stage a lone coder stands at the bottom, three cards form a staircase of shoulders, and a dot climbs them until it reaches the high shelf. Worked example: there are 3 cards between the coder and the shelf, and nobody starts from zero because each card is ready-made code. Common mistake: Beginners write every function themselves from zero — in truth you first look for a ready library to call with import: the square root is one line with math.sqrt(16) instead of a function written anew. In real life: the standard library itself is ordinary Python code, so the module random is a file named random.py inside Python's folder.",
        "duration": 10
      },
      {
        "id": "pypi",
        "title": "Batteries included",
        "narration": "The idea: Python arrives with ready modules called the standard library, which work after import with no download. On stage a shelf holds math, random and datetime, then the lines import math and print(math.sqrt(16)) appear and the result 4.0 comes out. Worked example: the shelf holds 3 modules and the number downloaded is 0, and the square root of 16 gives 4.0. Common mistake: Beginners write math.sqrt(16) directly with no import line — in truth the name is unknown, so NameError: name 'math' is not defined appears. In real life: the modules json and datetime also ship with Python and need no installation.",
        "duration": 11
      },
      {
        "id": "pip",
        "title": "Installing from the global repository",
        "narration": "The idea: The command pip install requests brings an outside library from the global repository into your environment so it is ready to import. On stage the command is typed in the terminal and the repository cloud downloads the package with a progress bar, then the chip requests settles among the environment's packages and the line Successfully installed requests appears. Worked example: one command installs one package, and in version 2.34.2 requests depends on 4 other packages, certifi, charset_normalizer, idna and urllib3. Common mistake: Beginners think pip install requests is a line written inside a Python file — in truth it is a terminal command, and writing it in the file gives SyntaxError: invalid syntax. In real life: pip downloads from the global repository PyPI by default.",
        "duration": 11
      },
      {
        "id": "use",
        "title": "The community's giants",
        "narration": "The idea: The big libraries compress huge work into a one-line call. On stage there are three cards, each with a call line: requests.get(url) beside a globe, np.matmul(A, B) beside a grid, and pd.read_csv(file) beside a table. Worked example: 3 libraries in 3 lines, each with a check mark once its work succeeds. Common mistake: Beginners think requests.get(url) works after installation alone — in truth without the import requests line NameError: name 'requests' is not defined appears. In real life: the three libraries requests, numpy and pandas are not in the standard library, so they need installing with pip.",
        "duration": 11
      },
      {
        "id": "venv",
        "title": "The community behind you",
        "narration": "The idea: Beneath your program stands a large community of libraries, and each library is installed and then imported before it works. On stage the your-program card glows in the middle, library stars connect to it with threads one after another, and beneath it reads \"the community stands behind you\". Worked example: 8 stars and 8 threads all end at one card. Common mistake: Beginners think import alone fetches the library from the internet — in truth it installs nothing, so if the library is not installed ModuleNotFoundError: No module named 'requests' appears. In real life: one program can combine a standard module like math and an installed library like requests side by side. Quick check: what happens on import requests if the library is not installed? a) it downloads automatically b) ModuleNotFoundError c) NameError. Answer: b — import looks for an installed library and does not download it, which is why we start with pip install.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "حزمة تُسحب من سحابة PyPI عبر pip لتستقر داخل بيئة افتراضية معزولة، ثم تُستدعى بـ import",
    "en": "A package is pulled from the PyPI cloud via pip to settle inside an isolated virtual environment, then called with import"
  },
  "motionIdeas": [
    {
      "id": "community-check",
      "ar": "علامة الصح تحط بجانب الحكم الأخير — المجتمع خلفك والمكتبة مجرَّبة",
      "en": "the check lands beside the final verdict — the community stands behind you and the library is proven",
      "steps": []
    }
  ]
};
