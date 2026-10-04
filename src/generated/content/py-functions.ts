/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept py-functions — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const pyFunctions: BilingualConcept = {
  "meta": {
    "id": "py-functions",
    "module": "python",
    "phase": 2,
    "order": 3,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "الدوال",
    "tagline": "def — صناديق الأكواد القابلة لإعادة الاستخدام",
    "overview": [
      "حين يتكرر منطق بعينه في أماكن كثيرة، يُستخرج ويُسمّى ويعيش مرة واحدة: هذه الدالة (Function). كلمة def تفتتح التعريف: اسم تختارونه، ثم معاملات (Parameters) بين قوسين وهي أسماء مؤقتة للمدخلات، ثم جسم متزاح تحت النقطتين. وبعد التعريف تنادون الدالة باسمها فتُنفَّذ: القيم التي تمررونها عند النداء تسمى الوسائط (Arguments) — فالمعامل اسمٌ في التعريف، والوسيطة قيمةٌ في الاستدعاء.",
      "وللدالة قيمة إرجاع: أمر return يرمي النتيجة إلى مستدعيها وينهي التنفيذ في الحال — وما بعد return داخل الجسم لا يُنفَّذ. والدالة التي تخلو من return تعيد None بصمت. ويمكن لمعامل أن يحمل قيمة افتراضية في التعريف نفسه، فيغدو النداء بلا هذه الوسيطة ممكنًا. والنطاق (Scope) قانون داخلي: الأسماء التي تولد داخل الدالة محلية تعيش فيها وتموت بانتهائها، ولا يراها العالم الخارجي.",
      "وحين يبحث بايثون عن اسم فإنه يمشي في مسار ثابت يعرف بالاختصار LEGB: المحلي (Local)، ثم المحيط (Enclosing)، ثم الشامل (Global)، ثم المدمج (Built-in) — وأول موضع يجد فيه الاسم يفوز به البحث. وأول سلسلة نصية داخل الجسم لها مكانة خاصة: إنها التوثيق (Docstring) — سطر يشرح ما تفعله الدالة، تقرؤه الدالة help() وتلتقطه أدوات التوثيق. دالة بلا docstring تعمل؛ ودالة بها تُفهم — والفرق بين الأمرين هو فرق المشاريع الكبيرة."
    ],
    "analogy": {
      "title": "وصفة القهوة في المقهى",
      "text": "صاحب المقهى لا يعيد شرح خطوات القهوة العربية لكل زبون: الوصفة مكتوبة مرة واحدة على اللوح — هذه def. والزبون ينادي: «قهوة عربية، ثلاثة فناجيل» — النداء والوسائط. وعدد الفناجين معامل بقيمة افتراضية: من لم يحدد العدد أخذ المعتاد. والمقادير داخل المطبخ لا يراها الجالسون — هذا النطاق المحلي — وكل ما يخرج إليهم فنجالٌ واحد: القيمة المرجعة."
    },
    "keyTerms": [
      {
        "term": "def",
        "ar": "التعريف",
        "definition": "الكلمة المفتاحية التي تبدأ تعريف الدالة واسمها ومعاملاتها."
      },
      {
        "term": "Parameter",
        "ar": "المعامل",
        "definition": "اسم مؤقت للمدخل يُكتب في تعريف الدالة بين القوسين."
      },
      {
        "term": "Argument",
        "ar": "الوسيطة",
        "definition": "القيمة الفعلية التي تُمرَّر إلى الدالة عند استدعائها."
      },
      {
        "term": "return",
        "ar": "الإرجاع",
        "definition": "يعيد النتيجة إلى المستدعي وينهي تنفيذ الدالة فورًا."
      },
      {
        "term": "Scope",
        "ar": "النطاق",
        "definition": "حيّز حياة الاسم؛ والبحث فيه يسير LEGB من المحلي إلى المدمج."
      },
      {
        "term": "Docstring",
        "ar": "سلسلة التوثيق",
        "definition": "أول نص في جسم الدالة يوثق عملها وتعرضه help()."
      }
    ],
    "realWorld": [
      "لغة بايثون تحمل معها نحو سبعين دالة مدمجة جاهزة مثل print و len و input — كلها تعريفات قائمة في الوحدة builtins بلا أي استيراد.",
      "التوثيق (Docstring) موصوف في PEP 257، وهو ما يعرضه أمر help() وأداة pydoc وأغلب مولدات الوثائق مثل Sphinx في المشاريع الكبرى.",
      "مكتبة requests التي تُنزَّل ملايين المرات شهريًا إنشاءٌ كله حول نداء دالة واحد: r = requests.get(url) — دالة تأخذ وسائط وتعيد كائنًا، بالقواعد نفسها التي تكتبون بها أول دالة لكم."
    ]
  },
  "en": {
    "title": "Functions",
    "tagline": "def — reusable code blocks",
    "overview": [
      "When a particular logic repeats in many places, it gets extracted, named, and made to live once: that is a function. The word def opens the definition: a name you choose, then parameters in parentheses — temporary names for the inputs — then an indented body beneath the colon. After the definition you call the function by name and it runs: the values you pass at the call site are the arguments — a parameter is a name in the definition, an argument is a value in the call.",
      "A function has a return value: the return command throws the result back to its caller and ends execution on the spot — code after return inside the body never runs. And a function without return hands back None in silence. A parameter may carry a default value in the definition itself, which makes calling without that argument perfectly legal. And scope is the internal law: names born inside the function are local, living and dying within it, invisible to the outside world.",
      "When Python searches for a name it walks a fixed path known by the acronym LEGB: Local, then Enclosing, then Global, then Built-in — and the first place the name is found wins the lookup. The first string inside the body holds a special office: it's the docstring — a line explaining what the function does, read by help() and harvested by documentation tools. A function without a docstring still works; a function with one gets understood — and in large projects that difference is everything."
    ],
    "analogy": {
      "title": "The coffee recipe at the café",
      "text": "The café owner doesn't re-explain Arabic coffee steps to every customer: the recipe is written once on the board — that's def. A customer calls out: \"Arabic coffee, three cups\" — the call and its arguments. And the cup count is a parameter with a default: whoever doesn't specify a number gets the house standard. The measurements inside the kitchen are invisible to the seated guests — that's local scope — and all that comes out to them is a single cup: the return value."
    },
    "keyTerms": [
      {
        "term": "def",
        "ar": "def",
        "definition": "The keyword that begins a function's definition, name and parameters."
      },
      {
        "term": "Parameter",
        "ar": "Parameter",
        "definition": "A temporary input name written in the function's definition between the parentheses."
      },
      {
        "term": "Argument",
        "ar": "Argument",
        "definition": "The actual value passed into the function when calling it."
      },
      {
        "term": "return",
        "ar": "return",
        "definition": "Sends the result back to the caller and ends the function's execution at once."
      },
      {
        "term": "Scope",
        "ar": "Scope",
        "definition": "A name's zone of life; lookup walks LEGB from local to built-in."
      },
      {
        "term": "Docstring",
        "ar": "Docstring",
        "definition": "The first text in a function's body documenting it, displayed by help()."
      }
    ],
    "realWorld": [
      "Python ships with roughly seventy ready built-in functions like print, len and input — all living definitions in the builtins module, requiring no import at all.",
      "Docstrings are specified in PEP 257 and are what help(), the pydoc tool and most documentation generators like Sphinx display in major projects.",
      "The requests library, downloaded millions of times monthly, is built around one function call: r = requests.get(url) — a function taking arguments and returning an object, by the very rules you used to write your first function."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "define",
        "title": "آلة تحمل اسمًا",
        "narration": "أمامكم آلة تحمل الاسم greet ومعاملها name بين قوسين. تعريف def لا ينفّذ شيئًا بعد — الجسم مخفي داخل الآلة بانتظار أول نداء. الجهاز الآن جاهز لا يعمل.",
        "duration": 10
      },
      {
        "id": "call",
        "title": "النداء وتمرير الوسيطة",
        "narration": "الآن النداء: greet(\"سارة\") — الوسيطة \"سارة\" تتقدم فتحل محل المعامل name، والآلة تدور: كل سطر في الجسم ينفَّذ بهذه القيمة. تتغير الوسيطة تتغير النتيجة — الجسم واحد والمدخلات لا تنتهي.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "الإرجاع ينهي التنفيذ",
        "narration": "شريط النتيجة يخرج من فتحة الآلة: أمر return أطلق القيمة إلى الخارج وأطفأ الآلة في الحال. لاحظوا السطر الذي بعد return داخل الجسم: لم يُلمس أبدًا. ولو خلت الدالة من return لخرج None صامتًا.",
        "duration": 12
      },
      {
        "id": "default-scope",
        "title": "قيمة افتراضية ونطاق محلي",
        "narration": "الآن معاملان: count و cups = 3 — النداء بوسيطة واحدة يكفي، والقيمة الافتراضية تسد الفراغ. وفي نافذة النطاق: الأسماء الداخلية تضيء داخل الآلة وحدها، وخارجها لا أثر لها — ما يولد في الدالة يموت بانتهائها.",
        "duration": 13
      },
      {
        "id": "docstring",
        "title": "سطر يوثق الآلة",
        "narration": "أول سطر داخل الجسم مضيء بلون التوثيق: docstring يشرح وظيفة الدالة بأسلوب الإنسان. حين تستدعون help() يظهر هذا النص بعينه — التوثيق ليس تعليقًا مهمَلًا بل واجهة الدالة أمام العالم.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "define",
        "title": "A machine with a name",
        "narration": "Before you stands a machine bearing the name greet with its parameter name in parentheses. The def definition executes nothing yet — the body hides inside the machine awaiting its first call. The device is ready, not running.",
        "duration": 10
      },
      {
        "id": "call",
        "title": "Calling and passing the argument",
        "narration": "Now the call: greet(\"Sara\") — the argument \"Sara\" steps forward, takes the parameter name's place, and the machine spins: every line of the body runs with this value. Change the argument and the result changes — one body, endless inputs.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "Return ends execution",
        "narration": "A result ribbon slides out of the machine's slot: the return command launched the value outward and shut the machine down on the spot. Notice the line after return inside the body: it was never touched. Had the function lacked return, None would have slipped out silently.",
        "duration": 12
      },
      {
        "id": "default-scope",
        "title": "A default and a local scope",
        "narration": "Two parameters now: count and cups = 3 — a call with one argument suffices, and the default fills the gap. In the scope window, the internal names glow inside the machine alone, with no trace of them outside — what's born in the function dies with it.",
        "duration": 13
      },
      {
        "id": "docstring",
        "title": "The line that documents",
        "narration": "The first line inside the body glows in documentation color: a docstring explaining the function's job in human style. Call help() and this exact text appears — documentation isn't a neglected comment but the function's interface to the world.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "النداء يمرر الوسيطة إلى الآلة فتدور وترمي النتيجة عبر return ثم تعود جاهزة لنداء جديد",
    "en": "A call passes an argument into the machine, which spins, throws the result out via return, and returns ready for the next call"
  }
};
