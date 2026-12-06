---
name: projection-room-style
description: The channel's current documentary look: a dark room with white 3D blocks and models lit by projected light, readouts that alternate left, right and top, red highlighted values, pins on the model, generated news cards, a calm camera, and a dip to black between acts. Use when building or editing any Bytesplained act in this style (the transformer video), planning a new episode's visuals, or checking a frame for overlaps and off-screen elements.
---

# Projection-room style (current channel look)

This is the look of "The $650B AI Boom Is Waiting on a Transformer" (Acts 1–7). Watch the reference first: `references/videos/red-glass/projectionRoomStyle.mp4`. It runs 54 s through nine beats: capex towers, the power line, the 160+ week wait, the steel crystals, the supply pipe, the order book, the loop, imports and the US factory map. It was rebuilt in the red-glass theme from `opuscar-films/_src/sampleProjectionRoom.js`: red text and colourful animation.

> **For new videos, use `red-glass-documentary`.** Its theme tokens override the colours on this page: red `#ff3b4a` is for text (values, keywords, stamps), and the animation uses amber, cyan, violet and orange by meaning. The theme also fixes one font family and the glass cards. The full-strength amber, cyan, violet and coral accents below belong to the transformer video (Acts 1–7) only. The camera, readout, pin and layout rules on this page still apply.

## What it looks like
- A dark room (`#05060a`-ish), white or light-grey 3D blocks, models and a floor slab. Data appears as projected light on the model, not as flat charts.
- No glow background, no subtitles, no film grain. Keep it 3D: avoid flat 2D logo animations.
- (Acts 1–7 only) Colour carries meaning. Amber = electricity, money, demand. Cyan = delivered, working. Violet = steel, ghost, field. Coral = delay, shortage, risk. White or grey = the model itself. New videos keep these meanings in the animation (`AMBER2`, `CYAN2`, `VIOLET2`, `ORANGE2` for coral) and use red for text.
- **Highlighted values (the big numbers) are red** (`#ff3b4a`, the theme's one red) and everything else is white. Use the big red value for one number per readout, never for body text.

## Text rules
- **Readouts alternate** left / right / top-centre / centre. Never the same side twice in a row; the 3D model moves to the free side (`buildOff` with `LAY`).
- A readout is: a small mono label (index + name), the red big value with a unit, a one-line explanation, and a small note (source or "Illustrative").
- **Pins** label a part of the model: a leader line, a dot on the part, a text box. Pins are drawn only when their anchor is on screen and are clamped to a safe area (70 px side margins, 150 px top, 110 px bottom). Two pins never share a spot: give them different sides (`left`), lengths or offsets.
- Sources are shown as **generated news cards** (`newsCard` in `redglass.js`) held 4–5 s, never as animated screenshots, and never overlapping text or pins. Logos and credited photos are fine.
- Real footage is short, muted and credited. AI-generated clips are labelled "AI-GENERATED · ILLUSTRATIVE". No AI likeness of real people (use a photo only).
- Question cards ("How big is that?") are full-screen, dimmed, short.

## Camera
- It **holds** with a slow drift. It moves fast only when the subject changes. No hard cuts: between acts the picture dips to black over about 0.8 s with a short pause, and the music changes on that dip.
- **Fit the whole subject.** Bars, rows and loops must be fully on screen while their readout is up. If a readout is on one side the model sits on the other, so check the model's far end: increase camera distance rather than letting it run off screen.

## How to build it (this repo)
- Each act is one Three.js film in `opuscar-films/actN-projection/`. Acts 3–7 are generated from `opuscar-films/_src/actN.js` by `opuscar-films/_shared/build.py N`, which pastes in the shared head, geometry, text system (`common2d.js`) and the transformer model. Acts 1–2 are single hand-written files.
- Time everything to the narration: `T('word', n)` looks up word starts in `audio/actN.words.json` (mind the occurrence index `n`). When narration changes length, do not rebuild: retime with `scripts/make_george_film.py` (Acts 1–7 only; that script and the act films are archived locally and git-ignored) (see `docs/reference/NARRATION.md`).
- Render with the Opuscar `video.mjs` at 30 fps (1080p), then mux the narration; check **stills first** (`still.mjs`, always 1920×1080) at every cue. See `docs/reference/NARRATION.md` for narration and `references/background_music/README.md` plus `scripts/music_tools.py` for music.

## Red-glass layer and flat beats
New episodes use the merged format: these projection-room blocks plus red/glass graphics and flat text / news / video beats. See the `red-glass-documentary` skill.

## Checklist before rendering
1. Alternation: no two neighbouring readouts on the same side.
2. Nothing overlaps: text vs pins vs model vs graph; pins vs pins.
3. Nothing is cut off: model ends, bars, loops, the bottom row of blocks, long labels.
4. Big values are red; everything else is white; colours follow the meaning above.
5. Claims on screen match the fact-checked script (`fact-check-script`); estimates are labelled as such.
6. Clips are labelled and short; no placeholders (no "next video" thumbnails in a first episode).
