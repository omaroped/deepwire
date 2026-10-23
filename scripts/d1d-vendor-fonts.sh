#!/usr/bin/env bash
# ============================================================
# D1d — vendor the four font families as local OFL woff2
# (Director order, ORDERS.md 2026-10-23 06:45).
# Sources: google/fonts GitHub (OFL). Arabic families keep the
# arabic+latin codepoints (merged, one file per weight —
# next/font/local cannot express per-file unicode-range);
# Latin families keep the latin subset. Same codepoints the
# next/font/google subsets served, so nothing else changes.
# Usage: bash scripts/d1d-vendor-fonts.sh
# ============================================================
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=/tmp/fontsrc
OUT=src/app/fonts
mkdir -p "$SRC" "$OUT"

ARAB="U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+FB50-FDFF,U+FE70-FEFF"
LATIN="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"
BOTH="$ARAB,$LATIN"

fetch() { # fetch <url> <file>
  [ -s "$SRC/$2" ] || curl -fsSL "$1" -o "$SRC/$2"
  echo "fetched $2 ($(du -h "$SRC/$2" | cut -f1))"
}

subset() { # subset <in.ttf> <unicodes> <out.woff2>
  python3 -m fontTools.subset "$1" \
    --unicodes="$2" --flavor=woff2 --layout-features='*' \
    --name-IDs='*' --glyph-names --output-file="$3"
  echo "wrote $3 ($(du -h "$3" | cut -f1))"
}

instance() { # instance <in-var.ttf> <out.ttf> <axis=loc...>
  local in=$1 out=$2
  shift 2
  fonttools varLib.instancer "$in" "$@" -o "$out" -q
  echo "instanced $out"
}

# ---------- Tajawal (headings / font-serif): arabic+latin, 400+700 ----------
mkdir -p "$OUT/tajawal"
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/tajawal/Tajawal-Regular.ttf Tajawal-Regular.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/tajawal/Tajawal-Bold.ttf Tajawal-Bold.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/tajawal/OFL.txt tajawal-OFL.txt
cp "$SRC/tajawal-OFL.txt" "$OUT/tajawal/OFL.txt"
subset "$SRC/Tajawal-Regular.ttf" "$BOTH" "$OUT/tajawal/Tajawal-ArabicLatin-400.woff2"
subset "$SRC/Tajawal-Bold.ttf"    "$BOTH" "$OUT/tajawal/Tajawal-ArabicLatin-700.woff2"

# ---------- IBM Plex Sans Arabic (body): arabic+latin, 400/500/600/700 ----------
mkdir -p "$OUT/ibm-plex-sans-arabic"
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/IBMPlexSansArabic-Regular.ttf  IBMPlexSansArabic-Regular.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/IBMPlexSansArabic-Medium.ttf   IBMPlexSansArabic-Medium.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/IBMPlexSansArabic-SemiBold.ttf IBMPlexSansArabic-SemiBold.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/IBMPlexSansArabic-Bold.ttf     IBMPlexSansArabic-Bold.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsansarabic/OFL.txt plexarabic-OFL.txt
cp "$SRC/plexarabic-OFL.txt" "$OUT/ibm-plex-sans-arabic/OFL.txt"
subset "$SRC/IBMPlexSansArabic-Regular.ttf"  "$BOTH" "$OUT/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-400.woff2"
subset "$SRC/IBMPlexSansArabic-Medium.ttf"   "$BOTH" "$OUT/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-500.woff2"
subset "$SRC/IBMPlexSansArabic-SemiBold.ttf" "$BOTH" "$OUT/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-600.woff2"
subset "$SRC/IBMPlexSansArabic-Bold.ttf"     "$BOTH" "$OUT/ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-700.woff2"

# ---------- IBM Plex Sans (EN prose): latin, 400/600/700 (from the variable font) ----------
mkdir -p "$OUT/ibm-plex-sans"
fetch "https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsans/IBMPlexSans%5Bwdth%2Cwght%5D.ttf" IBMPlexSans-var.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsans/OFL.txt plexsans-OFL.txt
cp "$SRC/plexsans-OFL.txt" "$OUT/ibm-plex-sans/OFL.txt"
for W in 400 600 700; do
  instance "$SRC/IBMPlexSans-var.ttf" "$SRC/IBMPlexSans-$W.ttf" "wght=$W" "wdth=100"
  subset "$SRC/IBMPlexSans-$W.ttf" "$LATIN" "$OUT/ibm-plex-sans/IBMPlexSans-Latin-$W.woff2"
done

# ---------- JetBrains Mono (code islands): latin, 400/700 (from the variable font) ----------
mkdir -p "$OUT/jetbrains-mono"
fetch "https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf" JetBrainsMono-var.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/OFL.txt jetbrains-OFL.txt
cp "$SRC/jetbrains-OFL.txt" "$OUT/jetbrains-mono/OFL.txt"
for W in 400 700; do
  instance "$SRC/JetBrainsMono-var.ttf" "$SRC/JetBrainsMono-$W.ttf" "wght=$W"
  subset "$SRC/JetBrainsMono-$W.ttf" "$LATIN" "$OUT/jetbrains-mono/JetBrainsMono-Latin-$W.woff2"
done

echo "=== vendored tree ==="
find "$OUT" -type f | sort | xargs du -h
