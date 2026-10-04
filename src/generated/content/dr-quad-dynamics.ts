/* ============================================================
 * GENERATED FILE — DO NOT EDIT BY HAND.
 * Source of truth: courses/**  (ADR-0017 D4)
 * Regenerate: bun run gen:registry    Drift check: gen:registry --check
 * ============================================================ */
/* Assembled runtime record for concept dr-quad-dynamics — emitted verbatim from
 * courses/** content.yaml via content-record.ts (ADR-0017 D5). DO NOT EDIT. */
import type { BilingualConcept } from "@/content/types";

export const drQuadDynamics: BilingualConcept = {
  "meta": {
    "id": "dr-quad-dynamics",
    "module": "drones",
    "phase": 2,
    "order": 1,
    "minutes": 8,
    "difficulty": 2
  },
  "ar": {
    "title": "ديناميكا الكوادكوبتر",
    "tagline": "أربع مراوح وحركة واحدة دقيقة",
    "overview": [
      "الطائرة رباعية المراوح (الكوادكوبتر) تحلّ لغزًا يبدو مستحيلًا: كيف تتحرك آلة لا تحمل أسطح تحكم متحركة ولا جنيحات؟ الجواب كله مخفي في سرعة دوران المحركات الأربعة. توجيه الطائرة وارتفاعها وحركتها وسرعتها تُقاد كلها بتغيير سرعات هذه المحركات تغييرًا مدروسًا. هذه المنظومة الصغيرة من الحسابات هي ما يفصل بين طائرة تحلّق بدقة وطائرة تسقط من أول ثانية.",
      "يبدأ كل شيء من قانون اتجاه الدوران: المحركان المتجاوران على الذراع نفسها لا يدوران باتجاه واحد — إن التقى محركان جنبًا إلى جنب فأحدهما يدور مع عقارب الساعة والآخر عكسها. أما المحركات المتقابلة قطريًّا فتدور بالاتجاه نفسه. هذا التوزيع المتعاكس هو الذي يحفظ للطائرة اتزانها الدوراني، فحين تكون سرعات المحركات الأربعة متساوية وباتجاهاتها المقررة يثبت الكوادكوبتر في مكانه محايدًا.",
      "على هذا الأساس تُبنى الحركات الأربع: الثروتل (Throttle) يزيد سرعة المحركات جميعها فترتفع الطائرة عموديًا. والرول (Roll) يزيد محركات جهة وينقص الجهة المقابلة بالقيمة نفسها فتميل الطائرة جانبيًا. والبيتش (Pitch) ينقص سرعة المحركات الأمامية ويزيد الخلفية فتنطلق الطائرة إلى الأمام. والياو (Yaw) يزيد قطريًّا وينقص القطري المقابل فيدور جسم الطائرة حول محوره العمودي. لاحظوا القاعدة الذهبية في كل حركة: الزيادة تساوي النقصان دائمًا، ومتحكم الطيران هو من ينفّذ هذه الحسابات لا أنتم."
    ],
    "analogy": {
      "title": "أربعة حمّالين يحملون صندوق العرس",
      "text": "تخيّلوا أربعة حمّالين يحملون صندوقًا ثقيلًا من قاعة العرس: حين ينتصب الجميع بخطوة واحدة يرتفع الصندوق مستويًا — هذا الثروتل. وإن رفع حمّالا الجهة اليمنى صدرَيهما وخفّضا أيديهما اليُسرَيْن بالقدر نفسه مال الصندوق جانبيًا — هذا الرول. وإن تقدّم الحمّالان الخلفيان وتأخر الأماميان انطلق الموكب إلى الأمام — هذا البيتش. وإن دار حمّالان متقابلان باتجاه وحمّالان بالاتجاه المضاد دار الصندوق نفسه — هذا الياو. القاعدة واحدة في السوق وفي السماء: من زاد عليه أن ينقص من الآخر بالقدر نفسه وإلا اختلّ الحمل."
    },
    "keyTerms": [
      {
        "term": "Throttle",
        "ar": "دافع السرعة",
        "definition": "زيادة سرعة المحركات الأربعة معًا فترتفع الطائرة أو تهبط عموديًا."
      },
      {
        "term": "Roll",
        "ar": "الميل الجانبي",
        "definition": "زيادة سرعة محركات جهة ونقص الجهة المقابلة بالقيمة نفسها فتميل الطائرة جانبيًا."
      },
      {
        "term": "Pitch",
        "ar": "الميل الأمامي",
        "definition": "نقص سرعة المحركات الأمامية وزيادة الخلفية فتتحرك الطائرة إلى الأمام."
      },
      {
        "term": "Yaw",
        "ar": "الدوران العمودي",
        "definition": "زيادة سرعة محركات قطر ونقص القطر المقابل فيدور جسم الطائرة حول محوره العمودي."
      },
      {
        "term": "CW",
        "ar": "مع عقارب الساعة",
        "definition": "أحد اتجاهي الدوران المقررين، وتقابله محركات الجهة المجاورة بالاتجاه المضاد."
      },
      {
        "term": "CCW",
        "ar": "عكس عقارب الساعة",
        "definition": "الاتجاه المضاد لعقارب الساعة، وتدور به المحركات القطرية المتشابهة معًا."
      }
    ],
    "realWorld": [
      "متغيّرات الحركة الأربعة لا يحسبها الطيّار بيده: متحكم طيران مثل Pixhawk الشائع — وسعره تقريبًا بين 150 و200 دولار — ينفّذ موازنة الزيادة والنقصان آلاف المرات في الدقيقة الواحدة.",
      "مرسلات مثل FlySky الشائعة لدى الهواة بست قنوات تحمل أوامر المحاور الأربعة (الثروتل والرول والبيتش والياو) مع قناتين إضافيتين للأوامر المساعدة.",
      "أوامر المحاور هذه تصعد من جهاز التحكم إلى الطائرة عبر موجات راديو في نطاق 2.4 و5.8 غيغاهرتز، ثم يحوّلها متحكم الطيران إلى تغييرات في سرعات المحركات."
    ]
  },
  "en": {
    "title": "Quadcopter Dynamics",
    "tagline": "Four rotors, one precise motion",
    "overview": [
      "The quadcopter solves a puzzle that looks impossible: how does a machine with no moving control surfaces and no ailerons steer itself? The whole answer hides in the spin rate of its four motors. The aircraft's direction, altitude, motion and speed are all commanded by carefully engineered changes to those motor speeds. This small system of calculations is what separates an aircraft that hovers with precision from one that falls within the first second.",
      "It all begins with the rotation-direction law: two motors adjacent on neighboring arms never spin the same way — put side by side, one turns clockwise and the other counter-clockwise. The motors facing each other diagonally, however, spin the same direction. This alternating layout preserves the aircraft's rotational balance, and when all four motor speeds are equal in their assigned directions the quadcopter sits neutral in place.",
      "On this base the four motions are built: throttle raises all four motor speeds together so the aircraft climbs vertically. Roll raises the motors of one side and drops the opposite side by the same amount, tilting the aircraft sideways. Pitch lowers the front motors and raises the rear ones, sending the aircraft forward. Yaw raises one diagonal pair and lowers the opposite pair, rotating the body around its vertical axis. Notice the golden rule in every motion: the increase always equals the decrease, and it is the flight controller that runs these calculations — not you."
    ],
    "analogy": {
      "title": "Four porters carrying the wedding chest",
      "text": "Imagine four porters carrying a heavy chest out of the wedding hall: when all rise in step the chest lifts level — that is throttle. If the two porters on the right lift their shoulders higher while the two on the left lower theirs by the same amount, the chest tilts sideways — that is roll. If the rear pair steps up and the front pair holds back, the procession moves forward — that is pitch. And if two opposite porters turn one way while the other two turn the other way, the chest itself spins — that is yaw. One rule holds in the market and in the sky: whoever rises must take exactly from another, or the load tips."
    },
    "keyTerms": [
      {
        "term": "Throttle",
        "ar": "Throttle",
        "definition": "Raising all four motor speeds together so the aircraft climbs or descends vertically."
      },
      {
        "term": "Roll",
        "ar": "Roll",
        "definition": "Raising one side's motors and lowering the opposite side by the same amount, tilting the aircraft sideways."
      },
      {
        "term": "Pitch",
        "ar": "Pitch",
        "definition": "Lowering the front motors and raising the rear ones, moving the aircraft forward."
      },
      {
        "term": "Yaw",
        "ar": "Yaw",
        "definition": "Raising one diagonal pair and lowering the opposite pair, rotating the body around its vertical axis."
      },
      {
        "term": "CW",
        "ar": "CW",
        "definition": "One of the two assigned spin directions, opposed on every neighboring arm."
      },
      {
        "term": "CCW",
        "ar": "CCW",
        "definition": "Counter-clockwise spin, shared by the matching diagonal motors."
      }
    ],
    "realWorld": [
      "The four motion variables are never hand-computed by the pilot: a flight controller like the common Pixhawk — priced roughly between 150 and 200 dollars — balances the increases and decreases thousands of times per minute.",
      "Transmitters like the hobby-favorite FlySky with six channels carry the four axis commands (throttle, roll, pitch, yaw) plus two extra channels for auxiliary orders.",
      "Those axis commands climb from the controller to the aircraft over radio waves in the 2.4 and 5.8 GHz bands, which the flight controller then converts into motor-speed changes."
    ]
  },
  "steps": {
    "ar": [
      {
        "id": "numbering",
        "title": "أربعة محركات وقانون الدوران",
        "narration": "أمامكم كوادكوبتر مرسوم من الأعلى، ومحركاته الأربعة تحمل الأرقام 1 و2 و3 و4. أسهم الدوران تظهر الآن: المحركان المتجاوران يدوران باتجاهين متعاكسين، والمحركات القطرية المتقابلة تدور بالاتجاه نفسه — لاحظوا التوزيع المتشابك.",
        "duration": 12
      },
      {
        "id": "balance",
        "title": "التوازن = سرعات متساوية",
        "narration": "أرقام السرعة تظهر الآن فوق كل محرك: أربعة أرقام متساوية تمامًا في حلقات متوهجة واحدة اللون. الجسم فوقها محايد ثابت لا يميل ولا يدور — هذا هو الاتزان، نقطته الصفرية.",
        "duration": 11
      },
      {
        "id": "roll",
        "title": "الرول",
        "narration": "الآن يزيد المحركان على اليسار وينقص المحركان على اليمين بالقيمة نفسها: عمود التوازن يميل أمامكم جانبيًا فتنزلق الطائرة نحو اليمين. لاحظوا العدّادين المتقابلين — الزيادة والنقصان برقمان متطابقان.",
        "duration": 12
      },
      {
        "id": "pitch",
        "title": "البيتش",
        "narration": "الخلفية الآن تزيد والأمامية تنقص: مقدمة الطائرة تنخفض والمؤخرة ترتفع فيندفع الجسم إلى الأمام. عكسوا القيم في مخيلتكم وسترون الحركة ترتد إلى الخلف — القانون نفسه بالاتجاه المضاد.",
        "duration": 12
      },
      {
        "id": "yaw",
        "title": "الياو والقاعدة الذهبية",
        "narration": "الآن يضيء قطري كامل ويزيد بينما ينقص القطري المقابل: جسم الطائرة يدور حول محوره العمودي كساعة عقارب. وتحت الشاشة تومض القاعدة: الزيادة تساوي النقصان — ومتحكم الطيران يحسبها لا أنتم.",
        "duration": 12
      }
    ],
    "en": [
      {
        "id": "numbering",
        "title": "Four motors, one spin law",
        "narration": "Before you a quadcopter drawn from above, its four motors numbered 1, 2, 3 and 4. Spin arrows now appear: the two neighboring motors turn in opposite directions while the facing diagonal motors turn the same way — notice the interlocking pattern.",
        "duration": 12
      },
      {
        "id": "balance",
        "title": "Balance = equal speeds",
        "narration": "Speed values now appear above each motor: four exactly equal numbers in identically glowing rings. The body above them is neutral, neither tilting nor spinning — this is equilibrium, its zero point.",
        "duration": 11
      },
      {
        "id": "roll",
        "title": "Roll",
        "narration": "Now the two left motors rise and the two right motors fall by the same amount: the balance beam tilts sideways before you and the aircraft slides right. Watch the facing counters — increase and decrease carry matching numbers.",
        "duration": 12
      },
      {
        "id": "pitch",
        "title": "Pitch",
        "narration": "Now the rear motors rise and the front ones fall: the nose drops and the tail lifts, and the body drives forward. Reverse the values in your mind and you will see the motion run backward — the same law in the opposite direction.",
        "duration": 12
      },
      {
        "id": "yaw",
        "title": "Yaw and the golden rule",
        "narration": "Now one full diagonal lights up and rises while the opposite diagonal falls: the body rotates around its vertical axis like a clock. And beneath the screen the rule flashes: the increase equals the decrease — and the flight controller computes it, not you.",
        "duration": 12
      }
    ]
  },
  "loop": {
    "ar": "كوادكوبتر من الأعلى تدور أسهم محركاته المتعاكسة بينما تتوهج أرقام السرعة ويميل جسم الطائرة يسارًا ويمينًا",
    "en": "A top-view quadcopter with counter-rotating motor arrows while speed values glow and the body tilts left and right"
  }
};
