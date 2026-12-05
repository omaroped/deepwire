/*
 * LAW — FINISH-LINE line 38 (D17): the AR pages carry no English.
 * (Director IM ORDERS 22:30 — born RED on the census below; the
 * gloss-English grandfathered by the old §8 vocabulary — rb-sensors
 * «(Encoder)»/«(Odometry)», rb-actuators «(Motor Drivers)»/«(Potentiometer)»/
 * «(Stepper)»/«(Skipped Steps)», rb-pid «(Timer Interrupts)»/«(Integrator
 * Windup)»/«(Cascaded PID)»/«(P-only)», rb-fsm «(Guard)»/«(Interrupt)»/
 * «SICK Safety Laser Scanners»/«(Deadlock)», rb-localization «(fiducial)»,
 * rb-vision «(Visual SLAM)», rb-ai «(Latency)»/«(Domain Randomization)»/
 * «(Transformers)»/«(Sim-to-Real)», rb-safety «(Cobot)», ports «(Socket)»,
 * nat «Port Forwarding», vpn «Remote Access»/«Site-to-Site» — is FIXED in
 * the same slice; the Arabic term already carries the meaning and the
 * Latin term lives in the keyTerms glossary table.)
 *
 *   Run: bun tests/ci/ar-latin-census.test.mjs
 *
 * Scope: EVERY concept (45) × every steps.ar[*].narration — the AR
 * narration IS the §8 text carrier (الفكرة/مثال بالأرقام/خطأ شائع/
 * في الواقع/سؤال سريع spans live inside it). Reads the AUTHORING
 * packages via the ADR-0017 assembler (course-content-parity pins the
 * other two mirrors byte-for-byte to this source).
 *
 * Scope 2 (Director IM ORDERS 23:40): the AR ON-STAGE label strings —
 * every labels tree mounted on the concept stage, i.e. every
 * *-labels.ts under src/components/animations/<lane>/ (robotics,
 * python, networking). The playground and proto-archetype label files
 * are different surfaces, NOT on-stage, and stay out of scope. Each
 * exported tree's `ar` branch is walked and every string tokenized by
 * the SAME frozen tokenizer + whitelist as the narrations — one law,
 * one vocabulary, the two surfaces can never disagree. `lang` is the
 * tree's locale discriminator (metadata, not a stage string) and is
 * skipped; a re-export barrel (rb-localization-labels) resolves to the
 * same tree object and is deduped.
 *
 * Scope 3 (Director IM ORDERS 00:20): the AR STEP TITLES of every
 * concept (the flagged «Offer: عرض الغرفة» class — neither a narration
 * nor a stage label, so scopes 1–2 flew past it) and the AR QUIZ TEXT
 * of all 45 concepts, across BOTH quiz corpora: the course-package
 * quiz.yaml files (authoring, where present) AND the production banks
 * behind quizFor() (src/content/quizzes — every concept's shipped quiz,
 * the bank-only concepts have no quiz.yaml at all). Same frozen
 * tokenizer, same whitelist: one law, one vocabulary.
 *
 * Tokenizer: the SAME three-shape tokenizer as teaching-text §D
 * (bidi-isolated Latin spans as whole tokens, MAC strings as one token,
 * plain Latin runs trimmed of edge punctuation) so the two laws can
 * never disagree about what a token is.
 *
 * Whitelist = the Director's three classes, FROZEN at the count pinned
 * below (may only GROW; the floor is pinned):
 *   1. code identifiers — Python keywords/builtins/exceptions, the
 *      concepts' teaching identifiers, verbatim error/tool output,
 *      protocol literals (headers, methods, states, message names),
 *      ROS topics/messages/frames, hardware model names;
 *   2. units (Hz, kHz, km);
 *   3. acronyms + proper nouns the glossary allows (ROS, TCP, IMU, … —
 *      the untranslatable ones; the TRANSLATABLE glossary terms
 *      (Encoder, Socket, Stepper, …) are NOT whitelisted: the AR
 *      narration uses their Arabic gloss, the Latin form lives in the
 *      keyTerms table);
 *   + single-letter math/quiz/hex letters.
 * NOTE: this set is STRICTER than teaching-text's §8 ALLOW (which it
 * deliberately does NOT touch); the gloss tokens removed from the
 * content here must never re-enter this list.
 */
import { assembleAll } from "../../src/lib/course-package/assemble";

let failures = 0;
const ok = (name, cond) => {
  console.log(`${cond ? "✓" : "✗"} ${name}`);
  if (!cond) failures++;
  return cond;
};

/* ---------- tokenizer (verbatim from teaching-text §D) ---------- */
const MAC_RE = /\b[0-9A-Fa-f]{2}(?:([:-])[0-9A-Fa-f]{2})(?:\1[0-9A-Fa-f]{2}){4}\b/g;
const bare = (s) => s.replace(/[\u2066-\u2069]/g, "");
const plainRuns = (s) =>
  (s.match(/[A-Za-z_][A-Za-z0-9_./+()-]*/g) ?? [])
    .map((t) => t.replace(/^[-./()]+|[-./()]+$/g, ""))
    .filter((t) => /[A-Za-z]/.test(t));
