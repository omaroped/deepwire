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
        "narration": "الفكرة: الدالة ⁦open⁩ تطلب اسم الملف ثم وضع الفتح، والوضع هو المفتاح الذي يحدد ما يحق لكم فعله بالملف. على المسرح ثلاثة أبواب ومفتاح واحد يطير من ⁦r⁩ إلى ⁦w⁩ إلى ⁦a⁩. مثال بالأرقام: السطر ⁦open(\"data.txt\", mode)⁩ يمرّ فيه المفتاح على 3 أبواب بالترتيب، ويضيء مصباح كل باب لحظة وصوله، والملف ⁦data.txt⁩ واحد خلف الأبواب الثلاثة؛ ملف حجمه 70 بايت يصير فارغًا بمجرد فتحه بالوضع ⁦w⁩ قبل أن تكتبوا فيه حرفًا. خطأ شائع: يظن مبتدئٌ أن ⁦w⁩ تضيف في آخر الملف مثل ⁦a⁩، والصحيح أن ⁦w⁩ تمحو المحتوى كله عند الفتح، و⁦a⁩ وحدها تُلحق دون أن تمحو. في الواقع: الصنف ⁦logging.FileHandler⁩ في ⁦Python⁩ يفتح ملف السجل بالوضع ⁦a⁩ افتراضيًا كي يبقى تاريخ الأحداث كله.",
        "duration": 11
      },
      {
        "id": "write",
        "title": "الكتابة بـ write()",
        "narration": "الفكرة: ⁦write⁩ تضع النص في الملف كما هو دون إضافة، ولا تنتقل إلى سطر جديد إلا إذا كتبتم ⁦\\n⁩ بأنفسكم. على المسرح تمرّ ثلاثة أسطر عبر المخزن المؤقت ثم تستقر دفعةً واحدة على القرص. مثال بالأرقام: السطر ⁦f.write(\"السطر الأول\" + \"\\n\")⁩ يكتب 12 حرفًا (11 حرفًا و⁦\\n⁩ واحدة)؛ والأسطر الثلاثة معًا 11 + 12 + 12 = 35 حرفًا، تُضاف إليها 3 رموز ⁦\\n⁩ فيصير الإجمالي 38 حرفًا، وهي في ⁦UTF-8⁩ تشغل 70 بايت على القرص. خطأ شائع: يظن مبتدئٌ أن ⁦write⁩ تنزل بسطر جديد تلقائيًا كما تفعل ⁦print⁩، والصحيح أن ⁦write(\"a\")⁩ ثم ⁦write(\"b\")⁩ تعطيان ⁦ab⁩ في سطر واحد. في الواقع: المخزن المؤقت يقلل مرات الكتابة على القرص البطيء، ولهذا قد لا يظهر النص في الملف حتى يُغلق أو يُفرَّغ المخزن.",
        "duration": 11
      },
      {
        "id": "read",
        "title": "ثلاث درجات للقراءة",
        "narration": "الفكرة: القراءة بثلاث درجات على الملف نفسه: ⁦read()⁩ تعيد كل المحتوى نصًا واحدًا، و⁦readline()⁩ تعيد سطرًا واحدًا، و⁦readlines()⁩ تعيد قائمة أسطر. على المسرح يصبّ كل منها في وعائه الخاص. مثال بالأرقام: على ملفنا ذي الأسطر الثلاثة تعيد ⁦read()⁩ نصًا واحدًا طوله 38 حرفًا، وتعيد ⁦readline()⁩ السطر ⁦\"السطر الأول\\n\"⁩ بطول 12 حرفًا، وتعيد ⁦readlines()⁩ قائمة فيها 3 عناصر. خطأ شائع: يظن مبتدئٌ أن رمز ⁦\\n⁩ يُحذف عند القراءة فيكون طول السطر الأول 11، والصحيح أنه يبقى في آخر السطر فيكون الطول 12. في الواقع: الملف الذي يبلغ غيغابايت لا يُقرأ بـ⁦read()⁩ لأنه يُحمَّل كله في الذاكرة، بل تُقرأ أسطره واحدًا واحدًا بحلقة ⁦for line in f⁩.",
        "duration": 12
      },
      {
        "id": "with",
        "title": "with يغلق عنكم",
        "narration": "الفكرة: كتلة ⁦with⁩ تفتح الملف عند الدخول وتغلقه عند الخروج مهما جرى داخلها. على المسرح مساران يمرّان بالباب نفسه: مسار سليم ومسار ينفجر فيه خطأ في المنتصف. مثال بالأرقام: السطر ⁦with open(\"data.txt\") as f:⁩ يليه السطر ⁦process(f)⁩؛ المساران 2، وعدد الأبواب المغلقة في النهاية 2 من 2، وبعد الخطأ تكون قيمة ⁦f.closed⁩ هي ⁦True⁩. خطأ شائع: يظن مبتدئٌ أن الخطأ في منتصف الكتلة يترك الملف مفتوحًا فيلزم ⁦close()⁩ يدويًا، والصحيح أن ⁦with⁩ تغلقه في كل الأحوال حتى مع الخطأ. في الواقع: توصي وثائق ⁦Python⁩ باستخدام ⁦with⁩ عند التعامل مع الملفات لأنها تضمن الإغلاق دون كود إضافي.",
        "duration": 12
      },
      {
        "id": "encoding",
        "title": "الترميز يحفظ العربية",
        "narration": "الفكرة: الملف حروف لكنه يُخزَّن بايتات، والترميز هو الاتفاق على أي بايتات تمثل أي حرف. على المسرح كلمة عربية واحدة تعبر بوابتين: ⁦UTF-8⁩ تعيدها سليمة و⁦latin-1⁩ تشوّهها. مثال بالأرقام: كلمة ⁦مرحبا⁩ فيها 5 حروف تُكتب في ⁦UTF-8⁩ بـ10 بايتات هي ⁦D9 85 D8 B1 D8 AD D8 A8 D8 A7⁩؛ فإذا قُرئت بترميز ⁦latin-1⁩ صارت 10 رموز مشوهة بدل 5 حروف، وتظهر على المسرح ⁦Ù…Ø±Ø­Ø¨Ø§⁩. خطأ شائع: يظن مبتدئٌ أن الملف يحمل معه اسم ترميزه فيُقرأ صحيحًا من تلقاء نفسه، والصحيح أن البايتات لا تحمل اسم الترميز، فلا بد أن يتفق عليه من يكتب ومن يقرأ، كما في ⁦encoding=\"utf-8\"⁩. في الواقع: يشترط معيار ⁦JSON⁩ (⁦RFC 8259⁩) أن تُتبادل النصوص بترميز ⁦UTF-8⁩، لأن الاتفاق الصريح يمنع التخمين. سؤال سريع: كم بايتًا تشغل كلمة ⁦مرحبا⁩ في ⁦UTF-8⁩ هنا؟ أ) 5 ب) 10 ج) 12. الجواب: ب — لكل حرف من الحروف الخمسة بايتان، فالمجموع 10.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "modes",
        "title": "Three doors to a file",
        "narration": "The idea: open takes a file name and then an opening mode, and the mode is the key that decides what you may do with the file. On stage there are three doors and one key that flies from r to w to a. Worked example: in the line open(\"data.txt\", mode) the key passes 3 doors in order and each door's lamp lights the moment it arrives, while the one file data.txt waits behind all three; a file of 70 bytes becomes empty the moment it is opened with mode w, before you write a single character. Common mistake: Beginners think w adds at the end of the file like a does — in truth w wipes the whole content on open, and only a appends without wiping. In real life: the logging.FileHandler class in Python opens the log file in mode a by default so the whole history of events is kept.",
        "duration": 11
      },
      {
        "id": "write",
        "title": "Writing with write()",
        "narration": "The idea: write puts the text in the file exactly as given, with no extras, and it only moves to a new line if you write \\n yourself. On stage three lines cross the buffer and then settle on disk in one batch. Worked example: the line f.write(\"السطر الأول\" + \"\\n\") writes 12 characters (11 letters and one \\n); the three lines together are 11 + 12 + 12 = 35 characters, plus 3 \\n marks makes 38 in total, and in UTF-8 they take 70 bytes on disk. Common mistake: Beginners think write drops to a new line automatically the way print does — in truth write(\"a\") then write(\"b\") give ab on a single line. In real life: the buffer cuts the number of writes to the slow disk, which is why the text may not show in the file until it is closed or the buffer is flushed.",
        "duration": 11
      },
      {
        "id": "read",
        "title": "Three grades of reading",
        "narration": "The idea: Reading comes in three grades on the same file: read() returns all the content as one string, readline() returns one line, and readlines() returns a list of lines. On stage each pours into its own vessel. Worked example: on our three-line file, read() returns one string 38 characters long, readline() returns the line \"السطر الأول\\n\" which is 12 characters long, and readlines() returns a list of 3 items. Common mistake: Beginners think the \\n mark is dropped on reading so the first line would have length 11 — in truth it stays at the end of the line, so the length is 12. In real life: a file that is a gigabyte is not read with read() because all of it would load into memory; its lines are read one at a time with a for line in f loop.",
        "duration": 12
      },
      {
        "id": "with",
        "title": "with closes for you",
        "narration": "The idea: A with block opens the file on entry and closes it on exit, whatever happens inside. On stage two lanes pass through the same door: a smooth one and one where an error explodes midway. Worked example: the line with open(\"data.txt\") as f: is followed by the line process(f); there are 2 lanes, the number of doors closed at the end is 2 of 2, and after the error the value of f.closed is True. Common mistake: Beginners think an error in the middle of the block leaves the file open so close() is needed by hand — in truth with closes it in every case, even on error. In real life: the Python documentation recommends using with when dealing with files because it guarantees closing without extra code.",
        "duration": 12
      },
      {
        "id": "encoding",
        "title": "Encoding keeps Arabic safe",
        "narration": "The idea: A file holds letters but is stored as bytes, and the encoding is the agreement on which bytes stand for which letter. On stage one Arabic word crosses two gates: UTF-8 returns it intact and latin-1 mangles it. Worked example: the word مرحبا has 5 letters and in UTF-8 it is written as 10 bytes, D9 85 D8 B1 D8 AD D8 A8 D8 A7; read with latin-1 it becomes 10 garbled symbols instead of 5 letters, and the stage shows Ù…Ø±Ø­Ø¨Ø§. Common mistake: Beginners think a file carries its own encoding name and so reads back correctly by itself — in truth bytes carry no encoding name, so the writer and the reader must agree on one, as with encoding=\"utf-8\". In real life: the JSON standard (RFC 8259) requires text to be exchanged in UTF-8, because an explicit agreement prevents guessing. Quick check: how many bytes does the word مرحبا take in UTF-8 here? a) 5 b) 10 c) 12. Answer: b — each of the five letters takes two bytes, so the total is 10.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "سطر نصّي ينساب من البرنامج إلى ملف مفتوح بوضع w، وكتلة with تُغلقه بضوء أخضر عند الخروج",
    "en": "A text line streams from the program into a file opened in mode w, and the with block closes it with a green light on exit"
  }
};
