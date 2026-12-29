#!/bin/bash
# podglad: klatki na koncu i w srodku kazdej kwestii
rm -f shots/s_*; node render.js shot 0.05 $(node -e 'console.log(JSON.parse(require("fs").readFileSync("timeline.json")).items.flatMap(i=>[(i.s+(i.e-i.s)*.5).toFixed(2),(i.e-.05).toFixed(2)]).join(" "))')
ffmpeg -y -loglevel error -pattern_type glob -i 'shots/s_*.jpg' -vf scale=300:-1,tile=8x4 -frames:v 1 shots/sheet.jpg