const latinRuns = (n) => {
  const out = [];
  const rest = n.replace(/\u2066([^\u2066-\u2069]*)\u2069/g, (_, inner) => {
    const t = inner.trim();
    if (/[A-Za-z]/.test(t)) out.push(t);
    return " ";
  });
  const noMac = bare(rest).replace(MAC_RE, (m) => { out.push(m); return " "; });
  return out.concat(plainRuns(noMac));
};

/* ---------- the frozen whitelist (may only grow) ---------- */
const ALLOW = new Set(["MAC","x","IP","A","TCP","UDP","a","Python","True","ROS","else","False","d","y","break","example.com","b","nav2","B","if","finally","h","HTTP","name","except","ValueError","SLAM","IPv4","Wireshark","HTTPS","g","VPN","int","score","None","PID","P","f","camera",".com","TLS 1.3","str","TypeError","import","math","UTF-8","DHCP","DNS","3C:5A:B4:9F:1E:02","T1","Ethernet","curl","xx","float","for","NameError","KeyError","battery","move()","fly()","math.sqrt(16)","w","\\n","try","requests","I","tf2","AMCL","base","IANA","3C:5A:B4","Google","ACK","TLS","wikipedia.org","ClientHello","Finished","x = 5","b = a","n","if score >= 90:","else:","grade","item","range(5)","count","continue","c","e","return","get","t[0] = 99","__init__","r1","battery = 100","import math","sqrt","read()","with","raise","PWM","SICK","UR5","cos","MoveIt","Dijkstra","/cmd_vel","Isaac","ball","VLA","NAT","TTL","SSH","RTP","ip link","3C","C","F","OUI","IEEE","ARP","Wi-Fi","DISCOVER","OFFER","REQUEST","ISO","OSI","seq=2000","Content-Type","text/html","GET","POST","DELETE","RFC 8446","AES","GET /report","WireGuard","IPsec","z","s[0] = \"z\"","TypeError!","type(x)","bool","grade = \"جيد\"","elif","badge","label","while","def","def greet(name):","print","greet(\"سارة\")","greet()","help(greet)","help","__doc__","fruits[0]","fruits[-1]","append","len 3","pop()","len(user)","JSON","print(user)","discard","5 in my_set","SQL","5 in my_list","t[0]","t[1]","class Robot:","charge()","Robot(...)","self","name = \"رفيق\"","_battery","Robot","Drone","super().__init__(name)","Drone(\"رفيق\")","pi","floor()","root","from math import sqrt as root","root(9)","__name__","__init__.py","import shop.cart","r","write","readline()","readlines()","cp1252","int(\"\")","set_age(-5)","random","datetime","pip install requests","pip","requests.get(url)","import requests","Hz","kHz","TurtleBot","Dynamixel","DC","IMU","odom","D","Kp","Ki","Kd","FSM","T_base_camera","tf","T_world_ball","lookupTransform","TF","KDL","l1","l2","Cartographer","costmap","rclcpp","Sim","/tf","world","General","Motors","ipconfig","ifconfig","192.168.x.x","10.x.x.x","/etc/resolv.conf","Anycast","93.184.216.34 ← example.com","CNAME","MX","TTL 3600s","Steam","5A","B4","9F","1E","3C-5A-B4-9F-1E-02","9F:1E:02","9E:7D:22:44:0A:11","62:C1:08:9B:33:7F","18:F4:5C:D2:81:9E","iOS","traceroute","conntrack -L","PAT","UPnP","T2","TCP/IP","ISO 7498","MTU","FCS","L6","L1","Switch","CIDR","RFC 4632","ipcalc","AWS","VLAN","A4:E9:1C","9F:22:0D","68:11:7B","E2:8F:44","FF:FF:FF:FF:FF:FF","LAN ← 192.168.1.0/24","WAN ← 0.0.0.0/0","ip route","default via","WAN","ESTABLISHED","SYN seq=1000","SYN-ACK seq=2000 ack=1001","ACK ack=2001","seq=1000","GET /weather","Host","User-Agent","Accept","HTTP/1.1 200 OK","image/png","PUT","Allow","GET, HEAD","RFC 9110","OPTIONS","preflight","TLS_AES_128_GCM_SHA256","ECDHE","0x1301","X25519","server_name","ServerHello","Certificate","X.509","A = g^a","B = g^b","g^ab","RSA","AES-GCM","AES-128","HMAC","SHA-256","TLS 1.2","https","nftables","iptables","Telnet","ACL","93.184.216.34 ← :443 · conn 1","conntrack","ufw default deny incoming","GET /report · 10.0.1.20 ← 10.0.5.7","OpenVPN","ChaCha20","snake_case","PEP 8","user_name","data2","\"DeepWire\"","x = x + 1","x + 1","x = 7","a = 100","list.copy()","x + y","s","type(5)","<class 'int'>","type(\"مرحبا\")","<class 'str'>","type()","IEEE 754","decimal","U+0645","U+0627","len(\"مرحبا\")","TypeError: 'str' object does not support item assignment","x = 5 … x = \"خمسة\"","x = \"خمسة\"","True + 3","str(3)","input()","int()","n % 2","and","or","not","True and False","True or False","not True","False ← 0 · \"\" · [] · True ← \"hi\" · 1","bool(0)","bool(1)","if items:","score >= 90","grade = \"ممتاز\"","else score < 90:","IndentationError","elif score >= 80:","score >= 80","if logged_in:","badge = \"نجم\"","badge = \"لا شيء\"","logged_in","label = \"ناجح\" if score >= 60 else \"راسب\"","for item in basket:","for item in basket","list(range(5))","for i in range(5):","while count > 0:","print(count) · count -= 1","count -= 1","for item in box …","else: print(\"لا مفتاح\")","greet","name = \"سارة\"","TypeError: greet() missing 1 required positional argument: 'name'","return greeting","print(\"لن يعمل\")","def tea(count, cups = 3):","tea(2)   # cups = 3","cups = 3","total = 5","count = 2","cups","total","NameError: name 'total' is not defined","tea(2)","tea(2, 5)","msg = \"أهلًا\" + name","return msg","greet(name)","greet.__doc__","fruits = [\"تمر\", \"قهوة\", \"هيل\"]","len(fruits)","fruits[2]","fruits[3]","IndexError: list index out of range","pop","append(\"سكر\")","len 4","fruits = fruits.append(\"سكر\")","fruits[1:3] = [\"قهوة\", \"هيل\"]","squares = [n**2 for n in (1, 2, 3)]","n**2","squares","squares[-1]","user = {\"الاسم\": \"سارة\", …}","user","user[0]","KeyError: 0","user[\"المدينة\"]","user[\"الهاتف\"]","KeyError: 'الهاتف'","user.get(\"الهاتف\", \"—\")","for k, v in user.items()","squares = {n: n**2 for n in (1, 2, 3)}","squares[3]","my_set = {3, 7, 9}","set","add","add(5)","discard(7)","7 in my_set","remove","s1 | s2 = {1, 2, 3, 4, 5}","UNION","s1 & s2 = {3}","INTERSECT","in","t = (10, 20, 30)","'tuple' object does not support item assignment","t[-1]","t[0:2]","point = (10, 20, 30)","x, y, z = point","x, y = point","ValueError: too many values to unpack (expected 2)","divmod(17, 5)","a, b = b, a","a = b","distances = {(\"جدة\", \"مكة\"): 79}","hash()","79 km","unhashable","TypeError: unhashable type: 'list'","{[1, 2]: \"x\"}","class","__init__(self)","r1 = Robot(\"رفيق\")","Robot(\"رفيق\")","@dataclass","r1.move()","class Drone(Robot):","(255).bit_length()","super()","def __init__(self, name):","Robot.__init__","Drone.__init__","altitude = 0","altitude",".py","mytools.py","mytools","helper()","sqrt()","sin()","sqrt(16)","from ... import ... as","floor(2.7)","floor","pandas as pd","if __name__ == \"__main__\":","\"__main__\"","run_tests()","\"mytools\"","shop/","cart.py","prices.py","open","open(\"data.txt\", mode)","data.txt","logging.FileHandler","f.write(\"السطر الأول\" + \"\\n\")","write(\"a\")","write(\"b\")","ab","\"السطر الأول\\n\"","for line in f","with open(\"data.txt\") as f:","process(f)","f.closed","close()","D9 85 D8 B1 D8 AD D8 A8 D8 A7","encoding=\"utf-8\"","RFC 8259","start","load","ValueError: invalid literal for int() with base 10: ''","save()","done","Traceback","try:  n = int(\"\")","except ValueError:  n = 0","n = 0","user[\"x\"]","'x'","IndexError","lst[99]","list index out of range","FileNotFoundError","open(\"x\")","No such file or directory: 'x'","except ValueError:","\"x\"","else, finally, except, finally","age < 0","raise ValueError(\"عمر مستحيل\")","except ValueError","EAFP","random.py","print(math.sqrt(16))","NameError: name 'math' is not defined","json","Successfully installed requests","certifi","charset_normalizer","idna","urllib3","SyntaxError: invalid syntax","PyPI","np.matmul(A, B)","pd.read_csv(file)","NameError: name 'requests' is not defined","numpy","pandas","ModuleNotFoundError: No module named 'requests'","ModuleNotFoundError","pip install","DSP","L298N","TMC2209","N20","H-Bridge","SG90","CNC","NEMA","BYJ-48","sensor_msgs/LaserScan","sensor_msgs/Imu","TurtleBot3","t","Bosch","BNO055","MPU-6050","AprilTag","ArUco","Nav2","LiDAR","Velodyne","STM32","Arduino","nav2_msgs","u","ros2_control","pid_controller","Ziegler-Nichols","PX4","ArduPilot","k","FreeRTOS","Boost.MSM","delay","AMR","cmd_vel","CAN-bus","BehaviorTree.CPP","SMACH","HFSM","iRobot","Roomba","geometry_msgs/TransformStamped","T_world_base","T_camera_ball","cos(q1+q2","l1+l2","GMapping","came_from","GenICam","GigE","Vision","Gx","Gy","OpenCV","Canny","Sobel","ORB","SIFT","YOLOv8","RT-DETR","/camera","/planner","/driver","planner","driver","ros2","run","rclpy","/image","/image_raw","geometry_msgs/Twist","Gazebo","Webots","Unimate","RL","Stable-Baselines3","RLlib","PPO","SAC","NVIDIA","Gym","RT-2","OpenVLA","Figure","Boston","Dynamics","Universal","Robots","TS","T","V","SSM",
  /* STAGE-LABEL GROWTH (ORDERS 23:40, +20 tokens, each class-correct —
     the translatables are NOT here, they were translated in the data):
     O(1)/O(n) complexity notation; the bare Python dunder "__main__"
     (its quoted form was already pinned); verbatim DHCP option "DNS:
     8.8.8.8 · 1.1.1.1"; verbatim firewall rules "1 · DENY port 23"/
     "2 · ALLOW port 443"; verbatim request headers "User-Agent:
     Firefox"/"Accept-Language: ar" (whole-line tokens, so no loose
     Firefox/port/ar enters); URL path "/articles/7"; status-class
     literals 2xx/3xx/4xx/5xx; "1-RTT"; magnet pole letters N/S; math
     letters R (rotation) / v (s = v · t) / m (fillTpl placeholder, the
     metre unit); "sin" (symmetric to cos). ORDERS 00:40 +1: "A*" — the
     A* algorithm's proper name as ONE whole token: the rb-planning s5
     hint's bidi-isolate span («و\u2066A*\u2069», the Director-ordered
     LRI…PDI wrap) tokenizes verbatim as "A*" (isolate content = the
     whole token), while the bare "A" was already pinned — the star is
     the algorithm's own; class: untranslatable algorithm name. */
  "O(1)","O(n)","__main__","DNS: 8.8.8.8 · 1.1.1.1","1 · DENY port 23","2 · ALLOW port 443","User-Agent: Firefox","Accept-Language: ar","/articles/7","2xx","3xx","4xx","5xx","1-RTT","N","S","R","m","sin","v","A*",
  /* BODY-ISOLATE GROWTH (ORDERS adf1af60 14:3x, +1 token): "A*: 24" —
     the rb-planning s5 verdict-chip worked example AS ONE WHOLE SPAN:
     the Director-ordered LRI…PDI wrap of the flipping run («A*: 24»
     rendered «24 :*A خطوة» on AR 390) makes the isolate content
     tokenize WHOLE (same rule that pins the hint's "A*"), and the
     span is the algorithm's name plus its measured step count — a
     verbatim data literal (the "SYN seq=1000"/"GET /report" class),
     not prose. The four bare ⁦A*⁩ isolates in the same body
     re-tokenize as the already-pinned "A*". */
  "A*: 24",
  /* BODY-ISOLATE GROWTH II (ORDERS 20:00, +9 tokens): the s1–s5+notes
     extension's isolate contents tokenize WHOLE (the same
     isolate-content-is-one-token rule): "f = g + h" — the A*-frontier
     identity the s2 body teaches (the "x = 5"/"A = g^a" formula class);
     "g = 1"/"h = 17"/"f = 18"/"g = 10"/"h = 10"/"f = 20" — the s2
     worked-example number sentences, verbatim data literals (the
     "SYN seq=1000" class); "h = 0." — the Dijkstra≡A* identity's
     literal with the sentence period the isolate rides; "h." — the
     bare estimate letter with its sentence period (the pinned
     "g"/"f"/"h" letter class). Digit-only spans ("11 + 7 = 18",
     "24.", "12.", "0.5") carry no Latin word and ride the existing
     tokenizer unchanged. */
  "f = g + h","h.","g = 1","h = 17","f = 18","g = 10","h = 10","f = 20","h = 0.",
  /* TITLE+QUIZ GROWTH (ORDERS 00:20 — one justification line per token):
     UNITS: "ms"/"rad/s" — SI time / angular-rate units in the servo-PWM
     prose (Hz/kHz class); the µs forms ride the pinned "s" run.
     PROTOCOL LITERALS: "src"/"dst" — verbatim NAT translation-table header
     fields; "SYN"/"SYN-ACK" — TCP handshake message names (ACK class);
     "DORA" — the DHCP four-message dance's own name (narrations spell
     DISCOVER/OFFER/REQUEST/ACK); "com" — the .com TLD (the tokenizer's
     edge-dot trim yields it from ".com"; example.com pinned);
     "weather" — the /weather target of the demo request GET /weather
     (GET /report family); "x.x" — the masked-range shorthand
     192.168.x.x / 169.254.x.x (192.168.x.x / 10.x.x.x pinned).
     STANDARDS/ACRONYMS (the Arabic gloss carries the prose): "RFC" — bare
     standards references RFC 1918/8446 (RFC 8446/4632/9110/8259 pinned);
     "RTT" — round-trip time (1-RTT pinned; 0-RTT context); "IPv6" —
     address version (IPv4 pinned); "VLSM" — variable-length subnet masks
     (gloss الأقنعة متغيرة الطول); "APIPA" — link-local self-address
     acronym (prose keeps العنوان الذاتي APIPA); "FK"/"IK" — forward/
     inverse kinematics problem acronyms used by the rb-ik plot labels;
     "OOP" — paradigm acronym closing the py-oop summary.
     PROPER NOUN: "Cloudflare" — the public resolver named in the nat
     option why (Google family).
     PYTHON CODE — verbatim; the quiz text is NOT bidi-isolated so these
     tokenize in bare trimmed form (the isolated-span forms are the
     already-pinned entries): "super" (builtin; super().__init__(name)
     pinned) — rides the py-oop s5 title «super() ينادي الأب» too;
     "from"/"as" (statement keywords; bare-keyword class if/else/def
     pinned) — «from ... import ... as» rides the py-modules s3 title
     verbatim; "range"/"range(3"/"range(4" (the builtin factory;
     range(5) pinned; un-isolated text trims the closing paren);
     "len"/"len(nums)"; "nums"/"nums[0]"/"nums[-1]"/"nums[1:3]" (the
     teaching list; t[0]/t[-1] family); "insert"/"insert(0";
     "fruits"/"fruits.append"/"fruits.insert(0" (the teaching list
     identifier + its method calls; append()/fruits[0] pinned); "items"
     (dict method; user.items() pinned); "split" (str method);
     "read"/"readline" (file methods, trimmed of ()); "move"/"r1.move"
     (the teaching method call, trimmed; move() pinned);
     "self.name"/"self.battery" (attribute assignments); "user.get"
     (safe-get call; user.get("الهاتف", "—") pinned); "email" (the demo
     dict's key literal); "abc" (int("abc") invalid literal);
     "str(2"/"sqrt(2" (call literals, trimmed); "greet(name"
     (def greet(name): trimmed); "tea"/"tea(cups"/"tea(5" (the
     default-arguments teaching function; tea(2)/tea(2, 5) pinned);
     "True3" (the py-types truthiness distractor literal); "N/A" (the
     dict.get default demo value); "rw" (file-mode literal);
     "utf-8" (canonical lowercase encoding name; UTF-8/cp1252 pinned);
     "encoding" (the open() kwarg name); "requirements.txt" (pip
     manifest); "calc"/"calc.py"/"report.py" (module-split file names;
     mytools.py pinned); "install" (pip subcommand); "python" (the
     interpreter/package name lowercase; Python pinned); "SyntaxError"
     (exception name; SyntaxError: invalid syntax pinned); "end" (the
     hypothetical block terminator the py-conditions lesson names);
     "O(1"/"O(n"/"O(log" (complexity notation trimmed of the closing
     paren; O(1)/O(n) pinned); "__file__" (dunder; __name__ pinned);
     "math.sqrt" (the prefixed call the from-import lesson teaches with).
     TEACHING IDENTIFIERS: "duty" — the PWM duty-ratio symbol in
     ω = duty × 12 (Kp/Ki family; the Arabic term واجب التشغيل carries
     the prose); "dt" — the control time-step symbol; "q1"/"q1+q2"/
     "l3"/"cos(q1+q2+q3)"/"R(q1"/"R(q2"/"R(q3" — rb-kinematics joint
     angles, link lengths and rotation products (l1/l2/cos(q1+q2
     pinned); "T_world_camera" — TF frame name (T_world_ball pinned);
     "X"/"Y" — the TF-tree query placeholder letters («أين X بالنسبة
     إلى Y؟»; single-letter class); "g+h" — the A* cost expression
     f = g + h (f and h pinned). */
  "ms","rad/s","src","dst","SYN","SYN-ACK","DORA","com","weather","x.x","RFC","RTT","IPv6","VLSM","APIPA","FK","IK","OOP","Cloudflare","super","from","as","range","range(3","range(4","len","len(nums","nums","nums[0]","nums[-1]","nums[1:3]","insert","insert(0","fruits","fruits.append","fruits.insert(0","items","split","read","readline","move","r1.move","self.name","self.battery","user.get","email","abc","str(2","sqrt(2","greet(name","tea","tea(cups","tea(5","True3","N/A","rw","utf-8","encoding","requirements.txt","calc","calc.py","report.py","install","python","SyntaxError","end","O(1","O(log","O(n","__file__","math.sqrt","duty","dt","q1","q1+q2","l3","cos(q1+q2+q3","R(q1","R(q2","R(q3","T_world_camera","X","Y","g+h",
  /* D16 networking literals & on-stage labels */
  "NS","com. NS","example.com. NS","example.com. A","a.gtld-servers.net","A4:E9:1C:07:5D:33","68:11:7B:2A:C4:90","E2:8F:44:B1:06:7E","yiaddr","conn 1 · 192.168.1.20:52113 → 93.184.216.34:443 · TCP","198.51.100.23 ← 203.0.113.7 · UDP 51820","REQUEST: requested IP 192.168.1.50 · server ID 192.168.1.1","ACK: yiaddr 192.168.1.50 · server ID 192.168.1.1 · lease 86400 s","86400 s = 24h","QTYPE","com.","example.com.","NS a.gtld-servers.net · 192.5.6.30","conn 1 · :52113 → :443","x1301",
  /* PHONE-SWEEP ISOLATE GROWTH (PR #11 follow-up, +7 tokens): the 390
     sweep wrapped code inside AR stage hints in LRI…PDI so it never
     renders reversed; isolate content tokenizes WHOLE (the "x = x + 1"
     rule), so each whole form is pinned next to its already-pinned bare
     parts. PYTHON CODE: "write()" (write pinned), "help()" (help,
     help(greet) pinned), "add()"/"discard()" (add, add(5), discard,
     discard(7) pinned); the py-conditions ternary with no-break spaces
     (U+00A0 keep the greedy 2-line wrap from splitting it; the
     plain-space form is pinned verbatim). PROTOCOL ACRONYMS:
     "HTTP/HTTPS" (HTTP, HTTPS pinned; the tcp-udp phone use-case card),
     "SMTP" (mail protocol, untranslatable; DHCP/SSH class). */
  "write()","help()","add()","discard()","label\u00a0=\u00a0\"ناجح\"\u00a0if\u00a0score\u00a0>=\u00a060\u00a0else\u00a0\"راسب\"","HTTP/HTTPS","SMTP"]);
