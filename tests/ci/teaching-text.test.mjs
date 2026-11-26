/*
 * LAW — FINISH-LINE §3/§8: the §8 teaching text (ORDERS 2026-10-30 05:50;
 * the Director's chat standard "the value is a traveling chip, not pad
 * content"). Owner: w1 (docs/team/claims/D17-py-w1.md); w5 reuses this law
 * for D17-net (ORDERS 06:25).
 *
 *   Run: bun tests/ci/teaching-text.test.mjs
 *
 * The law reads the GENERATED records (src/generated/content/<cid>.ts —
 * the runtime truth the player renders), never regex-scrapes the yaml.
 *
 * A. THE RECIPE, per ratcheted concept, per step (AR first, EN mirror):
 *    every step carries الفكرة:, مثال بالأرقام:, في الواقع: (AR) / The
 *    idea:, Worked example:, In real life: (EN); خطأ شائع: / Common
 *    mistake: stands on ≥ 2 steps; the LAST step carries سؤال سريع: +
 *    الجواب / Quick check: + Answer. The worked example anchors a real
 *    number on every step EXCEPT the steps pinned in WORKED_DIGIT_DEBT
 *    (disclosed debts — their digits live in the في الواقع/سؤال سريع
 *    spans; the set may only SHRINK).
 * B. THE VALUE-CARRIER STANDARD (Director chat, ORDERS 06:25): the s2
 *    lesson — the landing digits belong to the TRAVELING value, never to
 *    static pad/row/table content. For every concept pinned in
 *    CHIP_CARRIER_NO_TABLE — its PHONE composition (the AR-first surface)
 *    carries values on traveling chips into boxes and renders NO variables
 *    table, verified from py-variables-scene-mobile.tsx: ValueDot/Chip
 *    fly, NamedBox lands, no table component — no step narration may claim
 *    جدول/صف (AR) or row/table (EN, word-bounded). The pin may only GROW,
 *    and each new pin re-verifies its own mobile source first. RED at
 *    commit time: py-variables s2 ("فيظهر صفه… جدول المتغيرات" / "its row
 *    appears fresh and green… in the variables table") and s4 ("صفان
 *    جديدان في الجدول" / "two fresh table rows") attribute the digits to
 *    desktop-only table furniture the phone never renders; the same-day
 *    fix commit rewords them to the chip/box truth on BOTH stages.
 * C. THE RATCHET (ORDERS 05:50): RATCHET lists the concepts that pass
 *    A+B+D per module; every listed concept MUST pass now; the lists may
 *    only GROW; removing a listed concept is a weakening REJECT. HONEST
 *    PIN DISCLOSURE: ORDERS 05:50 believed robotics 15/15, but the law's
 *    first run (2026-10-30, tip 7813d94) proves rb-planning and
 *    rb-kinematics carry no marker recipe in their narrations
 *    (rb-kinematics has zero خطأ شائع/الفكرة/مثال markers anywhere;
 *    rb-planning carries خطأ شائع ×2 + the s5 quiz but no الفكرة/مثال
 *    markers) — so robotics pins 13/15 and OWE_RB holds the two concepts
 *    until their texts follow the recipe (the owning lane's work — the
 *    list may only shrink). python pins 15/15, networking 13/15 (D17
 *    ratchet 2026-10-30; py-dicts, py-functions joined after their AR
 *    prose/worked-digit fixes); http-https joined 2026-10-30 (w3's
 *    D17-net §8 text, ALLOW +20 tokens) — networking 14/15, tcp-udp is
 *    w5's lane.
 * D. NO ENGLISH IN ARABIC PROSE (ORDERS 05:50): every Latin run in an AR
 *    narration of a ratcheted concept must be a member of ALLOW — the
 *    frozen vocabulary of the accepted texts (runs normalized: leading and
 *    trailing [-./()'] stripped). A NEW Latin token needs a deliberate
 *    ALLOW edit (reviewable; the set may only grow with the recipe text
 *    that introduces it).
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const GEN = join(HERE, "..", "..", "src", "generated", "content");

/* ============================================================
   C. the ratchet (may only grow) + the disclosed shrinking sets
   ============================================================ */

