#!/bin/zsh
# Grade a bright stock clip to the red-glass look: dark, slightly blue-black, desaturated, vignetted, 1080p 30 fps, no audio.
# usage: scripts/grade_clip.sh in.mp4 out.mp4 [target_luma=48]   (target = average brightness 0-255 after grading)
in=$1; out=$2; target=${3:-48}
y=$(ffmpeg -v error -i "$in" -vf "fps=2,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-" -an -f null - 2>/dev/null | grep -o 'YAVG=[0-9.]*' | cut -d= -f2 | awk '{s+=$1;n++} END{printf "%.1f", n?s/n:100}')
f=$(awk -v y=$y -v t=$target 'BEGIN{f=t/y; if(f>1)f=1; if(f<.25)f=.25; printf "%.3f", f}')
echo "$in: avg luma $y -> brightness factor $f"
ffmpeg -v error -y -i "$in" -an -vf "scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,fps=30,lutyuv=y='val*$f',eq=saturation=0.72:contrast=1.08,colorbalance=bs=.07:bm=.04:bh=.02,vignette=PI/5" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p "$out"