const ALLOW_FLOOR = 640; // born-RED census floor — may only grow

/* ---------- selftests (fail loud, before any corpus row) ---------- */
{
  const has = (n, t) => latinRuns(n).includes(t);
  ok("selftest: a parenthetical English gloss is a violation («المُشفِّر (Encoder)»)",
    has("يقيس المُشفِّر (Encoder) نبضات", "Encoder") && !ALLOW.has("Encoder"));
  ok("selftest: an untranslatable acronym passes",
    has("حزمة TCP تصل", "TCP") && ALLOW.has("TCP"));
  ok("selftest: an isolated code expression is one token and passes",
    JSON.stringify(latinRuns("السطر \u2066x = x + 1\u2069 ينفذ")) === JSON.stringify(["x = x + 1"]) && ALLOW.has("x = x + 1"));
  ok("selftest: a MAC string is one token and passes",
    has("العنوان 3C:5A:B4:9F:1E:02 هنا", "3C:5A:B4:9F:1E:02") && ALLOW.has("3C:5A:B4:9F:1E:02"));
  ok("selftest: Arabic prose with no Latin passes clean",
    latinRuns("الفكرة: المخطِّط يرى الأرضية كلها شبكة خلايا.").length === 0);
  ok("selftest: a parenthetical English gloss in a stage label is a violation («المقبس (Socket)»)",
    has("المقبس (Socket)", "Socket") && !ALLOW.has("Socket"));
  ok("selftest: the frozen whitelist floor holds (may only grow)",
    ALLOW.size >= ALLOW_FLOOR);
}

