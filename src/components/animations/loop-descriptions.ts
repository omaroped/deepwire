/* Q5.4 (ADR-0015 D4): loop descriptions — single home for the
   registry/lazy-registry ambient-loop desc pairs (AR truth + EN mirror).
   Strings byte-identical to their pre-Q5.4 source (verbatim slices). */

export const DESC_IP_ADDRESS = { ar: "مسح بتات العنوان مع تناوب جزء الشبكة وجزء المضيف", en: "Address bit sweep alternating network/host halves" };

export const DESC_DNS = { ar: "سلسلة استعلام DNS تتسلق من الجذر إلى الخادم المرجعي", en: "A DNS query chain climbing root to authoritative" };

export const DESC_TCP_UDP = { ar: "مصافحة TCP ثلاثية تتناوب مع تدفق حزم UDP السريع", en: "The TCP three-way handshake alternating with fast UDP flow" };

export const DESC_RB_ORIGINS = { ar: "خط زمني يضيء محطات تاريخ الروبوتات من 1921 إلى اليوم", en: "A timeline lighting robot history milestones from 1921 to today" };

export const DESC_RB_INDUSTRIAL = { ar: "ذراع Unimate ثلاثية المفاصل تنفذ دورة التقاط ووضع كاملة", en: "The 3-joint Unimate arm running a full pick-and-place cycle" };

export const DESC_PY_VARIABLES = { ar: "قيم تُنشأ وتُستبدل داخل صناديق متغيرات مسماة", en: "Values created and swapped inside named variable boxes" };

export const DESC_DR_ANATOMY = { ar: "أنظمة الطائرة الخمسة تضيء حول هيكلها واحدًا واحدًا", en: "The five aircraft systems lighting around the airframe, one by one" };

export const DESC_DR_TYPES = { ar: "عائلات الدرون تتبادل: متعدد المراوح يحوّم والجناح الثابت ينساب والعمودي يتحوّل", en: "Drone families alternate: multirotor hovers, fixed-wing glides, VTOL transforms" };

export const DESC_DR_QUAD_DYNAMICS = { ar: "مراوح الكواد تدور بمحاور متعاكسة مع نبض قياس الدفع", en: "Quad rotors counter-rotating with breathing throttle rings" };

export const DESC_DR_FOUR_FORCES = { ar: "قوى الرفع والدفع والوزن والسحب تتنفس حول مقطع جناح", en: "Lift, thrust, weight and drag breathing around a wing section" };

export const DESC_DR_SKY_CONDITIONS = { ar: "الشمس تسخّن فتتنفّس كثافة الهواء ويتبعها رفع الجناح", en: "The sun heats, the air's density breathes, and the wing's lift follows" };

export const DESC_DR_BRUSHLESS = { ar: "ملفات الستاتور تشتعل A ثم B ثم C والمغناطيسات تدور بلا تلامس", en: "Stator coils fire A then B then C as the magnets spin without contact" };

export const DESC_DR_ESC_PWM = { ar: "نبضة PWM يتمدد عرضها فيتغير دوران المحرك", en: "A PWM pulse widening as the motor's spin follows" };

export const DESC_DR_PROPULSION_CHOICE = { ar: "الميزان يستقر على قاعدة الضعف: رفع يوازي ضعف الوزن", en: "The balance settles on the doubling rule: thrust at twice the weight" };

export const DESC_DR_BATTERY = { ar: "خلايا البطارية تمتلئ وتتنفس بطاقاتها والسعة تجاذب الوزن", en: "Battery cells fill in sequence as capacity and weight pull against each other" };

export const DESC_DR_FLIGHT_TIME = { ar: "بطارية تفرغ تحت عقرب دقائق والنصف المضمون مضاء", en: "A battery draining under a minute hand, the safe half lit" };

export const DESC_DR_POWER_GRID = { ar: "خط الطاقة ينبض من البطارية عبر PDB إلى فروع ESC الأربعة تباعًا", en: "The power line pulses from battery through PDB to the four ESC branches in turn" };

export const DESC_DR_FLIGHT_CONTROLLER = { ar: "حساسات تدور في مدارها حول عقل الطائرة وتنبض بقراءاتها نحوه", en: "Sensors ride their orbit around the flight controller, pulsing readings inward" };

export const DESC_DR_RC_CHAIN = { ar: "نبضة الأمر تصعد السلسلة من المرسال إلى المحرك وبيانات GPS تعود في المسار المقابل", en: "A command pulse climbs the chain from transmitter to motor as GPS data returns on the lane below" };

export const DESC_DR_CONTROL_MODES = { ar: "ثلاثة مصادر أوامر تتعاقب على الطائرة نفسها: الريموت والمحطة وكرت الأكواد", en: "Three command sources take turns over one aircraft: remote, station, and code board" };

export const DESC_DR_RADIO_LINK = { ar: "موجات الراديو تتبادل بين الأرض والطائرة: أوامر تصعد وبيانات تهبط", en: "Radio waves trade between ground and aircraft: commands climb, data descends" };

export const DESC_DR_GCS = { ar: "الطائرة تجري مسارها المخطط حول المنطقة الممنوعة ثم يعيدها RTL إلى الإقلاع", en: "The drone rides its planned route around the no-fly zone, then RTL draws it home" };

export const DESC_DR_BUILD_TO_FLY = { ar: "أنظمة الطائرة تُبنى واحدًا تلو الآخر ثم تدور المراوح", en: "Aircraft systems lighting in build order, then the rotors spin" };

