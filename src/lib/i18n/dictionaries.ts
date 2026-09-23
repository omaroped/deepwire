/* ============================================================
   M05 — i18n Architecture, Arabic-first
   AR is the source of truth; EN mirrors it. All UI strings live
   here in typed namespaces. Latin technical tokens NEVER translate.
   ============================================================ */

export type Lang = "ar" | "en";

export interface Dictionary {
  dir: "rtl" | "ltr";
  meta: { title: string; description: string };
  common: {
    start: string;
    soon: string;
    close: string;
    previous: string;
    next: string;
    minutes: string;
    back: string;
    reset: string;
    zoomIn: string;
    zoomOut: string;
    tilt: string;
    play: string;
    pause: string;
    resume: string;
    termsNotice: string;
    termsAccept: string;
    restart: string;
    speed: string;
    step: string;
    of: string;
    completed: string;
    live: string;
  };
  nav: {
    home: string;
    networking: string;
    robotics: string;
    python: string;
    drones: string;
    security: string;
    linux: string;
    cloud: string;
    databases: string;
  };
  hero: {
    badge: string;
    title: string;
    sub: string;
    cta: string;
    ctaSecondary: string;
    time: string;
  };
  journey: {
    title: string;
    sub: string;
    conceptsSeen: string;
    phaseProgress: string;
    notStarted: string;
    inProgress: string;
    complete: string;
    youAreHere: string;
    startLearning: string;
    reviewConcept: string;
  };
  card: {
    guided: string;
    loop: string;
    difficulty: { 1: string; 2: string; 3: string };
  };
  concept: {
    overview: string;
    analogy: string;
    keyTerms: string;
    realWorld: string;
    quiz: string;
    guidedMode: string;
    loopMode: string;
    hintPan: string;
    hintPanTouch: string;
    focusStage: string;
    exitFocusStage: string;
    hintTilt: string;
    narration: string;
    fact: string;
    term: string;
    original: string;
    meaning: string;
    deepwireUrl: string;
    notFound: string;
  };
  player: {
    playStep: string;
    prevStep: string;
    nextStep: string;
    restart: string;
    speed: string;
    progress: string;
    stepOf: (n: number, total: number) => string;
  };
  quiz: {
    questionOf: (n: number, total: number) => string;
    submit: string;
    correct: string;
    wrong: string;
    explanation: string;
    score: string;
    retry: string;
    finished: string;
    passMessage: string;
    failMessage: string;
    bestScore: string;
    checkAnswer: string;
  };
  footer: {
    madeWith: string;
    rights: string;
    tagline: string;
  };
  palette: {
    /** header button aria-label + sr-only dialog title */
    open: string;
    dialogTitle: string;
    dialogDesc: string;
    placeholder: string;
    searchLabel: string;
    noResults: string;
    hintNav: string;
    hintSelect: string;
    hintEsc: string;
    groups: {
      modules: string;
      concepts: string;
      terms: string;
      actions: string;
    };
    actions: {
      glossary: string;
      theme: string;
      lang: string;
    };
    termIn: string;
    searchPlaceholder: string;
  };
  glossary: {
    open: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterLabel: string;
    filterAll: string;
    countLabel: (n: number) => string;
    fromConcept: string;
    openConcept: string;
    empty: string;
    close: string;
  };
  labs: {
    open: string;
    menuTitle: string;
    menuDesc: string;
    badge: string;
    related: string;
    network: {
      panelTitle: string;
      inject: string;
      replay: string;
      logTitle: string;
      logEmpty: string;
      routeTable: string;
    };
    python: {
      panelTitle: string;
      run: string;
      running: string;
      consoleTitle: string;
      consoleEmpty: string;
      memoryTitle: string;
      structureTitle: string;
      editorTitle: string;
      loadingRuntime: string;
      runtimeReady: string;
      examples: string;
      replay: string;
      stepOf: (n: number, total: number) => string;
      errorTitle: string;
      frames: string;
      heap: string;
      names: string;
    };
    robotics: {
      panelTitle: string;
      dragHint: string;
      mathTitle: string;
      reach: string;
      angles: string;
      outOfReach: string;
      fkCheck: string;
      elbowMode: string;
      elbowUp: string;
      elbowDown: string;
    };
  };
  tutor: {
    open: string;
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    thinking: string;
    clear: string;
    offline: string;
    contextStep: string;
  };
  analytics: {
    open: string;
    title: string;
    subtitle: string;
    close: string;
    /** hero stat cards */
    statConcepts: string;
    statPassRate: string;
    statTime: string;
    statTutor: string;
    minutesShort: string; /* "12 د" compact unit */
    minutesUnit: (n: number) => string;
    quizNoAttempts: string;
    /** module progress section */
    moduleProgress: string;
    conceptsOf: (seen: number, total: number) => string;
    /** time section */
    timeTitle: string;
    timeHint: string;
    /** quiz section */
    quizTitle: string;
    quizHint: string;
    avgBest: string;
    attemptsCount: string;
    /** tutor section */
    tutorTitle: string;
    tutorHint: string;
    tutorSessions: string;
    /** activity */
    activityTitle: string;
    activityHint: string;
    today: string;
    /** empty state */
    emptyTitle: string;
    emptyBody: string;
    resetData: string;
    resetDone: string;
    privacyNote: string;
  };
  feedback: {
    open: string;
    title: string;
    subtitle: string;
    close: string;
    categories: {
      animation: string;
      overlap: string;
      translation: string;
      content: string;
      praise: string;
      other: string;
    };
    placeholder: string;
    send: string;
    sending: string;
    sent: string;
    sentBody: string;
    error: string;
    contextTitle: string;
    contextConcept: string;
    contextStep: string;
    contextNone: string;
    contextMode: (m: "guided" | "loop") => string;
    charLimit: string;
    betaBadge: string;
  };
}

