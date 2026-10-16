/* ============================================================
   rb-slam — content record (EMITTED from courses/robotics — do not
   hand-edit; run scripts/emit-robotics-records.ts after package edits)
   ============================================================ */

import type { BilingualConcept } from "../types";

export const rbSlam: BilingualConcept = {
    "meta": {
      "id": "rb-slam",
      "module": "robotics",
      "phase": 2,
      "order": 5,
      "minutes": 8,
      "difficulty": 3
    },
    "ar": {
      "title": "الرسم مع التحديد SLAM",
      "tagline": "يبنى الخريطة ويعرّف مكانه فيها معًا",
      "overview": [
        "ادخلوا غرفة مظلمة تمامًا وأعينكم مغمضة: لا يمكنكم رسم خريطة للمكان ولا معرفة مواقعكم فيه، لأن كلًّا من المهمتين يحتاج الأخرى. الروبوت داخل مبنى لا يعرفه أمام اللغز نفسه: يريد خريطة كي يحدد مكانه، ويريد موقعه كي يرسم الخريطة. الرسم مع التحديد (SLAM) هو فكّ هذا العقدة: يفعل الاثنين في آنٍ واحد، خطوة بخطوة، ومن دون خريطة مسلّمة إليه سلفًا.",
        "انظروا كيف يعمل: يحمل الروبوت حسّاسًا يبثّ مروحة ليزرية تدور، فترسم على الورقة البيضاء كل جدار تلمسه أشعتها. مع كل مسح جديدة يسأل سؤالين معًا: «ماذا أرى من جديد؟» فتُضاف خطوط إلى الخريطة، و«أين أنا الآن؟» فيتحدّث تقدير وضعيته على الخريطة نفسها. المشكلة أن الأخطاء الصغيرة تتكدس: الانحراف (Drift) يتراكم شيئًا فشيئًا حتى تبدو الوضعية المعتقدة منحرفة عن الخريطة التي رسمها الروبوت بيده.",
        "هنا تأتي اللحظة الساحرة: إغلاق الحلقة. حين يعود الروبوت إلى ممرٍّ مرّ منه قبل ساعتين ويتعرف على معالمه، يضاف قيد جديد يربط الموقعين، وتُشدّ الخريطة كلها فجأة كقطعة قماش تُمسَك من طرفيها فتستقيم — الانحراف المتراكم يتوزع ويصغر بدلًا من أن يكبر. من يفهم SLAM يفهم لماذا تكتشف مكنسة الروبوت بيتكم من جديد في كل مرة، ولماذا تجوب روبوتات المستودعات الممرات طوال اليوم بلا خرائط جاهزة."
      ],
      "analogy": {
        "title": "استكشاف غرفة مظلمة",
        "text": "تمسكون بجدار وتمشون بخطوات صغيرة تُضاف كل واحدة منها إلى ذاكرتكم، ثم تعودون إلى نقطة البداية فتتعرف عليها أيديكم — عندها فقط تستقيم ذاكرتكم كلها وتُصحَّح الأزلة التي جمعت في الطريق"
      },
      "keyTerms": [
        {
          "term": "SLAM",
          "ar": "الرسم مع التحديد",
          "definition": "بناء الخريطة وتحديد الموقع فيها في آنٍ واحد، دون خريطة سابقة"
        },
        {
          "term": "Laser fan",
          "ar": "المروحة الليزرية",
          "definition": "مسح دوراني يرسل أشعة في كل الاتجاهات ويرسم ما تلمسه من جدران"
        },
        {
          "term": "Pose",
          "ar": "الوضعية",
          "definition": "موقع الروبوت واتجاهه في لحظة معينة — المجهول الثاني في لغز SLAM"
        },
        {
          "term": "Drift",
          "ar": "الانحراف",
          "definition": "خطأ صغير يتزايد مع كل خطوة حتى تنحرف الذاكرة عن الواقع"
        },
        {
          "term": "Loop closure",
          "ar": "إغلاق الحلقة",
          "definition": "التعرف على مكان سبق زيارته فيضاف قيد يشدّ الخريطة كلها فتستقيم"
        }
      ],
      "realWorld": [
        "مكنسة الروبوت في بيوتكم ترسم خريطة الشقة في أول تشغيل لها وتحفظها للزيارات التالية — بلا خرائط جاهزة",
        "روبوتات المستودعات المستقلة تجوب الممرات وتنقل الصناديق طوال اليوم وتحدد مواقعها بنفسها من الخريطة التي بنتها",
        "داخل المباني يفقد الروبوت إشارة تحديد المواقع، فيعتمد على دمج عدّادات العجلات والمقياس الدوّار والليدار كي يبقي خريطته وموضعه متوافقين"
      ]
    },
    "en": {
      "title": "Mapping & SLAM",
      "tagline": "Building the map while finding itself in it",
      "overview": [
        "Walk into a pitch-dark room with your eyes closed: you can neither draw a map of the place nor know where you are in it, because each task needs the other. A robot inside an unfamiliar building faces the same puzzle: it wants a map to locate itself, and its location to draw the map. SLAM is the knot untied: it does both at once, step by step, with no map handed to it in advance.",
        "Watch how it works: the robot carries a sensor that sweeps a rotating laser fan, painting every wall the beams touch onto a blank sheet. With every new sweep it asks two questions at once: \"what do I see that is new?\" — lines are added to the map — and \"where am I now?\" — its believed pose updates on that same map. The trouble is that tiny errors stack up: drift accumulates little by little until the believed pose leans away from the very map the robot drew with its own hand.",
        "Then comes the magic moment: loop closure. When the robot returns to a corridor it crossed two hours earlier and recognizes its landmarks, a new constraint joins the two places, and the whole map is suddenly pulled tight like fabric grabbed at both ends — the accumulated stretch redistributes and shrinks instead of growing. Understand SLAM and you understand why your robot vacuum re-discovers your home on every run, and why warehouse robots roam their aisles all day with no map handed to them."
      ],
      "analogy": {
        "title": "Exploring a dark room",
        "text": "You hold the wall and take small steps, each one added to your memory; then you return to the starting point and your hands recognize it — only then does all of your memory straighten out and the stumbles you collected on the way get corrected"
      },
      "keyTerms": [
        {
          "term": "SLAM",
          "ar": "الرسم مع التحديد",
          "definition": "Building the map and locating yourself in it simultaneously, with no prior map"
        },
        {
          "term": "Laser fan",
          "ar": "المروحة الليزرية",
          "definition": "A rotating sweep firing beams in all directions and painting what they touch"
        },
        {
          "term": "Pose",
          "ar": "الوضعية",
          "definition": "The robot's position and heading at one instant — SLAM's second unknown"
        },
        {
          "term": "Drift",
          "ar": "الانحراف",
          "definition": "A tiny error that compounds with every step until memory leans away from reality"
        },
        {
          "term": "Loop closure",
          "ar": "إغلاق الحلقة",
          "definition": "Recognizing a previously visited place adds a constraint that pulls the whole map straight"
        }
      ],
      "realWorld": [
        "Your home robot vacuum maps the apartment on its very first run and keeps the map for later visits — with no map given to it",
        "Autonomous warehouse robots roam aisles and haul boxes all day, locating themselves on the map they built themselves",
        "Indoors the robot loses its positioning signal, so it fuses wheel encoders, the IMU and LiDAR to keep its map and its pose in agreement"
      ]
    },
    "steps": {
      "ar": [
        {
          "id": "puzzle",
          "title": "لغز الدجاجة والبيضة",
          "narration": "خريطة بلا موقع بلا فائدة، وموقع بلا خريطة مستحيل — الرسم مع التحديد يفعل الاثنين معًا، مثل من يستكشف غرفة مظلمة.",
          "duration": 12
        },
        {
          "id": "fan",
          "title": "المروحة ترسم",
          "narration": "المروحة الليزرية تدور، كل مسحة تضيف جدرانًا إلى الورقة البيضاء، والخريطة تنمو خطًا بعد خط.",
          "duration": 10
        },
        {
          "id": "drift",
          "title": "الانحراف يتسلل",
          "narration": "كل خطوة صغيرة تضيف خطأ صغيرًا؛ الوضعية المعتقدة تبتعد عن الحقيقة كلما طال الطريق.",
          "duration": 10
        },
        {
          "id": "closure",
          "title": "إغلاق الحلقة",
          "narration": "الروبوت يتعرف على مكان قديم، فيضاف قيد يشدّ الشبكة كلها — والخريطة تستقيم فجأة.",
          "duration": 12
        },
        {
          "id": "everywhere",
          "title": "أين يخدمكم؟",
          "narration": "مكنسة بيتكم، وروبوتات المستودعات، وكل روبوت يعمل داخل مبنى بلا تحديد مواقع — جميعها تعيش على هذا اللغز المحلول.",
          "duration": 10
        }
      ],
      "en": [
        {
          "id": "puzzle",
          "title": "The chicken-and-egg puzzle",
          "narration": "A map without a pose is useless; a pose without a map is impossible — SLAM does both at once, like someone exploring a dark room.",
          "duration": 12
        },
        {
          "id": "fan",
          "title": "The fan paints",
          "narration": "The laser fan turns; each sweep adds walls to the blank sheet, and the map grows stroke after stroke.",
          "duration": 10
        },
        {
          "id": "drift",
          "title": "Drift creeps in",
          "narration": "Every small step adds a small error; the believed pose leans away from the truth the longer the journey runs.",
          "duration": 10
        },
        {
          "id": "closure",
          "title": "Closing the loop",
          "narration": "The robot recognizes an old place, a constraint joins the graph and pulls it tight — and the map snaps straight.",
          "duration": 12
        },
        {
          "id": "everywhere",
          "title": "Where it serves you",
          "narration": "Your vacuum, warehouse robots, every robot working inside a building without positioning — all of them live on this solved puzzle.",
          "duration": 10
        }
      ]
    },
    "loop": {
      "ar": "الروبوت يجوب ممرًا والمروحة الليزرية ترسم الجدران خلفه، وضعيته تنحرف قليلًا، ثم يمر بالممر مجددًا فيُقفل الحلقة وتُشدّ الخريطة كاملة فتستقيم",
      "en": "The robot patrols a corridor while the laser fan paints the walls behind it, its pose leans a little, then it passes again — the loop closes, the whole map is pulled tight and straightens out"
    }
  };
