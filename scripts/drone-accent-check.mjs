/* AA contrast check for the drones module violet accent */
function lin(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}
function lum(hex) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
const paperStage = "#fcfaf5", paperPage = "#f7f3ec", paperCard = "#ffffff";
const termStage = "#0e0d0b", termCard = "#26221e", termPanel = "#1e1b18";
const candidates = {
  "paper base": ["#6d34c9", "#7038cc", "#6b2fc4", "#7440d1", "#6428bd"],
  "paper text twin": ["#6d34c9", "#6b2fc4", "#7038cc"],
  "terminal text twin": ["#b9a2fb", "#c0aefc", "#b79cf5", "#ab90f7"],
};
for (const [group, cols] of Object.entries(candidates)) {
  for (const c of cols) {
    const targets = group.includes("terminal") ? [termStage, termCard, termPanel] : [paperStage, paperPage, paperCard];
    const rs = targets.map((t) => ratio(c, t).toFixed(2));
    console.log(`${group} ${c}: stage ${rs[0]} page ${rs[1]} card ${rs[2]}`);
  }
}
/* reference: existing module accents on paper for the same measure */
console.log("--- reference (paper/stage):", "net #3e7cb1", ratio("#3e7cb1", paperStage).toFixed(2), "rb #8c6d46", ratio("#8c6d46", paperStage).toFixed(2), "py #4f7a52", ratio("#4f7a52", paperStage).toFixed(2));
console.log("--- reference terminal twins on card:", "net #8bbde0", ratio("#8bbde0", termCard).toFixed(2), "rb #d9b98f", ratio("#d9b98f", termCard).toFixed(2), "py #9cc98f", ratio("#9cc98f", termCard).toFixed(2));
/* hue separation vs net-violet token */
console.log("--- vs net-violet #6d28d9 distinct? paper twin #6d34c9 vs #6d28d9 (both module-scoped, never co-render)");