/* ---------- the census, every concept × every AR step ---------- */
let steps = 0;
const hits = [];
for (const [courseId, pkg] of assembleAll("courses")) {
  for (const concept of pkg.concepts) {
    const cid = concept.meta?.id ?? "(unknown-concept)";
    const stepsAr = concept.content?.steps?.ar ?? [];
    if (!Array.isArray(stepsAr)) continue;
    for (let i = 0; i < stepsAr.length; i++) {
      const narration = stepsAr[i]?.narration;
      if (typeof narration !== "string" || !narration.trim()) continue;
      steps++;
      const unknown = [...new Set(latinRuns(narration))].filter((t) => !ALLOW.has(t));
      for (const t of unknown) hits.push(`${courseId}/${cid} s${i + 1} (${stepsAr[i].id ?? "?"}) — «${t}»`);
    }
  }
}


/* ---------- Scope 4 (Director 16:50 sprint ORDERS c58ed614, w2c5 row):
   the AR PAGE BODY gloss pins. The four born-RED census rows above were
   Arabicized in the narration slice 2808a594, but the SAME four Latin
   terms kept riding the AR body paragraphs (the concept page prose):
   ports «مقبسًا (Socket)» (¶2), nat «تمرير ثابت (Port Forwarding)» (¶3),
   vpn «النفق البعيد (Remote Access)» + «النفق بين المواقع (Site-to-Site)»
   (¶2). The Director's order: the Arabic gloss in the AR narration across
   all three mirrors, the Latin term ONLY in keyTerms. Each pin is EXACT
   (concept + paragraph index + term, the paragraph identified on the
   tree before the fix): the law fails only when the named gloss re-enters
   its named paragraph — nothing loosened, the whitelist frozen (zero
   tokens added or removed), ALLOW_FLOOR untouched. DISCLOSED: the same
   three paragraphs carry OTHER glosses (Well-Known/Registered/Ephemeral/
   Firewall/Port Scanning/Private/Translation/Table/CGNAT/Encapsulation/
   PPTP + the realWorld proper nouns) and the other 42 concepts carry the
   same class on the same surface (probe banked beside the law logs) —
   a SEPARATE Director assignment, NOT this scope; widening later adds
   rows, it never removes one. */
