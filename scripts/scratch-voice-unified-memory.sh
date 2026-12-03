#!/bin/sh
# Temporary narration for timing, using the macOS `say` command. It is a stand-in:
# replace it with your own recording or a licensed voice before publishing.
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

say -v Samantha -r 190 -o "$tmp/1.aiff" "In many laptops with a separate graphics card, the processor and graphics chip each have their own memory."
say -v Samantha -r 190 -o "$tmp/2.aiff" "If an AI model is too big for graphics memory, it gets split, and every new word has to cross between them."
say -v Samantha -r 190 -o "$tmp/3.aiff" "Apple Silicon takes a different path. The CPU, GPU, and Neural Engine share one pool of memory."

# adelay values are each line's start time in milliseconds.
ffmpeg -v error -y -i "$tmp/1.aiff" -i "$tmp/2.aiff" -i "$tmp/3.aiff" -filter_complex \
  "[0]adelay=400:all=1[a];[1]adelay=6200:all=1[b];[2]adelay=12600:all=1[c];[a][b][c]amix=inputs=3:normalize=0,apad,atrim=0:19.5" \
  -ar 48000 -ac 2 audio/unified-memory.scratch.wav
echo "Wrote audio/unified-memory.scratch.wav"