const RATCHET = {
  robotics: [
    "rb-actuators", "rb-ai", "rb-frames", "rb-fsm", "rb-ik",
    "rb-kinematics", "rb-localization", "rb-planning", "rb-ros", "rb-pid",
    "rb-safety", "rb-see-think-act", "rb-sensors", "rb-slam", "rb-vision",
  ],
  python: [
    "py-variables", "py-files", "py-sets", "py-exceptions", "py-oop",
    "py-modules", "py-tuples", "py-libraries", "py-dicts",
    "py-functions", "py-types", "py-operators", "py-conditions",
    "py-loops", "py-lists",
  ],
  networking: [
    "ip-address", "dns", "ports", "dhcp", "mac-address", "osi", "subnetting",
    "firewall", "tls", "router-switch", "vpn", "packets", "nat", "http-https", "tcp-udp",
  ],
};

/* robotics concepts the law found WITHOUT the marker recipe (13/15 pin
   disclosure above) — they join the ratchet only when their texts follow
   the recipe; this list may only SHRINK */
const OWE_RB = [];

/* steps whose worked example carries no digit (their numbers live in the
   في الواقع / سؤال سريع spans) — accepted 05:50; may only SHRINK */
/* RB4-w5 (2026-11-01): the 4 disclosed debts (rb-ai:4, rb-ik:5, rb-ros:1,
   rb-see-think-act:1) are RETIRED — one numbered worked example each, anchored
   on the scenes' own taught numbers (rb-ai VLA pose 64°/38° = VLA_Q; rb-ik the
   13 s B stroke + the 3 live plots; rb-ros the 3 node cards; rb-see-think-act
   the 3 loop stages). The set may only SHRINK — it is now empty and every
   worked example on every ratcheted step must anchor a real number. */
const WORKED_DIGIT_DEBT = new Set([]);

/* B. the value-carrier pin (may only grow; verify the mobile source first) */
const CHIP_CARRIER_NO_TABLE = new Set(["py-variables"]);

/* ============================================================
   D. the frozen §8 vocabulary (may only grow)
   ============================================================ */

/* AUTO-DERIVED from the 16 accepted concepts' AR narrations (2026-10-30,
   dev tip 7813d94) — the frozen §8 vocabulary.
   May only GROW; each added token needs a reviewable diff. */
const ALLOW_FLOOR = 703; // 194 frozen + 333 D17 + 43 py-dicts/py-functions + 89 py-types..py-lists + 20 w3 http-https + 12 w7c D17-rbpy (the rb-planning/py-operators isolate spans ar-latin-census already freezes) + 5 w2c5 D17-net-remain (the networking ←-span tokens ar-latin-census already freezes) + 6 d17n tcp-udp packet-table tokens (ESTABLISHED, SYN/ACK rows, seq=) + 1 w7c VPN tunnel-step ←-span; may only grow
const ALLOW = new Set(["a", "A", "AMCL", "AMR", "AprilTag", "Arduino", "ArduPilot", "ArUco", "b", "B", "ball", "base", "BehaviorTree.CPP", "BNO055", "Boost.MSM", "Bosch", "Boston", "BYJ-48", "came_from", "camera", "CAN-bus", "Canny", "Cartographer", "Cascaded", "cmd_vel", "CNC", "Cobot", "cos", "cos(q1+q2", "cos(q1+q2+q3", "costmap", "d", "D", "data2", "DC", "Deadlock", "DeepWire", "delay", "Dijkstra", "Domain", "driver", "Drivers", "DSP", "Dynamics", "Dynamixel", "e", "Encoder", "f", "fiducial", "Figure", "FreeRTOS", "FSM", "g", "Gazebo", "General", "GenICam", "geometry_msgs/TransformStamped", "geometry_msgs/Twist", "GigE", "GMapping", "Google", "Guard", "Gx", "Gy", "Gym", "h", "H-Bridge", "HFSM", "Hz", "I", "IEEE", "image", "image_raw", "IMU", "Integrator", "Interrupt", "Interrupts", "iRobot", "Isaac", "ISO", "k", "Kd", "KDL", "kHz", "Ki", "Kp", "l1", "l1+l2", "l2", "L298N", "l3", "Laser", "Latency", "LiDAR", "list.copy", "lookupTransform", "Motor", "Motors", "MoveIt", "MPU-6050", "N20", "name", "nav2", "Nav2", "nav2_msgs", "NEMA", "NVIDIA", "odom", "Odometry", "OpenCV", "OpenVLA", "ORB", "P", "P-only", "PEP", "PID", "pid_controller", "planner", "Potentiometer", "PPO", "PWM", "PX4", "Python", "q1", "r", "R(q1", "R(q2", "R(q3", "Randomization", "rclcpp", "rclpy", "RL", "RLlib", "Robots", "Roomba", "ROS", "ros2", "ros2_control", "RT-2", "RT-DETR", "run", "S", "SAC", "Safety", "Scanners", "sensor_msgs/Imu", "sensor_msgs/LaserScan", "SG90", "SICK", "SIFT", "Sim", "Sim-to-Real", "Skipped", "SLAM", "SMACH", "snake_case", "Sobel", "SSM", "Stable-Baselines3", "Stepper", "Steps", "STM32", "t", "T", "T_base_camera", "T_camera_ball", "T_world_ball", "T_world_base", "tf", "TF", "tf2", "Timer", "TMC2209", "Transformers", "TS", "TurtleBot", "TurtleBot3", "u", "Unimate", "Universal", "UR5", "user_name", "V", "Velodyne", "Vision", "Visual", "VLA", "Webots", "Windup", "world", "x", "y", "YOLOv8", "Ziegler-Nichols"]);