const BODY_GLOSS_PINS = [
  { course: "networking", cid: "ports", p: 1, term: "Socket", row: "s4 (socket)" },
  { course: "networking", cid: "nat", p: 2, term: "Port Forwarding", row: "s5 (walls)" },
  { course: "networking", cid: "vpn", p: 1, term: "Remote Access", row: "s5 (map)" },
  { course: "networking", cid: "vpn", p: 1, term: "Site-to-Site", row: "s5 (map)" },
];
let bodyPins = 0;
for (const [courseId, pkg] of assembleAll("courses")) {
  for (const pin of BODY_GLOSS_PINS.filter((x) => x.course === courseId)) {
    const concept = pkg.concepts.find((c) => c.meta?.id === pin.cid);
    const para = concept?.content?.ar?.body?.paragraphs?.[pin.p];
    if (typeof para !== "string" || !para.trim()) {
      hits.push(`${courseId}/${pin.cid} body¶${pin.p + 1} (${pin.row}) — paragraph missing, pin unmountable`);
      continue;
    }
    bodyPins++;
    /* the body prose does NOT bidi-isolate its glosses (plain «(Port
       Forwarding)»), so the tokenizer yields two plain runs — match the
       phrase on the token join (paragraph-level containment, disclosed) */
    if (latinRuns(para).join(" ").includes(pin.term))
      hits.push(`${courseId}/${pin.cid} body¶${pin.p + 1} (${pin.row}) — «${pin.term}»`);
  }
}
ok("selftest: the four AR body-gloss pins are mounted (ports/nat/vpn)", bodyPins === 4);

