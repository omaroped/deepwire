/*
 * PY-CODE-LINE — the D15 census law (FINISH-LINE §1: "Every Python
 * concept shows the code line that is running and the variables table").
 *
 *   Run: bun tests/ci/py-code-line.test.mjs   (browser law; env-skip without chromium)
 *
 * A census over ALL 15 Python concepts × EVERY guided step (5) ×
 * 1440×900 AND 390×844 × AR AND EN — 300 rendered states on the
 * standalone production build (the d18-phone / scene-label-crossing
 * harness). Deep links (?step=N, 1-based) land the player on the step;
 * the transport's segmented seek (the step's own segment button clicked
 * at its far end) walks the step clock to its SETTLED state — the frame
 * that must alone explain the step (R6.3).
 *
 * Per step the census holds an authored ORACLE (Python truth, tied to
 * the step's own caption):
 *   cap   fragments from the step's AR/EN caption (s1..s5Hint) — every
 *         fragment must appear in the rendered page text (the page text
 *         is joined and whitespace-collapsed before matching, so the
 *         mobile 40-char hint wrap cannot break a fragment);
 *   line  the code line that must be HIGHLIGHTED — the highlight-bar
 *         row's exact normalized text. A string: the set of highlighted
 *         rows contains it. An array: set equality (steps with an
 *         intentional second running panel — py-tuples s2's read +
 *         rejected-write pair);
 *   vars  the exact [name, value] rows of the variables table at the
 *         settled state (order-sensitive, values Python-real), OR null
 *         = the step has NO variable state (the assignment never
 *         completes / a flow-only step) and NO table may render — a
 *         table on such a step would be decoration (the GAPS-D15-D16
 *         census n/a rule, now machine-checked).
 *
 * DOM contract (both viewports):
 *   · the highlight bar = the rect inside g[data-dw-code] whose
 *     computed fill resolves var(--mod-python) and whose height is a
 *     ROW BAR (≤ 30 px — excludes the py-lists s5 sweep glow, 38 px);
 *   · the running row = the text in that group whose box the bar covers,
 *     JOINED with the group's data-dw-cont rows (the WRAPPED-STATEMENT
 *     idiom, D15-line round 10: PyCodePanel contFrom marks the rows
 *     that continue the bar's logical line when the statement cannot
 *     fit one physical row — py-dicts s4 phone's 3-pair dict literal;
 *     the join is y-ordered and the oracle still demands the FULL
 *     statement, so a wrong or missing fragment still fails);
 *   · the variables table = g[data-dw-vars] rows paired by y (name =
 *     left text, value = right text; LRI/PDI isolates stripped), a
 *     row's value JOINED with the single-text bands below it (the
 *     WRAPPED-VALUE idiom: an empty-name continuation row of the same
 *     table — the value too long for one physical row; exact-value
 *     comparison unchanged).
 *
 * BORN RED (this commit, UNWIRED — the d18-landscape precedent: wire
 * only when green): every phone composition shows no highlight bar and
 * no variables table anywhere (GAPS-D15-D16 §0 finding 3, still true at
 * this tip), plus the desktop per-step gaps. The red birth catalog is
 * frozen to docs/evidence/D/D15-line/law-red-birth.txt. A PY_CODE_LINE_ONLY
 * env var (comma-separated concept ids) narrows a LOCAL run to those
 * concepts for fix-round iteration — it is a dev convenience, never set
 * in CI; the wired gate always runs the full census.
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ok, failures } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { getContentRecord } from "../../src/content/index.ts";

/* ============================================================
   THE CENSUS — one row per concept/step. Values are the settled
   state's truth; cap fragments come verbatim from the scenes'
   own AR/EN captions (py-*-labels.ts / py-variables-scene-texts.ts).
   ============================================================ */
