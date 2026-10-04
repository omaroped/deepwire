/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-exceptions — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyExceptions: BilingualConcept = {
  "meta": {
    "id": "py-exceptions",
    "module": "python",
    "phase": 4,
    "order": 4,
    "minutes": 8,
    "difficulty": 3
  },
  "ar": {
    "title": "الاستثناءات",
    "tagline": "try و except — التعامل مع الأخطاء",
    "overview": [
      "الأخطاء ليست عارًا في البرمجة بل رسائل صريحة من اللغة: حوّلتم نصًا ليس رقمًا إلى رقم، طلبتم مفتاحًا غير موجود في القاموس، فتحتم ملفًا ليس في مكانه. في بايثون يظهر الخطأ بأسلوب اسمه رفع استثناء (Raising an Exception): كائن من نوع معيّن يُرفع في اللحظة الحاسمة، فيتوقف التنفيذ فورًا إن لم يتلقفه أحد. وبالكلمتين المفتاحيتين try و except تبنون شبكة التلقّي: الشيفرة المحفوفة بالمخاطر داخل try، وخطة الإنقاذ داخل except.",
      "للشبكة ترتيب كامل من أربع كلمات: try يحتضن الشيفرة الخطرة، و except يلتقط نوعًا محددًا مثل ValueError أو KeyError أو FileNotFoundError أو TypeError، و else يُنفَّذ حين لا يقع أي خطأ، و finally يُنفَّذ دائمًا — خطأً أو سلامةً — فهو المكان الطبيعي لإغلاق الملفات. ويستطيع برنامجكم بثّ استثناءاته بنفسه بكلمة raise حين يكتشف أمرًا غير مقبول، فيصنع خطأه الواضح بدل صمت مضلل. والتقاط النوع المحدد أدب مهني: except بلا نوع يبتلع كل شيء، حتى الأخطاء الإملائية التي كنتم تريدون رؤيتها.",
      "وتقف وراء هذا كله فلسفة مجتمع بايثون: من الأسهل طلب المغفرة من الإذن (EAFP) — جرّبوا العمل مباشرةً، وإن انفجر خطأ فتلقّفوه وعالجوه، بدل فحص كل شرط قبل كل خطوة على طريقة LBYL. الاستثناءات بهذا المعنى ليست طوارئ بل تدفق تحكم منظم: كائن صغير يطير عبر أطر البرنامج حاملًا رسالة دقيقة عما انكسر وأين. والبرنامج المحترف ليس الذي لا يخطئ أبدًا، بل الذي يعرف بالضبط ماذا يفعل حين يقع الخطأ."
    ],
    "analogy": {
      "title": "شبكة البهلوان في ساحة العرض",
      "text": "البهلوان لا يتدرب على الأرض خوفًا من السقوط، بل يصعد الحبل عاليًا لأن تحته شبكة أمان: إن تعثّر سقط في الشبكة ونهض وصعد من جديد — والعرض لا يُلغى. كتلة try هي القفزة، و except هي الشبكة الممدودة لنوع سقوط بعينه، و finally هو بساط العرض الذي يُلَف دائمًا في النهاية سقط البهلوان أم أبهج الجمهور. هكذا تُكتب البرامج الجسورة: لا بالخوف قبل كل خطوة، بل بشبكة جاهزة تحت كل قفزة."
    },
    "keyTerms": [
      {
        "term": "Exception",
        "ar": "الاستثناء",
        "definition": "كائن يُرفع عند الخطأ يحمل نوعه ورسالته ويوقف التنفيذ حتى يُلتقط."
      },
      {
        "term": "try / except",
        "ar": "المحاولة والالتقاط",
        "definition": "ثنائي يحيط بالشيفرة الخطرة ويحدد ماذا يُفعل إن انفجرت."
      },
      {
        "term": "finally",
        "ar": "النهاية الحتمية",
        "definition": "كتلة تُنفَّذ دائمًا مهما كان مصير المحاولة — خطأً أو سلامةً."
      },
      {
        "term": "raise",
        "ar": "الرفع",
        "definition": "الكلمة التي تبثّون بها استثناءكم الخاص عند شرط غير مقبول."
      },
      {
        "term": "ValueError",
        "ar": "خطأ القيمة",
        "definition": "الاستثناء الذي يُرفع حين تكون القيمة بنوع صحيح لكن بمحتوى غير صالح مثل int(\"abc\")."
      },
      {
        "term": "EAFP",
        "ar": "فلسفة المغفرة",
        "definition": "«من الأسهل طلب المغفرة من الإذن»: جرّبوا ثم عالجوا الخطأ إن وقع."
      }
    ],
    "realWorld": [
      "منذ بايثون 3.3 أصبح FileNotFoundError نوعًا مستقلًا يرث من OSError، فصار التمييز بين ملف غائب وخطأ صلاحيات أمرًا سهلًا في كتلة except واحدة.",
      "ما تضغطونه من Ctrl+C يرفع KeyboardInterrupt الذي يرث من BaseException لا من Exception — لهذا يفلت من except Exception ويوقف البرنامج فعلًا.",
      "إطار العمل Django يلتقط الاستثناءات غير المعالجة ويعيد صفحة الخطأ 500 للمتصفح، ويكتب أثرها الكامل في سجل الأخطاء ليتحقق منه المطورون لاحقًا."
    ]
  },
  "en": {
    "title": "Exceptions",
    "tagline": "try and except — handling errors",
    "overview": [
      "Errors are not a shame in programming but the language's plain messages: you converted text that isn't a number into a number, requested a key missing from the dictionary, opened a file that isn't there. In Python the error appears through a behavior called raising an exception: an object of a specific type is raised at the critical moment, and execution halts instantly unless someone catches it. With the keywords try and except you build a catching net: the risky code inside try, the rescue plan inside except.",
      "The net has a full four-word order: try embraces the risky code; except catches a specific type like ValueError, KeyError, FileNotFoundError or TypeError; else runs when no error occurs; and finally runs always — error or not — the natural home for closing files. Your program can broadcast exceptions of its own with the raise keyword when it discovers something unacceptable, crafting a clear error instead of misleading silence. And catching specific types is professional manners: a bare except swallows everything, even the typos you'd have wanted to see.",
      "Behind all this stands the Python community's philosophy: EAFP — Easier to Ask Forgiveness than Permission — attempt the action directly, and if an error explodes, catch and handle it, instead of checking every condition before every step, LBYL-style. In that sense exceptions aren't emergencies but organized control flow: a small object flying across program frames carrying a precise message about what broke and where. The professional program isn't the one that never errs; it's the one that knows exactly what to do when the error lands."
    ],
    "analogy": {
      "title": "The acrobat's net in the show ring",
      "text": "The acrobat doesn't train on the ground for fear of falling; she climbs the rope high because a safety net waits below: stumble, and she drops into the net, rises, and climbs again — the show goes on. The try block is the leap, except is the net stretched for one particular kind of fall, and finally is the ring's mat that always gets rolled up afterwards, whether the acrobat fell or thrilled the crowd. That's how bold programs are written: not by fearing every step, but by keeping a net ready under every leap."
    },
    "keyTerms": [
      {
        "term": "Exception",
        "ar": "Exception",
        "definition": "An object raised on error, carrying its type and message, halting execution until caught."
      },
      {
        "term": "try / except",
        "ar": "Try and catch",
        "definition": "The pair surrounding risky code and defining what happens if it explodes."
      },
      {
        "term": "finally",
        "ar": "finally",
        "definition": "A block that always runs whatever the attempt's fate — error or safety."
      },
      {
        "term": "raise",
        "ar": "raise",
        "definition": "The keyword that broadcasts your own exception when a condition is unacceptable."
      },
      {
        "term": "ValueError",
        "ar": "Value error",
        "definition": "The exception raised when a value has the right type but invalid content, like int(\"abc\")."
      },
      {
        "term": "EAFP",
        "ar": "The forgiveness philosophy",
        "definition": "\"Easier to ask forgiveness than permission\": attempt first, then handle the error if it happens."
      }
    ],
    "realWorld": [
      "Since Python 3.3, FileNotFoundError is its own type inheriting from OSError, so distinguishing an absent file from a permissions error became easy in a single except block.",
      "Pressing Ctrl+C raises KeyboardInterrupt, which inherits from BaseException, not Exception — which is why it slips past except Exception and truly stops the program.",
      "The Django framework catches unhandled exceptions, returns a 500 error page to the browser, and writes the full traceback to the error log for developers to inspect later."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "crash",
        "title": "الخطأ يوقف كل شيء",
        "narration": "السطر int(\"abc\") يُنفَّذ الآن: بايثون ترفع كائنًا أحمر من نوع ValueError فيتوقف البرنامج كله فورًا — الأسطر التالية لا تُنفَّذ أبدًا. دون شبكة، خطأ صغير يُسقط برنامجًا كاملًا.",
        "duration": 11
      },
      {
        "id": "catch",
        "title": "شبكة try / except",
        "narration": "السطر الخطير نفسه محتمٍ الآن داخل try، وتحته except ValueError ممدودة. انظروا: الاستثناء يُرفع لكن الشبكة تتلقفه، وتُنفَّذ خطة الإنقاذ، ثم يواصل البرنامج أسطره التالية كأن شيئًا لم يكن.",
        "duration": 11
      },
      {
        "id": "types",
        "title": "التقطوا النوع المحدد",
        "narration": "أربعة أنواع شائعة تمرّ أمامكم: ValueError لقيمة فاسدة، و KeyError لمفتاح غائب، و FileNotFoundError لملف مفقود، و TypeError لنوع متضارب. كل نوع رسالة مختلفة — والمعالج الجيد يقرأ الرسالة قبل أن يرد.",
        "duration": 12
      },
      {
        "id": "else-finally",
        "title": "else و finally",
        "narration": "مسارَان يظهران معًا: حين تنجح المحاولة تُنفَّذ كتلة else بعد try، وحين تفشل تُنفَّذ except — أما finally فيُنفَّذ في المسارين معًا. انظروا إلى الأسفل: إغلاق الملف داخل finally يعمل دائمًا، أيهما كان المصير.",
        "duration": 12
      },
      {
        "id": "raise",
        "title": "raise تبثّ خطأكم",
        "narration": "دالة set_age(-5) تُستدعى الآن: الشرط اكتشف عمرًا مستحيلًا، وسطر raise ValueError(\"عمر غير صالح\") يرفع كائنًا أحمر يحمل الرسالة كاملة. هكذا يصنع المحترف خطأه الواضح بدل الصمت المضلل — ثم يبني على فلسفة EAFP: جرّبوا، وتلقّفوا.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "crash",
        "title": "The error halts everything",
        "narration": "The line int(\"abc\") is executing now: Python raises a red object of type ValueError and the whole program stops instantly — the following lines never run at all. Without a net, one small error fells an entire program.",
        "duration": 11
      },
      {
        "id": "catch",
        "title": "The try / except net",
        "narration": "The same dangerous line is now sheltered inside try, with except ValueError stretched beneath it. Watch: the exception is raised, but the net catches it, the rescue plan runs, and the program continues to its next lines as if nothing happened.",
        "duration": 11
      },
      {
        "id": "types",
        "title": "Catch the specific type",
        "narration": "Four common types pass before you: ValueError for a corrupt value, KeyError for a missing key, FileNotFoundError for a lost file, TypeError for conflicting types. Each type is a different message — and a good handler reads the message before answering.",
        "duration": 12
      },
      {
        "id": "else-finally",
        "title": "else and finally",
        "narration": "Two paths appear together: when the attempt succeeds, the else block runs after try; when it fails, except runs — while finally runs on both paths alike. Look below: closing the file inside finally always happens, whichever the fate.",
        "duration": 12
      },
      {
        "id": "raise",
        "title": "raise broadcasts your error",
        "narration": "The function set_age(-5) is being called now: the condition caught an impossible age, and the line raise ValueError(\"invalid age\") raises a red object carrying the full message. That's how a professional crafts a clear error instead of misleading silence — then builds on the EAFP philosophy: attempt, and catch.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "شرارة حمراء تُرفع من سطر داخل try فتطير حتى تلتقطها شبكة except ويتحوّل إنذارها إلى ضوء أخضر",
    "en": "A red spark raised from a line inside try flies until the except net catches it and its alarm turns to green light"
  }
};
