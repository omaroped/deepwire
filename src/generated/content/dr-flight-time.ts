/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-flight-time — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drFlightTime: BilingualConcept = {
  "meta": {
    "id": "dr-flight-time",
    "module": "drones",
    "phase": 4,
    "order": 2,
    "minutes": 7,
    "difficulty": 2
  },
  "ar": {
    "title": "حساب زمن الطيران",
    "tagline": "قانون واحد يكشف دقائقك في الجو",
    "overview": [
      "قبل أن تشتروا بطارية أو محركًا واحدًا، يستطيع قانون بسيط أن يجيب عن السؤال الأهم: كم دقيقة ستبقى طائرتنا في الجو؟ زمن الطيران بالدقائق يساوي ستين مضروبة في سعة البطارية بالأمبير في الساعة مقسومة على التيار المسحوب بالأمبير. وإن كتبتم السعة بالمللي أمبير في الساعة فاقسموها أولًا على ألف، ثم أكملوا الحساب نفسه. القانون واحد، لكنه يكشف فورًا الثمن الذي ندفعه مقابل كل أمبير إضافي نسحبه.",
      "لنجرب القانون على مثال الدورة الشهير: بطارية سعتها 10000mAh وطائرة تسحب 21 أمبيرًا. بعد القسمة على 1000 تصبح السعة 10 أمبيرات في الساعة، فيصبح الحساب 60×10÷21، فيطلع الناتج قرابة 28 دقيقة ونصف. هذه نتيجة نظرية مثالية تفترض جوًا هادئًا ووزنًا كما خططنا له بالضبط. أما الميدان فله رأي آخر دائمًا.",
      "لهذا يضيف المهندسون معامل أمان بقسمة النتيجة على اثنين: نصف الزمن النظري فقط هو المضمون أمام الرياح والوزن غير المتوقع، فتصبح 14 دقيقة هي رقم الطيران الآمن في مثالنا. ومن أين يأتي الأمبير المسحوب؟ من مجموع تيار المحركات — نحو 15 أمبيرًا وسطيًا في مثالنا — يضاف إليه نحو 6 أمبيرات لإلكترونيات الطائرة. وحين نزيد السعة بحثًا عن دقائق أكثر، يزيد الوزن فيضعف الرفع: حلقة مغلقة يجب أن ندور فيها بعقل مفتوح."
    ],
    "analogy": {
      "title": "براد الشاي في العزيمة",
      "text": "في العزيمة يبقى براد الشاي حاضرًا طوال الليلة: حجم البراد هو سعة البطارية، وعدد الكؤوس التي تُصب كل دقيقة هو التيار المسحوب. براد أكبر يعني خدمة أطول، لكنه يعني أيضًا ثقلًا يلازمكم من أول الليلة إلى آخرها. وقبل أن تضيفوا برادًا ثانيًا احسبوا جيدًا: أهو لكؤوس إضافية أم لثقل إضافي؟ هكذا بالضبط تفكر الطائرة حين تكبر بطاريتها."
    },
    "keyTerms": [
      {
        "term": "Flight Time",
        "ar": "زمن الطيران",
        "definition": "المدة بالدقائق التي تبقى فيها الطائرة في الجو، وتُحسب بقانون 60×Ah÷A."
      },
      {
        "term": "Ah",
        "ar": "أمبير في الساعة",
        "definition": "وحدة السعة الكبرى المريحة للحساب: كل 1000mAh تساوي 1Ah."
      },
      {
        "term": "Current Draw",
        "ar": "التيار المسحوب",
        "definition": "مجموع تيار المحركات وإلكترونيات الطائرة أثناء الطيران، وهو مقام القانون."
      },
      {
        "term": "Safety Factor",
        "ar": "معامل الأمان",
        "definition": "قسمة الزمن النظري على 2 لضمان حد أدنى يواجه الرياح والوزن الإضافي."
      },
      {
        "term": "Data Sheet",
        "ar": "ورقة المواصفات",
        "definition": "جدول الشركة المصنعة للمحرك؛ منه تُقرأ قيم التيار عند كل دوران وكل مروحة."
      },
      {
        "term": "Endurance",
        "ar": "قدرة التحمل",
        "definition": "أقصى زمن تبقيه الطائرة في الجو، وترتفع بالسعة الأعلى والوزن الأخف."
      }
    ],
    "realWorld": [
      "المثال القياسي من الدورة: بطارية 10000mAh مع تيار مسحوب 21A تعطي 60×10÷21 أي نحو 28.5 دقيقة نظرية، تقسم على 2 فتضمن 14 دقيقة.",
      "بطارية Tattu بسعة 22000mAh بوزن يقارب 3.6 كغ تمنح طائرات الجناح الثابت زمن طيران طويلًا بفضل سعتها العالية.",
      "المسيرة MQ-9 Reaper تبلغ قدرة تحملها في الجو قرابة 27 ساعة متواصلة، بمنظومة دفع ومقاييس تتجاوز طائرات الهواة بكثير."
    ]
  },
  "en": {
    "title": "Computing Flight Time",
    "tagline": "One law reveals your minutes aloft",
    "overview": [
      "Before you buy a single battery or motor, one simple law can answer the most important question: how many minutes will our aircraft stay in the sky? Flight time in minutes equals sixty multiplied by battery capacity in amp-hours divided by the current drawn in amps. If you write capacity in milliamp-hours, first divide by a thousand, then carry out the same arithmetic. The law is one, yet it instantly exposes the price we pay for every extra amp we draw.",
      "Let us run it on the course's famous example: a 10000 mAh battery and an aircraft drawing 21 amps. After dividing by 1000 the capacity becomes 10 amp-hours, so the arithmetic is 60×10÷21, and the result lands near 28 and a half minutes. That is an ideal theoretical outcome assuming calm air and weight exactly as planned. The field, however, always has its own opinion.",
      "This is why engineers add a safety factor by halving the result: only half the theoretical time is guaranteed against wind and unexpected weight, which makes 14 minutes the safe flight number in our example. And where does the drawn current come from? From the motors' current — about 15 amps on average here — plus roughly 6 amps for the aircraft's electronics. And when we raise capacity hunting for more minutes, weight rises and lift weakens: a closed loop we must circle with an open mind."
    ],
    "analogy": {
      "title": "The tea urn at the gathering",
      "text": "At a large family gathering the tea urn never leaves the table: the urn's volume is the battery's capacity, and the cups poured every minute are the current drawn. A bigger urn serves longer, but it also means a heavier vessel you carry from the first hour to the last. Before adding a second urn, count carefully: is it for extra cups or extra weight? That is exactly how an aircraft thinks when its battery grows."
    },
    "keyTerms": [
      {
        "term": "Flight Time",
        "ar": "Flight time",
        "definition": "The minutes an aircraft stays airborne, computed by the law 60×Ah÷A."
      },
      {
        "term": "Ah",
        "ar": "Amp-hour",
        "definition": "The larger capacity unit that makes the math easy: every 1000 mAh equals 1 Ah."
      },
      {
        "term": "Current Draw",
        "ar": "Current draw",
        "definition": "The combined current of motors and electronics in flight — the law's denominator."
      },
      {
        "term": "Safety Factor",
        "ar": "Safety factor",
        "definition": "Halving the theoretical time to guarantee a floor that absorbs wind and extra weight."
      },
      {
        "term": "Data Sheet",
        "ar": "Data sheet",
        "definition": "The manufacturer's motor table; current values are read from it per throttle and propeller."
      },
      {
        "term": "Endurance",
        "ar": "Endurance",
        "definition": "The longest time an aircraft can stay aloft, raised by higher capacity and lower weight."
      }
    ],
    "realWorld": [
      "The course's canonical example: a 10000 mAh battery with 21 A of draw gives 60×10÷21, about 28.5 theoretical minutes, halved to a guaranteed 14.",
      "A 22000 mAh Tattu battery at about 3.6 kg gives fixed-wing aircraft long flight times thanks to its high capacity.",
      "The MQ-9 Reaper reaches an endurance of roughly 27 continuous hours, with a propulsion system and scale far beyond hobby aircraft."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "law",
        "title": "القانون",
        "narration": "على السبورة يظهر القانون: زمن الطيران بالدقائق يساوي 60×Ah÷A. لاحظوا البسط والمقام: السعة فوق، والتيار المسحوب تحت — كل ما يجري لاحقًا يتفرع من هذين الموضعين.",
        "duration": 10
      },
      {
        "id": "example",
        "title": "مثال محلول خطوة بخطوة",
        "narration": "ندخل السعة 10000mAh فتتحول أمامنا إلى 10Ah بعد القسمة على 1000، ثم ندخل الأمبير 21. تجري الحاسبة 60×10÷21 فتستقر النتيجة عند 28.5 دقيقة — الرقم النظري الكامل للطيران.",
        "duration": 12
      },
      {
        "id": "safety",
        "title": "معامل الأمان",
        "narration": "النتيجة النظرية تنقسم على اثنين أمام أعيننا فتهبط من 28.5 إلى 14 دقيقة مضمونة. القسمة تحرسنا من الرياح ومن الوزن الذي لم نحسبه — هذا هو الرقم الذي نطمئن إليه في الميدان.",
        "duration": 11
      },
      {
        "id": "amps",
        "title": "من أين يأتي الأمبير",
        "narration": "شريط التيار يتفكك الآن إلى قطعتين: نحو 15A من المحركات وسطيًا يضاف إليها نحو 6A للإلكترونيات، فيكتمل المجموع 21A الذي وضعناه في مقام القانون.",
        "duration": 10
      },
      {
        "id": "lab",
        "title": "مختبر الحاسبة التفاعلية",
        "narration": "المختبر مفتوح أمامكم: اسحبوا مقبض السعة بين 4000 و22000، وأمسكوا مقبض الأمبير بين 10 و40. شريط النتيجة يتمدد وينكمش فورًا، وتحت القيمة النظرية يظهر أثر معامل الأمان مضاعفًا الحماية.",
        "duration": 13
      }
    ],
    "en": [
      {
        "id": "law",
        "title": "The law",
        "narration": "The law appears on the board: flight time in minutes equals 60×Ah÷A. Note the numerator and denominator: capacity above, current draw below — everything that follows branches from these two positions.",
        "duration": 10
      },
      {
        "id": "example",
        "title": "A worked example, step by step",
        "narration": "We enter 10000 mAh and watch it become 10 Ah after dividing by 1000, then we enter 21 amps. The calculator runs 60×10÷21 and the result settles at 28.5 minutes — the full theoretical flight number.",
        "duration": 12
      },
      {
        "id": "safety",
        "title": "The safety factor",
        "narration": "The theoretical result divides by two before our eyes, dropping from 28.5 to 14 guaranteed minutes. The division guards us against wind and uncounted weight — this is the number we trust in the field.",
        "duration": 11
      },
      {
        "id": "amps",
        "title": "Where the amps come from",
        "narration": "The current bar now breaks into two pieces: about 15 A from the motors on average plus roughly 6 A for the electronics, completing the 21 A we placed in the law's denominator.",
        "duration": 10
      },
      {
        "id": "lab",
        "title": "The interactive calculator lab",
        "narration": "The lab is open: drag the capacity handle between 4000 and 22000, and grip the amp handle between 10 and 40. The result bar stretches and shrinks instantly, and below the theoretical value the safety factor's effect appears as doubled protection.",
        "duration": 13
      }
    ]
  },
  "loop": {
    "ar": "شريط زمن الطيران يتمدد بين مقبضي السعة والأمبير والقيمة المضمونة تتحدث تحت الرقم النظري",
    "en": "A flight-time bar stretches between the capacity and amp handles as the guaranteed value updates beneath the theoretical one"
  }
};