const CENSUS = {
  "py-operators": [
    { cap: { ar: ["الجمع والطرح والضرب", "عشريًا دائمًا"], en: ["the arithmetic family", "always yields a decimal"] }, line: "r = a / b", vars: [["a", "7"], ["b", "2"], ["r", "3.5"]] },
    { cap: { ar: ["القسمة الصحيحة والباقي"], en: ["floor and remainder"] }, line: "m = 7 % 2", vars: [["q", "3"], ["m", "1"]] },
    { cap: { ar: ["2 ** 10", "1024"], en: ["2 ** 10 gives 1024"] }, line: "ok = 7 >= 7", vars: [["x", "1024"], ["ok", "True"]] },
    { cap: { ar: ["المنطق والصدقية"], en: ["logic and truthiness"] }, line: "n = not p", vars: [["p", "True"], ["q", "False"], ["a", "False"], ["o", "True"], ["n", "False"]] },
    { cap: { ar: ["الأقواس تحسم", "14", "20"], en: ["parentheses settle it", "14", "20"] }, line: "b = (2 + 3) * 4", vars: [["a", "14"], ["b", "20"]] },
  ],
  "py-types": [
    { cap: { ar: ["الشارة جزء من القيمة"], en: ["the badge belongs to the value"] }, line: `s = "مرحبا"`, vars: [["n", "5"], ["s", `"مرحبا"`]] },
    { cap: { ar: ["بلا سقف"], en: ["no ceiling"] }, line: "d = len(str(x))", vars: [["x", "16"], ["d", "2"]] },
    { cap: { ar: ["0.1 + 0.2"], en: ["0.1 + 0.2 shows an unexpected tail"] }, line: "r = 0.1 + 0.2", vars: [["r", "0.30000000000000004"]] },
    { cap: { ar: ["غير قابل للتغيير"], en: ["str is immutable"] }, line: `s[0] = "z"`, vars: [["s", `"مرحبا"`]] },
    { cap: { ar: ["الاسم يتحول والقيمة تصفّ"], en: ["the name flips; the value declares"] }, line: `x = 5 … x = "خمسة"`, vars: [["x", `"خمسة"`]] },
  ],
  "py-variables": [
    { cap: { ar: ["صندوق يحمل اسمًا"], en: ["a box with a name"] }, line: "x = 5", vars: [["x", "5"]] },
    { cap: { ar: ["تسند القيمة إلى الاسم"], en: ["assigns value to name"] }, line: `x = 5 · name = "DeepWire"`, vars: [["x", "5"], ["name", `"DeepWire"`]] },
    { cap: { ar: ["إعادة الإسناد"], en: ["Reassignment"] }, line: "x = 7", vars: [["x", "7"]] },
    { cap: { ar: ["ملصقات تُلصق على الكائنات"], en: ["names are tags stuck on objects"] }, line: "a = 100 · b = a", vars: [["a", "100"], ["b", "100"]] },
    { cap: { ar: ["لتغيير القيمتين"], en: ["change both values"] }, line: "print(x + y)", vars: [["x", "3"], ["y", "100"]] },
  ],
  "py-conditions": [
    { cap: { ar: ["مفترق السؤال"], en: ["the question fork"] }, line: "if score >= 90:", vars: [["score", "95"]] },
    { cap: { ar: ["فرعان لا ثالث لهما"], en: ["two branches, no third"] }, line: `grade = "ممتاز"`, vars: [["score", "95"], ["grade", `"ممتاز"`]] },
    { cap: { ar: ["سلسلة الفحوص"], en: ["the chain of checks"] }, line: `grade = "جيد"`, vars: [["score", "85"], ["grade", `"جيد"`]] },
    { cap: { ar: ["شرط داخل شرط"], en: ["a condition within a condition"] }, line: `badge = "نجم"`, vars: [["logged_in", "True"], ["score", "95"], ["badge", `"نجم"`]] },
    { cap: { ar: ["اختيار في سطر واحد"], en: ["choosing in one line"] }, line: `label = "ناجح" if score >= 60 else "راسب"`, vars: [["score", "72"], ["label", `"ناجح"`]] },
  ],
  "py-loops": [
    { cap: { ar: ["المسح حبةً حبة"], en: ["walking bead by bead"] }, line: "for item in basket:", vars: [["item", "هيل"]] },
    { cap: { ar: ["مصنع الأرقام", "range(5)"], en: ["the number factory", "range(5)"] }, line: "for i in range(5):", vars: [["i", "4"]] },
    { cap: { ar: ["ما دام الشرط صادقًا"], en: ["as long as the condition holds"] }, line: "while count > 0:", vars: [["count", "0"]] },
    { cap: { ar: ["مسرّيا التحكم"], en: ["the two control levers"] }, line: `if ch == "d": break`, vars: [["ch", `"d"`]] },
    { cap: { ar: ["فرع الفشل الآمن", "بلا break"], en: ["the safe-failure branch", "without break"] }, line: `else: print("لا مفتاح")`, vars: [["item", `"سكر"`]] },
  ],
  "py-lists": [
    { cap: { ar: ["رف يرقم من الصفر"], en: ["a shelf numbered from zero"] }, line: `fruits = ["تمر", "قهوة", "هيل"]`, vars: [["fruits", `["تمر", "قهوة", "هيل"]`]] },
    { cap: { ar: ["[0]", "[-1]"], en: ["[0] from the front", "[-1] from the back"] }, line: "b = fruits[-1]", vars: [["a", `"تمر"`], ["b", `"هيل"`]] },
    { cap: { ar: ["تنمو وتنكمش في مكانها"], en: ["growing and shrinking in place"] }, line: "last = fruits.pop()", vars: [["fruits", `["تمر", "قهوة", "هيل"]`], ["last", `"سكر"`]] },
    { cap: { ar: ["[1:3]", "الفهرسين 1 و 2"], en: ["[1:3] takes indexes 1 and 2"] }, line: "part = fruits[1:3]", vars: [["part", `['قهوة', 'هيل']`]] },
    { cap: { ar: ["الفهم بالقوائم"], en: ["a comprehension"] }, line: "squares = [n**2 for n in (1, 2, 3)]", vars: [["squares", "[1, 4, 9]"]] },
  ],
  "py-tuples": [
    { cap: { ar: ["الصف يتجمّد"], en: ["the tuple freezes"] }, line: "t = (10, 20, 30)", vars: [["t", "(10, 20, 30)"]] },
    { cap: { ar: ["القراءة بالفهرس", "الكتابة ممنوعة"], en: ["reading by index", "writing is forbidden"] }, line: ["t[0] →", "t[0] = 99"], vars: [["t", "(10, 20, 30)"]] },
    { cap: { ar: ["التعبئة والتفريغ"], en: ["packing and unpacking"] }, line: "x, y, z = point", vars: [["point", "(10, 20, 30)"], ["x", "10"], ["y", "20"], ["z", "30"]] },
    { cap: { ar: ["التبادل بسطر واحد"], en: ["swapping in one line"] }, line: "a, b = b, a", vars: [["a", "9"], ["b", "5"]] },
    { cap: { ar: ["الصف مفتاحًا للقاموس"], en: ["a tuple as dictionary key"] }, line: `distances = {("جدة", "مكة"): 79}`, vars: [["distances", `{('جدة', 'مكة'): 79}`]] },
  ],
  "py-dicts": [
    /* ORDERS 18:00 — the EN-keys mirror: keys localize per locale
       (AR الاسم/المدينة/العمر/الهاتف, EN name/city/age/phone), the
       Arabic VALUES stay the truth in both. line/vars accept
       {ar,en} — resolved per locale in the runner below. */
    { cap: { ar: ["درج بكل ملصق"], en: ["a label on every drawer"] },
      line: { ar: `user = {"الاسم": "سارة", …}`, en: `user = {"name": "سارة", …}` },
      vars: { ar: [["user", `{"الاسم": "سارة"}`]], en: [["user", `{"name": "سارة"}`]] } },
    { cap: { ar: ["القفزة المباشرة"], en: ["the direct jump"] },
      line: { ar: `city = user["المدينة"]`, en: `city = user["city"]` },
      vars: { ar: [["city", `"الرياض"`]], en: [["city", `"الرياض"`]] } },
    { cap: { ar: ["جلب بلا انهيار"], en: ["fetching without crashing"] },
      line: { ar: `phone = user.get("الهاتف", "—")`, en: `phone = user.get("phone", "—")` },
      vars: { ar: [["phone", `"—"`]], en: [["phone", `"—"`]] } },
    { cap: { ar: ["الأزواج بترتيب الإدراج"], en: ["pairs in insertion order"] },
      line: { ar: `user = {"الاسم": …, "المدينة": …, "العمر": … }`, en: `user = {"name": …, "city": …, "age": … }` },
      vars: { ar: [["user", `{"الاسم": "سارة", "المدينة": "الرياض", "العمر": 27}`]], en: [["user", `{"name": "سارة", "city": "الرياض", "age": 27}`]] },
      /* the SHIPPED phone layout (390 only, FL52-rows s4): the loop
         row runs and the k/v table shows the settled pair ("العمر" =
         27) — the desktop keeps the whole-dict row above */
      phone: { line: "for k, v in user.items():", vars: { ar: [["k", `"العمر"`], ["v", "27"]], en: [["k", `"age"`], ["v", "27"]] } } },
    { cap: { ar: ["الفهم بالقواميس"], en: ["a comprehension"] }, line: "squares = {n: n**2 for n in (1, 2, 3)}", vars: [["squares", "{1: 1, 2: 4, 3: 9}"]] },
  ],
  "py-sets": [
    { cap: { ar: ["التكرار يذوب"], en: ["duplicates dissolve"] }, line: "my_set = {3, 7, 9}", vars: [["my_set", "{3, 7, 9}"]] },
    { cap: { ar: ["add() يُدخل", "discard() يُخرج"], en: ["add() inserts and discard() removes"] }, line: "my_set.discard(7)", vars: [["my_set", "{9, 3, 5}"], ["len(my_set)", "3"]] },
    { cap: { ar: ["الاتحاد بالعامل"], en: ["union with"] }, line: "result = s1 | s2", vars: [["s1", "{1, 2, 3}"], ["s2", "{3, 4, 5}"], ["result", "{1, 2, 3, 4, 5}"]] },
    { cap: { ar: ["التقاطع بالعامل"], en: ["intersection with"] }, line: "result = s1 & s2", vars: [["s1", "{1, 2, 3}"], ["s2", "{3, 4, 5}"], ["result", "{3}"]] },
    { cap: { ar: ["سرّ السرعة"], en: ["the speed secret"] }, line: "in_list = 5 in my_list", vars: [["in_set", "True"], ["in_list", "True"]] },
  ],
  "py-functions": [
    { cap: { ar: ["آلة تحمل اسمًا"], en: ["a machine with a name"] }, line: "def greet(name):", vars: null },
    { cap: { ar: ["النداء وتمرير الوسيطة"], en: ["the call and the argument"] }, line: `greet("سارة")`, vars: [["name", `"سارة"`]] },
    { cap: { ar: ["الإرجاع ينهي التنفيذ"], en: ["return ends execution"] }, line: "return greeting", vars: [["result", "'أهلًا سارة'"]] },
    { cap: { ar: ["قيمة افتراضية ونطاق محلي"], en: ["a default and a local scope"] }, line: "tea(2) # cups = 3", vars: [["count", "2"], ["cups", "3"], ["total", "5"]] },
    { cap: { ar: ["سطر يوثق الآلة"], en: ["the line that documents"] }, line: `"""تحيّة قصيرة للضيف"""`, vars: null },
  ],
  "py-modules": [
    { cap: { ar: ["الملف يصير وحدة"], en: ["the file becomes a module"] }, line: "import mytools", vars: null },
    { cap: { ar: ["import تجلب الوحدة كاملة"], en: ["import fetches the whole module"] }, line: "import math", vars: [["math", "module"]] },
    { cap: { ar: ["الاسم وحده يُسحب ويُلقَّب"], en: ["the name alone is pulled and nicknamed"] }, line: "from math import sqrt as root", vars: [["root", "built-in sqrt"]] },
    { cap: { ar: ["حارس __main__"], en: ["the __main__ guard"] }, line: `if __name__ == "__main__":`, vars: [["__name__", `"__main__"`]] },
    { cap: { ar: ["الحِزم تجمع الوحدات"], en: ["packages gather modules"] }, line: "import shop.cart", vars: [["shop", "package"]] },
  ],
  "py-libraries": [
    { cap: { ar: ["الوقوف على أكتاف الآخرين"], en: ["Standing on the shoulders of others"] }, line: "import requests", vars: [["requests", "module"]] },
    { cap: { ar: ["البطاريات مرفقة"], en: ["Batteries included"] }, line: "print(math.sqrt(16))", vars: [["math", "module"]] },
    { cap: { ar: ["pip ينزّل من المستودع"], en: ["pip installs from the global repository"] }, line: "import requests", vars: [["requests", "module"]] },
    { cap: { ar: ["عمالقة المجتمع"], en: ["The community's giants"] }, line: "import numpy as np", vars: [["requests", "module"], ["np", "module"], ["pd", "module"]] },
    { cap: { ar: ["مجتمع بايثون كله خلفك"], en: ["The whole Python community behind you"] }, line: "import numpy as np", vars: [["requests", "module"], ["np", "module"]] },
  ],
  "py-files": [
    { cap: { ar: ["ثلاثة أبواب للملف"], en: ["three doors to a file"] }, line: `f = open("data.txt", "r")`, vars: [["f", "TextIOWrapper 'r'"]] },
    { cap: { ar: ["الكتابة بـ write()"], en: ["writing with write()"] }, line: `f.write("السطر الأول" + "\\n")`, vars: [["data.txt", `"السطر الأول"`]] },
    { cap: { ar: ["ثلاث درجات للقراءة"], en: ["three grades of reading"] }, line: "data = f.read()", vars: [["data", `"السطر الأول\\n…"`]] },
    { cap: { ar: ["with يغلق عنكم"], en: ["with closes for you"] }, line: `with open("data.txt") as f:`, vars: [["f.closed", "True"]] },
    { cap: { ar: ["الترميز يحفظ العربية"], en: ["encoding keeps Arabic safe"] }, line: `b = "مرحبا".encode("utf-8")`, vars: [["b", `b'\\xd9\\x85\\xd8\\xb1…'`], ["len(b)", "10"]] },
  ],
  "py-oop": [
    { cap: { ar: ["الصنف مخطط"], en: ["the class is a blueprint"] }, line: "class Robot:", vars: [["Robot", "<class '__main__.Robot'>"]] },
    { cap: { ar: ["الميلاد عبر __init__"], en: ["birth through __init__"] }, line: `r1 = Robot("رفيق")`, vars: [["r1.name", `"رفيق"`], ["r1.battery", "100"]] },
    { cap: { ar: ["خصائص وأساليب"], en: ["attributes and methods"] }, line: "r1.move()", vars: [["r1.name", `"رفيق"`], ["r1.battery", "100"]] },
    { cap: { ar: ["الوراثة تمدّ الجسور"], en: ["inheritance bridges across"] }, line: "class Drone(Robot):", vars: [["Drone", "<class '__main__.Drone'>"]] },
    /* ORDERS c58ed614 item 1 (Director 15:25): s5's settled bar STEPS to
       line 3 — after super() returns the child continues, so the last
       executed line is `self.altitude = 0`; the caption (the parent
       call), the bar (the running line) and the shown altitude=0 now
       agree on one settled frame. */
    { cap: { ar: ["super() ينادي الأب"], en: ["super() calls the parent"] }, line: "self.altitude = 0", vars: [["self.name", `"رفيق"`], ["self.battery", "100"], ["self.altitude", "0"]] },
  ],
  "py-exceptions": [
    { cap: { ar: ["الخطأ يوقف كل شيء"], en: ["the error halts everything"] }, line: `n = int("")`, vars: null },
    { cap: { ar: ["شبكة try / except"], en: ["the try / except net"] }, line: "except ValueError: n = 0", vars: [["n", "0"]] },
    { cap: { ar: ["التقطوا النوع المحدد"], en: ["catch the specific type"] }, line: "except ValueError:", vars: null },
    { cap: { ar: ["else و finally"], en: ["else and finally"] }, line: "finally: close()", vars: null },
    { cap: { ar: ["raise تبثّ خطأكم"], en: ["raise broadcasts your error"] }, line: `raise ValueError("عمر مستحيل")`, vars: [["age", "-5"]] },
  ],
};

