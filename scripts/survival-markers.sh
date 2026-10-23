#!/usr/bin/env bash
# survival-markers.sh — container-reset survival experiment (Omar, 2026-10-23)
# Usage:
#   survival-markers.sh write   -> drop/update marker files in every candidate path
#   survival-markers.sh check   -> report which markers survived
# Marker = <path>/survival-marker-2026-10-23.txt (filename carries the date).
set -u
DATE_TAG="2026-10-23"
MARKER="survival-marker-${DATE_TAG}.txt"
CANDIDATES=(
  /home/z
  /tmp
  /mnt
  /data
  /workspace
  /dev/shm
  /home/sync
  /home/official_skills
  /home/z/my-project/upload
  /tmp/my-project
  /home/user_skills
)
case "${1:-check}" in
  write)
    for d in "${CANDIDATES[@]}"; do
      if mkdir -p "$d" 2>/dev/null && printf 'DeepWire agent survival marker\nWritten: %s (session web-2fa9e8f2, UTC)\nPath under test: %s\nIf you can read this at next session start, this path survived the reset. Report to Omar.\n' "$(date -u +%Y-%m-%dT%H:%M:%SZ)" "$d" > "$d/$MARKER" 2>/dev/null; then
        echo "WROTE  $d/$MARKER"
      else
        echo "FAILED $d (unwritable or missing)"
      fi
    done
    ;;
  check)
    for d in "${CANDIDATES[@]}"; do
      if [ -f "$d/$MARKER" ]; then
        echo "SURVIVED $d/$MARKER  ($(head -2 "$d/$MARKER" | tail -1))"
      elif [ -e "$d" ]; then
        echo "GONE     $d (dir exists, marker missing)"
      else
        echo "GONE     $d (dir itself missing)"
      fi
    done
    ;;
  *) echo "usage: $0 write|check"; exit 2 ;;
esac
