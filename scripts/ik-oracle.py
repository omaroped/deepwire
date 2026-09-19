#!/usr/bin/env python3
# ============================================================
# M80 — IK oracle: exact 3R planar inverse kinematics (numpy)
#
# The browser scene solves IK in TypeScript for real-time
# dragging; this oracle computes the SAME analytic solution
# with numpy OUTSIDE the browser and emits golden fixtures.
# A test then proves the TS solver matches the oracle
# bit-for-bit (<= 1e-9) on every case — the mathematical
# guarantee behind the NO FALSE GEOMETRY law.
#
# Model: base pivot at origin, links L1 -> L2 -> L3 (wrist),
# end-effector at the tip of L3 with world angle phi.
#   W  = (x - L3*cos(phi), y - L3*sin(phi))     # wrist point
#   c2 = (|W|^2 - L1^2 - L2^2) / (2*L1*L2)     # law of cosines
#   th2 = +- acos(c2)                            # elbow up/down
#   th1 = atan2(Wy, Wx) - atan2(L2*sin(th2), L1 + L2*cos(th2))
#   th3 = phi - th1 - th2                        # wrist aligns EE
# FK(th1, th2, th3) must reproduce (x, y) exactly.
#
# Usage: python3 scripts/ik-oracle.py  (writes oracle.json)
# ============================================================

import json
import math
import os

import numpy as np

DIMS = {"l1": 110.0, "l2": 85.0, "l3": 40.0}
L1, L2, L3 = DIMS["l1"], DIMS["l2"], DIMS["l3"]
R_MAX = L1 + L2 + L3            # 235 — absolute reach (wrist radial)
WRIST_MAX = L1 + L2             # 195 — wrist-point reach
WRIST_MIN = abs(L1 - L2)        # 25


def fk(theta: np.ndarray) -> np.ndarray:
    """Forward kinematics: joint angles (rad) -> end-effector [x, y]."""
    th1, th2, th3 = theta
    x1 = L1 * np.cos(th1)
    y1 = L1 * np.sin(th1)
    x2 = x1 + L2 * np.cos(th1 + th2)
    y2 = y1 + L2 * np.sin(th1 + th2)
    x3 = x2 + L3 * np.cos(th1 + th2 + th3)
    y3 = y2 + L3 * np.sin(th1 + th2 + th3)
    return np.array([x3, y3])


def solve_ik(x: float, y: float, phi: float, elbow_up: bool):
    """Analytic 3R IK. Returns (angles, fk_xy, err, reachable).

    c2 is clamped to [-1, 1] by a 1e-12 guard: at the exact reach
    boundary floating point can yield 1+2e-16 and acos would NaN —
    the same guard exists in the TypeScript solver (law: clamp, never NaN).
    """
    wx = x - L3 * math.cos(phi)
    wy = y - L3 * math.sin(phi)
    r2 = wx * wx + wy * wy
    c2 = (r2 - L1 * L1 - L2 * L2) / (2.0 * L1 * L2)
    if c2 < -1.0 - 1e-12 or c2 > 1.0 + 1e-12:
        return None, None, None, False
    c2 = min(1.0, max(-1.0, c2))
    th2 = math.acos(c2) if elbow_up else -math.acos(c2)
    th1 = math.atan2(wy, wx) - math.atan2(L2 * math.sin(th2), L1 + L2 * math.cos(th2))
    th3 = phi - th1 - th2
    theta = np.array([th1, th2, th3])
    p = fk(theta)
    err = float(np.linalg.norm(p - np.array([x, y])))
    return theta, p, err, True


def radial_phi(x: float, y: float) -> float:
    """Default EE orientation: point radially away from the base."""
    return math.atan2(y, x)


def main():
    cases = []

    # --- target grid: diverse directions, radii, elbow modes, wrist angles ---
    targets = [
        (200.0, 90.0),    # comfortable mid-reach, quadrant I
        (90.0, 160.0),    # steep up
        (230.0, -40.0),   # low right
        (160.0, -120.0),  # below base level
        (-120.0, 110.0),  # behind the base (quadrant II)
        (0.0, 185.0),     # straight up, near wrist max
        (230.0, 0.0),     # near absolute max reach
        (55.0, 18.0),     # close to the base, near wrist min
        (400.0, 60.0),    # OUT of reach (r > 235)
        (16.0, 8.0),      # OUT of reach (inside the wrist-min hole)
    ]
    wrist_phis = ["radial", 0.0, math.pi / 2, -0.6]

    for (tx, ty) in targets:
        for elbow_up in (True, False):
            for phi_spec in wrist_phis:
                phi = radial_phi(tx, ty) if phi_spec == "radial" else float(phi_spec)
                theta, p, err, ok = solve_ik(tx, ty, phi, elbow_up)
                case = {
                    "x": tx,
                    "y": ty,
                    "phi": phi,
                    "elbow": "up" if elbow_up else "down",
                    "reachable": ok,
                }
                if ok:
                    case["angles"] = [float(theta[0]), float(theta[1]), float(theta[2])]
                    case["fk"] = [float(p[0]), float(p[1])]
                    case["fkError"] = err
                    assert err < 1e-9, f"FK mismatch: err={err}"
                cases.append(case)

    # boundary stress: exactly at wrist-max ring along several angles
    for ang_deg in (0, 30, 75, 110, 160, 210, 300):
        a = math.radians(ang_deg)
        wx, wy = WRIST_MAX * math.cos(a), WRIST_MAX * math.sin(a)
        x, y = wx + L3 * math.cos(a), wy + L3 * math.sin(a)  # radial phi
        for elbow in ("up", "down"):
            theta, p, err, ok = solve_ik(x, y, radial_phi(x, y), elbow == "up")
            assert ok and err < 1e-9
            cases.append({
                "x": x, "y": y, "phi": radial_phi(x, y), "elbow": elbow,
                "reachable": True,
                "angles": [float(theta[0]), float(theta[1]), float(theta[2])],
                "fk": [float(p[0]), float(p[1])],
                "fkError": err,
            })

    out = {
        "dims": DIMS,
        "wristMin": WRIST_MIN,
        "wristMax": WRIST_MAX,
        "reachMax": R_MAX,
        "generated": "scripts/ik-oracle.py (numpy)",
        "caseCount": len(cases),
        "cases": cases,
    }

    dest = os.path.join(os.path.dirname(__file__), "..", "src", "lib", "playground", "robotics", "oracle.json")
    dest = os.path.normpath(dest)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=1, sort_keys=True)

    reachable = sum(1 for c in cases if c["reachable"])
    print(f"oracle: {len(cases)} cases ({reachable} reachable, {len(cases) - reachable} unreachable)")
    print(f"max FK error: {max(c['fkError'] for c in cases if c['reachable']):.3e}")
    print(f"written: {dest}")


if __name__ == "__main__":
    main()
