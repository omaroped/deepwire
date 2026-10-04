/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-modules — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyModules: BilingualConcept = {
  "meta": {
    "id": "py-modules",
    "module": "python",
    "phase": 4,
    "order": 2,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "الوحدات",
    "tagline": "import — تقسيم البرنامج إلى ملفات",
    "overview": [
      "كل ملف بايثون هو وحدة (Module) جاهزة للاستيراد: اسم الملف يصير اسم الوحدة، وما فيه من دوال وقواميس وثوابت يصبح متاحًا لكل ملف آخر يستدعيه. حين يكبر مشروعكم وتتعدد ملفاته يصير import هو الجسر الرسمي بينها، فيتحول سكربت واحد متضخم إلى مكتبة منظمة الأدراج. والاستيراد لا ينسخ الشيفرة بل يجلب أسماءها في فضاء مسميات (Namespace) واضح: كتابتكم math.sqrt تقول للقارئ فورًا أن الدالة sqrt أتت من وحدة math.",
      "لاستيراد ثلاث صيغ شائعة: import math تجلب الوحدة كاملة فتنادونها بصيغة math.sqrt(2)، و from math import sqrt تجلب الاسم وحده فتستدعونه مباشرة sqrt(2)، و from math import sqrt as s تمنحونه اسمًا محليًا مختصرًا. والاسم المستعار as شائع حتى عند المحترفين: pandas as pd و numpy as np اصطلاحان يعرفهما كل محلل بيانات على الكوكب. والمكتبة القياسية المرفقة مع اللغة كنز بلا تنزيل: math للرياضيات، و os للتعامل مع نظام التشغيل والملفات، و random للأرقام العشوائية.",
      "وتحمل الوحدة سرًّا لطيفًا: حين تُشغَّل مباشرةً يُعرَّف فيها المتغير __name__ بالقيمة \"__main__\"، وحين تُستورد من ملف آخر يأخذ اسم الوحدة نفسه — وبهذا الفرق يكتب الناس الحارس if __name__ == \"__main__\": ليُنفَّذ كود التشغيل عند الإطلاق المباشر فقط. وحين تتوسع المشاريع تتجمع الوحدات في حِزم (Packages): مجلدات تضم ملفات متعددة تحت اسم واحد. هذه الآلية البسيطة — ملفات تستدعي بعضها — هي الأرض التي تقف عليها كل مكتبات بايثون التي ستنزّلونها لاحقًا."
    ],
    "analogy": {
      "title": "أهل الحرفة في السوق",
      "text": "في أسواقنا القديمة لم يصنع التاجر كل شيء بيديه: النجّار يأخذ المسامير من الحدّاد، والحدّاد يستأجر عربة النجّار حين يحتاجها، والكل يوقّع صنعته. كلمة import هي طلب الحرفة جاهزة: لا تعيدون اختراع المسمار بل تستوردونه من أهل التخصص، وصيغة math.sqrt تحمل توقيع صاحبها في داخلها. وحين تكبر الورشة تُقسم إلى غرف — غرفة للنجارة وغرفة للدهان — كما تتوزع الوحدات على حِزم منظمة."
    },
    "keyTerms": [
      {
        "term": "Module",
        "ar": "الوحدة",
        "definition": "ملف بايثون واحد يمكن استيراده واستخدام ما فيه من ملفات أخرى."
      },
      {
        "term": "import",
        "ar": "الاستيراد",
        "definition": "الكلمة المفتاحية التي تجلب وحدة وتجعل أسماءها متاحة في شيفرتكم."
      },
      {
        "term": "from ... import",
        "ar": "الاستيراد الانتقائي",
        "definition": "جلب اسم واحد أو أكثر من وحدة بدل جلبها كاملة."
      },
      {
        "term": "as",
        "ar": "التسمية البديلة",
        "definition": "منح الاسم المستورد لقبًا محليًا مختصرًا مثل pandas as pd."
      },
      {
        "term": "__name__",
        "ar": "مؤشر التشغيل",
        "definition": "متغير يحمل \"__main__\" عند التشغيل المباشر واسم الوحدة عند الاستيراد."
      },
      {
        "term": "Package",
        "ar": "الحزمة",
        "definition": "مجلد يجمع وحدات متعددة تحت اسم واحد منظم."
      }
    ],
    "realWorld": [
      "تُسلَّم بايثون بفلسفة «البطاريات مرفقة»: مكتبة قياسية من مئات الوحدات تأتي مع تثبيت اللغة نفسها — من json و datetime إلى random — دون تنزيل أي شيء.",
      "في مكتبة بايثون القياسية وحدة مزاجية اسمها antigravity: كتابة import antigravity تفتح متصفحكم على رسم xkcd الشهير رقم 353 عن بايثون الطائرة.",
      "الأمر python -m http.server يشغّل وحدة من المكتبة القياسية لتقدّم مجلدكم الحالي كخادم ويب فوري — أداة يستخدمها المطورون كل يوم دون كتابة سطر واحد."
    ]
  },
  "en": {
    "title": "Modules",
    "tagline": "import — splitting programs into files",
    "overview": [
      "Every Python file is a module ready for import: the file's name becomes the module's name, and its functions, dictionaries and constants become available to any other file that calls it. As your project grows and its files multiply, import becomes the official bridge between them, and one bloated script turns into a library of tidy drawers. Importing copies no code — it brings the names into a clear namespace: writing math.sqrt instantly tells the reader that the sqrt function came from the math module.",
      "Three import forms are common: import math fetches the whole module so you call math.sqrt(2); from math import sqrt fetches the name alone so you call sqrt(2) directly; and from math import sqrt as s grants it a short local alias. Aliasing with as is common even among professionals: pandas as pd and numpy as np are conventions every data analyst on the planet knows. And the standard library bundled with the language is a treasure needing no download: math for mathematics, os for the operating system and files, random for random numbers.",
      "A module carries a gentle secret: when run directly, its __name__ variable is defined as \"__main__\"; when imported from another file, it takes the module's own name — and on that difference people write the guard if __name__ == \"__main__\": so launch code runs on direct execution only. As projects scale, modules gather into packages: folders holding multiple files under one name. This simple machinery — files calling each other — is the ground every Python library you'll later download stands on."
    ],
    "analogy": {
      "title": "The craftsfolk of the old souq",
      "text": "In our old souqs no merchant made everything by hand: the carpenter took nails from the blacksmith, the blacksmith borrowed the carpenter's cart when needed, and each signed their craft. The word import is ordering a craft ready-made: you don't reinvent the nail, you import it from its specialists, and the form math.sqrt carries its maker's signature inside. And when the workshop grows it divides into rooms — one for carpentry, one for paint — just as modules distribute across organized packages."
    },
    "keyTerms": [
      {
        "term": "Module",
        "ar": "Module",
        "definition": "A single Python file whose contents other files can import and use."
      },
      {
        "term": "import",
        "ar": "import",
        "definition": "The keyword that fetches a module and makes its names available in your code."
      },
      {
        "term": "from ... import",
        "ar": "Selective import",
        "definition": "Fetching one or more names from a module instead of the whole thing."
      },
      {
        "term": "as",
        "ar": "Aliasing",
        "definition": "Granting an imported name a short local nickname like pandas as pd."
      },
      {
        "term": "__name__",
        "ar": "Run indicator",
        "definition": "A variable holding \"__main__\" on direct execution and the module's name on import."
      },
      {
        "term": "Package",
        "ar": "Package",
        "definition": "A folder gathering multiple modules under one organized name."
      }
    ],
    "realWorld": [
      "Python ships with a \"batteries included\" philosophy: a standard library of hundreds of modules arrives with the language install itself — from json and datetime to random — with nothing to download.",
      "The standard library hides a playful module named antigravity: typing import antigravity opens your browser at the famous xkcd comic #353 about flying Python.",
      "The command python -m http.server runs a standard-library module that serves your current folder as an instant web server — a tool developers use daily without writing a single line."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "file",
        "title": "الملف يصير وحدة",
        "narration": "على اليسار ملف اسمه mytools.py يضم دالة greet() — لا أكثر. على اليمين ملف آخر يكتب import mytools فيتصل خيط ضوء بينهما: ما دُفن في ملف يصبح مرئيًا لجاره. هذا هو تقسيم البرنامج إلى وحدات.",
        "duration": 10
      },
      {
        "id": "import",
        "title": "import تجلب الوحدة كاملة",
        "narration": "السطر import math يُنفَّذ الآن فتظهر صندوقة الوحدة كاملة، والدالة تُستدعى بصيغة math.sqrt(2) بالبادئة أمامها. البادئة ليست زحمة بل توقيع: كل من يقرأ السطر يعرف من أين أتت sqrt.",
        "duration": 10
      },
      {
        "id": "from",
        "title": "from ... import ... as",
        "narration": "الصيغة الثانية تعمل أمامكم: from math import sqrt تجلب الاسم وحده فيُستدعى مباشرةً دون بادئة، ثم as s يمنحه لقبًا محليًا. هكذا وُلد الاصطلاح العالمي pandas as pd — اختصار يكتبه ملايين المحللين كل صباح.",
        "duration": 11
      },
      {
        "id": "guard",
        "title": "حارس __main__",
        "narration": "الملف يُشغَّل الآن مباشرةً فتضيء قيمة __name__ بالسلسلة \"__main__\" ويُنفَّذ الشرط تحته. جرّبوا استيراد الملف نفسه من ملف آخر: القيمة تتغير إلى اسم الوحدة، وكتلة التشغيل تظل نائمة — الحارس يميّز الإطلاق من الاستدعاء.",
        "duration": 12
      },
      {
        "id": "package",
        "title": "الحِزم تجمع الوحدات",
        "narration": "المشروع ينمو أمامكم: مجلد اسمه shop يضم الوحدات cart.py و prices.py — هذه حزمة، تُستورد بأسماء منقوطة مثل shop.cart. الأدراج تتراكم في خزانة واحدة، وكل درج يظل وحدة مستقلة تُستورد وحدها.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "file",
        "title": "The file becomes a module",
        "narration": "On the left, a file named mytools.py holding one function greet() — nothing more. On the right, another file writes import mytools and a thread of light connects them: what was buried in one file becomes visible to its neighbor. This is splitting a program into modules.",
        "duration": 10
      },
      {
        "id": "import",
        "title": "import fetches the whole module",
        "narration": "The line import math executes now: the full module box appears, and the function is invoked as math.sqrt(2) with the prefix in front. The prefix isn't clutter but a signature: everyone reading the line knows where sqrt came from.",
        "duration": 10
      },
      {
        "id": "from",
        "title": "from ... import ... as",
        "narration": "The second form is working before you: from math import sqrt fetches the name alone so it's called directly without a prefix, then as s grants it a local nickname. That's how the global convention pandas as pd was born — a shortcut millions of analysts type every morning.",
        "duration": 11
      },
      {
        "id": "guard",
        "title": "The __main__ guard",
        "narration": "The file is running directly now, so the __name__ value lights up as the string \"__main__\" and the condition beneath it executes. Try importing this same file from another: the value changes to the module's name and the launch block stays asleep — the guard distinguishes launching from calling.",
        "duration": 12
      },
      {
        "id": "package",
        "title": "Packages gather modules",
        "narration": "The project is growing before you: a folder named shop holding the modules cart.py and prices.py — this is a package, imported with dotted names like shop.cart. The drawers pile into one cabinet, and each drawer remains an independent module importable alone.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "خيط استيراد يضيء من ملف إلى آخر، ثم يتلألأ حارس __main__ فيتدفق التنفيذ في الملف الرئيسي",
    "en": "An import thread lights up from file to file, then the __main__ guard glows as execution flows through the main file"
  }
};