const ar: Dictionary = {
  dir: "rtl",
  meta: {
    title: "ديب وير — تعلَّم التقنية بالعربية",
    description: "مفاهيم تقنية تُشرح بالرسوم المتحركة الدقيقة، بالعربية أولًا.",
  },
  common: {
    start: "ابدأ",
    soon: "قريبًا",
    close: "إغلاق",
    previous: "السابق",
    next: "التالي",
    minutes: "دقائق",
    back: "رجوع",
    reset: "إعادة الضبط",
    zoomIn: "تقريب",
    zoomOut: "تبعيد",
    tilt: "تمييل",
    play: "تشغيل",
    pause: "إيقاف مؤقت",
    resume: "استئناف الحركة",
    termsNotice: "بمتابعة استخدامك فأنت توافق على شروط الاستخدام وسياسة الخصوصية",
    termsAccept: "موافق",
    restart: "من البداية",
    speed: "السرعة",
    step: "خطوة",
    of: "من",
    completed: "مكتمل",
    live: "مباشر",
  },
  nav: {
    home: "الرئيسية",
    networking: "الشبكات",
    robotics: "الروبوتات",
    python: "بايثون",
    drones: "الطائرات المسيرة",
    security: "الأمن",
    linux: "لينكس",
    cloud: "السحابة",
    databases: "قواعد البيانات",
  },
  hero: {
    badge: "منصة تعليمية متحركة",
    title: "تقنية تُرى، لا تُقرأ فحسب",
    sub: "مفاهيم الشبكات والروبوتات وبايثون والطائرات المسيرة تُشرح عبر رسوم متحركة دقيقة ومُيسَّرة خطوة بخطوة — بالعربية أولًا، وبتعبيرات تقنية عالمية.",
    cta: "ابدأ التعلُّم",
    ctaSecondary: "استكشف الوحدات",
    time: "دقائق لكل مفهوم",
  },
  journey: {
    title: "رحلة التعلُّم",
    sub: "امشِ عبر المراحل بالترتيب — كل مفهوم خمس خطوات مُشروحة وحلقة متحركة مستمرة.",
    conceptsSeen: "مفهوم مكتمل",
    phaseProgress: "من المفاهيم",
    notStarted: "لم تبدأ بعد",
    inProgress: "قيد التقدُّم",
    complete: "مكتملة",
    youAreHere: "أنت هنا",
    startLearning: "ابدأ المفهوم",
    reviewConcept: "راجع المفهوم",
  },
  card: {
    guided: "جولة مُوجَّهة",
    loop: "حلقة متحركة",
    difficulty: { 1: "مبتدئ", 2: "متوسط", 3: "متقدم" },
  },
  concept: {
    overview: "نظرة عامة",
    analogy: "تشبيه من الحياة",
    keyTerms: "المصطلحات الأساسية",
    realWorld: "في الواقع",
    quiz: "اختبر فهمك",
    guidedMode: "جولة مُوجَّهة",
    loopMode: "حلقة متحركة",
    hintPan: "اسحب بالزر الأيمن للتحريك · بعجلة الفأرة للتقريب",
    hintPanTouch: "اسحب بإصبعين للتحريك · قرّب بإصبعين",
    focusStage: "ملء الشاشة",
    exitFocusStage: "إنهاء ملء الشاشة",
    hintTilt: "أمسك بالزر الأيمن لتمييل المشهد",
    narration: "الشرح",
    fact: "حقيقة",
    term: "المصطلح",
    original: "الأصل",
    meaning: "المعنى",
    deepwireUrl: "الرابط العميق",
    notFound: "لم يُعثر على المفهوم",
  },
  player: {
    playStep: "تشغيل الخطوة",
    prevStep: "الخطوة السابقة",
    nextStep: "الخطوة التالية",
    restart: "إعادة من البداية",
    speed: "سرعة التشغيل",
    progress: "التقدُّم",
    stepOf: (n, total) => `الخطوة ${n} من ${total}`,
  },
  quiz: {
    questionOf: (n, total) => `سؤال ${n} من ${total}`,
    submit: "تحقَّق من الإجابة",
    correct: "إجابة صحيحة!",
    wrong: "ليست الإجابة الصحيحة — حاول مرة أخرى",
    explanation: "التوضيح",
    score: "النتيجة",
    retry: "أعد المحاولة",
    finished: "أنهيت الاختبار",
    passMessage: "أحسنت! تجاوزت عتبة النجاح ورُصد المفهوم كمكتمل.",
    failMessage: "اقتربت! راجع التوضيحات ثم أعد المحاولة — النجاح من 70%.",
    bestScore: "أفضل نتيجة",
    checkAnswer: "اختر إجابة للمتابعة",
  },
  footer: {
    madeWith: "مبنيّة بحبٍّ ودقة",
    rights: "ديب وير عربي — نسخة تعليمية",
    tagline: "الدقة هي المنتج",
  },
  palette: {
    open: "البحث والاختصارات",
    dialogTitle: "لوحة البحث والأوامر",
    dialogDesc: "ابحثوا في الوحدات والمفاهيم والمصطلحات التقنية",
    placeholder: "ابحثوا عن مفهوم أو مصطلح أو وحدة…",
    searchLabel: "بحث",
    noResults: "لا نتائج — جرّبوا كلمة أخرى",
    hintNav: "تنقّل بالأسهم",
    hintSelect: "فتح بالـ Enter",
    hintEsc: "إغلاق Esc",
    groups: {
      modules: "الوحدات",
      concepts: "المفاهيم",
      terms: "المصطلحات",
      actions: "إجراءات سريعة",
    },
    actions: {
      glossary: "فتح قائمة المصطلحات",
      theme: "تبديل السمة (ورق / طرفية)",
      lang: "التبديل إلى English",
    },
    termIn: "في",
    searchPlaceholder: "ابحثوا…",
  },
  glossary: {
    open: "قائمة المصطلحات",
    title: "قائمة المصطلحات",
    subtitle: "كل المصطلحات التقنية في المنصة — عبر 62 مفهومًا في أربع وحدات",
    searchPlaceholder: "ابحثوا عن مصطلح…",
    filterLabel: "تصفية حسب الوحدة",
    filterAll: "الكل",
    countLabel: (n: number) =>
      n === 0
        ? "لا نتائج"
        : n === 1
          ? "مصطلح واحد"
          : n === 2
            ? "مصطلحان"
            : n <= 10
              ? `${n} مصطلحات`
              : `${n} مصطلحًا`,
    fromConcept: "المفهوم",
    openConcept: "فتح المفهوم",
    empty: "لا نتائج مطابقة — جرّبوا مصطلحًا آخر",
    close: "إغلاق",
  },
  labs: {
    open: "المختبرات التفاعلية",
    menuTitle: "المختبرات",
    menuDesc: "جرِّبوا بأنفسكم: شبكات حقيقية، بايثون حقيقية، وذراع روبوتية بحسابات دقيقة",
    badge: "مختبر",
    related: "مفاهيم مرتبطة",
    network: {
      panelTitle: "ابنوا الحزمة",
      inject: "أطلقوا الحزمة",
      replay: "إعادة المحاولة",
      logTitle: "سجل الأحداث",
      logEmpty: "اضبطوا المصدر والوجهة ثم أطلقوا الحزمة على السلك",
      routeTable: "جدول التوجيه في R1",
    },
    python: {
      panelTitle: "ملعب بايثون",
      run: "شغِّلوا الكود",
      running: "جارٍ التنفيذ…",
      consoleTitle: "المخرجات",
      consoleEmpty: "شغِّلوا الكود لرؤية المخرجات هنا",
      memoryTitle: "الذاكرة الحية",
      structureTitle: "بنية الكود",
      editorTitle: "المحرر",
      loadingRuntime: "جارٍ تجهيز بيئة بايثون الحقيقية (WASM)…",
      runtimeReady: "البيئة جاهزة",
      examples: "أمثلة جاهزة",
      replay: "إعادة التشغيل",
      stepOf: (n: number, total: number) => `الخطوة ${n} من ${total}`,
      errorTitle: "توقّف التنفيذ",
      frames: "المكدّس",
      heap: "الكومة",
      names: "الأسماء",
    },
    robotics: {
      panelTitle: "تحكّموا بالذراع",
      dragHint: "اسحبوا الهدف داخل مسرح الذراع",
      mathTitle: "حساب الحركة العكسية (IK)",
      reach: "المدى",
      angles: "الزوايا",
      outOfReach: "الهدف خارج مدى الذراع",
      fkCheck: "تحقّق الحركة الأمامية",
      elbowMode: "وضع المرفق",
      elbowUp: "مرفق أعلى",
      elbowDown: "مرفق أسفل",
    },
  },
  tutor: {
    open: "المساعد الذكي",
    title: "المساعد الذكي",
    subtitle: "يعرف أي خطوة تشاهدونها الآن — اسألوه",
    placeholder: "اسألوا عن هذه الخطوة…",
    send: "إرسال",
    thinking: "يفكِّر…",
    clear: "مسح المحادثة",
    offline: "تعذّر الاتصال بالمساعد — هذا شرح الخطوة الحالية من محتوى الدرس:",
    contextStep: "الخطوة الحالية",
  },
  analytics: {
    open: "لوحة التقدّم",
    title: "لوحة تقدّمي",
    subtitle: "تقدّمكم في المنصة — محفوظ على جهازكم فقط",
    close: "إغلاق لوحة التقدّم",
    statConcepts: "مفاهيم اطلعتم عليها",
    statPassRate: "نسبة النجاح في الاختبارات",
    statTime: "زمن التعلّم النشط",
    statTutor: "أسئلة للمساعد الذكي",
    minutesShort: "د",
    minutesUnit: (n) => (n === 1 ? "دقيقة واحدة" : n === 2 ? "دقيقتان" : n >= 3 && n <= 10 ? `${n} دقائق` : `${n} دقيقة`),
    quizNoAttempts: "لم تُجرَّب اختبارات بعد",
    moduleProgress: "التقدّم في الوحدات",
    conceptsOf: (seen, total) => `${seen} من ${total} مفهومًا`,
    timeTitle: "الوقت النشط لكل وحدة",
    timeHint: "يُحتسب فقط أثناء عرض الصفحة أمامكم",
    quizTitle: "أداء الاختبارات",
    quizHint: "النجاح من 70% وما فوق",
    avgBest: "متوسط أفضل النتائج",
    attemptsCount: "عدد المحاولات",
    tutorTitle: "استخدام المساعد الذكي",
    tutorHint: "الأسئلة المُرسلة والجلسات المفتوحة",
    tutorSessions: "جلسة",
    activityTitle: "نشاط آخر 14 يومًا",
    activityHint: "دقائق التعلّم لكل يوم",
    today: "اليوم",
    emptyTitle: "رحلتكم تبدأ الآن",
    emptyBody: "افتحوا أي مفهوم من الرحلة وابدأوا المشاهدة — ستظهر إحصاءاتكم هنا فورًا: المفاهيم المكتملة، نتائج الاختبارات، وزمن التعلّم.",
    resetData: "تصفير البيانات",
    resetDone: "تم التصفير",
    privacyNote: "كل هذه البيانات محلية على جهازكم — لا شيء يُرسَل إلى أي خادم.",
  },
  feedback: {
    open: "مشاركة ملاحظة",
    title: "ملاحظاتكم تصنع المنصة",
    subtitle: "أنتم مجموعة البيتا الأولى — كل ملاحظة تُقرأ",
    close: "إغلاق",
    categories: {
      animation: "الرسوم مربكة",
      overlap: "نصوص متداخلة",
      translation: "مشكلة ترجمة",
      content: "خطأ في المحتوى",
      praise: "أعجبني شيء",
      other: "أخرى",
    },
    placeholder: "صفوا الملاحظة… (اختياري)",
    send: "إرسال الملاحظة",
    sending: "جارٍ الإرسال…",
    sent: "وصلت الملاحظة",
    sentBody: "شكرًا لكم — سُجِّلت الملاحظة مع سياق الشاشة تلقائيًا.",
    error: "تعذّر الإرسال (لا اتصال؟) — حاولوا مرة أخرى",
    contextTitle: "سياق تلقائي مُرفَق",
    contextConcept: "المفهوم",
    contextStep: "الخطوة",
    contextNone: "الصفحة الرئيسية",
    contextMode: (m) => (m === "guided" ? "إرشادي" : "تكرار"),
    charLimit: "2000 حرفًا كحد أقصى",
    betaBadge: "بيتا",
  },
};

