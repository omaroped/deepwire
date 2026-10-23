#!/usr/bin/env python3
"""D3b QA (revised per the Director's 21:45 review): track the arm BASE across
the six +0…+500 ms tiles of BOTH accepted strips by the widest dark run in the
bottom band — the pedestal's 124-unit ground line, whose centre IS base.x (the
first FK joint). The earlier dark-pixel centroid swept in the leg links and read
low (45 % at +500 ms); the pedestal run lands on 520/960 ≈ 54 %.

Reads the evidence strips directly (repo-relative, no /home/z hard-coding):
  docs/evidence/D/D3b/rb-kinematics-morph-fwd-2to3-strip.png  (2→3, must rise)
  docs/evidence/D/D3b/rb-kinematics-morph-back-3to2-strip.png (3→2, must fall)
Tiles are located by their #ddd borders; every tile is 1078 px of stage.
An optional argv[1] overrides the evidence dir."""
from PIL import Image
from pathlib import Path
import sys

REPO = Path(__file__).resolve().parents[1]
EV = Path(sys.argv[1]) if len(sys.argv) > 1 else REPO / "docs/evidence/D/D3b"
TILE_W = 1078

def lum_rows(im):
    return im.convert("L").load()

def find_tile_rows(im):
    """(top_y, bottom_y) of each tile row, from the #ddd border lines."""
    w, h = im.size
    px = im.convert("L").load()
    cand = []
    for y in range(h):
        run = best = 0
        for x in range(w):
            if 195 <= px[x, y] <= 235:
                run += 1
                best = max(best, run)
            else:
                run = 0
        if best > TILE_W * 0.9:  # a full tile-width border segment (gaps break runs)
            cand.append(y)
    rows = []
    i = 0
    while i < len(cand) - 1:
        if 600 <= cand[i + 1] - cand[i] <= 615:  # a tile's top and bottom border
            rows.append((cand[i], cand[i + 1]))
            i += 2
        else:
            i += 1
    return rows

def border_cols(im, y0, y1):
    """x of the vertical #ddd borders spanning a tile row band."""
    px = lum_rows(im)
    h = y1 - y0
    cols = []
    for x in range(im.size[0]):
        cnt = sum(1 for y in range(y0, y1) if 210 <= px[x, y] <= 232)
        if cnt > h * 0.85:
            cols.append(x)
    out = []
    for x in cols:
        if not out or x - out[-1] > 3:  # dedupe antialiasing only — tile gaps are 4 px
            out.append(x)
    return out

def tile_boxes(im, rows):
    """(x0, y0, x1, y1) of each tile content box (inside its 1 px border).
    Fractional tile widths can blur the two inner borders into their gaps
    (4 detected instead of 6) — the middle tile is then interpolated; the
    ±2 px uncertainty is ~0.2 % of a 1078 px tile, far below the reading."""
    boxes = []
    for ty, by in rows:
        cols = border_cols(im, ty + 10, by - 10)
        if len(cols) == 6:
            edges = [(cols[2 * c] + 2, cols[2 * c + 1] - 1) for c in range(3)]
        elif len(cols) == 4:
            edges = [(cols[0] + 2, cols[1] - 1), (cols[1] + 5, cols[2] - 1), (cols[2] + 2, cols[3] - 1)]
        else:
            sys.exit(f"expected 4 or 6 vertical borders in row at y={ty}, got {cols}")
        for x0, x1 in edges:
            boxes.append((x0, ty + 2, x1, by - 1))
    return boxes

def pedestal_pct(im, box):
    """centre of the widest dark run in the tile's bottom band, as % of tile width."""
    px = lum_rows(im)
    x0, y0, x1, y1 = box
    band0 = y0 + int((y1 - y0) * 0.76)
    band1 = y0 + int((y1 - y0) * 0.92)
    best = None
    for y in range(band0, band1):
        run = 0
        for x in range(x0, x1 + 1):
            dark = x < x1 and px[x, y] < 110
            if dark:
                run += 1
            elif run:
                if best is None or run > best[0]:
                    best = (run, x - run / 2)
                run = 0
    if best is None:
        sys.exit(f"no pedestal run found in tile {box}")
    return 100.0 * (best[1] - x0) / (x1 - x0 - 1)

def track(strip_name, want):
    strip = EV / strip_name
    if not strip.exists():
        sys.exit(f"missing {strip}")
    im = Image.open(strip)
    rows = find_tile_rows(im)
    if len(rows) != 2:
        sys.exit(f"{strip_name}: expected 2 tile rows, found {rows}")
    boxes = tile_boxes(im, rows)
    vals = [pedestal_pct(im, b) for b in boxes]
    seq = " → ".join(f"{v:.0f}" for v in vals)
    mono = all(a < b for a, b in zip(vals, vals[1:])) if want > 0 else all(a > b for a, b in zip(vals, vals[1:]))
    print(f"{strip_name}: {seq} % of stage width  (monotonic {'rise' if want > 0 else 'fall'}: {mono})")
    if not mono:
        sys.exit(f"{strip_name}: NOT monotonic")
    return vals

fwd = track("rb-kinematics-morph-fwd-2to3-strip.png", +1)
back = track("rb-kinematics-morph-back-3to2-strip.png", -1)
print(f"endpoints: fwd {fwd[0]:.0f}→{fwd[-1]:.0f} %, back {back[0]:.0f}→{back[-1]:.0f} %")
