#!/usr/bin/env bash
# Build and render a Three.js film from opuscar-films/_src/<name>.js with the Opuscar renderer (Node + headless Chrome).
#
#   scripts/opuscar_film.sh still <name> <t1> [t2 ...]            stills (1920x1080 JPG) -> output/stills/<name>/
#   scripts/opuscar_film.sh video <name> [out.mp4] [--music <mp3> --music-start <sec>] [--audio <narration.mp3>]
#                                                                  1080p 30 fps MP4 (default output/<name>.mp4)
#
# First run sets up the renderer in .opuscar/ (git-ignored): clones lemo-opuscar at a pinned commit and runs npm ci.
# Needs: git, node 18+, npm, python3, ffmpeg, Google Chrome (or PLAYWRIGHT_CHROME pointing at a Chrome binary).
# Clips: an optional _src/<name>.clips file lists "<dir> <video path from repo root>" per line; each video is cut into
# <dir>/fNNN.jpg frames (30 fps) inside the built film folder, which the film reads with clipFrame().
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
OPUS=${OPUSCAR_DIR:-$ROOT/.opuscar}
PIN=439b98a
export PLAYWRIGHT_CHROME=${PLAYWRIGHT_CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
[ $# -ge 2 ] || { sed -n 2,12p "$0"; exit 2; }
mode=$1; name=$2; shift 2

if [ ! -d "$OPUS/node_modules" ]; then
  echo "setting up the Opuscar renderer in $OPUS (one time)"
  [ -d "$OPUS/.git" ] || git clone -q https://github.com/lemomo-ai/lemo-opuscar.git "$OPUS"
  git -C "$OPUS" checkout -q "$PIN"
  (cd "$OPUS" && npm ci --ignore-scripts --silent)
fi

python3 "$ROOT/opuscar-films/_shared/build.py" "$name"
film="$ROOT/opuscar-films/$name"
clips="$ROOT/opuscar-films/_src/$name.clips"
if [ -f "$clips" ]; then
  while read -r d v; do
    case "$d" in ''|\#*) continue ;; esac
    if [ ! -f "$film/$d/f001.jpg" ]; then mkdir -p "$film/$d"; ffmpeg -nostdin -v error -y -i "$ROOT/$v" -vf fps=30,scale=1920:1080 -q:v 3 "$film/$d/f%03d.jpg"; echo "clip frames: $d <- $v"; fi
  done < "$clips"
fi
mkdir -p "$OPUS/films"; rm -rf "$OPUS/films/$name"; cp -r "$film" "$OPUS/films/$name"

if [ "$mode" = still ]; then
  out="$ROOT/output/stills/$name"; mkdir -p "$out"
  (cd "$OPUS" && node core/render/still.mjs "films/$name" "$@" --out "$out")
  echo "stills in $out"; exit 0
fi

out="$ROOT/output/$name.mp4"; music=""; mstart=0; voice=""
if [ $# -gt 0 ] && [[ "$1" != --* ]]; then out=$(python3 -c 'import os,sys; print(os.path.abspath(sys.argv[1]))' "$1"); shift; fi
while [ $# -gt 0 ]; do case "$1" in
  --music) music=$(cd "$(dirname "$2")" && pwd)/$(basename "$2"); shift 2 ;;
  --music-start) mstart=$2; shift 2 ;;
  --audio) voice=$(cd "$(dirname "$2")" && pwd)/$(basename "$2"); shift 2 ;;
  *) echo "unknown option $1"; exit 2 ;; esac; done
mkdir -p "$(dirname "$out")"; silent="${out%.mp4}.silent.mp4"
keep=""; command -v caffeinate >/dev/null && keep="caffeinate -i"          # macOS: keep the Mac awake during long renders
(cd "$OPUS" && $keep node core/render/video.mjs "films/$name" --fps 30 --workers ${WORKERS:-3} --out "$silent")
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$silent")
fo=$(python3 -c "print(max(0, $dur - 2))")
if [ -n "$voice" ] && [ -n "$music" ]; then          # narration on top, music ducked under it
  ffmpeg -v error -y -i "$silent" -i "$voice" -ss "$mstart" -t "$dur" -i "$music" -filter_complex \
    "[2:a]volume=0.18,afade=t=in:d=1.2,afade=t=out:st=$fo:d=2[m];[1:a][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k "$out"
elif [ -n "$voice" ]; then
  ffmpeg -v error -y -i "$silent" -i "$voice" -filter_complex "[1:a]loudnorm=I=-16:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$out"
elif [ -n "$music" ]; then
  ffmpeg -v error -y -i "$silent" -ss "$mstart" -t "$dur" -i "$music" -filter_complex \
    "[1:a]afade=t=in:d=1.2,afade=t=out:st=$fo:d=2,loudnorm=I=-18:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$out"
else
  cp "$silent" "$out"
fi
rm -f "$silent"
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration -of compact "$out"
echo "rendered $out"