const en: Dictionary = {
  dir: "ltr",
  meta: {
    title: "DeepWire — Learn tech in Arabic",
    description: "Technical concepts explained through precise animation, Arabic-first.",
  },
  common: {
    start: "Start",
    soon: "Soon",
    close: "Close",
    previous: "Previous",
    next: "Next",
    minutes: "min",
    back: "Back",
    reset: "Reset",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    tilt: "Tilt",
    play: "Play",
    pause: "Pause",
    resume: "Resume animations",
    termsNotice: "By continuing you accept the Terms & Privacy Policy",
    termsAccept: "OK",
    restart: "Restart",
    speed: "Speed",
    step: "step",
    of: "of",
    completed: "completed",
    live: "live",
  },
  nav: {
    home: "Home",
    networking: "Networking",
    robotics: "Robotics",
    python: "Python",
    drones: "Drones",
    security: "Security",
    linux: "Linux",
    cloud: "Cloud",
    databases: "Databases",
  },
  hero: {
    badge: "Animated learning platform",
    title: "Technology you can see, not just read",
    sub: "Networking, robotics, Python and drone concepts explained through precise step-by-step animation — Arabic-first, with international technical vocabulary.",
    cta: "Start learning",
    ctaSecondary: "Explore modules",
    time: "minutes per concept",
  },
  journey: {
    title: "The learning journey",
    sub: "Walk the phases in order — every concept is five narrated steps plus a living ambient loop.",
    conceptsSeen: "concepts completed",
    phaseProgress: "of concepts",
    notStarted: "Not started",
    inProgress: "In progress",
    complete: "Complete",
    youAreHere: "You are here",
    startLearning: "Start concept",
    reviewConcept: "Review concept",
  },
  card: {
    guided: "Guided tour",
    loop: "Ambient loop",
    difficulty: { 1: "Beginner", 2: "Intermediate", 3: "Advanced" },
  },
  concept: {
    overview: "Overview",
    analogy: "Everyday analogy",
    keyTerms: "Key terms",
    realWorld: "In the real world",
    quiz: "Test your understanding",
    guidedMode: "Guided",
    loopMode: "Loop",
    hintPan: "Right-drag to pan · mouse wheel to zoom",
    hintPanTouch: "Drag with two fingers · pinch to zoom",
    focusStage: "Fullscreen",
    exitFocusStage: "Exit fullscreen",
    hintTilt: "Right-drag to tilt the scene",
    narration: "Narration",
    fact: "Fact",
    term: "Term",
    original: "Original",
    meaning: "Meaning",
    deepwireUrl: "Deep link",
    notFound: "Concept not found",
  },
  player: {
    playStep: "Play step",
    prevStep: "Previous step",
    nextStep: "Next step",
    restart: "Restart",
    speed: "Playback speed",
    progress: "Progress",
    stepOf: (n, total) => `Step ${n} of ${total}`,
  },
  quiz: {
    questionOf: (n, total) => `Question ${n} of ${total}`,
    submit: "Check answer",
    correct: "Correct!",
    wrong: "Not quite — try again",
    explanation: "Explanation",
    score: "Score",
    retry: "Retry",
    finished: "Quiz complete",
    passMessage: "Well done! You passed the 70% bar and the concept is marked complete.",
    failMessage: "Close! Review the explanations and retry — passing is 70%.",
    bestScore: "Best score",
    checkAnswer: "Pick an answer to continue",
  },
  footer: {
    madeWith: "Built with care and precision",
    rights: "DeepWire Arabic Edition",
    tagline: "Precision is the product",
  },
  palette: {
    open: "Search & commands",
    dialogTitle: "Search & command palette",
    dialogDesc: "Search modules, concepts and key technical terms",
    placeholder: "Search concepts, terms, modules…",
    searchLabel: "Search",
    noResults: "No results — try another word",
    hintNav: "Navigate with arrows",
    hintSelect: "Open with Enter",
    hintEsc: "Esc to close",
    groups: {
      modules: "Modules",
      concepts: "Concepts",
      terms: "Key terms",
      actions: "Quick actions",
    },
    actions: {
      glossary: "Open the glossary",
      theme: "Toggle theme (paper / terminal)",
      lang: "التبديل إلى العربية",
    },
    termIn: "in",
    searchPlaceholder: "Search…",
  },
  glossary: {
    open: "Glossary",
    title: "Glossary",
    subtitle: "Every key technical term on the platform — across 62 concepts in four modules",
    searchPlaceholder: "Search a term…",
    filterLabel: "Filter by module",
    filterAll: "All",
    countLabel: (n: number) => (n === 1 ? "1 term" : `${n} terms`),
    fromConcept: "Concept",
    openConcept: "Open concept",
    empty: "No matching terms — try another one",
    close: "Close",
  },
  labs: {
    open: "Interactive playgrounds",
    menuTitle: "Playgrounds",
    menuDesc: "Experiment hands-on: real networking, real Python, and a robotic arm with exact math",
    badge: "LAB",
    related: "Related concepts",
    network: {
      panelTitle: "Build the packet",
      inject: "Inject the packet",
      replay: "Try again",
      logTitle: "Event log",
      logEmpty: "Set the source and destination, then inject the packet onto the wire",
      routeTable: "R1 routing table",
    },
    python: {
      panelTitle: "Python playground",
      run: "Run the code",
      running: "Running…",
      consoleTitle: "Output",
      consoleEmpty: "Run the code to see its output here",
      memoryTitle: "Live memory",
      structureTitle: "Code structure",
      editorTitle: "Editor",
      loadingRuntime: "Preparing the real Python runtime (WASM)…",
      runtimeReady: "Runtime ready",
      examples: "Ready examples",
      replay: "Replay",
      stepOf: (n: number, total: number) => `Step ${n} of ${total}`,
      errorTitle: "Execution stopped",
      frames: "Stack",
      heap: "Heap",
      names: "Names",
    },
    robotics: {
      panelTitle: "Control the arm",
      dragHint: "Drag the target inside the arm stage",
      mathTitle: "Inverse kinematics (IK) math",
      reach: "Reach",
      angles: "Angles",
      outOfReach: "Target is out of the arm's reach",
      fkCheck: "Forward-kinematics check",
      elbowMode: "Elbow mode",
      elbowUp: "Elbow up",
      elbowDown: "Elbow down",
    },
  },
  tutor: {
    open: "AI tutor",
    title: "AI tutor",
    subtitle: "It knows exactly which step you are watching — ask it",
    placeholder: "Ask about this step…",
    send: "Send",
    thinking: "Thinking…",
    clear: "Clear conversation",
    offline: "The tutor backend is unreachable — here is the current step's lesson content:",
    contextStep: "Current step",
  },
  analytics: {
    open: "Progress dashboard",
    title: "My progress",
    subtitle: "Your journey through the platform — stored on your device only",
    close: "Close progress dashboard",
    statConcepts: "Concepts explored",
    statPassRate: "Quiz pass rate",
    statTime: "Active learning time",
    statTutor: "Tutor questions",
    minutesShort: "min",
    minutesUnit: (n) => (n === 1 ? "1 minute" : `${n} minutes`),
    quizNoAttempts: "No quiz attempts yet",
    moduleProgress: "Module progress",
    conceptsOf: (seen, total) => `${seen} of ${total} concepts`,
    timeTitle: "Active time per module",
    timeHint: "Counted only while the tab is visible",
    quizTitle: "Quiz performance",
    quizHint: "Passing means 70% or above",
    avgBest: "Average best score",
    attemptsCount: "Attempts",
    tutorTitle: "AI tutor usage",
    tutorHint: "Questions asked and sessions opened",
    tutorSessions: "sessions",
    activityTitle: "Last 14 days",
    activityHint: "Learning minutes per day",
    today: "Today",
    emptyTitle: "Your journey starts now",
    emptyBody: "Open any concept from the journey and start watching — your stats appear here instantly: completed concepts, quiz results, and learning time.",
    resetData: "Reset data",
    resetDone: "Reset done",
    privacyNote: "All of this data stays local on your device — nothing is sent to any server.",
  },
  feedback: {
    open: "Share feedback",
    title: "Your notes build the platform",
    subtitle: "You are the first beta cohort — every note gets read",
    close: "Close",
    categories: {
      animation: "Confusing animation",
      overlap: "Overlapping text",
      translation: "Translation issue",
      content: "Content error",
      praise: "Something I liked",
      other: "Other",
    },
    placeholder: "Describe the note… (optional)",
    send: "Send note",
    sending: "Sending…",
    sent: "Note received",
    sentBody: "Thank you — the note was recorded with the on-screen context automatically.",
    error: "Could not send (offline?) — please try again",
    contextTitle: "Auto-attached context",
    contextConcept: "Concept",
    contextStep: "Step",
    contextNone: "Home page",
    contextMode: (m) => (m === "guided" ? "Guided" : "Loop"),
    charLimit: "2000 characters max",
    betaBadge: "Beta",
  },
};

export const DICTS: Record<Lang, Dictionary> = { ar, en };

export function dict(lang: Lang): Dictionary {
  return DICTS[lang];
}