const VIEWPORTS = [
  { w: 1440, h: 900, mobile: false },
  { w: 390, h: 844, mobile: true },
];
const LOCALES = ["ar", "en"];
const STEPS = 5; /* the content law: exactly 5 steps per concept */

const ONLY = (process.env.PY_CODE_LINE_ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
const CONCEPTS = ONLY.length ? ONLY : Object.keys(CENSUS);

/* the authored step durations — the transport's seekFraction works in
   DURATION space while the segmented bar draws EQUAL segments, so a
   segment click must be mapped through the real durations to land on
   the wanted step's end (the equal-segment assumption desyncs the
   census onto a neighbour step — caught red on the first run). */
const DUR = {};
for (const c of CONCEPTS) {
  const rec = getContentRecord(c);
  if (!rec) { console.error(`✗ no content record for ${c}`); process.exit(1); }
  DUR[c] = { ar: rec.steps.ar.map((s) => s.duration), en: rec.steps.en.map((s) => s.duration) };
}

/* ---------- in-page extraction ---------- */
const extractInPage = () => {
  const norm = (s) =>
    String(s)
      .replace(/[\u2066-\u2069\u200e\u200f\u202a-\u202e]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") return false;
    let eff = 1, node = el;
    for (let i = 0; i < 10 && node && eff >= 0.05; i++) {
      eff *= parseFloat(getComputedStyle(node).opacity || "1");
      node = node.parentElement;
    }
    return eff >= 0.05;
  };
  /* the module accent colour, resolved (the bar paints var(--mod-python)) */
  const probe = document.createElement("span");
  probe.style.color = "var(--mod-python)";
  probe.style.display = "none";
  document.body.appendChild(probe);
  const barColor = getComputedStyle(probe).color;
  probe.remove();

  const lines = [];
  for (const g of document.querySelectorAll('g[data-dw-code="true"]')) {
    if (!visible(g)) continue;
    const bars = [...g.querySelectorAll("rect")].filter((r) => {
      if (getComputedStyle(r).fill !== barColor) return false;
      const h = r.getBoundingClientRect().height;
      return h > 6 && h <= 30; /* a ROW bar — the sweep glow is 38 px tall */
    });
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, box: t.getBoundingClientRect() }))
      .filter((e) => visible(e.t));
    for (const bar of bars) {
      const bb = bar.getBoundingClientRect();
      let best = null, bestOv = 0;
      for (const e of texts) {
        const ov = Math.min(bb.bottom, e.box.bottom) - Math.max(bb.top, e.box.top);
        if (ov > bestOv && e.box.height > 0 && ov > e.box.height * 0.5) {
          bestOv = ov; best = e;
        }
      }
      if (!best) continue;
      /* the WRAPPED-STATEMENT idiom (D15-line round 10, py-dicts s4
         phone): the scene marks the rows that CONTINUE the bar's
         logical line with data-dw-cont (PyCodePanel contFrom — the
         3-pair dict literal cannot fit one 358 u row at size 16).
         Their text JOINS the bar's row in y order; the oracle still
         demands the full statement, so a wrong or missing fragment
         still fails. Groups without the marker read exactly as
         before (one wrapped statement per panel group). */
      const conts = [...g.querySelectorAll("[data-dw-cont]")]
        .map((c) => ({ box: c.getBoundingClientRect(), txt: norm(c.textContent), el: c }))
        .filter((c) => c.txt.length > 0 && visible(c.el) && c.box.top >= bb.bottom - 6)
        .sort((a, b) => a.box.top - b.box.top)
        .map((c) => c.txt);
      lines.push([norm(best.t.textContent), ...conts].join(" "));
    }
  }
  const tables = [];
  for (const g of document.querySelectorAll('g[data-dw-vars="true"]')) {
    if (!visible(g)) continue;
    const texts = [...g.querySelectorAll("text")]
      .map((t) => ({ t, box: t.getBoundingClientRect() }))
      .filter((e) => visible(e.t) && norm(e.t.textContent).length > 0);
    /* group by y — a row's name and value share the baseline */
    const groups = [];
    for (const e of texts) {
      const cy = e.box.top + e.box.height / 2;
      const g0 = groups.find((gr) => Math.abs(gr.cy - cy) < 4);
      if (g0) { g0.items.push(e); g0.cy = (g0.cy + cy) / 2; }
      else groups.push({ cy, items: [e] });
    }
    /* named rows first, then the WRAPPED-VALUE idiom (D15-line round
       10, py-dicts s4 phone): a single-text band BELOW a named row is
       that row's value continuing onto the next physical row (one
       name "user", the 3-pair dict value too long for one 358 u row —
       the empty-name rows carry no name text, so they read as
       single-text bands). The band's text JOINS the row's value in y
       order; the oracle still demands the exact full value, so a
       wrong fragment still fails. The title (above the first named
       row) and bands with no named row above them stay excluded, as
       before. Groups are re-sorted by y — DOM order is top-to-bottom
       for a table, but the sort makes the join position honest. */
    const kept = [];
    for (const gr of [...groups].sort((a, b) => a.cy - b.cy)) {
      if (gr.items.length < 2) {
        if (kept.length) {
          const txt = norm(gr.items.map((e) => e.t.textContent).join(" "));
          if (txt.length > 0) kept[kept.length - 1][1] = `${kept[kept.length - 1][1]} ${txt}`.trim();
        }
        continue; /* the title line — and continuation bands */
      }
      gr.items.sort((a, b) => (a.box.left + a.box.width / 2) - (b.box.left + b.box.width / 2));
      const name = norm(gr.items[0].t.textContent);
      const value = norm(gr.items[gr.items.length - 1].t.textContent);
      const row = [name, value];
      kept.push(row); tables.push(row);
    }
  }
  /* the caption haystack: all rendered text, the hidden crawler brief
     excluded (it carries every step's title and would false-satisfy caps) */
  const parts = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const el = walk.currentNode.parentElement;
    if (!el) continue;
    if (el.closest(".concept-seo")) continue;
    if (el.closest("script, style, noscript")) continue;
    const txt = walk.currentNode.textContent;
    if (txt && txt.trim()) parts.push(txt);
  }
  return { lines, tables, page: norm(parts.join(" ")) };
};

