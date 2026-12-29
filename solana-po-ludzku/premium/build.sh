#!/bin/bash
# ./build.sh : dzwiek + render 60 kl./s. Najpierw (gdy zmienisz tekst.json): python3 voice.py
set -e; cd "$(dirname "$0")"; python3 audio.py
pids=(); for k in 0 1 2 3; do node render.js seg $k 4 & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
printf "file seg%d.mp4\n" 0 1 2 3 > segs.txt
ffmpeg -y -loglevel error -f concat -i segs.txt -i mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart odcinek-01-calle.mp4
rm -f seg?.mp4 segs.txt; ls -lh odcinek-01-calle.mp4