/* D17 extension (2026-10-30): the tokens of the networking (13) and python
   (py-files, sets, exceptions, oop, modules, tuples, libraries) §8 texts,
   plus the whole-isolate spans of the already-ratcheted py-variables and
   rb-ros under the new tokenizer. Each is a protocol/product/tool name, a
   header field or address, a Python code expression, or verbatim Python /
   tool output — reviewed one by one; prose English ("4 scans", py-dicts s2)
   was REFUSED, so py-dicts is not ratcheted. May only GROW. */
for (const t of [
  "\"DeepWire\"",
  "\"__main__\"",
  "\"mytools\"",
  "\"x\"",
  "\"السطر الأول\\n\"",
  "'tuple' object does not support item assignment",
  "'x'",
  "(255).bit_length()",
  ".com",
  ".py",
  "/camera",
  "/cmd_vel",
  "/driver",
  "/etc/resolv.conf",
  "/image",
  "/image_raw",
  "/planner",
  "/tf",
  "0.0.0.0/0 → WAN",
  "0x1301",
  "10.0.5.7 → 10.0.1.20 · GET /report",
  "10.x.x.x",
  "18:F4:5C:D2:81:9E",
  "192.168.1.0/24 → LAN",
  "192.168.x.x",
  "1E",
  "3C",
  "3C-5A-B4-9F-1E-02",
  "3C:5A:B4",
  "3C:5A:B4:9F:1E:02",
  "5 in my_list",
  "5 in my_set",
  "5A",
  "62:C1:08:9B:33:7F",
  "68:11:7B",
  "7 in my_set",
  "79 km",
  "9E:7D:22:44:0A:11",
  "9F",
  "9F:1E:02",
  "9F:22:0D",
  "@dataclass",
  "A = g^a",
  "A4:E9:1C",
  "ACK",
  "ACL",
  "AES",
  "AES-128",
  "AES-GCM",
  "ARP",
  "AWS",
  "Anycast",
  "B = g^b",
  "B4",
  "C",
  "CIDR",
  "CNAME",
  "Certificate",
  "ChaCha20",
  "ClientHello",
  "D9 85 D8 B1 D8 AD D8 A8 D8 A7",
  "DHCP",
  "DISCOVER",
  "DNS",
  "Drone",
  "Drone(\"رفيق\")",
  "Drone.__init__",
  "E2:8F:44",
  "EAFP",
  "ECDHE",
  "Ethernet",
  "F",
  "FCS",
  "FF:FF:FF:FF:FF:FF",
  "False",
  "FileNotFoundError",
  "Finished",
  "GET /report",
  "HMAC",
  "HTTP",
  "HTTPS",
  "IANA",
  "INTERSECT",
  "IP",
  "IPsec",
  "IPv4",
  "ISO 7498",
  "IndexError",
  "JSON",
  "KeyError",
  "L1",
  "L6",
  "MAC",
  "MTU",
  "MX",
  "ModuleNotFoundError",
  "ModuleNotFoundError: No module named 'requests'",
  "NAT",
  "NameError",
  "NameError: name 'math' is not defined",
  "NameError: name 'requests' is not defined",
  "No such file or directory: 'x'",
  "OFFER",
  "OSI",
  "OUI",
  "OpenVPN",
  "PAT",
  "PEP 8",
  "Port Forwarding",
  "PyPI",
  "REQUEST",
  "RFC 4632",
  "RFC 8259",
  "RFC 8446",
  "RSA",
  "RTP",
  "Remote Access",
  "Robot",
  "Robot(\"رفيق\")",
  "Robot(...)",
  "Robot.__init__",
  "SHA-256",
  "SQL",
  "SSH",
  "ServerHello",
  "Site-to-Site",
  "Socket",
  "Steam",
  "Successfully installed requests",
  "Switch",
  "SyntaxError: invalid syntax",
  "T1",
  "T2",
  "TCP",
  "TCP/IP",
  "TLS",
  "TLS 1.2",
  "TLS 1.3",
  "TLS_AES_128_GCM_SHA256",
  "TTL",
  "TTL 3600s",
  "Telnet",
  "Traceback",
  "True",
  "TypeError",
  "TypeError!",
  "TypeError: unhashable type: 'list'",
  "UDP",
  "UNION",
  "UPnP",
  "UTF-8",
  "VLAN",
  "VPN",
  "ValueError",
  "ValueError: invalid literal for int() with base 10: ''",
  "ValueError: too many values to unpack (expected 2)",
  "WAN",
  "Wi-Fi",
  "WireGuard",
  "Wireshark",
  "X.509",
  "X25519",
  "\\n",
  "__init__",
  "__init__(self)",
  "__init__.py",
  "__name__",
  "_battery",
  "a = 100",
  "a = b",
  "a, b = b, a",
  "ab",
  "add",
  "add(5)",
  "age < 0",
  "altitude",
  "altitude = 0",
  "b = a",
  "battery",
  "battery = 100",
  "cart.py",
  "certifi",
  "charge()",
  "charset_normalizer",
  "class",
  "class Drone(Robot):",
  "class Robot:",
  "close()",
  "conn 1 · :443 → 93.184.216.34",
  "conntrack",
  "conntrack -L",
  "data.txt",
  "datetime",
  "def __init__(self, name):",
  "default via",
  "discard",
  "discard(7)",
  "distances = {(\"جدة\", \"مكة\"): 79}",
  "divmod(17, 5)",
  "done",
  "else",
  "else, finally, except, finally",
  "encoding=\"utf-8\"",
  "example.com",
  "example.com → 93.184.216.34",
  "except",
  "except ValueError",
  "except ValueError:",
  "except ValueError:  n = 0",
  "f.closed",
  "f.write(\"السطر الأول\" + \"\\n\")",
  "finally",
  "floor",
  "floor()",
  "floor(2.7)",
  "fly()",
  "for line in f",
  "from ... import ... as",
  "from math import sqrt as root",
  "g^ab",
  "greet()",
  "hash()",
  "helper()",
  "https",
  "iOS",
  "idna",
  "if __name__ == \"__main__\":",
  "ifconfig",
  "import",
  "import math",
  "import requests",
  "import shop.cart",
  "in",
  "int",
  "int(\"\")",
  "ip link",
  "ip route",
  "ipcalc",
  "ipconfig",
  "iptables",
  "json",
  "cp1252",
  "list index out of range",
  "list.copy()",
  "load",
  "logging.FileHandler",
  "lst[99]",
  "math",
  "math.sqrt(16)",
  "move()",
  "my_set = {3, 7, 9}",
  "mytools",
  "mytools.py",
  "n",
  "n = 0",
  "name = \"رفيق\"",
  "nftables",
  "np.matmul(A, B)",
  "numpy",
  "open",
  "open(\"data.txt\", mode)",
  "open(\"x\")",
  "pandas",
  "pandas as pd",
  "pd.read_csv(file)",
  "pi",
  "pip",
  "pip install",
  "pip install requests",
  "point = (10, 20, 30)",
  "prices.py",
  "print",
  "print(math.sqrt(16))",
  "process(f)",
  "r1",
  "r1 = Robot(\"رفيق\")",
  "r1.move()",
  "raise",
  "raise ValueError(\"عمر مستحيل\")",
  "random",
  "random.py",
  "read()",
  "readline()",
  "readlines()",
  "remove",
  "requests",
  "requests.get(url)",
  "root",
  "root(9)",
  "run_tests()",
  "s1 | s2 = {1, 2, 3, 4, 5}",
  "s1 & s2 = {3}",
  "save()",
  "self",
  "server_name",
  "set",
  "set_age(-5)",
  "shop/",
  "sin()",
  "sqrt",
  "sqrt()",
  "sqrt(16)",
  "start",
  "super()",
  "super().__init__(name)",
  "t = (10, 20, 30)",
  "t[-1]",
  "t[0:2]",
  "t[0]",
  "t[0] = 99",
  "t[1]",
  "traceroute",
  "try",
  "try:  n = int(\"\")",
  "ufw default deny incoming",
  "unhashable",
  "urllib3",
  "user[\"x\"]",
  "w",
  "with",
  "with open(\"data.txt\") as f:",
  "write",
  "write(\"a\")",
  "write(\"b\")",
  "x + 1",
  "x + y",
  "x = 5",
  "x = 7",
  "x = x + 1",
  "x, y = point",
  "x, y, z = point",
  "z",
  "{[1, 2]: \"x\"}",
  /* D17 py-dicts + py-functions (isolated code / Python output spans) */
  "KeyError: 'الهاتف'",
  "KeyError: 0",
  "NameError: name 'total' is not defined",
  "None",
  "TypeError: greet() missing 1 required positional argument: 'name'",
  "__doc__",
  "count",
  "count = 2",
  "cups",
  "cups = 3",
  "def",
  "def greet(name):",
  "def tea(count, cups = 3):",
  "for",
  "for k, v in user.items()",
  "get",
  "greet",
  "greet(\"سارة\")",
  "greet(name)",
  "greet.__doc__",
  "help",
  "help(greet)",
  "len(user)",
  "msg = \"أهلًا\" + name",
  "name = \"سارة\"",
  "print(\"لن يعمل\")",
  "print(user)",
  "return",
  "return greeting",
  "return msg",
  "squares = {n: n**2 for n in (1, 2, 3)}",
  "squares[3]",
  "tea(2)",
  "tea(2)   # cups = 3",
  "tea(2, 5)",
  "total",
  "total = 5",
  "user",
  "user = {\"الاسم\": \"سارة\", …}",
  "user.get(\"الهاتف\", \"—\")",
  "user[\"المدينة\"]",
  "user[\"الهاتف\"]",
  "user[0]",
  /* D17 py-types/operators/conditions/loops/lists (isolated code / Python output spans) */
  "0 · \"\" · [] → False · \"hi\" · 1 → True",
  "<class 'int'>",
  "<class 'str'>",
  "IEEE 754",
  "IndentationError",
  "IndexError: list index out of range",
  "True + 3",
  "True and False",
  "True or False",
  "TypeError: 'str' object does not support item assignment",
  "U+0627",
  "U+0645",
  "and",
  "append",
  "append(\"سكر\")",
  "badge",
  "badge = \"لا شيء\"",
  "badge = \"نجم\"",
  "bool",
  "bool(0)",
  "bool(1)",
  "break",
  "c",
  "continue",
  "count -= 1",
  "decimal",
  "elif",
  "elif score >= 80:",
  "else score < 90:",
  "else:",
  "else: print(\"لا مفتاح\")",
  "float",
  "for i in range(5):",
  "for item in basket",
  "for item in basket:",
  "for item in box …",
  "fruits = [\"تمر\", \"قهوة\", \"هيل\"]",
  "fruits = fruits.append(\"سكر\")",
  "fruits[-1]",
  "fruits[0]",
  "fruits[1:3] = [\"قهوة\", \"هيل\"]",
  "fruits[2]",
  "fruits[3]",
  "grade",
  "grade = \"جيد\"",
  "grade = \"ممتاز\"",
  "if",
  "if items:",
  "if logged_in:",
  "if score >= 90:",
  "input()",
  "int()",
  "item",
  "label",
  "label = \"ناجح\" if score >= 60 else \"راسب\"",
  "len 3",
  "len 4",
  "len(\"مرحبا\")",
  "len(fruits)",
  "list(range(5))",
  "logged_in",
  "n % 2",
  "n**2",
  "not",
  "not True",
  "or",
  "pop",
  "pop()",
  "pop() → \"سكر\"",
  "print(count) · count -= 1",
  "range(5)",
  "s",
  "s[0] = \"z\"",
  "score",
  "score >= 80",
  "score >= 90",
  "squares",
  "squares = [n**2 for n in (1, 2, 3)]",
  "squares[-1]",
  "str",
  "str(3)",
  "type(\"مرحبا\")",
  "type()",
  "type(5)",
  "type(x)",
  "while",
  "while count > 0:",
  "x = \"خمسة\"",
  "x = 5 … x = \"خمسة\"",
  /* w3 D17-net http-https extension (2026-10-30, tip 546ab663): the 19
     protocol/header/tool tokens of the http-https §8 text — method verbs,
     header fields, the curl tool, version and RFC literals, two domains —
     plus "xx", the letter-run residue of the 2xx/3xx/4xx/5xx status-class
     family (same family as the already-allowed 10.x.x.x). May only GROW. */
  "Accept",
  "Allow",
  "Content-Type",
  "DELETE",
  "GET",
  "GET /weather",
  "GET, HEAD",
  "HTTP/1.1 200 OK",
  "Host",
  "OPTIONS",
  "POST",
  "PUT",
  "RFC 9110",
  "User-Agent",
  "curl",
  "image/png",
  "preflight",
  "text/html",
  "wikipedia.org",
  "xx",
  /* w7c D17-rbpy (Director IM 00:24): the robotics/python isolate spans the
     census law ALREADY freezes — teaching-text ALLOW was stale against
     tests/ci/ar-latin-census.test.mjs (GREEN, floor 640), which holds every
     token below verbatim: "A*" (ORDERS 00:40 — the Director-ordered LRI…PDI
     hint wrap of the rb-planning s5 hint), "A*: 24" + the f = g + h … h = 0.
     isolate class (BODY-ISOLATE GROWTH, ORDERS adf1af60 — the A*-frontier
     lesson's on-stage numbers), and the py-operators s4 on-stage truthiness
     line. Zero copy edits: the narrations are the accepted Director-ordered
     spans; only the law's vocabulary catches up. May only GROW. The
     networking ←-span tokens (dns/firewall/router-switch/vpn/tcp-udp) stay
     OUT of this slice — w2c5's lane (docs/team/claims/D17-rbpy-w7c.md). */
  "A*",
  "A*: 24",
  "f = g + h",
  "h.",
  "g = 1",
  "h = 17",
  "f = 18",
  "g = 10",
  "h = 10",
  "f = 20",
  "h = 0.",
  "False ← 0 · \"\" · [] · True ← \"hi\" · 1",
  /* w2c5 D17-net-remain (Director IM 01:00; w7c's census 0dfb6023 routed the
     4 networking rows dns s4 / firewall s4 / router-switch s4 / vpn s1): the
     FIVE ←-span tokens the census law ALREADY freezes verbatim in
     tests/ci/ar-latin-census.test.mjs's ALLOW (696-floor lineage, D17-era
     scene census) — teaching-text ALLOW was stale against it, w7c's
     Amendment-2 class. Zero copy/scene/mirror edits: the tokens are the
     accepted on-stage literals (an A-record answer, a conntrack row, the
     router-switch routing table split by the | divider, a proxy-log flow
     line) — code output, not prose to gloss. May only GROW. */
  "93.184.216.34 ← example.com",
  "93.184.216.34 ← :443 · conn 1",
  "LAN ← 192.168.1.0/24",
  "WAN ← 0.0.0.0/0",
  "GET /report · 10.0.1.20 ← 10.0.5.7",
  /* w7c VPN tunnel-step span (courses/networking/concepts/vpn, AR tunnel
     step): one bidi-isolated ←-span, verbatim, same family as the entries
     above. May only GROW. */
  "198.51.100.23 ← 203.0.113.7 · UDP 51820",
]) ALLOW.add(t);
for (const t of ["ESTABLISHED", "SYN seq=1000", "SYN-ACK seq=2000 ack=1001", "ACK ack=2001"]) ALLOW.add(t); // D17-net d17n: verbatim stage/packet-table text
ALLOW.add("seq=1000"); ALLOW.add("seq=2000"); // D17-net d17n: verbatim stage/packet-table text