/* ---------- main ---------- */
const shotsDir = mkdtempSync(join(tmpdir(), "dw-d15line-shots-"));

const server = await ensureStandaloneServer();
let browser = null;
let skipped = false;
const rows = []; // { concept, step, w, lang, check, detail }
/* coverage: a PASS is only real when every cell was actually judged —
   a zero-concept or partially-run census must never exit 0 */
let judgedCells = 0;
const judgedPerViewport = new Map(); // viewport width -> Set(concept)
const EXPECTED_CELLS = CONCEPTS.reduce((a, c) => a + CENSUS[c].length, 0) * VIEWPORTS.length * LOCALES.length;
const shotPaths = [];

try {
  browser = await launchChromium();
  if (!browser) { skipped = true; console.log("⊘ chromium unavailable — browser law env-skipped (environment, not code)"); }
  ok("the standalone production server is up", server.up || skipped);
  if (!server.up) skipped = true;

  if (!skipped) {
    for (const { w, h, mobile } of VIEWPORTS) {
      for (const lang of LOCALES) {
        for (const concept of CONCEPTS) {
          const steps = CENSUS[concept];
          for (let s = 0; s < steps.length; s++) {
            const spec = steps[s];
            /* line/vars may carry {ar,en} (the py-dicts EN-keys mirror):
               resolve this locale's truth, shared rows pass through */
            const perLang = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
            /* py-dicts s4 phone reads the shipped k/v layout (spec.phone,
               390 only); every other cell reads the authored spec */
            const eff = w === 390 && spec.phone ? { ...spec, ...spec.phone } : spec;
            const lineSpec = perLang(eff.line);
            const varsSpec = perLang(eff.vars);
            let ctx = null;
            try {
            ctx = await browser.newContext({
              viewport: { width: w, height: h },
              deviceScaleFactor: mobile ? 2 : 1,
              isMobile: mobile,
              hasTouch: mobile,
            });
            const page = await ctx.newPage();
            const url = `${server.base}/${lang}/python/${concept}?step=${s + 1}`;
            try {
              await page.goto(url, { waitUntil: "load", timeout: 45_000 });
            } catch {
              rows.push({ concept, step: s, w, lang, check: "load", detail: "navigation timeout" });
              await ctx.close();
              continue;
            }
            /* the stage lazy-loads; then entrances settle (D18 budget) */
            await page.waitForSelector("svg.dw-stage-svg, .max-md\\:block, [role=dialog]", { timeout: 20_000 }).catch(() => {});
            /* the shell svg renders before the lazy SCENE mounts — wait
               for the scene's own code/vars content, then settle */
            await page.waitForSelector('g[data-dw-code="true"], g[data-dw-vars="true"]', { timeout: 25_000 }).catch(() => {});
            await page.waitForTimeout(3800);

            /* the segmented seek, duration-mapped: click the fraction of
               the bar that is THIS step's t≈0.99 in DURATION space (the
               segment buttons are the seek controls; the equal-width
               segments do not match the real durations, so the click
               position comes from the authored step lengths) */
            const segLabel = lang === "ar" ? `الخطوة ${s + 1} من 5` : `Step ${s + 1} of 5`;
            const seg = page.locator(`button[aria-label="${segLabel}"]`).first();
            const segBox = await seg.boundingBox().catch(() => null);
            const seekClick = async (fTarget) => {
              const fi = fTarget * STEPS;
              const i = Math.min(Math.floor(fi), STEPS - 1);
              const local = Math.min(0.995, Math.max(0.005, fi - i));
              const btn = page.locator(`button[aria-label="${lang === "ar" ? `الخطوة ${i + 1} من 5` : `Step ${i + 1} of 5`}"]`).first();
              const box = (await btn.boundingBox().catch(() => null)) || segBox;
              if (!box) return;
              const dir = await page.evaluate(() => document.documentElement.dir);
              const raw = dir === "rtl" ? 1 - local : local;
              await btn.click({ position: { x: Math.max(2, Math.round(box.width * raw)), y: Math.round(box.height / 2) }, timeout: 5000 }).catch(() => {});
              await page.waitForTimeout(150);
            };
            if (segBox) {
              const durs = DUR[concept][lang];
              const total = durs.reduce((a, b) => a + b, 0);
              const prefix = durs.slice(0, s).reduce((a, b) => a + b, 0);
              await seekClick((prefix + 0.99 * durs[s]) / total);
              const counter = await page.evaluate(() => {
                const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
                return el ? Number(el.textContent.trim().split("/")[0]) : -1;
              });
              if (counter !== s + 1) {
                /* safety net: one nudge, then an honest seek row */
                await seekClick((prefix + 0.965 * durs[s]) / total);
                const c2 = await page.evaluate(() => {
                  const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
                  return el ? Number(el.textContent.trim().split("/")[0]) : -1;
                });
                if (c2 !== s + 1) rows.push({ concept, step: s, w, lang, check: "seek", detail: `transport landed on ${c2} instead of ${s + 1}` });
              }
              await page.waitForTimeout(450);
            }

            /* TWO settled samples 1200 ms apart — a check reds only when it
               fails in BOTH (the d18/label-crossing transient rule: a
               mid-crossfade or mid-mount frame is not a state) */
            const mA = await page.evaluate(extractInPage);
            await page.waitForTimeout(1200);
            const mB = await page.evaluate(extractInPage);
            const judge = (m) => {
              const out = [];
              /* cap: every fragment of this locale's caption must be on the page */
              for (const frag of spec.cap[lang]) {
                if (!m.page.includes(frag))
                  out.push({ concept, step: s, w, lang, check: "cap", detail: `caption fragment «${frag}» not on the page` });
              }
              /* line: the highlighted row(s) */
              const want = Array.isArray(lineSpec) ? lineSpec : [lineSpec];
              if (m.lines.length === 0) {
                out.push({ concept, step: s, w, lang, check: "line", detail: "no highlighted code line anywhere on the stage" });
              } else if (Array.isArray(lineSpec)) {
                const a = [...m.lines].sort().join(" | ");
                const b = [...want].sort().join(" | ");
                if (a !== b) out.push({ concept, step: s, w, lang, check: "line", detail: `highlighted [${m.lines.join(" ; ")}] ≠ census [${lineSpec.join(" ; ")}]` });
              } else if (!m.lines.includes(want[0])) {
                out.push({ concept, step: s, w, lang, check: "line", detail: `highlighted [${m.lines.join(" ; ")}] ≠ census «${lineSpec}»` });
              }
              /* vars: exact rows, or none when the step has no variable state */
              if (varsSpec === null) {
                if (m.tables.length > 0)
                  out.push({ concept, step: s, w, lang, check: "vars", detail: `step has no variable state but a table renders [${m.tables.map((r) => r.join("=")).join("; ")}]` });
              } else {
                if (m.tables.length === 0) {
                  out.push({ concept, step: s, w, lang, check: "vars", detail: "no variables table on the stage" });
                } else {
                  const got = JSON.stringify(m.tables);
                  const wantJson = JSON.stringify(varsSpec);
                  if (got !== wantJson) {
                    const sorted = (rr) => JSON.stringify([...rr].sort((p, q) => p[0].localeCompare(q[0])));
                    const kind = m.tables.length !== varsSpec.length ? "shape" : sorted(m.tables) === sorted(varsSpec) ? "order" : "values";
                    out.push({ concept, step: s, w, lang, check: `vars:${kind}`, detail: `table ${got} ≠ census ${wantJson}` });
                  }
                }
              }
              return out;
            };
            const ra = judge(mA), rb = judge(mB);
            /* red only what fails in BOTH samples, matched on check+detail */
            const key = (r) => `${r.check}|${r.detail}`;
            const bKeys = new Set(rb.map(key));
            for (const r of ra) if (bKeys.has(key(r))) rows.push(r);
            judgedCells++;
            judgedPerViewport.set(w, (judgedPerViewport.get(w) || new Set()).add(concept));

            const bad = rows.filter((r) => r.concept === concept && r.step === s && r.w === w && r.lang === lang);
            if (bad.length) {
              const p = join(shotsDir, `d15line-${concept}-s${s + 1}-${lang}-${w}.png`);
              await page.screenshot({ path: p }).catch(() => {});
              shotPaths.push(p);
            }
            await ctx.close();
            } catch (e) {
              /* a crashed page or dead browser context is a RED row (fail
                 closed) recorded against its cell — never a thrown abort
                 that ends the run before any concept is judged */
              rows.push({ concept, step: s, w, lang, check: "crash", detail: `page crashed: ${String(e).split("\n")[0].slice(0, 160)}` });
              if (ctx) await ctx.close().catch(() => {});
            }
          }
        }
      }
    }

    /* ranked worst-first work order */
    const perConcept = new Map();
    for (const r of rows) {
      const k = `${r.concept}`;
      perConcept.set(k, (perConcept.get(k) || 0) + 1);
    }
    const ranked = [...perConcept.entries()].sort((a, b) => b[1] - a[1]);
    console.log(`D15 code-line census: ${rows.length} red rows across ${perConcept.size} concepts (of ${CONCEPTS.length} × ${VIEWPORTS.length} × ${LOCALES.length} × ${STEPS} states)`);
    for (const [k, n] of ranked) console.log(`   ${String(n).padStart(3)}  ${k}`);
    for (const r of rows.slice(0, 80)) console.log(`   ✗ ${r.concept} s${r.step + 1} ${r.lang}@${r.w} ${r.check}: ${r.detail}`);
    if (rows.length > 80) console.log(`   … +${rows.length - 80} more`);
    console.log(`shots: ${shotsDir}`);
    /* the red catalog lands in the tmp shots dir — the birth evidence is
       copied into docs/evidence by hand ONCE (a wired run must never
       dirty the tree: gates:ci carries git diff --exit-code) */
    writeFileSync(join(shotsDir, "rows.json"), JSON.stringify(rows, null, 1));
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
}

const coverage = [...judgedPerViewport.entries()].map(([w, set]) => `${w}px: ${set.size} concepts`).join(", ");
const covered = !skipped && judgedCells === EXPECTED_CELLS;
if (!skipped) console.log(`coverage: ${judgedCells}/${EXPECTED_CELLS} cells judged (${coverage || "none"})`);
const label = `D15 code-line census: ${rows.length === 0 && covered ? `PASS — every py concept, step, viewport and locale shows its running line, its real variables, its caption (${judgedCells} cells)` : `${rows.length} RED rows, ${judgedCells}/${EXPECTED_CELLS} cells judged (birth catalog / ratchet mode)`}${skipped ? " (env-skip)" : ""}`;
console.log(label);
process.exit(skipped ? 0 : rows.length === 0 && covered ? 0 : 1);
