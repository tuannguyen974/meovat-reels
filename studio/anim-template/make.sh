#!/bin/bash
# Dùng: ./make.sh <file-noi-dung.js> <ten-file-ra.mp4>   (chạy trong studio/list-template)
set -e
cd "$(dirname "$0")"
cp "$1" content.js
mkdir -p out
node song.js >/dev/null
node engine/render.js video >/dev/null 2>&1
node engine/render.js mux >/dev/null 2>&1
node engine/render.js verify 2>&1 | tail -1
cp out/anim-template.mp4 "$2"
echo "done $2"
