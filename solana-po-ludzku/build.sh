#!/bin/bash
# Uzycie: ./build.sh 02 [nr_glosu 0-9]   (bez numeru glosu: tylko render istniejacego lektora)
set -e; cd "$(dirname "$0")"
export EP="${1:?podaj odcinek, np. 02}"
[ -n "$2" ] && python3 voice.py "$2" 2>/dev/null
python3 audio.py
pids=(); for k in 0 1 2 3; do node render.js seg $k 4 & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
printf "file seg%d.mp4\n" 0 1 2 3 > segs.txt
ffmpeg -y -loglevel error -f concat -i segs.txt -i mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart "odcinek-$EP.mp4"
rm -f seg?.mp4 segs.txt; ls -lh "odcinek-$EP.mp4"