/* ---------- Scope 5 (Director IM 20:30 → ORDERS 47782fc2): the AR
   BODY-GLOSS CLASS across the NETWORKING course — the disclosed
   remainder of 871fcc1d (probe-net3-body-class.txt banked beside the
   Scope 4 logs), assigned to w2c5 with the Director's class boundary
   "networking concepts only". The surface is the AR PAGE PROSE the
   concept page renders — title, tagline, body paragraphs, the analogy,
   the realWorld stories (the defensive loop walk rides the same probe
   surface; the course carries none) — scanned with the SAME frozen
   tokenizer + frozen whitelist as every other scope. The class fix:
   the Arabic gloss carries the prose, the Latin term lives ONLY in the
   keyTerms table (untouched; the validator caps keyTerms at 6).
   Scope 4's four pins stay mounted underneath — widening ADDS rows, it
   never removes one. The probe's python/robotics rows (149 of the 300)
   are a different lane and stay OUT of this scope — disclosed, not
   silenced; they widen only on a Director assignment. */
let netBodyConcepts = 0;
let netBodyStrings = 0;
{
  const netSurfaces = (ar) => {
    const out = [];
    if (typeof ar?.title === "string" && ar.title.trim()) out.push(["title", ar.title]);
    if (typeof ar?.tagline === "string" && ar.tagline.trim()) out.push(["tagline", ar.tagline]);
    const paras = ar?.body?.paragraphs;
    if (Array.isArray(paras)) paras.forEach((p, i) => { if (typeof p === "string" && p.trim()) out.push([`paragraphs[${i}]`, p]); });
    const anal = ar?.body?.analogy;
    if (typeof anal?.title === "string" && anal.title.trim()) out.push(["analogy.title", anal.title]);
    if (typeof anal?.text === "string" && anal.text.trim()) out.push(["analogy", anal.text]);
    const rw = ar?.body?.realWorld;
    if (Array.isArray(rw)) rw.forEach((p, i) => { if (typeof p === "string" && p.trim()) out.push([`realWorld[${i}]`, p]); });
    const loop = ar?.body?.loop;
    if (typeof loop === "string" && loop.trim()) out.push(["loop", loop]);
    if (Array.isArray(loop)) loop.forEach((p, i) => { if (typeof p === "string" && p.trim()) out.push([`loop[${i}]`, p]); });
    return out;
  };
  for (const [courseId, pkg] of assembleAll("courses")) {
    if (courseId !== "networking") continue;
    for (const concept of pkg.concepts) {
      const cid = concept.meta?.id ?? "(unknown-concept)";
      const ar = concept.content?.ar;
      if (!ar || typeof ar !== "object") continue;
      netBodyConcepts++;
      for (const [label, s] of netSurfaces(ar)) {
        netBodyStrings++;
        const unknown = [...new Set(latinRuns(s))].filter((t) => !ALLOW.has(t));
        for (const t of unknown) hits.push(`${courseId}/${cid} ${label} — «${t}»`);
      }
    }
  }
}
ok("selftest: the networking body corpus is fully mounted (15 concepts)", netBodyConcepts === 15);
ok("selftest: the networking body string corpus is fully mounted (floor 150, may only grow)", netBodyStrings >= 150);

