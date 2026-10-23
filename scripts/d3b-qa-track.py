#!/usr/bin/env python3
"""D3b QA: track the arm pedestal x-centroid across the 6 clock-driven frames.
Expect a monotonic glide 250→520 in stage coords (≈26%→54% of stage width)."""
from PIL import Image
import sys, glob

frames = sorted(glob.glob("/home/z/my-project/.next/tmp-d3b-frames/rb-kinematics-morph-fwd-2to3-strip-frame-*.png"))
if len(frames) != 6:
    sys.exit(f"expected 6 fwd frames, got {len(frames)}")

def centroid_x(path):
    im = Image.open(path).convert("L")
    w, h = im.size
    px = im.load()
    # pedestal lives in the bottom quarter of the stage
    ys = range(int(h * 0.72), int(h * 0.95))
    sx = n = 0
    for y in ys:
        for x in range(0, w, 2):
            if px[x, y] < 110:  # dark bronze pedestal on cream bg
                sx += x
                n += 1
    return (sx / n) if n else float("nan"), w

print("frame | ms | centroid_x | % of stage width")
vals = []
for i, f in enumerate(frames):
    cx, w = centroid_x(f)
    vals.append(cx)
    print(f"  {i+1}  | {i*100:3d} | {cx:8.1f} | {100*cx/w:5.1f}%")

mono = all(vals[i] < vals[i+1] for i in range(len(vals)-1))
span = (vals[-1] - vals[0]) / w * 100 if (w := Image.open(frames[0]).size[0]) else 0
print(f"monotonic increase: {mono}; span: {span:.1f}% of stage width")
