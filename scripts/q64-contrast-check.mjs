// P10-B1 — WCAG contrast calculator for candidate token values
const L = (hex) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const cr = (a, b) => { const [x, y] = [L(a), L(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const row = (fg, bgs) => console.log(`  ${fg}  ` + bgs.map(([n, bg]) => `${n}: ${cr(fg, bg).toFixed(2)}`).join("  "));

console.log("— PAPER ink-3 candidates (need ≥4.5 on white/bg/panel/stage/tint):");
for (const fg of ["#a8a29e", "#78716c", "#6b6560", "#6f6963"]) row(fg, [["white", "#ffffff"], ["bg", "#f7f3ec"], ["panel", "#efe8db"], ["stage", "#fcfaf5"], ["tint", "#f6e3db"]]);

console.log("— TERMINAL ink-3 candidates (need ≥4.5 on bg/panel/card/stage/tint):");
for (const fg of ["#6b6560", "#8a847d", "#918b84", "#948e87"]) row(fg, [["bg", "#141210"], ["panel", "#1e1b18"], ["card", "#26221e"], ["stage", "#0e0d0b"], ["tint", "#3a2721"]]);

console.log("— PAPER accent-deep candidates (text on tint ≥4.5; white text on it ≥4.5; as text on white ≥4.5):");
for (const fg of ["#c2543a", "#a8452e", "#aa4630", "#a34a33"]) row(fg, [["tint(bg)", "#f6e3db"], ["white(bg)", "#ffffff"], ["bg(bg)", "#f7f3ec"], ["panel(bg)", "#efe8db"]]);
console.log("  white text ON accent-deep:");
for (const fg of ["#c2543a", "#a8452e", "#8f3a26"]) console.log(`    #ffffff on ${fg}: ${cr("#ffffff", fg).toFixed(2)}`);

console.log("— PAPER cta-bg-hover candidates (white text on it):");
for (const fg of ["#8f3a26", "#943d28", "#8a3623"]) console.log(`    #ffffff on ${fg}: ${cr("#ffffff", fg).toFixed(2)}`);

console.log("— TERMINAL cta pair (dark text #1f120c on coral):");
for (const fg of ["#e08a6d", "#f6b9a3", "#f9cbb8", "#fbd4c5"]) console.log(`    #1f120c on ${fg}: ${cr("#1f120c", fg).toFixed(2)}`);

console.log("— PAPER mod-networking-text candidates (≥4.5 on white/bg/panel/stage):");
for (const fg of ["#3e7cb1", "#35699b", "#386ea1", "#336899"]) row(fg, [["white", "#ffffff"], ["bg", "#f7f3ec"], ["panel", "#efe8db"], ["stage", "#fcfaf5"]]);

console.log("— sanity: existing paper text tokens on white/bg (robotics/python/drones):");
for (const fg of ["#8c6d46", "#4f7a52", "#6d34c9"]) row(fg, [["white", "#ffffff"], ["bg", "#f7f3ec"]]);

console.log("— sanity: terminal counterparts of changed tokens:");
row("#918b84", [["ink2-check", "#a8a29e"]]);
for (const fg of ["#35699b"]) row(fg, [["t-card", "#26221e"]]);
console.log(`    paper ink-2 #57534e vs new ink-3 #6b6560 (hierarchy gap): ${cr("#57534e", "#f7f3ec").toFixed(2)} vs ${cr("#6b6560", "#f7f3ec").toFixed(2)}`);
console.log(`    term ink-2 #a8a29e vs new term ink-3 #918b84 on card: ${cr("#a8a29e", "#26221e").toFixed(2)} vs ${cr("#918b84", "#26221e").toFixed(2)}`);