/* ============================================================
   helpers
   ============================================================ */

const bare = (s) => s.replace(/[\u2066-\u2069]/g, "");
const workedSpan = (n, lang) =>
  lang === "ar"
    ? (n.match(/مثال بالأرقام:([\s\S]*?)(?=خطأ شائع:|في الواقع:|سؤال سريع:|$)/) ?? [])[1] ?? ""
    : (n.match(/Worked example:([\s\S]*?)(?=Common mistake:|In real life:|Quick check:|$)/) ?? [])[1] ?? "";
/* D tokenizer. Three shapes are ONE token each (never split into words):
   (1) a bidi-isolated span ⁦…⁩ that holds Latin — a code expression,
       header field or literal tool output, whole and verbatim (trimmed);
       it is NOT exempt: the whole span must be in ALLOW like any token;
   (2) a MAC string — six hex pairs joined by ':' or '-';
   (3) an identifier with underscores (__init__, snake_case).
   Outside isolates every other Latin run is a token as before. */
const MAC_RE = /\b[0-9A-Fa-f]{2}(?:([:-])[0-9A-Fa-f]{2})(?:\1[0-9A-Fa-f]{2}){4}\b/g;
const plainRuns = (s) =>
  (s.match(/[A-Za-z_][A-Za-z0-9_./+()-]*/g) ?? [])
    .map((t) => t.replace(/^[-./()']+|[-./()']+$/g, ""))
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

