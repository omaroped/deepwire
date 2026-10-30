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
        "narration": "الفكرة: السطر ⁦def⁩ يعرّف دالة باسمها ومعاملها ويحفظها لوقت لاحق، لكنه لا ينفّذ جسمها. على المسرح السطر ⁦def greet(name):⁩ وآلة تحمل الاسم ⁦greet⁩ يرسم هيكلها نفسه، وتحتها عبارة «عُرِّفت ولم تُنفَّذ». مثال بالأرقام: للدالة معامل واحد هو ⁦name⁩، وعدد أسطر جسمها المنفَّذة بعد التعريف 0. خطأ شائع: يظن مبتدئٌ أن ⁦def⁩ تطبع أو تشغّل ما في الجسم فور كتابتها، والصحيح أنها تحفظ الدالة فقط ولا يعمل الجسم إلا عند النداء. في الواقع: وضع ⁦print⁩ داخل جسم الدالة لا يطبع شيئًا عند التعريف، وإنما عند أول نداء.",
        "duration": 10
      },
      {
        "id": "call",
        "title": "النداء وتمرير الوسيطة",
        "narration": "الفكرة: النداء ⁦greet(\"سارة\")⁩ يمرّر الوسيطة فتحل مكان المعامل داخل إطار جديد، ثم ينفَّذ الجسم بهذه القيمة. على المسرح السطر ⁦greet(\"سارة\")⁩ فتنزلق الشارة ⁦\"سارة\"⁩ إلى قمع الآلة، ويظهر في الإطار المحلي السطر ⁦name = \"سارة\"⁩. مثال بالأرقام: وسيطة واحدة تدخل معاملًا واحدًا، فتصير ⁦name⁩ تساوي ⁦\"سارة\"⁩ طوال هذا النداء، وطول هذه القيمة 4 أحرف، ولكل نداء إطار جديد. خطأ شائع: يظن مبتدئٌ أن النداء ⁦greet()⁩ بلا وسيطة يمر بسلام، والصحيح أنه يرفع ⁦TypeError: greet() missing 1 required positional argument: 'name'⁩. في الواقع: الدالة نفسها تخدم أي اسم تمرره لها، فالجسم واحد والمدخلات كثيرة.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "الإرجاع ينهي التنفيذ",
        "narration": "الفكرة: ⁦return⁩ يُخرج القيمة إلى مكان النداء وينهي تنفيذ الدالة في الحال، فلا يعمل أي سطر بعده. على المسرح السطر ⁦return greeting⁩ يطلق شريط النتيجة ⁦\"أهلًا سارة\"⁩ من الآلة إلى موضع النداء، ويخفت السطر ⁦print(\"لن يعمل\")⁩ بعده مع عبارة «ما بعده لا يعمل». مثال بالأرقام: من السطرين الظاهرين على المسرح ينفَّذ سطر واحد فقط، ويبقى سطر 1 لم يُلمس. خطأ شائع: يظن مبتدئٌ أن ما بعد ⁦return⁩ يُنفَّذ أيضًا، والصحيح أن الدالة تنتهي عنده. في الواقع: الدالة التي لا تحوي ⁦return⁩ تُرجع ⁦None⁩، فطباعة نتيجتها تعطي ⁦None⁩.",
        "duration": 12
      },
      {
        "id": "default-scope",
        "title": "قيمة افتراضية ونطاق محلي",
        "narration": "الفكرة: القيمة الافتراضية تسد معاملًا غاب عنه النداء، والنطاق المحلي يعني أن أسماء الدالة تموت بانتهائها. على المسرح السطران ⁦def tea(count, cups = 3):⁩ و⁦tea(2)   # cups = 3⁩، فتنزل الشارة ⁦cups = 3⁩ في الفراغ داخل الإطار المحلي، ويظهر فيه ⁦total = 5⁩ ثم يخفت، بينما النطاق العام لا يرى ⁦count = 2⁩. مثال بالأرقام: وسيطة واحدة من معاملين، فتصير ⁦count⁩ تساوي ⁦2⁩ و⁦cups⁩ تساوي ⁦3⁩ و⁦total⁩ تساوي ⁦5⁩. خطأ شائع: يظن مبتدئٌ أن الاسم المولود داخل الدالة يبقى متاحًا بعدها، والصحيح أن استخدامه خارجها يعطي ⁦NameError: name 'total' is not defined⁩. في الواقع: القيمة الافتراضية تجعل النداء ⁦tea(2)⁩ يكفي وتسمح بنداء ⁦tea(2, 5)⁩ حين تريد غيرها.",
        "duration": 13
      },
      {
        "id": "docstring",
        "title": "سطر يوثق الآلة",
        "narration": "الفكرة: النص بين ثلاث علامات تنصيص في أول جسم الدالة يسمى «نص التوثيق»، ويظهر عند طلب المساعدة. على المسرح سطر التوثيق ⁦\"\"\"تحيّة قصيرة للضيف\"\"\"⁩ يضيء تحت ⁦def greet(name):⁩ وتحته ⁦msg = \"أهلًا\" + name⁩ و⁦return msg⁩، وعدسة ⁦help(greet)⁩ تكبّره في بطاقة. مثال بالأرقام: في الدالة سطر توثيق واحد من 3 كلمات، وناتج ⁦help(greet)⁩ يعرض ترويسة ⁦greet(name)⁩ ثم هذا السطر نفسه. خطأ شائع: يظن مبتدئٌ أن التعليق ⁦#⁩ يقوم مقام التوثيق، والصحيح أن ⁦help⁩ و⁦__doc__⁩ يقرآن النص الأول فقط، أما التعليق فلا يظهر فيهما. في الواقع: أداة ⁦help⁩ تعرض هذا النص حين تطلبه. سؤال سريع: ماذا تعرض ⁦greet.__doc__⁩ للدالة أعلاه؟ أ) ⁦None⁩ ب) ⁦تحيّة قصيرة للضيف⁩ ج) ⁦NameError⁩. الجواب: ب — النص في أول الجسم يُحفظ في ⁦__doc__⁩، ولو لم يوجد لكانت القيمة ⁦None⁩.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "define",
        "title": "A machine with a name",
        "narration": "The idea: The def line defines a function by its name and parameter and saves it for later, but it does not run its body. On stage the line def greet(name): and a machine named greet draws its own frame, with the words \"defined, not executed\" beneath. Worked example: the function has 1 parameter, name, and the number of body lines executed after the definition is 0. Common mistake: Beginners think def prints or runs the body the moment it is written — in truth it only saves the function, and the body runs only at the call. In real life: a print placed inside a function body prints nothing at definition, only at the first call.",
        "duration": 10
      },
      {
        "id": "call",
        "title": "Calling and passing the argument",
        "narration": "The idea: The call greet(\"سارة\") passes the argument, which takes the parameter's place inside a new frame, and then the body runs with that value. On stage the line greet(\"سارة\") sends the chip \"سارة\" sliding into the machine's funnel, and the local frame shows the line name = \"سارة\". Worked example: 1 argument enters 1 parameter, so name equals \"سارة\" for the whole of this call, a value 4 letters long, and every call gets a fresh frame. Common mistake: Beginners think the call greet() with no argument passes quietly — in truth it raises TypeError: greet() missing 1 required positional argument: 'name'. In real life: the same function serves any name you pass it, so the body is one and the inputs are many.",
        "duration": 12
      },
      {
        "id": "return",
        "title": "Return ends execution",
        "narration": "The idea: return hands the value out to the call site and ends the function at once, so no line after it runs. On stage the line return greeting releases the result ribbon \"أهلًا سارة\" from the machine to the call site, and the line print(\"لن يعمل\") after it fades with the words \"nothing after runs\". Worked example: of the 2 lines shown on stage only 1 executes, and 1 line stays untouched. Common mistake: Beginners think what comes after return also runs — in truth the function ends there. In real life: a function with no return gives back None, so printing its result gives None.",
        "duration": 12
      },
      {
        "id": "default-scope",
        "title": "A default and a local scope",
        "narration": "The idea: A default value fills a parameter the call left out, and local scope means a function's names die when it ends. On stage the lines def tea(count, cups = 3): and tea(2)   # cups = 3 appear, the chip cups = 3 drops into the gap inside the local frame, and total = 5 appears there and fades, while the global scope never sees count = 2. Worked example: 1 argument out of 2 parameters, so count equals 2, cups equals 3 and total equals 5. Common mistake: Beginners think a name born inside a function stays available after it — in truth using it outside gives NameError: name 'total' is not defined. In real life: the default makes the call tea(2) enough and still allows tea(2, 5) when you want something else.",
        "duration": 13
      },
      {
        "id": "docstring",
        "title": "The line that documents",
        "narration": "The idea: The text between three quotation marks at the top of a function body is called a docstring, and it shows when help is requested. On stage the documentation line \"\"\"تحيّة قصيرة للضيف\"\"\" glows beneath def greet(name): with msg = \"أهلًا\" + name and return msg under it, and a help(greet) lens magnifies it into a card. Worked example: the function has 1 documentation line of 3 words, and the output of help(greet) shows the header greet(name) and then that same line. Common mistake: Beginners think a # comment does the work of documentation — in truth help and __doc__ read only the first text, while a comment does not appear in them. In real life: the help tool displays this text when you ask for it. Quick check: what does greet.__doc__ show for the function above? a) None b) تحيّة قصيرة للضيف c) NameError. Answer: b — the text at the top of the body is stored in __doc__, and without it the value would be None.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "النداء يمرر الوسيطة إلى الآلة فتدور وترمي النتيجة عبر return ثم تعود جاهزة لنداء جديد",
    "en": "A call passes an argument into the machine, which spins, throws the result out via return, and returns ready for the next call"
  }
};
