#!/bin/bash
# bash studio/build.sh <episode-folder> voice             -> records voices, prints line numbers and times
# bash studio/build.sh <episode-folder> sheet 1.0 2.5 ... -> sheet.jpg of stills at those seconds (6 per row)
# bash studio/build.sh <episode-folder> film              -> final.mp4 (about 5 min; use a 10 min timeout)
set -e; export STUDIO="$(cd "$(dirname "$0")" && pwd)"; cd "$1"
for f in world.js index.html node_modules; do ln -sfn "$STUDIO/$f" "$f"; done
case "$2" in
 voice) python3 voice.py; python3 "$STUDIO/amp.py";;
 sheet) shift 2; python3 "$STUDIO/film.py" sheet sheet.jpg "$@";;
 film) python3 audio.py; N=$(python3 -c "import json;print(int(json.load(open('t.json'))['dur']*30))"); H=$((N/2))
  python3 "$STUDIO/film.py" film 0 $H p0.mp4 & A=$!; python3 "$STUDIO/film.py" film $H $N p1.mp4; wait $A
  printf "file 'p0.mp4'\nfile 'p1.mp4'\n" > l.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i l.txt -c copy v.mp4
  ffmpeg -y -loglevel error -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest final.mp4
  ffprobe -v error -show_entries stream=codec_name,width,height -show_entries format=duration,size -of compact final.mp4;;
esac