/* ---------- the stage-label census (ORDERS 23:40): every
   *-labels.ts AR branch under src/components/animations ---------- */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const collectArStrings = (node, out) => {
  if (typeof node === "string") { out.push(node); return; }
  if (Array.isArray(node)) { for (const v of node) collectArStrings(v, out); return; }
  if (node && typeof node === "object")
    for (const [k, v] of Object.entries(node)) {
      if (k === "lang") continue; /* locale discriminator — metadata, not a stage string */
      collectArStrings(v, out);
    }
};

const seenTrees = new WeakSet();
let labelStrings = 0;
let labelFiles = 0;
for (const lane of ["robotics", "python", "networking"]) {
  const dir = join("src/components/animations", lane);
  const files = readdirSync(dir).filter((f) => f.endsWith("-labels.ts")).sort();
  labelFiles += files.length;
  for (const f of files) {
    const mod = await import(pathToFileURL(join(process.cwd(), dir, f)).href);
    for (const exported of Object.values(mod)) {
      const stack = [exported];
      while (stack.length) {
        const node = stack.pop();
        if (Array.isArray(node)) { stack.push(...node); continue; }
        if (!node || typeof node !== "object") continue;
        for (const [k, v] of Object.entries(node)) {
          if (k === "lang") continue; /* locale discriminator — metadata, not a stage string */
          if (k === "ar") {
            if (v && typeof v === "object" && seenTrees.has(v)) continue; /* re-export barrel dedupe */
            const strs = [];
            if (typeof v === "string") strs.push(v);
            else if (v && typeof v === "object") { seenTrees.add(v); collectArStrings(v, strs); }
            for (const s of strs) {
              labelStrings++;
              const unknown = [...new Set(latinRuns(s))].filter((t) => !ALLOW.has(t));
              for (const t of unknown) hits.push(`${lane}/${f} — «${s.slice(0, 90)}» → «${t}»`);
            }
          } else if (v && typeof v === "object") {
            stack.push(v);
          }
        }
      }
    }
  }
}
ok("selftest: the on-stage labels corpus is fully mounted (45 trees)", labelFiles >= 45);

