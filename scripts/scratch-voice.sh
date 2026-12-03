#!/bin/sh
# Temporary narration for timing, using the macOS `say` command. It is a stand-in:
# replace it with your own recording or a licensed voice before publishing.
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

say -v Samantha -r 190 -o "$tmp/1.aiff" "From space, Earth is wrapped in a thin layer of air."
say -v Samantha -r 190 -o "$tmp/2.aiff" "Down here, that air paints the whole sky blue."
say -v Samantha -r 190 -o "$tmp/3.aiff" "Its tiny molecules scatter blue light the most."

# adelay values are each line's start time in milliseconds.
ffmpeg -v error -y -i "$tmp/1.aiff" -i "$tmp/2.aiff" -i "$tmp/3.aiff" -filter_complex \
  "[0]adelay=350:all=1[a];[1]adelay=3700:all=1[b];[2]adelay=6850:all=1[c];[a][b][c]amix=inputs=3:normalize=0,apad,atrim=0:10" \
  -ar 48000 -ac 2 audio/sky-blue-dive.scratch.wav
echo "Wrote audio/sky-blue-dive.scratch.wav"
