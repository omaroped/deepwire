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

# ---------- Hero display pair (2026-12 header/hero polish) ----------
# The landing <h1> only (.font-display): Noto Kufi Arabic 700 for AR (a
# geometric Kufi with a tech feel) + Space Grotesk 700 for EN. Both come
# from variable fonts. Kufi keeps ONLY the Arabic letters, harakat,
# Arabic punctuation/digits and ASCII space/punctuation (GSUB closure keeps
# the contextual forms) — 9 KB, so it can be preloaded on the AR home
# without growing the critical path much. layout.tsx declares the same
# unicode-range so EN pages never fetch it.
KUFI="U+0020-002F,U+003A-003F,U+00A0,U+060C,U+061B,U+061F,U+0621-0655,U+0660-066D,U+0670,U+067E,U+0686,U+06A4,U+06AF,U+06CC,U+200C-200F,U+2013-2014"
mkdir -p "$OUT/noto-kufi-arabic" "$OUT/space-grotesk"
fetch "https://raw.githubusercontent.com/google/fonts/main/ofl/notokufiarabic/NotoKufiArabic%5Bwght%5D.ttf" NotoKufiArabic-var.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/notokufiarabic/OFL.txt kufi-OFL.txt
cp "$SRC/kufi-OFL.txt" "$OUT/noto-kufi-arabic/OFL.txt"
instance "$SRC/NotoKufiArabic-var.ttf" "$SRC/NotoKufiArabic-700.ttf" "wght=700"
subset "$SRC/NotoKufiArabic-700.ttf" "$KUFI" "$OUT/noto-kufi-arabic/NotoKufiArabic-Display-700.woff2"
fetch "https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/SpaceGrotesk%5Bwght%5D.ttf" SpaceGrotesk-var.ttf
fetch https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/OFL.txt spacegrotesk-OFL.txt
cp "$SRC/spacegrotesk-OFL.txt" "$OUT/space-grotesk/OFL.txt"
instance "$SRC/SpaceGrotesk-var.ttf" "$SRC/SpaceGrotesk-700.ttf" "wght=700"
subset "$SRC/SpaceGrotesk-700.ttf" "$LATIN" "$OUT/space-grotesk/SpaceGrotesk-Latin-700.woff2"

echo "=== vendored tree ==="
find "$OUT" -type f | sort | xargs du -h
