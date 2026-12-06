---
name: youtube-video
description: Plan and produce an animated YouTube video in this repo, from a script in inputs/ to a verified MP4. Use when the user asks to make a video, episode or explainer, turn a script or topic into animation, or asks which visual style fits a script. For a single stage, use fact-check-script, animate-scene, narration-audio or render-video.
---

# Produce a YouTube video

Work through the stages in order. Stop at each **checkpoint**: changing a script or a look is cheap early and expensive after animating.

## 1. Script
- Read `inputs/<topic>.md`. Never overwrite the user's script; put rewrites in `inputs/<topic>.corrected.md`.
- Estimate length at about 150–170 words per minute, then confirm with real narration timing.

## 2. Fact check
Use the `fact-check-script` skill for any video that states facts.
**Checkpoint:** the user approves or edits the script.

## 3. Style and beat sheet
Pick the style from the content. The default for documentaries is `red-glass-documentary`; the 2D Motion Canvas styles below are archived and kept only for older projects.

| Script is mostly about | Style | Build with |
|---|---|---|
| Science, nature, everyday stories | Illustrated: characters, places, camera moves | backgrounds and the cast (`src/scenes/characters`) |
| Systems, tech, business, code | Diagrams that change step by step, bold flat color | `ChipTile`, shapes, lines, `Wave` |
| Investigative documentary about real machines, money or infrastructure | The red-glass documentary: white 3D blocks with red/glass graphics, mixed with text, news-card and clip beats. Caption News for shorts and fact-runs, Briefing Board for comparisons against a limit (`red-glass-documentary`, references in `references/videos/red-glass/`; the base rules are in `projection-room-style`) | Three.js films in `opuscar-films/`, rendered with `scripts/opuscar_film.sh` |
| People, workplaces, opinions | Characters acting out the situation | the cast, `Bubble` |
| Heavy math | Graphs and equations | Say that Manim may suit it better; ask before adding Python (`.venv` in this folder) |

Write a beat sheet: one row per beat with narration, what is on screen, and seconds. One idea per beat. Prefer a diagram or object that persists and changes over a new slide.
**Checkpoint:** the user approves the beat sheet.

## 4. Test shot
Animate 10–20 seconds of the hardest or most important beat (`animate-scene`), render it, and show it.
**Checkpoint:** the user approves the look before you build the rest.

## 5. Narration, then animation
Time the narration first (`narration-audio`), then animate to those times with `animate-scene`. Build a long video as several scene files, one per section.

## 6. Render and verify
Use `render-video`. Then report:
- the file path, size and length
- what you checked, and that still frames do not show smoothness or voice timing
- claims in the narration that remain unverified
- anything temporary that must be replaced before publishing (voice, music)

## Rules
- Original art only. Borrow storytelling techniques, not another channel's characters, artwork or branding. Avoid company logos.
- Reuse the cast and backgrounds so the channel stays recognizable.
- Do not upload, publish, commit or push unless asked.