async function record(cid) {
  const m = await import(join(GEN, `${cid}.ts`));
  const v = Object.values(m).find((x) => x && typeof x === "object" && x.meta?.id === cid);
  if (!v) throw new Error(`no generated record for ${cid}`);
  return v;
}

/* ============================================================
   the law, per ratcheted concept
   ============================================================ */

for (const [module, ids] of Object.entries(RATCHET)) {
  for (const cid of ids) {
    const c = await record(cid);
    strictEq(`${cid}: record meta.module == ${module}`, c.meta.module, module);
    const ar = c.steps.ar;
    const en = c.steps.en;
    strictEq(`${cid}: AR and EN step counts match`, ar.length, en.length);
    const teach = ar.map((_, i) => i);
    const last = teach[teach.length - 1];

    /* ----- A. the recipe — AR (first) ----- */
    {
      const miss = (marker) =>
        teach.filter((i) => !bare(ar[i].narration).includes(marker)).map((i) => i + 1).join(",");
      strictEq(`${cid}: الفكرة on every AR step`, miss("الفكرة:"), "");
      strictEq(`${cid}: مثال بالأرقام on every AR step`, miss("مثال بالأرقام:"), "");
      strictEq(`${cid}: في الواقع on every AR step`, miss("في الواقع:"), "");
      /* w7c D17-rbpy amendment (Director IM 00:24): a digit is a digit — the AR
         check reads BOTH numeral systems. The accepted copy direction is
         Arabic-first digits (tests/ci/ar-digits-boundary.test.mjs L1/L3: AR
         renders carry U+0660–U+0669), and rb-ik s1/s4's worked examples anchor
         real numbers written ONLY in Arabic-Indic (banked census:
         docs/evidence/D/D17-w7c/census/ — ascii=0 arIndic=9,
         numeralAwareRed=false) — the old ASCII-only \d flagged exactly those
         two steps while s2/s3/s5 passed only on the incidental θ1/θ2 suffix
         digits. EN stays ASCII \d (EN pages are Latin digits by the same
         boundary law). Born RED on the banked census rows; GREEN in the same
         slice. */
      const noDigit = teach
        .filter((i) => !WORKED_DIGIT_DEBT.has(`${cid}:${i + 1}`))
        .filter((i) => !/[\d\u0660-\u0669]/.test(workedSpan(bare(ar[i].narration), "ar")))
        .map((i) => i + 1).join(",");
      strictEq(`${cid}: AR worked examples anchor a real number (debt: [${[...WORKED_DIGIT_DEBT].filter((d) => d.startsWith(`${cid}:`)).join(", ")}])`, noDigit, "");
      const mistakes = teach.filter((i) => bare(ar[i].narration).includes("خطأ شائع:")).length;
      ok(`${cid}: خطأ شائع on ≥2 AR steps (${mistakes})`, mistakes >= 2);
      const b = bare(ar[last].narration);
      ok(`${cid}: AR step ${last + 1} (last) carries سؤال سريع + الجواب`,
        b.includes("سؤال سريع:") && b.includes("الجواب"));
    }

    /* ----- A. the recipe — EN mirror ----- */
    {
      const miss = (marker) =>
        teach.filter((i) => !en[i].narration.includes(marker)).map((i) => i + 1).join(",");
      strictEq(`${cid}: The idea on every EN step`, miss("The idea:"), "");
      strictEq(`${cid}: Worked example on every EN step`, miss("Worked example:"), "");
      strictEq(`${cid}: In real life on every EN step`, miss("In real life:"), "");
      const noDigit = teach
        .filter((i) => !WORKED_DIGIT_DEBT.has(`${cid}:${i + 1}`))
        .filter((i) => !/\d/.test(workedSpan(en[i].narration, "en")))
        .map((i) => i + 1).join(",");
      strictEq(`${cid}: EN worked examples anchor a real number (mirrors the AR debts)`, noDigit, "");
      const mistakes = teach.filter((i) => en[i].narration.includes("Common mistake:")).length;
      ok(`${cid}: Common mistake on ≥2 EN steps (${mistakes})`, mistakes >= 2);
      const n = en[last].narration;
      ok(`${cid}: EN step ${last + 1} (last) carries Quick check + Answer`,
        n.includes("Quick check:") && n.includes("Answer"));
    }

    /* ----- B. the value-carrier standard (the traveling chip) ----- */
    if (CHIP_CARRIER_NO_TABLE.has(cid)) {
      for (const i of teach) {
        /* AR: جدول anywhere; صف as the ROW word only — not inside منتصف/
           وصف/يصف/صفحة (the row forms carry suffixes: صفه/صفان/الصف/الصفوف) */
        ok(`${cid} s${i + 1} AR attributes the digits to the traveling value — no جدول/صف claim`,
          !/جدول|(?<![تصويأ])صف(?!ح)/.test(bare(ar[i].narration)));
        ok(`${cid} s${i + 1} EN attributes the digits to the traveling value — no row/table claim`,
          !/\brows?\b|\btables?\b/i.test(en[i].narration));
      }
    }

    /* ----- D. no English in Arabic prose (the frozen vocabulary) ----- */
    for (const i of teach) {
      const unknown = [...new Set(latinRuns(ar[i].narration))].filter((t) => !ALLOW.has(t)).join(" | ");
      strictEq(`${cid} s${i + 1} AR Latin runs all in the §8 allow-list (unknown: ${unknown || "none"})`, unknown, "");
    }
  }
}

