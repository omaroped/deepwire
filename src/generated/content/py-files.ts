/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-files — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyFiles: BilingualConcept = {
  "meta": {
    "id": "py-files",
    "module": "python",
    "phase": 4,
    "order": 3,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "الملفات",
    "tagline": "قراءة البيانات وكتابتها",
    "overview": [
      "كل ما تعلمناه حتى الآن يعيش في ذاكرة البرنامج: أغلقتم النافذة فذهب كل شيء. الملفات هي الذاكرة التي لا تنطفئ: بيانات تُكتب على القرص وتبقى بعد نهاية البرنامج وإطفاء الجهاز. بوابة التعامل هي الدالة المدمجة open() التي تستقبل اسم الملف ووضع الفتح: \"r\" للقراءة، و \"w\" للكتابة من الصفر — فتمحو كل ما كان قبله — و \"a\" للإلحاق في النهاية دون مساس بالقديم.",
      "فتح الملف نصف المهمة، وإغلاقه نصفها الآخر الأكثر نسيانًا. لهذا تمنحكم بايثون عبارة with: تفتح الملف في سطر واحد وتضمن إغلاقه تلقائيًا عند الخروج من الكتلة، حتى لو انفجر خطأ في منتصف العمل. وللقراءة ثلاث درجات: read() يبتلع الملف كله نصًا واحدًا، و readline() يقرأ سطرًا واحدًا في كل نداء، و readlines() يعيد قائمة أسطر. والكتابة بـ write() تُسجّل النص كما هو دون سطر جديد تلقائي، فأضيفوا \\n بأنفسكم متى احتجتموه.",
      "والبوابة الخفية في هذا كله هي الترميز (Encoding): النص يُخزَّن بايتات، والترميز هو اتفاق كيف تتحول الحروف إلى بايتات. اكتبوا العربية في ملف دون تحديد encoding=\"utf-8\" فقد تُقرأ عند فتحه على جهاز آخر رموزًا مشوهة بلا معنى. والقاعدة الذهبية: افتحوا الملفات النصية دائمًا بالصيغة open(name, \"r\", encoding=\"utf-8\") — فهي الترميز الذي يفهمه كل نظام حديث ويحفظ العربية والإنجليزية معًا بأمان. وعلى هذه المهارة تُبنى معالجة السجلات، وتقارير المبيعات، وكل بيانات العالم الحقيقي التي تعيش بعد إغلاق البرنامج."
    ],
    "analogy": {
      "title": "دفتر الحساب في دكّان الحي",
      "text": "صاحب الدكان يمسك دفترًا واحدًا لحساب الجيران: وقت الفتح يقرأ ما فيه (r)، وحين تبدأ سنة جديدة يشتري دفترًا فارغًا ويكتب من أول سطر (w)، وحين يسجل بيعة اليوم يضيف سطرًا بعد آخر سطر دون تمزيق شيء (a). ولن يترك الدفتر مفتوحًا في مهب الريح: سجّل ثم أغلق — وهذا بالضبط ما تفعله عبارة with نيابةً عنكم."
    },
    "keyTerms": [
      {
        "term": "open()",
        "ar": "الفتح",
        "definition": "الدالة المدمجة التي تفتح الملف وتعيد كائن ملف جاهزًا للعمل."
      },
      {
        "term": "Mode",
        "ar": "وضع الفتح",
        "definition": "حرف يحدد الغرض: r قراءة، و w كتابة من الصفر، و a إلحاق."
      },
      {
        "term": "with",
        "ar": "عبارة الضمان",
        "definition": "صيغة تفتح الملف وتغلقه تلقائيًا عند الخروج مهما حدث."
      },
      {
        "term": "read()",
        "ar": "القراءة الكاملة",
        "definition": "أسلوب يعيد محتوى الملف كله نصًا واحدًا."
      },
      {
        "term": "readline()",
        "ar": "قراءة سطر",
        "definition": "أسلوب يعيد السطر التالي في كل استدعاء بدل ابتلاع الملف كله."
      },
      {
        "term": "Encoding",
        "ar": "الترميز",
        "definition": "اتفاق تحويل النص إلى بايتات؛ و utf-8 معيار يحفظ كل اللغات ومنها العربية."
      }
    ],
    "realWorld": [
      "الترميز utf-8 يغطي أكثر من مليون حرف من كل لغات العالم — العربية والإنجليزية والصينية معًا — ويتوافق تمامًا مع الأسكي للإنجليزية، لهذا صار المعيار الفعلي للويب.",
      "دليل بايثون الرسمي يوصي بعبارة with لكل عمل مع الملفات: حتى لو انفجر استثناء داخل الكتلة يُستدعى الإغلاق تلقائيًا في النهاية.",
      "خوادم الويب تكتب سجلاتها بوضع الإلحاق \"a\" ليُضاف كل طلب جديد بعد التاريخ القديم دون مسحه — هكذا تكبر ملفات اللوج جيجابايتات بلا توقف."
    ]
  },
  "en": {
    "title": "Files",
    "tagline": "Reading and writing data",
    "overview": [
      "Everything we've learned so far lives in the program's memory: close the window and it's all gone. Files are the memory that never goes out: data written to disk that survives after the program ends and the machine powers down. The gateway is the built-in open() function, which takes the file's name and its mode: \"r\" for reading, \"w\" for writing from scratch — erasing everything before it — and \"a\" for appending at the end without touching the old.",
      "Opening the file is half the task; closing it is the other, most-forgotten half. So Python grants you the with statement: it opens the file in one line and guarantees closing it automatically when the block ends — even if an error explodes mid-work. Reading comes in three grades: read() swallows the whole file as one text, readline() reads a single line per call, and readlines() returns a list of lines. Writing with write() records the text exactly as given, with no automatic newline — add \\n yourselves whenever needed.",
      "The hidden gateway in all this is encoding: text is stored as bytes, and the encoding is the agreement for how letters become bytes. Write Arabic into a file without specifying encoding=\"utf-8\" and it may open on another machine as meaningless garbled symbols. The golden rule: always open text files as open(name, \"r\", encoding=\"utf-8\") — the encoding every modern system understands, safely keeping Arabic and English together. And on this skill are built log processing, sales reports, and all the real-world data that outlives the program."
    ],
    "analogy": {
      "title": "The ledger in the corner shop",
      "text": "The shopkeeper keeps one ledger for the neighbors' accounts: at opening time he reads what's in it (r); when a new year starts he buys a blank ledger and writes from the first line (w); and when he records today's sale he adds a line after the last one, tearing nothing out (a). And he'd never leave the ledger open to the wind: write, then close — exactly what the with statement does on your behalf."
    },
    "keyTerms": [
      {
        "term": "open()",
        "ar": "Opening",
        "definition": "The built-in function that opens a file and returns a file object ready for work."
      },
      {
        "term": "Mode",
        "ar": "Mode",
        "definition": "The letter stating the purpose: r reading, w writing from scratch, a appending."
      },
      {
        "term": "with",
        "ar": "The guarantee statement",
        "definition": "A form that opens the file and closes it automatically on exit, whatever happens."
      },
      {
        "term": "read()",
        "ar": "Full read",
        "definition": "A method returning the whole file's content as a single text."
      },
      {
        "term": "readline()",
        "ar": "Line read",
        "definition": "A method returning the next line on each call instead of swallowing the file."
      },
      {
        "term": "Encoding",
        "ar": "Encoding",
        "definition": "The agreement converting text to bytes; utf-8 is the standard keeping every language, Arabic included."
      }
    ],
    "realWorld": [
      "The utf-8 encoding covers more than a million characters from all the world's languages — Arabic, English and Chinese together — and matches ASCII exactly for English, which is why it became the web's de facto standard.",
      "Python's official guide recommends the with statement for all file work: even if an exception explodes inside the block, closing is invoked automatically at the end.",
      "Web servers write their logs in append mode \"a\" so each new request is added after the old history without erasing it — that's how log files grow to gigabytes uninterrupted."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "modes",
        "title": "ثلاثة أبواب للملف",
        "narration": "أمامكم ملف وثلاثة مفاتيح: \"r\" يفتح للقراءة فقط، و \"w\" يفتح للكتابة من الصفر — انتبهوا للممحاة بجانبه — و \"a\" يفتح للإلحاق في نهاية المحتوى. اختيار المفتاح قرار جوهري: الباب الخطأ قد يمحو عمل يوم كامل.",
        "duration": 11
      },
      {
        "id": "write",
        "title": "الكتابة بـ write()",
        "narration": "وضع \"w\" يعمل الآن: الملف يُفتح فارغًا، وكل نداء لـ write() يصبّ سطرًا في داخله. لاحظوا أن \\n في نهاية كل نص هي التي تنقل الكتابة إلى سطر جديد — وحدها، بلا وساطة.",
        "duration": 11
      },
      {
        "id": "read",
        "title": "ثلاث درجات للقراءة",
        "narration": "الملف المكتوب يُقرأ الآن بثلاث طرق: read() يعيده نصًا واحدًا كبيرًا، و readline() ينتزع سطرًا واحدًا فقط، و readlines() يفككه إلى قائمة أسطر. الطريقة نفسها تُختار بحسب حجم الملف وما تريدون فعله به.",
        "duration": 12
      },
      {
        "id": "with",
        "title": "with يغلق عنكم",
        "narration": "كتلة with تعمل أمامكم: الملف يُفتح عند الدخول، ثم حتى حين ينفجر خطأ أحمر في منتصفها — انظروا — يُغلق الملف عند الخروج تلقائيًا. لا ملفات معلقة ولا موارد مُسرَّبة؛ الضمان يشمل كل المصائر.",
        "duration": 12
      },
      {
        "id": "encoding",
        "title": "الترميز يحفظ العربية",
        "narration": "النص العربي نفسه يُكتب الآن في ملفين: الأول بلا ترميز محدد فيظهر لاحقًا رموزًا مشوهة، والثاني بترميز encoding=\"utf-8\" فيُقرأ سليمًا حرفًا حرفًا. هذا هو الفرق بين اتفاق صريح وتخمين.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "modes",
        "title": "Three doors to a file",
        "narration": "Before you are a file and three keys: \"r\" opens for reading only, \"w\" opens for writing from scratch — note the eraser beside it — and \"a\" opens for appending at the end of the content. Choosing the key is a weighty decision: the wrong door can erase a whole day's work.",
        "duration": 11
      },
      {
        "id": "write",
        "title": "Writing with write()",
        "narration": "Mode \"w\" is at work now: the file opens empty, and each call to write() pours a line inside it. Notice that the \\n at the end of each text is what moves writing to a new line — it alone, with no intermediary.",
        "duration": 11
      },
      {
        "id": "read",
        "title": "Three grades of reading",
        "narration": "The written file is now being read three ways: read() returns it as one big text, readline() plucks a single line only, and readlines() breaks it into a list of lines. The method itself is chosen by the file's size and what you mean to do with it.",
        "duration": 12
      },
      {
        "id": "with",
        "title": "with closes for you",
        "narration": "A with block is running before you: the file opens on entry, and then — watch — even when a red error explodes midway, the file closes automatically on exit. No dangling files, no leaked resources; the guarantee covers every fate.",
        "duration": 12
      },
      {
        "id": "encoding",
        "title": "Encoding keeps Arabic safe",
        "narration": "The same Arabic text is being written into two files: the first with no encoding specified shows up later as garbled symbols, the second with encoding=\"utf-8\" reads back sound, letter by letter. That is the difference between an explicit agreement and a guess.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "سطر نصّي ينساب من البرنامج إلى ملف مفتوح بوضع w، وكتلة with تُغلقه بضوء أخضر عند الخروج",
    "en": "A text line streams from the program into a file opened in mode w, and the with block closes it with a green light on exit"
  }
};
