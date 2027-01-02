#!/usr/bin/env bash
cd "$(dirname "$0")"; rm -f renders/f_*.png
printf '%s\n' "$@" | xargs -P4 -I{} sh -c 'effectcraft-cli render-frame --project renders/project.ecproj --comp "Cashback reel" --time {} --max-side 960 --out renders/f_{}.png >/dev/null'
montage renders/f_*.png -tile 7x -geometry +6+6 renders/sheet.png 2>/dev/null || ffmpeg -v error -y -pattern_type glob -i 'renders/f_*.png' -vf "tile=7x3:padding=8" -frames:v 1 renders/sheet.png