/* ---------- Scope 3 (ORDERS 00:20): AR step titles + AR quiz text
   (both corpora — authoring quiz.yaml AND the production banks) ---------- */
const banksMod = await import(
  pathToFileURL(join(process.cwd(), "src/content/quizzes/index.ts")).href
);
const BANKS = banksMod.ALL_QUIZ_BANKS;

const quizArStrings = (q) => {
  /* the AR teaching fields of either quiz shape → [fieldLabel, string] pairs */
  const out = [];
  const str = (label, v) => { if (typeof v === "string" && v.trim()) out.push([label, v]); };
  if (typeof q?.prompt?.ar === "string") str("prompt", q.prompt.ar);
  if (typeof q?.explanation?.ar === "string") str("explanation", q.explanation.ar);
  const opts = Array.isArray(q?.options) ? q.options : null;
  if (opts) {
    for (let i = 0; i < opts.length; i++) {
      const o = opts[i];
      if (o && typeof o === "object") {
        str(`option${i + 1}`, o.ar);
        str(`option${i + 1}.why`, o.why?.ar);
      } else if (typeof o === "string") str(`option${i + 1}`, o);
    }
  } else if (q?.options?.ar) {
    q.options.ar.forEach((s, i) => str(`option${i + 1}`, s));
    if (q?.wrongWhy?.ar) q.wrongWhy.ar.forEach((s, i) => str(`option${i + 1}.why`, s));
  }
  if (Array.isArray(q?.items)) {
    q.items.forEach((it, i) => str(`item${i + 1}`, it?.ar ?? it));
  } else if (q?.items?.ar) {
    q.items.ar.forEach((s, i) => str(`item${i + 1}`, s));
  }
  if (Array.isArray(q?.pairs)) {
    q.pairs.forEach((p, i) => { str(`pair${i + 1}.left`, p?.left?.ar); str(`pair${i + 1}.right`, p?.right?.ar); });
  } else if (q?.pairs?.ar) {
    q.pairs.ar.forEach((p, i) => { str(`pair${i + 1}.term`, p?.term); str(`pair${i + 1}.def`, p?.def); });
  }
  return out;
};

let titles = 0;
let quizStrings = 0;
let quizQuestions = 0;
for (const [courseId, pkg] of assembleAll("courses")) {
  for (const concept of pkg.concepts) {
    const cid = concept.meta?.id ?? "(unknown-concept)";
    const stepsAr = concept.content?.steps?.ar ?? [];
    for (let i = 0; i < stepsAr.length; i++) {
      const title = stepsAr[i]?.title;
      if (typeof title !== "string" || !title.trim()) continue;
      titles++;
      const unknown = [...new Set(latinRuns(title))].filter((t) => !ALLOW.has(t));
      for (const t of unknown) hits.push(`${courseId}/${cid} title s${i + 1} (${stepsAr[i].id ?? "?"}) — «${title}» → «${t}»`);
    }
    /* corpus A — the authoring course-package quiz.yaml (where present) */
    const questions = concept.quiz?.questions ?? [];
    for (let qi = 0; qi < questions.length; qi++) {
      const q = questions[qi];
      const qid = q?.id ?? `q${qi + 1}`;
      quizQuestions++;
      for (const [label, s] of quizArStrings(q)) {
        quizStrings++;
        const unknown = [...new Set(latinRuns(s))].filter((t) => !ALLOW.has(t));
        for (const t of unknown) hits.push(`${courseId}/${cid} quiz ${qid} ${label} — «${s.slice(0, 90)}» → «${t}»`);
      }
    }
  }
}
/* corpus B — the production banks behind quizFor(): every concept's
   shipped quiz (the bank-only concepts have no quiz.yaml at all) */
for (const [cid, questions] of Object.entries(BANKS)) {
  for (let qi = 0; qi < questions.length; qi++) {
    const q = questions[qi];
    const qid = q?.id ?? `q${qi + 1}`;
    quizQuestions++;
    for (const [label, s] of quizArStrings(q)) {
      quizStrings++;
      const unknown = [...new Set(latinRuns(s))].filter((t) => !ALLOW.has(t));
      for (const t of unknown) hits.push(`banks/${cid} quiz ${qid} ${label} — «${s.slice(0, 90)}» → «${t}»`);
    }
  }
}
ok("selftest: the AR title corpus is fully mounted (one title per narration step)", titles >= 220);
ok("selftest: the quiz corpus is fully mounted (both corpora, 45 concepts)", quizQuestions >= 200);

if (failures > 0) process.exit(1);

if (hits.length > 0) {
  console.error(`ar-latin-census: ${hits.length} Latin word(s) in AR narration/§8/stage-label/title/quiz/networking-body text outside the whitelist — FINISH-LINE line 38 (born RED, Director IM ORDERS 22:30; labels scope ORDERS 23:40; titles+quiz scope ORDERS 00:20):`);
  for (const h of hits) console.error(`  ✗ ${h}`);
  process.exit(1);
}
console.log(`ar-latin-census: ${steps} AR narrations + ${titles} AR step titles + ${quizStrings} AR quiz strings (${quizQuestions} questions, both corpora) + ${labelStrings} AR on-stage label strings + ${netBodyStrings} AR networking body strings across ${netBodyConcepts} networking concepts, 0 Latin words outside the ${ALLOW.size}-token whitelist (code ∪ units ∪ glossary acronyms) — PASS`);
process.exit(0);
