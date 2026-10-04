/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-anatomy — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drAnatomy: BilingualConcept = {
  "meta": {
    "id": "dr-anatomy",
    "module": "drones",
    "phase": 1,
    "order": 1,
    "minutes": 6,
    "difficulty": 1
  },
  "ar": {
    "title": "تشريح الطائرة المسيرة",
    "tagline": "خمسة أنظمة تصنع طائرة واحدة",
    "overview": [
      "حين تقف الطائرة المسيرة أمامكم على منصة الإقلاع قد تبدو قطعة واحدة صغيرة تحلّق في الهواء، لكن الحقيقة أدقّ من ذلك بكثير: هي منظومة كاملة من خمسة أنظمة تعمل معًا في اللحظة نفسها. لا يطير أيٌّ من هذه الأنظمة وحده، ولا معنى لأيٍّ منها بمعزل عن البقية. المهندس الجيد لا يسأل عن القطعة وحدها، بل عن النظام الذي تنتمي إليه وعن علاقته بسائر الأنظمة. هذه النظرة المنظومية هي أول مفاتيح مجال الطائرات المسيرة كلّه.",
      "النظام الأول هو الهيكل (Frame): العظام التي تُبنى عليها الطائرة، وتُصنع من مواد خفيفة وقوية مثل PLA وكربون فايبر. الثاني نظام الدفع (Propulsion): المحرك والمروحة مع متحكم السرعة (ESC) الذي يضبط دورانهما، وهو النظام الذي يحوّل الكهرباء إلى قوة ترفع الطائرة. الثالث نظام الطاقة (Power): البطارية وشبكة توزيع الطاقة التي تحمل الجهد إلى كل نظام بلا استثناء. هذه الثلاثة هي الجسد والعضلات والدم — ما يحمل، وما يعمل، وما يغذّي.",
      "الرابع نظام التحكم (Control): متحكم الطيران (Flight Controller) ومعه الحساسات، وهو عقل الطائرة الذي يقرر في كل لحظة ماذا تفعل بقية الأنظمة. والخامس نظام الاتصالات (Comms): مستقبِل الراديو الذي يتلقى أوامركم من جهاز التحكم الأرضي، والتليترية التي تتبادل البيانات في الاتجاهين، ونظام FPV الذي يبثّ صورة الطائرة إلى الأرض. حين تتضح هذه الخريطة الخمسية يتحوّل كل درس قادم في علم الطائرات المسيرة إلى دراسةٍ مفصَّلة لنظامٍ من هذه الأنظمة. هكذا يصبح المجال خريطة واضحة الأرجاء لا غابة مصطلحات."
    ],
    "analogy": {
      "title": "فرن الحي",
      "text": "تخيّلوا فرن الحي صباح الجمعة: المبنى بجدرانه وأفرانه هو الهيكل الذي يحمل كل شيء، والعجان والفرن هما نظام الدفع الذي يُنجز العمل الحقيقي، والغاز والكهرباء هما نظام الطاقة الذي يغذّي الجميع، وصاحب الفرن هو نظام التحكم الذي يراقب ويعطي الأوامر، ونداء «الخبز جاهز» مع شبّاك الطلبات هو نظام الاتصالات الذي يربط الفرن بالشارع. جرّبوا أن تعطلوا أي نظام منهم: يقف الفرن كله. الطائرة المسيرة فرنٌ يحلّق — منظومة واحدة أو لا شيء."
    },
    "keyTerms": [
      {
        "term": "Frame",
        "ar": "الهيكل",
        "definition": "العظام الميكانيكية التي تحمل كل مكونات الطائرة وتُصنع من مواد خفيفة قوية مثل PLA وكربون فايبر."
      },
      {
        "term": "Propulsion System",
        "ar": "نظام الدفع",
        "definition": "ثلاثي المحرك والمروحة ومتحكم السرعة (ESC) الذي يحوّل الطاقة الكهربائية إلى قوة رفع."
      },
      {
        "term": "Power System",
        "ar": "نظام الطاقة",
        "definition": "البطارية وشبكة توزيع الطاقة التي توصل الجهد إلى متحكم الطيران والمحركات معًا."
      },
      {
        "term": "Flight Controller",
        "ar": "متحكم الطيران",
        "definition": "عقل الطائرة: يقرأ الحساسات وأوامر الطيّار ويصدر أوامر السرعة والدوران لبقية الأنظمة."
      },
      {
        "term": "RC Receiver",
        "ar": "مستقبِل الأوامر",
        "definition": "الجهاز الذي يستقبل إشارة جهاز التحكم الأرضي ويحوّلها إلى أوامر لمتحكم الطيران."
      },
      {
        "term": "Telemetry",
        "ar": "التليترية",
        "definition": "قناة تبادل البيانات بين الطائرة والأرض: ترسل الموقع والحالة وتتلقى المهام والأوامر."
      }
    ],
    "realWorld": [
      "هياكل الطائرات المسيرة الصغيرة الشائعة تُصنع من PLA أو كربون فايبر: الأولى رخيصة وسهلة الطباعة ثلاثية الأبعاد، والثانية أخف وأقوى وأغلى.",
      "أجهزة التليترية الشائعة لدى الطلاب والهواة تُباع بمدى يبلغ نحو 40 كم، وهو ما يجعل إدارة المهام البعيدة ممكنة من محطة أرضية واحدة.",
      "متحكم الطيران Pixhawk الذي يوصي به المدرّبون يتراوح سعره تقريبًا بين 150 و200 دولار، ويبقى أشهر عقول الطائرات المسيرة بين الهواة."
    ]
  },
  "en": {
    "title": "Anatomy of a Drone",
    "tagline": "Five systems that make one aircraft",
    "overview": [
      "When a drone stands before you on its launch pad it may look like one small machine, but the truth is finer: it is a full system of five subsystems working together in the same instant. None of them flies alone, and none makes sense cut off from the rest. A good engineer never asks about a part alone, but about the subsystem it belongs to and how it relates to the others. This systemic view is the first key to the entire field of drones.",
      "The first subsystem is the frame: the skeleton on which the aircraft is built, made of light strong materials such as PLA and carbon fiber. The second is propulsion: the motor and propeller with the ESC that governs their spin — the subsystem that turns electricity into lifting force. The third is power: the battery and the power distribution network that carry voltage to every subsystem without exception. These three are the body, the muscles and the blood — what carries, what works, and what feeds.",
      "The fourth is control: the flight controller with its sensors, the drone's brain that decides every instant what the rest of the subsystems should do. The fifth is communications: the radio receiver that takes your commands from the ground controller, the telemetry link exchanging data in both directions, and the FPV system streaming the aircraft's view down to earth. Once this five-part map is clear, every coming lesson in drone engineering becomes a detailed study of one of these subsystems. The field turns into a map with clear borders instead of a jungle of jargon."
    ],
    "analogy": {
      "title": "The neighborhood bakery",
      "text": "Picture the neighborhood bakery on a Friday morning: the building with its walls and ovens is the frame carrying everything; the dough machine and the oven are propulsion, where the real work happens; gas and electricity are the power system feeding everyone; the baker is the control system watching and commanding; and the call of fresh bread together with the order window is communications, tying the bakery to the street. Switch off any one of them and the whole shop stops. A drone is a bakery that flies — one system or nothing."
    },
    "keyTerms": [
      {
        "term": "Frame",
        "ar": "Frame",
        "definition": "The mechanical skeleton carrying every component, built from light strong materials such as PLA and carbon fiber."
      },
      {
        "term": "Propulsion System",
        "ar": "Propulsion system",
        "definition": "The motor, propeller and ESC trio that converts electrical energy into lifting force."
      },
      {
        "term": "Power System",
        "ar": "Power system",
        "definition": "The battery and power distribution network delivering voltage to the flight controller and motors alike."
      },
      {
        "term": "Flight Controller",
        "ar": "Flight controller",
        "definition": "The drone's brain: reads sensors and pilot commands, then issues speed and spin orders to the rest."
      },
      {
        "term": "RC Receiver",
        "ar": "RC receiver",
        "definition": "The device that receives the ground controller's signal and passes it to the flight controller."
      },
      {
        "term": "Telemetry",
        "ar": "Telemetry",
        "definition": "The data-exchange channel between aircraft and ground: sending position and status, receiving tasks and commands."
      }
    ],
    "realWorld": [
      "Common small-drone frames are made of PLA or carbon fiber: the first is cheap and easy to 3D-print, the second is lighter, stronger and pricier.",
      "Telemetry devices commonly sold to students and hobbyists offer a range of about 40 km, which is what makes managing far missions from one ground station possible.",
      "The Pixhawk flight controller recommended by instructors costs roughly 150 to 200 dollars and remains the most famous drone brain among hobbyists."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "system",
        "title": "منظومة لا قطعة",
        "narration": "أمامكم طائرة مسيرة تحلّق فوق منصة الإقلاع، وتحتها تضيء خمسة أضواء تباعًا: كل ضوء نظام من أنظمة الطائرة. لاحظوا أن لا ضوء يضيء وحده — الطائرة لا تطير إلا بها كلها معًا.",
        "duration": 10
      },
      {
        "id": "structure",
        "title": "الهيكل والدفع",
        "narration": "الإضاءة تنتقل الآن إلى الجسد: الهيكل الذي تُصنع عظامه من PLA أو كربون فايبر، وفوق كل ذراع نظام الدفع — محرك ومروحة ومتحكم سرعة (ESC). هذه هي العضلات التي تحوّل الكهرباء إلى دوران ورفع.",
        "duration": 12
      },
      {
        "id": "power-control",
        "title": "الطاقة والتحكم",
        "narration": "خطوط الطاقة تضيء الآن من البطارية إلى كل ذراع وإلى متحكم الطيران في المركز: نظام الطاقة يغذّي الجميع بلا استثناء. ومتحكم الطيران — العقل بحساساته — يراقب كل خط ويقرر من يزيد ومن ينقص.",
        "duration": 12
      },
      {
        "id": "comms",
        "title": "الاتصالات",
        "narration": "من الأرض يصعد الآن سهم أوامر من جهاز التحكم إلى مستقبِل الطائرة، ويهبط سهم بيانات عبر التليترية، وثالث يحمل بثّ الفيديو من كاميرا FPV إلى الشاشة. نظام الاتصالات هو الصوت والعين اللذان يربطان السماء بالأرض.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "خريطة الوحدة",
        "narration": "الشاشة تعرض الآن خريطة الوحدة كاملة: خمسة أنظمة في دائرة واحدة، وكل مرحلة قادمة من هذا الكورس تدور حول نظامٍ من هذه الأنظمة بالتفصيل. لاحظوا الخريطة جيدًا — سنعود إليها في كل درس.",
        "duration": 11
      }
    ],
    "en": [
      {
        "id": "system",
        "title": "A system, not a part",
        "narration": "Before you a drone hovers over its launch pad as five lights glow beneath it one after another: each light is one of the aircraft's subsystems. Notice that no light glows alone — the aircraft flies only with all of them together.",
        "duration": 10
      },
      {
        "id": "structure",
        "title": "Frame and propulsion",
        "narration": "The glow now moves to the body: the frame whose bones are PLA or carbon fiber, and on each arm the propulsion system — motor, propeller and ESC. These are the muscles that turn electricity into spin and lift.",
        "duration": 12
      },
      {
        "id": "power-control",
        "title": "Power and control",
        "narration": "Power lines now light up from the battery to every arm and to the flight controller at the center: the power system feeds everyone without exception. And the flight controller — the brain with its sensors — watches every line and decides who rises and who falls.",
        "duration": 12
      },
      {
        "id": "comms",
        "title": "Communications",
        "narration": "From the ground a command arrow now climbs from the controller to the aircraft's receiver, a data arrow descends over telemetry, and a third carries the FPV video stream from camera to screen. Communications is the voice and eye binding sky to earth.",
        "duration": 12
      },
      {
        "id": "map",
        "title": "The unit map",
        "narration": "The screen now shows the complete unit map: five systems in one circle, and every coming stage of this course zooms into one of them in detail. Study the map well — we will return to it in every lesson.",
        "duration": 11
      }
    ]
  },
  "loop": {
    "ar": "الطائرة تحلّق وسط توهج أنظمتها الخمسة بينما تصعد أسهم الأوامر من الأرض ويهبط بثّ الفيديو إلى الشاشة",
    "en": "The drone hovers amid the glow of its five systems while command arrows rise from the ground and the video feed descends to the screen"
  }
};
