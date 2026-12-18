#!/bin/bash
# render each audio chunk with SadTalker, skipping finished ones
cd /home/user/work/SadTalker
for c in "$@"; do
  name=$(basename "$c" .wav); dir=$(dirname "$c")
  [ -f "$dir/$name.mp4" ] && continue
  rm -rf "$dir/out_$name"
  ../venv/bin/python inference.py --driven_audio "$c" --source_image ../face.jpg --result_dir "$dir/out_$name" --still --preprocess full --size 256 --cpu > "$dir/$name.log" 2>&1 || exit 1
  mv "$(ls "$dir/out_$name"/*.mp4 | head -1)" "$dir/$name.mp4"
done
