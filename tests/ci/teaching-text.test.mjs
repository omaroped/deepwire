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
 *    list may only shrink). python pins 1/15 (py-variables); networking
 *    0/15 (w5's D17-net lane).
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
    "rb-localization", "rb-ros", "rb-pid",
    "rb-safety", "rb-see-think-act", "rb-sensors", "rb-slam", "rb-vision",
  ],
  python: ["py-variables"],
  networking: [],
};

/* robotics concepts the law found WITHOUT the marker recipe (13/15 pin
   disclosure above) — they join the ratchet only when their texts follow
   the recipe; this list may only SHRINK */
const OWE_RB = ["rb-kinematics", "rb-planning"];

/* steps whose worked example carries no digit (their numbers live in the
   في الواقع / سؤال سريع spans) — accepted 05:50; may only SHRINK */
const WORKED_DIGIT_DEBT = new Set([
  "rb-ai:4", "rb-ik:5", "rb-ros:1", "rb-see-think-act:1",
]);

/* B. the value-carrier pin (may only grow; verify the mobile source first) */
const CHIP_CARRIER_NO_TABLE = new Set(["py-variables"]);

/* ============================================================
   D. the frozen §8 vocabulary (may only grow)
   ============================================================ */

/* AUTO-DERIVED from the 16 accepted concepts' AR narrations (2026-10-30,
   dev tip 7813d94) — the frozen §8 vocabulary.
   May only GROW; each added token needs a reviewable diff. */
const ALLOW = new Set(["a", "A", "AMCL", "AMR", "AprilTag", "Arduino", "ArduPilot", "ArUco", "b", "B", "ball", "base", "BehaviorTree.CPP", "BNO055", "Boost.MSM", "Bosch", "Boston", "BYJ-48", "came_from", "camera", "CAN-bus", "Canny", "Cartographer", "Cascaded", "cmd_vel", "CNC", "Cobot", "cos", "cos(q1+q2", "cos(q1+q2+q3", "costmap", "d", "D", "data2", "DC", "Deadlock", "DeepWire", "delay", "Dijkstra", "Domain", "driver", "Drivers", "DSP", "Dynamics", "Dynamixel", "e", "Encoder", "f", "fiducial", "Figure", "FreeRTOS", "FSM", "g", "Gazebo", "General", "GenICam", "geometry_msgs/TransformStamped", "geometry_msgs/Twist", "GigE", "GMapping", "Google", "Guard", "Gx", "Gy", "Gym", "h", "H-Bridge", "HFSM", "Hz", "I", "IEEE", "image", "image_raw", "IMU", "Integrator", "Interrupt", "Interrupts", "iRobot", "Isaac", "ISO", "k", "Kd", "KDL", "kHz", "Ki", "Kp", "l1", "l1+l2", "l2", "L298N", "l3", "Laser", "Latency", "LiDAR", "list.copy", "lookupTransform", "Motor", "Motors", "MoveIt", "MPU-6050", "N20", "name", "nav2", "Nav2", "nav2_msgs", "NEMA", "NVIDIA", "odom", "Odometry", "OpenCV", "OpenVLA", "ORB", "P", "P-only", "PEP", "PID", "pid_controller", "planner", "Potentiometer", "PPO", "PWM", "PX4", "Python", "q1", "r", "R(q1", "R(q2", "R(q3", "Randomization", "rclcpp", "rclpy", "RL", "RLlib", "Robots", "Roomba", "ROS", "ros2", "ros2_control", "RT-2", "RT-DETR", "run", "S", "SAC", "Safety", "Scanners", "sensor_msgs/Imu", "sensor_msgs/LaserScan", "SG90", "SICK", "SIFT", "Sim", "Sim-to-Real", "Skipped", "SLAM", "SMACH", "snake_case", "Sobel", "SSM", "Stable-Baselines3", "Stepper", "Steps", "STM32", "t", "T", "T_base_camera", "T_camera_ball", "T_world_ball", "T_world_base", "tf", "TF", "tf2", "Timer", "TMC2209", "Transformers", "TS", "TurtleBot", "TurtleBot3", "u", "Unimate", "Universal", "UR5", "user_name", "V", "Velodyne", "Vision", "Visual", "VLA", "Webots", "Windup", "world", "x", "y", "YOLOv8", "Ziegler-Nichols"]);

/* ============================================================
   helpers
   ============================================================ */

const bare = (s) => s.replace(/[\u2066-\u2069]/g, "");
const workedSpan = (n, lang) =>
  lang === "ar"
    ? (n.match(/مثال بالأرقام:([\s\S]*?)(?=خطأ شائع:|في الواقع:|سؤال سريع:|$)/) ?? [])[1] ?? ""
    : (n.match(/Worked example:([\s\S]*?)(?=Common mistake:|In real life:|Quick check:|$)/) ?? [])[1] ?? "";
const latinRuns = (n) =>
  (bare(n).match(/[A-Za-z][A-Za-z0-9_./+()-]*/g) ?? [])
    .map((t) => t.replace(/^[-./()']+|[-./()']+$/g, ""))
    .filter(Boolean);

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
      const noDigit = teach
        .filter((i) => !WORKED_DIGIT_DEBT.has(`${cid}:${i + 1}`))
        .filter((i) => !/\d/.test(workedSpan(bare(ar[i].narration), "ar")))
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
      const unknown = [...new Set(latinRuns(ar[i].narration))].filter((t) => !ALLOW.has(t)).join(", ");
      strictEq(`${cid} s${i + 1} AR Latin runs all in the §8 allow-list (unknown: ${unknown || "none"})`, unknown, "");
    }
  }
}

/* ----- C. the pinned ratchet floors (a silent shrink fails here) ----- */
strictEq("robotics ratchet holds 13/15 (rb-kinematics + rb-planning owe the recipe)", RATCHET.robotics.length, 13);
strictEq("the robotics owe-list is exactly rb-kinematics + rb-planning",
  OWE_RB.join(","), "rb-kinematics,rb-planning");
strictEq("python ratchet holds 1/15 (py-variables; py-types next)", RATCHET.python.length, 1);
strictEq("networking ratchet floor 0/15 (w5's D17-net lane pending)", RATCHET.networking.length, 0);
strictEq("the ratcheted robotics set excludes the owe-list",
  RATCHET.robotics.filter((c) => OWE_RB.includes(c)).join(","), "");

process.exit(failures() === 0 ? 0 : 1);
