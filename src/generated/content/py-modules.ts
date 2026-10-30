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
        "narration": "الفكرة: أي ملف ⁦.py⁩ يصير وحدة حين يستوردها ملف آخر، فنقسّم البرنامج إلى ملفات صغيرة بدل ملف ضخم واحد. على المسرح الملف ⁦mytools.py⁩ يطوي نفسه ويدخل صندوقة الوحدة ⁦mytools⁩، ويمتد جسر ⁦import⁩ إليها، وفي الصندوقة الدالتان ⁦greet()⁩ و⁦helper()⁩. مثال بالأرقام: ملف واحد صار وحدة واحدة فيها دالتان، فصار ما بداخلها 2 من الأدوات متاحًا للملف المستورِد بسطر استيراد واحد. خطأ شائع: يظن مبتدئٌ أن الوحدة تحتاج تسجيلًا أو إعلانًا خاصًا، والصحيح أن الملف العادي يكفي لتصير وحدة بمجرد أن يستوردها غيره. في الواقع: توزيع الأدوات على ملفات بأسماء واضحة يسهّل على من يقرأ المشروع أن يعرف أين يبحث.",
        "duration": 10
      },
      {
        "id": "import",
        "title": "import تجلب الوحدة كاملة",
        "narration": "الفكرة: السطر ⁦import math⁩ يجلب الوحدة كاملة، وتبقى أسماؤها تحت سقف اسمها فتُستدعى بالبادئة. على المسرح تظهر صندوقة ⁦math⁩ فيها ⁦pi⁩ و⁦sqrt()⁩ و⁦floor()⁩ و⁦sin()⁩، وتنتقل شارة ⁦sqrt⁩ إلى سطر الاستدعاء. مثال بالأرقام: الاستدعاء ⁦math.sqrt(16)⁩ يعطي ⁦4.0⁩، وفي الصندوقة 4 أسماء كلها تحت البادئة ⁦math⁩. خطأ شائع: يظن مبتدئٌ أنه بعد ⁦import math⁩ يكتب ⁦sqrt(16)⁩ وحدها، والصحيح أن الاسم يحتاج بادئته فيكتب ⁦math.sqrt(16)⁩، وإلا ظهر الخطأ ⁦NameError⁩. في الواقع: البادئة تخبر من يقرأ السطر من أين جاءت الدالة.",
        "duration": 10
      },
      {
        "id": "from",
        "title": "from ... import ... as",
        "narration": "الفكرة: الصيغة ⁦from ... import ... as⁩ تسحب اسمًا واحدًا من الوحدة وتعطيه لقبًا محليًا، فيُستدعى بلا بادئة. على المسرح تنفتح بوابة صندوقة ⁦math⁩ ويخرج منها ⁦sqrt⁩ وحده ويتحول لافتته إلى ⁦root⁩، وتبقى ⁦pi⁩ و⁦floor()⁩ داخل الصندوقة. مثال بالأرقام: بعد ⁦from math import sqrt as root⁩ يعطي الاستدعاء ⁦root(9)⁩ الناتج ⁦3.0⁩، وسُحب اسم واحد فقط. خطأ شائع: يظن مبتدئٌ أن هذا السطر يجلب الوحدة كلها، والصحيح أنه يجلب الاسم المذكور وحده، فلو كتب ⁦floor(2.7)⁩ بعده لفشل لأن ⁦floor⁩ لم تُسحب. في الواقع: الألقاب الشائعة تختصر الأسماء الطويلة، كما في ⁦pandas as pd⁩ التي يكتبها محللو البيانات.",
        "duration": 11
      },
      {
        "id": "guard",
        "title": "حارس __main__",
        "narration": "الفكرة: الشرط ⁦if __name__ == \"__main__\":⁩ يفرّق بين تشغيل الملف مباشرة واستيراده من ملف آخر. على المسرح في حالة التشغيل المباشر تصير ⁦__name__⁩ تساوي ⁦\"__main__\"⁩ فتعمل كتلة ⁦run_tests()⁩، وفي حالة الاستيراد تصير ⁦\"mytools\"⁩ فتُتخطّى الكتلة ويبقى الباب مغلقًا. مثال بالأرقام: في الحالتين قيمتان مختلفتان للمتغير ⁦__name__⁩، والكتلة تعمل في 1 منهما فقط. خطأ شائع: يظن مبتدئٌ أن كود الاختبار خارج الشرط لا يضر عند الاستيراد، والصحيح أنه يعمل فور الاستيراد لأن كل السطور العليا تُنفَّذ مع الاستيراد. في الواقع: يضع المبرمجون تجارب الملف وتشغيله تحت هذا الحارس كي لا يتشغل عند استيراد الوحدة.",
        "duration": 12
      },
      {
        "id": "package",
        "title": "الحِزم تجمع الوحدات",
        "narration": "الفكرة: الحزمة مجلد يضم وحدات وملف ⁦__init__.py⁩، وتُستورد الوحدات منها بأسماء منقوطة. على المسرح المجلد ⁦shop/⁩ يظهر بداخله ⁦cart.py⁩ و⁦prices.py⁩ وملف ⁦__init__.py⁩، ثم يظهر السطر ⁦import shop.cart⁩ وتحته «مسار الاستيراد». مثال بالأرقام: في الحزمة 2 من الوحدات بالإضافة إلى ملف التهيئة، وسطر ⁦import shop.cart⁩ يستورد 1 منهما فقط. خطأ شائع: يظن مبتدئٌ أن استيراد اسم الحزمة يجلب كل وحداتها تلقائيًا، والصحيح أن كل وحدة تُستورد بمسارها. في الواقع: المشاريع الكبيرة تُنظّم ملفاتها في حزم لتبقى الأسماء مرتبة. سؤال سريع: ما الذي يعطيه ⁦root(9)⁩ بعد ⁦from math import sqrt as root⁩؟ أ) ⁦3.0⁩ ب) ⁦NameError⁩ ج) ⁦81⁩. الجواب: أ — ⁦root⁩ هو لقب ⁦sqrt⁩ فجذر 9 يساوي ⁦3.0⁩.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "file",
        "title": "The file becomes a module",
        "narration": "The idea: Any .py file becomes a module once another file imports it, so we split a program into small files instead of one huge file. On stage the file mytools.py folds itself into the module crate mytools, an import bridge stretches to it, and inside the crate sit the two functions greet() and helper(). Worked example: one file became one module holding two functions, so 2 tools inside it are available to the importing file through a single import line. Common mistake: Beginners think a module needs registration or a special declaration — in truth an ordinary file is enough to become a module as soon as someone imports it. In real life: spreading tools over clearly named files helps whoever reads the project to know where to look.",
        "duration": 10
      },
      {
        "id": "import",
        "title": "import fetches the whole module",
        "narration": "The idea: The line import math fetches the whole module, and its names stay under the roof of its name so they are called with the prefix. On stage a crate math appears holding pi, sqrt(), floor() and sin(), and a sqrt chip moves to the call line. Worked example: the call math.sqrt(16) gives 4.0, and the crate holds 4 names, all under the prefix math. Common mistake: Beginners think that after import math they write sqrt(16) alone — in truth the name needs its prefix, so they write math.sqrt(16), otherwise a NameError appears. In real life: the prefix tells whoever reads the line where the function came from.",
        "duration": 10
      },
      {
        "id": "from",
        "title": "from ... import ... as",
        "narration": "The idea: The form from ... import ... as pulls a single name out of the module and gives it a local nickname, so it is called with no prefix. On stage the gate of the math crate opens and sqrt alone comes out and its label turns into root, while pi and floor() stay inside the crate. Worked example: after from math import sqrt as root the call root(9) gives 3.0, and only one name was pulled. Common mistake: Beginners think this line fetches the whole module — in truth it fetches only the named name, so writing floor(2.7) after it would fail because floor was not pulled. In real life: common nicknames shorten long names, as in the pandas as pd that data analysts write.",
        "duration": 11
      },
      {
        "id": "guard",
        "title": "The __main__ guard",
        "narration": "The idea: The condition if __name__ == \"__main__\": tells running the file directly apart from importing it from another file. On stage in the direct run __name__ equals \"__main__\" so the run_tests() block runs, while on import it equals \"mytools\" so the block is skipped and the door stays shut. Worked example: there are 2 different values of the variable __name__ across the two cases, and the block runs in only 1 of them. Common mistake: Beginners think test code outside the condition does no harm on import — in truth it runs the moment the module is imported, because all the top-level lines execute with the import. In real life: programmers put the file's experiments and launch under this guard so that it does not run when the module is imported.",
        "duration": 12
      },
      {
        "id": "package",
        "title": "Packages gather modules",
        "narration": "The idea: A package is a folder holding modules and an __init__.py file, and modules are imported from it with dotted names. On stage the folder shop/ appears with cart.py, prices.py and an __init__.py file inside it, then the line import shop.cart appears with \"import path\" beneath. Worked example: the package holds 2 modules besides the init file, and the line import shop.cart imports only 1 of them. Common mistake: Beginners think importing the package's name fetches all its modules automatically — in truth each module is imported by its path. In real life: large projects organize their files in packages so names stay tidy. Quick check: what does root(9) give after from math import sqrt as root? a) 3.0 b) NameError c) 81. Answer: a — root is the nickname of sqrt, so the square root of 9 is 3.0.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "خيط استيراد يضيء من ملف إلى آخر، ثم يتلألأ حارس __main__ فيتدفق التنفيذ في الملف الرئيسي",
    "en": "An import thread lights up from file to file, then the __main__ guard glows as execution flows through the main file"
  }
};
