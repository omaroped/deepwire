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
        "narration": "الفكرة: حين يفشل سطر ترفع ⁦Python⁩ استثناءً، وهو كائن خطأ، ويتوقف البرنامج عند ذلك السطر فلا يُنفَّذ ما بعده. على المسرح خط زمني من 5 محطات يحيا ثم يموت عند الانفجار. مثال بالأرقام: تنجح المحطتان ⁦start⁩ و⁦load⁩، وتفشل المحطة الثالثة ⁦int(\"\")⁩ برسالة ⁦ValueError: invalid literal for int() with base 10: ''⁩، فتبقى المحطتان ⁦save()⁩ و⁦done⁩ بلا تنفيذ: 2 نجحتا و1 فشلت و2 لم تُنفَّذ. خطأ شائع: يظن مبتدئٌ أن البرنامج يكمل الأسطر التالية رغم الخطأ، والصحيح أنه يتوقف كله عند السطر الفاشل ما لم يوجد من يلتقط الخطأ. في الواقع: نص ⁦Traceback⁩ الذي يطبعه ⁦Python⁩ يخبركم بنوع الخطأ وبالسطر الذي سقط عنده، وهو أول ما يُقرأ عند البحث عن عطل.",
        "duration": 11
      },
      {
        "id": "catch",
        "title": "شبكة try / except",
        "narration": "الفكرة: الكتلة ⁦try⁩ تحمي السطر الخطر، والكتلة ⁦except⁩ تحدد ماذا يحدث إن رُفع الخطأ فيتابع البرنامج بعدها. على المسرح تُمدّ شبكة تلتقط كرة الخطأ الحمراء. مثال بالأرقام: السطر ⁦try:  n = int(\"\")⁩ يرفع ⁦ValueError⁩، فيُنفَّذ السطر ⁦except ValueError:  n = 0⁩، وتظهر على المسرح البطاقة ⁦n = 0⁩ ويتابع البرنامج بـ⁦n⁩ تساوي 0. خطأ شائع: يظن مبتدئٌ أن ⁦try⁩ تمنع حدوث الخطأ أصلًا، والصحيح أن الخطأ يحدث فعلًا ثم تلتقطه ⁦except⁩ فتحوّله إلى خطة بديلة. في الواقع: حقول الأرقام التي يكتبها المستخدم هي أشهر مصدر لـ⁦ValueError⁩، ولهذا تُحاط عادةً بـ⁦try⁩ و⁦except⁩.",
        "duration": 11
      },
      {
        "id": "types",
        "title": "التقطوا النوع المحدد",
        "narration": "الفكرة: لكل خطأ نوع واسمه يكشف سببه، و⁦except⁩ تلتقط النوع المحدد الذي تسمّيه فقط. على المسرح أربعة أنواع في أربعة صفوف، تطير نقطة ⁦ValueError⁩ إلى صفها فيتوهج ويُرسم عليه صح. مثال بالأرقام: النوع ⁦ValueError⁩ يأتي من ⁦int(\"\")⁩، و⁦KeyError⁩ من ⁦user[\"x\"]⁩ برسالة ⁦'x'⁩، و⁦IndexError⁩ من ⁦lst[99]⁩ على قائمة من 3 عناصر برسالة ⁦list index out of range⁩، و⁦FileNotFoundError⁩ من ⁦open(\"x\")⁩ برسالة ⁦No such file or directory: 'x'⁩؛ أي 4 أنواع وسطر التقاط واحد يطابق واحدًا منها. خطأ شائع: يظن مبتدئٌ أن ⁦except ValueError:⁩ تلتقط كل الأخطاء، والصحيح أنها تلتقط ⁦ValueError⁩ فقط، أما ⁦KeyError⁩ فيمرّ من أمامها ويُوقف البرنامج. في الواقع: التقاط النوع المحدد يمنع إخفاء أخطاء لم تكونوا تتوقعونها، فتظهر أمامكم بدل أن تضيع بصمت.",
        "duration": 12
      },
      {
        "id": "else-finally",
        "title": "else و finally",
        "narration": "الفكرة: بعد ⁦try⁩ يجتمع ثلاثة مسارات: ⁦else⁩ تعمل إذا نجحت المحاولة، و⁦except⁩ تعمل إذا فشلت، و⁦finally⁩ تعمل في الحالتين. على المسرح تنتهي الحارتان، حارة النجاح وحارة الخطأ، عند الشريط ⁦finally⁩ فيومض مرتين. مثال بالأرقام: جرّبنا مدخلين، ⁦\"7\"⁩ نجح فمرّ بـ⁦else⁩ ثم ⁦finally⁩، و⁦\"x\"⁩ فشل فمرّ بـ⁦except⁩ ثم ⁦finally⁩؛ فكانت النتيجة ⁦else, finally, except, finally⁩، وعدد مرات تنفيذ ⁦finally⁩ 2 من 2 محاولة. خطأ شائع: يظن مبتدئٌ أن ⁦finally⁩ تعمل عند الفشل فقط، أو أن ⁦else⁩ و⁦except⁩ تعملان معًا، والصحيح أن واحدة منهما فقط تعمل ثم ⁦finally⁩ دائمًا. في الواقع: الأعمال التي يجب أن تحدث مهما كانت النتيجة، كإغلاق ملف أو اتصال، توضع في ⁦finally⁩.",
        "duration": 12
      },
      {
        "id": "raise",
        "title": "raise تبثّ خطأكم",
        "narration": "الفكرة: ⁦raise⁩ تتيح لكم أن ترفعوا الخطأ بأنفسكم حين ترون قيمة مستحيلة، برسالة واضحة، بدل الصمت المضلل. على المسرح تُقذف كرة الخطأ بقوس عالٍ فتستقبلها الشبكة التي في الأعلى. مثال بالأرقام: عند ⁦set_age(-5)⁩ يكون الشرط ⁦age < 0⁩ صحيحًا لأن ‎-5 أقل من 0، فيُنفَّذ السطر ⁦raise ValueError(\"عمر مستحيل\")⁩ وتصل الرسالة ⁦عمر مستحيل⁩ إلى من ينادي الدالة. خطأ شائع: يظن مبتدئٌ أن ⁦raise⁩ تعني أن في الكود عطلًا لا علاج له، والصحيح أنها خطأ مقصود يستطيع من يستدعي الدالة أن يلتقطه بـ⁦except ValueError⁩ ويتصرف. في الواقع: فلسفة ⁦EAFP⁩ في ⁦Python⁩ أن تجرّبوا ثم تلتقطوا الخطأ بدل أن تفحصوا كل شيء مسبقًا، ولهذا ترفع المكتبات ⁦ValueError⁩ لمن يمرّر لها قيمة مرفوضة. سؤال سريع: ماذا يحدث عند تنفيذ ⁦set_age(-5)⁩؟ أ) تعيد ⁦-5⁩ ب) ترفع ⁦ValueError⁩ برسالة ⁦عمر مستحيل⁩ ج) تطبع ⁦0⁩. الجواب: ب — لأن ‎-5 < 0 صحيحة فيصل التنفيذ إلى سطر ⁦raise⁩.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "crash",
        "title": "The error halts everything",
        "narration": "The idea: When a line fails, Python raises an exception, which is an error object, and the program stops at that line so nothing after it runs. On stage a timeline of 5 stops is alive and then dies at the blast. Worked example: the stops start and load succeed, and the third stop int(\"\") fails with the message ValueError: invalid literal for int() with base 10: '', so the stops save() and done never run: 2 succeeded, 1 failed and 2 never ran. Common mistake: Beginners think the program carries on with the lines after the error — in truth it stops entirely at the failing line unless something catches the error. In real life: the Traceback text Python prints tells you the type of the error and the line it fell on, which is the first thing to read when hunting a fault.",
        "duration": 11
      },
      {
        "id": "catch",
        "title": "The try / except net",
        "narration": "The idea: The try block shelters the risky line, and the except block says what happens if the error is raised so the program carries on afterwards. On stage a net is stretched to catch the red error ball. Worked example: the line try:  n = int(\"\") raises ValueError, so the line except ValueError:  n = 0 runs, the card n = 0 appears on stage and the program carries on with n equal to 0. Common mistake: Beginners think try prevents the error from happening at all — in truth the error really happens and except then catches it and turns it into a fallback plan. In real life: number fields that users type into are the best-known source of ValueError, which is why they are usually wrapped in try and except.",
        "duration": 11
      },
      {
        "id": "types",
        "title": "Catch the specific type",
        "narration": "The idea: Every error has a type whose name reveals its cause, and except catches only the specific type you name. On stage four types sit in four rows; a ValueError dot flies to its row, which glows and gets a check mark. Worked example: the type ValueError comes from int(\"\"), KeyError from user[\"x\"] with the message 'x', IndexError from lst[99] on a list of 3 items with the message list index out of range, and FileNotFoundError from open(\"x\") with the message No such file or directory: 'x'; that is 4 types and one catching line that matches exactly one of them. Common mistake: Beginners think except ValueError: catches every error — in truth it catches ValueError only, while a KeyError passes right by it and halts the program. In real life: catching the specific type stops you hiding errors you never expected, so they show up in front of you instead of vanishing silently.",
        "duration": 12
      },
      {
        "id": "else-finally",
        "title": "else and finally",
        "narration": "The idea: After try three paths meet: else runs if the attempt succeeded, except runs if it failed, and finally runs in both cases. On stage the two lanes, success and error, both end at the finally rail, which flashes twice. Worked example: we tried two inputs, \"7\" succeeded so it went through else then finally, and \"x\" failed so it went through except then finally; the result was else, finally, except, finally, and finally ran 2 times out of 2 attempts. Common mistake: Beginners think finally runs only on failure, or that else and except run together — in truth only one of them runs, then finally always. In real life: work that must happen whatever the outcome, such as closing a file or a connection, goes in finally.",
        "duration": 12
      },
      {
        "id": "raise",
        "title": "raise broadcasts your error",
        "narration": "The idea: raise lets you throw the error yourself when you see an impossible value, with a clear message, instead of a misleading silence. On stage the error ball is hurled in a high arc and the net above receives it. Worked example: at set_age(-5) the condition age < 0 is true because -5 is below 0, so the line raise ValueError(\"عمر مستحيل\") runs and the message عمر مستحيل reaches whoever called the function. Common mistake: Beginners think raise means the code has an unfixable fault — in truth it is a deliberate error that the caller can catch with except ValueError and act on. In real life: Python's EAFP philosophy is to try and then catch the error instead of checking everything beforehand, which is why libraries raise ValueError at anyone who passes them a rejected value. Quick check: what happens when set_age(-5) runs? a) it returns -5 b) it raises ValueError with the message عمر مستحيل c) it prints 0. Answer: b — because -5 < 0 is true, execution reaches the raise line.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "شرارة حمراء تُرفع من سطر داخل try فتطير حتى تلتقطها شبكة except ويتحوّل إنذارها إلى ضوء أخضر",
    "en": "A red spark raised from a line inside try flies until the except net catches it and its alarm turns to green light"
  }
};
