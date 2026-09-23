/* tiny assert shared by ci tests: count failures, print inline verdicts */
let count = 0;
export function strictEq(name, actual, expected) {
  const ok = Object.is(actual, expected);
  console.log(`${ok ? "✓" : "✗"} ${name}${ok ? "" : ` — got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)}`}`);
  if (!ok) count++;
  return ok;
}
export function ok(name, cond) {
  return strictEq(name, Boolean(cond), true);
}
export function failures() {
  return count;
}