/* ----- C. the pinned ratchet floors (a silent shrink fails here) ----- */
strictEq("robotics ratchet holds 15/15 (the owe-list is empty)", RATCHET.robotics.length, 15);
strictEq("the robotics owe-list is empty (15/15 ratcheted)",
  OWE_RB.join(","), "");
strictEq("python ratchet holds 15/15", RATCHET.python.length, 15);
strictEq("networking ratchet holds 15/15", RATCHET.networking.length, 15);
strictEq("ALLOW floor (may only grow)", ALLOW.size, ALLOW_FLOOR);

/* ----- D. tokenizer selftests ----- */
{
  const has = (n, t) => latinRuns(n).includes(t);
  ok("selftest: an un-isolated stray English word is a token and fails ALLOW",
    has("الفكرة: هذا hello مثال", "hello") && !ALLOW.has("hello"));
  ok("selftest: a stray English word inside an isolate still fails ALLOW (no code-span exemption)",
    has("نص \u2066hello world\u2069 نص", "hello world") && !ALLOW.has("hello world"));
  ok("selftest: a bare MAC string is one token",
    has("العنوان 3C:5A:B4:9F:1E:02 هنا", "3C:5A:B4:9F:1E:02") && has("و 3C-5A-B4-9F-1E-02", "3C-5A-B4-9F-1E-02"));
  ok("selftest: an isolated code expression is one token",
    JSON.stringify(latinRuns("السطر \u2066x = x + 1\u2069 ينفذ")) === JSON.stringify(["x = x + 1"]));
  ok("selftest: an underscore identifier is one token",
    has("الدالة __init__ هنا", "__init__") && has("المتغير user_name", "user_name"));
}
strictEq("the ratcheted robotics set excludes the owe-list",
  RATCHET.robotics.filter((c) => OWE_RB.includes(c)).join(","), "");

process.exit(failures() === 0 ? 0 : 1);
