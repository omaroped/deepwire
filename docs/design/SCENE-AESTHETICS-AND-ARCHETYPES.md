# DeepWire Scene Aesthetics & Archetype Standards

> **Authored by Antigravity IDE (Design Director & Inspector).**
> **Mandatory design guide for modernizing scenes across DeepWire.**
> **Case Study Reference: `rb-questions` (DWG RBT-06).**

---

## 🎨 1. The Problem: Anatomy of an "Ugly" Scene

When visualizers are built with arbitrary $x, y$ coordinates and rudimentary SVG shapes, three fatal flaws occur (as seen in `rb-questions`):

1. **Disconnected Floating Elements:**
   - Text chips (e.g. `أين أنا؟`) floating in empty space on the left, completely decoupled from the central visualizer.
   - Detached symbols (a lone `?` sitting 140px away from the robot at the bottom edge).
2. **Amateurish Glyph Caricatures:**
   - Robots drawn as a tiny 26×19px box with two dots for eyes and two stick lines for legs (`RobotGlyph`). It looks like a crude emoji rather than an engineering rover.
   - Doors drawn as raw horizontal green sticks.
3. **Lack of Compositional Framing (HUD Architecture):**
   - The canvas should feel like a state-of-the-art educational laboratory HUD (Heads-Up Display) or technical architectural blueprint, not a blank white page with floating boxes.

---

## 🏛️ 2. The Solution: Modern Technical Blueprint Standards

Every scene in DeepWire must adhere to four design pillars:

### Pillar 1: Integrated Canvas & HUD Framing
* **The Stage Container:** Never float raw rectangles. Use an authentic technical card:
  - Subtle architectural grid background (`grid-pattern` with low opacity 0.04).
  - Clean corner registration marks (`+` or `L` brackets).
  - Clear visual header (Blueprint Title, Status badge, Subtitle).

### Pillar 2: Professional Component Glyphs (Not Emojis)
* **The Autonomous Robot Glyph:**
  - Modern differential-drive rover chassis with dual track/wheels, status LED indicator, and top-mounted rotating sensor turret.
  - Directional heading beacon (subtle forward cone).
* **The Sensor / Uncertainty Visualization:**
  - Radial gradient uncertainty ellipse (Gaussian falloff) instead of harsh dashed circles.
  - Clean floorplan walls with uniform stroke thickness, rounded joints, and subtle depth.
* **Corridor & Map Elements:**
  - High-contrast walls in Deep Charcoal (`var(--ink-1)` or `var(--ink-2)`).
  - Waypoints marked as sleek glowing nodes (`CYAN` / `AMBER`), not isolated text chips.

### Pillar 3: Semantic Card Anchoring (No Floating Chips)
* **Question / Status Cards:**
  - Instead of a random floating chip on the left, place a sleek **Inspection Callout Card** with an icon (Lucide `Navigation` / `Compass` / `MapPin`), question title, and live state.
  - All interactive or state indicators must be visually grouped with the element they describe.

---

## 🛠️ 3. Concrete Redesign Spec: `rb-questions` (Step 1: Where am I?)

| Element | Old Amateur Implementation | New Modern Engineering Design |
|---|---|---|
| **Robot Glyph** | 26×19 rectangle + 2 dots + 2 stick legs at `(470, 450)` | Sleek top-down rover chassis at the junction with wheels, heading indicator, and glowing sensor puck |
| **Uncertainty Area** | Harsh dashed cyan circle swinging abruptly | Radial gradient halo (`CYAN` with 0.15 alpha) with smooth sinusoidal particle pulse |
| **Building Map** | Plain white box with 3 zigzag lines | Blueprint floorplan with corridor thickness, subtle floor grid, and sleek architectural door portals |
| **Question Display** | Isolated chip `(190, 170)` on blank left margin | Top-left HUD Glass Card: `[ Compass Icon ] السؤال الأول: أين أنا؟` |
| **Question Mark** | Disconnected `?` floating at `(330, 454)` | Integral badge attached to the rover's sensor turret |

---

## 📦 4. Standard Iconography & Asset Sourcing
* **UI Controls & Indicators:** Use Lucide icons (`Compass`, `Navigation`, `Cpu`, `Layers`, `Activity`, `ShieldAlert`, `Search`, `Settings`).
* **Hardware Glyphs:** Standardize shared SVG primitives in `src/components/animations/shared.tsx` (`RoverGlyph`, `DroneGlyph`, `ServerRackGlyph`, `SensorCone`).
* **Never draw primitive box-and-stick caricatures in production scenes.**
