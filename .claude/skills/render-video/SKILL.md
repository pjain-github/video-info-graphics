---
name: render-video
description: Export a video in this repo to MP4 in 1080p or 4K and check the result. Use when asked to render, export, preview the output, or verify that an animation looks right.
---

# Render and verify

## Render
```bash
npm run render -- <project>        # output/<project>.mp4, 1920x1080
npm run render -- <project> --4k   # output/<project>-4k.mp4, 3840x2160
```
The frame rate comes from the project's `.meta` (60 FPS in the included videos). It needs Google Chrome (set `CHROME_PATH` if it is elsewhere) and uses port 9123 (`RENDER_PORT`). It replaces an earlier export only when the new one completes. Long videos may need `RENDER_TIMEOUT_MINUTES` (default 20); run them in the background. 4K takes several times longer than 1080p.

If a render is unusually slow or fails on a Mac, check whether it slept: `pmset -g log | grep -E ' (Sleep|Wake|DarkWake) ' | tail`. The script blocks idle sleep, but cannot wake a sleeping Mac. Keep it awake, preferably plugged in.

## Check
1. Compare the reported size and length with what you intended.
2. Make a frame sheet, then **open the image and look at it**:
   ```bash
   npm run sheet -- output/<project>.mp4 --count 12
   npm run sheet -- output/<project>.mp4 --times 3.5,8,12.5
   ```
3. Look for missing items, overflowing or overlapping text, things cut off at the edges, labels that don't match the picture, and wrong colors for what the narration says.
4. A frame caught mid-transition can look wrong. Sample the middle of that beat before changing code.
5. If you change anything, render again and recheck.

Report what you checked. Still frames don't show motion quality or audio sync, so ask the user to watch the video with sound.

## Keep a copy
Exports in `output/` are replaced by later renders and ignored by Git. Copy or move a video to `references/videos/` only when the user asks to keep it as a reference.
