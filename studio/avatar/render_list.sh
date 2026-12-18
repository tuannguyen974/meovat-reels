#!/bin/bash
# render SadTalker videos for a list of 16k wavs using a given source image; skip finished
img=$1; shift
cd /home/user/work/SadTalker
for c in "$@"; do
  name=$(basename "$c" -16k.wav); dir=$(dirname "$c")
  [ -f "$dir/$name-raw.mp4" ] && continue
  rm -rf "$dir/out_$name"
  ../venv/bin/python inference.py --driven_audio "$c" --source_image "$img" --result_dir "$dir/out_$name" --still --preprocess full --size 256 --cpu > "$dir/$name.log" 2>&1 || continue
  mv "$(ls "$dir/out_$name"/*.mp4 | head -1)" "$dir/$name-raw.mp4"
done
