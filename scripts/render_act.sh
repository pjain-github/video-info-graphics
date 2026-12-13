#!/usr/bin/env bash
# Render a Builder.ai act film and mux its narration:  scripts/render_act.sh N [workers]
#   needs opuscar-films/_src/builderActN.js (+ .clips), opuscar-films/builderActN/words.json, output/audio/builder-ai/actN.mp3
# -> output/films/builderActN.mp4 (video length = the film's DUR; narration padded with silence to match)
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd); N=$1; W=${2:-1}; cd "$ROOT"
python3 scripts/act_words.py "$N" --out "opuscar-films/builderAct$N/words.json" 2>/dev/null
for f in microsoft.png builder-ai.jpg amazon.png viola-credit.png; do cp -n "inputs/builder-ai-assets/logos/$f" "opuscar-films/builderAct$N/" 2>/dev/null || true; done
mkdir -p output/films; S="output/films/builderAct$N.silent.mp4"
WORKERS=$W scripts/opuscar_film.sh video "builderAct$N" "$S" > "/tmp/ba$N.log" 2>&1 || { tail -3 "/tmp/ba$N.log"; echo "RENDER FAILED"; exit 1; }
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$S")
ffmpeg -nostdin -v error -y -i "$S" -i "output/audio/builder-ai/act$N.mp3" -filter_complex "[1:a]loudnorm=I=-16:TP=-1.5,apad=whole_dur=$D[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t "$D" "output/films/builderAct$N.mp4"
rm -f "$S"; ffprobe -v error -show_entries stream=codec_type,width,height,duration -of compact "output/films/builderAct$N.mp4"; echo "DONE act $N"
