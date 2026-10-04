/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept rb-transparency — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const rbTransparency: BilingualConcept = {
  "meta": {
    "id": "rb-transparency",
    "module": "robotics",
    "phase": 3,
    "order": 3,
    "minutes": 7,
    "difficulty": 3
  },
  "ar": {
    "title": "الشفافية",
    "tagline": "إخفاء التعقيد عن المطور",
    "overview": [
      "في نظام روبوتات موزّع تتفرّق الموارد على أجهزة كثيرة: الليدار على متن الروبوت، والمخطّط على حاسوب المختبر، وقاعدة البيانات في السحابة — ويقفز السؤال الهندسي: هل يجب على المطور أن يعرف أين يسكن كل مورد؟ جواب الوسيط الراقي: لا. هذه هي الشفافية (Transparency) في الأنظمة الموزعة: أن يخفي الوسيط اختلافات المكان وطريقة الوصول حتى يتعامل المطور مع الموارد البعيدة كما يتعامل مع المحلية تمامًا. وصنفان يؤسسان الفكرة: شفافية الوصول (Access Transparency) توحّد شكل الاستدعاء — العملية نفسها للمورد المحلي والبعيد — وشفافية الموقع (Location Transparency) تخفي العنوان: تستدعي المورد باسمه لا بمكانه.",
      "وتحت الغطاء يقوم الوسيط بعمل دؤوب: يعترض الاستدعاء، يحزم معطياته في صيغة قابلة للسفر (Serialization)، يمرّرها عبر الشبكة، ثم يفكّها لدى الطرف المقابل ويعيد النتيجة — وهذا جوهر الاستدعاء البعيد (RPC) الذي يشغّل توزيع الأنظمة منذ الثمانينيات. وفي (ROS 2) تحضر الفكرة بلا شعور تقريبًا: العقدة تشترك في موضوع بالاسم، والوسيط فوق معيار (DDS) يكتشف تلقائيًا أين الناشر — على المعالج نفسه أو على حاسوب آخر عبر الشبكة — فيتم التسليم في الحالين بالكود ذاته. وثمرة ذلك أن برنامج الروبوت يُكتب مرة ويُجرّب في محاكٍ ثم يُنقل إلى المعدن الحقيقي دون تغيير سطر — فالمكان تفصيل داخلي حفظه الوسيط وحده.",
      "لكن الشفافية الكاملة وعدٌ يصعب الوفاء به كاملًا: الشبكة قد تتأخر وتنقطع، والبرنامج الذي يظن كل شيء محليًا سيتفاجأ بإبطاء أو فشل لا يعرفه الجهاز الواحد — لذلك يقول مهندسو التوزيع دائمًا: أخفِ المكان، لكن لا تخفِ وجود الشبكة كلية. وأوضح شاهد تاريخي على الفكرة نظام الملفات الشبكي (NFS) الذي أطلقته (Sun Microsystems) عام 1984: تفتح ملفًا بالعملية المعتادة ذاتها وهو مُقيم فعليًا على خادم في طرف القاعة. وهكذا تتراوح الشفافية في منظومات الروبوت بين درجات: منها ما يخفي الموقع فقط، ومنها ما يخفي كذلك النسخ والتزامن — وكل درجة تدفع ثمنها من التعقيد الخفي الذي يتكفّل به الوسيط وحده."
    ],
    "analogy": {
      "title": "مقبس الكهرباء في الحائط",
      "text": "تخيَّلوا مقبس الكهرباء في جدار بيتكم: الشكل نفسه والفولتات نفسها أينما سافرتم في البلد، ولا تسألون من أين يأتي التيار — من حقل شمسي في الصحراء أم من محطة على الساحل. توحّد المقابس في كل مدينة هو شفافية الوصول: «واجهة الاستخدام» نفسها في كل مكان. وجهلكم بموقع المولّد هو شفافية الموقع: تطلبون الكهرباء باسمها لا بعنوان محطتها. والوسيط في الروبوتات يفعل بالرسائل والخدمات ما تفعله شبكة الكهرباء بالتيار: يوصل دون أن يزعجكم بالتفاصيل."
    },
    "keyTerms": [
      {
        "term": "Transparency",
        "ar": "الشفافية",
        "definition": "إخفاء الوسيط لاختلافات الموقع وطريقة الوصول حتى تبدو الموارد البعيدة محلية."
      },
      {
        "term": "Access Transparency",
        "ar": "شفافية الوصول",
        "definition": "توحيد شكل العمليات على المورد سواء كان محليًا أو بعيدًا — الاستدعاء نفسه لا يتغير."
      },
      {
        "term": "Location Transparency",
        "ar": "شفافية الموقع",
        "definition": "الوصول إلى المورد باسمه المنطقي دون معرفة أو ذكر الجهاز الذي يقيم عليه."
      },
      {
        "term": "RPC",
        "ar": "الاستدعاء البعيد للإجراءات",
        "definition": "آلية تنفّذ إجراءً في معالج آخر عبر الشبكة وكأنه استدعاء محلي عادي."
      },
      {
        "term": "Serialization",
        "ar": "حزم البيانات",
        "definition": "تحويل بنية البيانات إلى سلسلة بايتات قابلة للسفر عبر الشبكة ثم فكّها عند الطرف المقابل."
      },
      {
        "term": "NFS",
        "ar": "نظام الملفات الشبكي",
        "definition": "مثال تاريخي من 1984: ملفات تُقيم على خادم بعيد وتُفتح بعمليات الملفات المحلية ذاتها."
      }
    ],
    "realWorld": [
      "حين أطلقت (Sun Microsystems) نظام (NFS) عام 1984 صار «افتح ملفًا» يعمل مع ملفات تسكن خوادم بعيدة بالكود نفسه المستخدم للملفات المحلية — أقدم انتصار تجاري لفكرة الشفافية، ولا يزال حيًّا في مراكز البيانات.",
      "في (ROS 2) تشترك عقدة على حاسوبكم المكتبي في الموضوع نفسه الذي تنشره عقدة على متن الروبوت دون تغيير سطر واحد من الكود — اكتشاف (DDS) يخفي مكان الناشر تلقائيًا.",
      "أطلقت (Google) مكتبة (gRPC) مفتوحة المصدر عام 2015 بعد سنوات من تشغيلها داخليًا، لتجعل استدعاء الخدمات بين خوادمها يشبه الاستدعاء المحلي — فصارت اليوم من أكثر تقنيات ربط الخدمات السحابية انتشارًا في العالم."
    ]
  },
  "en": {
    "title": "Transparency",
    "tagline": "Hiding complexity from the developer",
    "overview": [
      "In a distributed robot system the resources scatter across many machines: the lidar rides on the robot, the planner sits on a lab computer, the database lives in the cloud — and the engineering question leaps out: must the developer know where every resource lives? The refined middleware answers: no. This is transparency in distributed systems: the middleware hides the differences of place and access until the developer treats remote resources exactly like local ones. Two kinds found the idea: access transparency unifies the shape of the call — the same operation for a local and a remote resource — and location transparency hides the address: you invoke the resource by name, never by place.",
      "Under the hood the middleware labors quietly: it intercepts the call, packs the data into a travel-ready byte stream (serialization), ships it across the network, unpacks it on the far side, and returns the result — the essence of the Remote Procedure Call that has powered distributed systems since the 1980s. In ROS 2 the idea is nearly invisible: a node subscribes to a topic by name, and the middleware over the DDS standard discovers automatically where the publisher lives — on the same processor or on another computer across the network — so delivery happens in both cases with identical code. The payoff: a robot program is written once, tested in a simulator, then moved to real hardware without changing a line — location is an internal detail the middleware memorizes alone.",
      "Yet full transparency is a promise hard to honor completely: the network may lag and drop, and a program believing everything is local will be ambushed by slowdowns and failures the single machine never shows — which is why distribution engineers always say: hide the location, but never hide the network's very existence. History's clearest witness to the idea is the Network File System Sun Microsystems launched in 1984: you open a file with the very same familiar call while it physically resides on a server across the hall. Thus transparency in robot systems comes in degrees: some hide only location, others hide replication and synchronization too — and every degree is paid for in hidden complexity the middleware alone carries."
    ],
    "analogy": {
      "title": "The power socket in the wall",
      "text": "Think of the power socket in your wall: the same shape and the same voltage wherever you travel in the country, and you never ask where the current comes from — a desert solar field or a coastal power station. The unified sockets across every city are access transparency: the same \"user interface\" everywhere. Your ignorance of the generator's site is location transparency: you ask for electricity by its name, not by its plant's address. Robot middleware does to messages and services what the power grid does to current: it delivers without troubling you with the details."
    },
    "keyTerms": [
      {
        "term": "Transparency",
        "ar": "Transparency",
        "definition": "The middleware hiding differences of place and access until remote resources behave as if local."
      },
      {
        "term": "Access Transparency",
        "ar": "Access transparency",
        "definition": "Unifying the shape of operations whether the resource is local or remote — the call never changes."
      },
      {
        "term": "Location Transparency",
        "ar": "Location transparency",
        "definition": "Reaching a resource by its logical name without knowing or naming the machine it resides on."
      },
      {
        "term": "RPC",
        "ar": "RPC",
        "definition": "A mechanism executing a procedure on another processor across the network as if it were an ordinary local call."
      },
      {
        "term": "Serialization",
        "ar": "Serialization",
        "definition": "Converting a data structure into a byte stream fit to travel the network, then unpacking it on the far side."
      },
      {
        "term": "NFS",
        "ar": "NFS",
        "definition": "A historical 1984 example: files residing on a remote server yet opened with the same calls as local files."
      }
    ],
    "realWorld": [
      "When Sun Microsystems launched NFS in 1984, \"open a file\" began working on files living on remote servers with the very same code used for local ones — transparency's oldest commercial victory, still alive in data centers today.",
      "In ROS 2, a node on your desktop subscribes to the very topic a node aboard the robot publishes, with not a line of code changed — DDS discovery hides the publisher's location automatically.",
      "Google open-sourced the gRPC library in 2015 after years of running it internally, making calls between its servers feel like local function calls — today it is among the world's most widely used service-linking technologies."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "scatter",
        "title": "الموارد تتفرّق",
        "narration": "أمامكم منظومة روبوت ممدودة على ثلاثة أجهزة: حسّاسات على متن الروبوت، ومخطّط على حاسوب المختبر، وذاكرة في السحابة. كل جهاز يضيء باسم موارده وعنوانه الشبكي — وبدون وسيط حكيم سيتعين على المطور حفظ هذه العناوين الثلاثة وكتابة كود مختلف لكل منها.",
        "duration": 10
      },
      {
        "id": "access",
        "title": "شفافية الوصول",
        "narration": "المشهد الأول للشفافية: يصطفّ استدعاءان أمامكم — استدعاء ملف محلي واستدعاء خدمة بعيدة. لاحظوا شكل الأمرين على الشاشة: متطابقان حرفًا بحرف. حين تتوحّد واجهة الوصول تُكتب الشيفرة مرة واحدة وتعمل مع القريب والبعيد — هذه شفافية الوصول (Access).",
        "duration": 11
      },
      {
        "id": "location",
        "title": "شفافية الموقع",
        "narration": "الآن تختفي عناوين الأجهزة واحدًا وراء الآخر ولا يبقى إلا الأسماء المنطقية: «الليدار» و«المخطّط» و«الذاكرة». يستدعي المطور المورد باسمه فيتولى الوسيط ترجمة الاسم إلى عنوان حقيقي في اللحظة ذاتها — أين يقيم المورد صار تفصيلًا داخليًا لا يخصّه.",
        "duration": 12
      },
      {
        "id": "underhood",
        "title": "ماذا يفعل الوسيط خلف الكواليس؟",
        "narration": "خلف الستار المرفوع الآن يعمل الوسيط: الاستدعاء يُحزم سلسلة بايتات، يعبر ممرًّا مضيئًا عبر الشبكة، يُفكّ حزمه عند الطرف المقابل، ثم تعود النتيجة بالرحلة المعاكسة. كل هذا يحدث تحت أقدام المطور الذي ما زال يكتب استدعاءً محليًا هادئًا.",
        "duration": 12
      },
      {
        "id": "limits",
        "title": "حدود الوعد",
        "narration": "المشهد الأخير تحذير: الضوء الأصفر يشتعل على الرابط الشبكي — تأخير ثم انقطاع. البرنامج الذي ظنّ كل شيء محليًا يقف حائرًا أمام فشل لا يشبه فشل الذاكرة المحلية. الشفافية تخفي المكان بحكمة، لكن مهندس النظام الرشيد يتذكر دائمًا أن الشبكة موجودة تحت الغطاء.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "scatter",
        "title": "Resources scatter",
        "narration": "Here a robot system stretches across three machines: sensors aboard the robot, a planner on the lab computer, memory in the cloud. Each machine glows with its resources' names and network addresses — without a wise middleware the developer would have to memorize all three and write different code for each.",
        "duration": 10
      },
      {
        "id": "access",
        "title": "Access transparency",
        "narration": "The first scene of transparency: two calls line up before you — a local file access and a remote service call. Look at their shape on screen: identical letter for letter. Once the access interface is unified, code is written once and works for the near and the far — that is access transparency.",
        "duration": 11
      },
      {
        "id": "location",
        "title": "Location transparency",
        "narration": "Now the machine addresses vanish one after another, leaving only logical names: \"lidar\", \"planner\", \"memory\". The developer invokes a resource by name and the middleware translates it into a real address at that very instant — where the resource lives has become an internal detail that no longer concerns them.",
        "duration": 12
      },
      {
        "id": "underhood",
        "title": "What the middleware does backstage",
        "narration": "Behind the curtain now lifted, the middleware works: the call is packed into a byte stream, crosses a glowing corridor through the network, is unpacked on the far side, and the result travels back. All of it happens beneath the feet of a developer still calmly writing an ordinary local call.",
        "duration": 12
      },
      {
        "id": "limits",
        "title": "The limits of the promise",
        "narration": "The final scene is a warning: the network link's amber light flares — delay, then disconnection. The program that assumed everything was local stands puzzled by a failure unlike any memory fault. Transparency wisely hides the place, but a sound system engineer always remembers the network is there beneath the covers.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "استدعاء يُحزم بايتات ويعبر نفق الشبكة ثم يُفكّ حزمه وتعود نتيجته إلى العميل في دورة لا تنقطع",
    "en": "A call is packed into bytes, crosses the network tunnel, unpacks on the far side, and its result returns to the client in an unbroken cycle"
  }
};
