---
name: red-glass-documentary
description: The channel's documentary format from Dec 2026 on. White 3D blocks in a dark room (projection-room look) merged with red/glass graphics, mixed with flat beats (plain text, generated news cards, framed video clips). Includes glowing red money links, floor rings and block people that walk, sit, point and vote. Use when making a new Bytesplained episode, sample or scene in this look, adding a text/news/video beat, showing money or deal flows between companies, putting people (a meeting, a presenter) on screen, or rendering an opuscar film with scripts/opuscar_film.sh.
---

# Red-glass documentary

The format: the projection-room 3D block world (see `projection-room-style` for the base rules: colour meaning, readout alternation, pins, calm camera, no hard cuts), plus the red/glass graphic language, plus **flat beats**. Not every beat needs blocks: alternate 3D with plain text, news cards and video so the picture changes every few seconds.

Watch first (silent references, 1080p):
- `references/videos/red-glass/aiCircle_mixed.mp4`: **the target format**, 40 s: text → news card → 3D money loop → framed video → 3D web → question.
- `references/videos/red-glass/aiCircle_3d.mp4`: the same story, all 3D (30 s).
- `references/videos/red-glass/blockPeopleMeeting.mp4`: block people: walk cycle, seated meeting, pointing at a projected screen, a vote with a holdout (20 s).

## The look
- Dark navy-black room, matte white rounded blocks with soft shadows. Red `#ff3b4a` is the accent: big values, kickers, stamps, links, rings. Everything else is white or grey.
- **Headlines** are bold, and their second line is red ("The AI boom's money / *runs in a circle.*"). Big numbers stay thin and red.
- **Readouts** sit on dark rounded glass cards with a faint cool glow edge.
- **Stamps** are tilted red pills on a link or above a person: INVESTS, BUYS CHIPS, NO.
- **Money and relationships** are glowing red tubes between blocks with packets travelling along them. The subject gets a glowing red ring on the floor.

## Beat types (all in `opuscar-films/_shared/redglass.js`, marker `{{RG}}`)
| Beat | Call | Notes |
|---|---|---|
| Plain text | `textBeat(t, a, b, kicker, lines, {red:[i], at:[…], px})` | centred, lines land one by one; draw `flatBg(k)` under it to hide the room |
| News card | `article(t, a, b, x, y, w, {src, date, head, hlHead, deck, hl, hlKey, link})` (in common2d) | a generated card, never a screenshot; `hlKey` must match whole words incl. punctuation; scale with `g.scale` for full-screen |
| Video | `videoCard(t, a, b, img, caption, sub, label)` | clip in a glass frame, slow push-in, label "AI-GENERATED · ILLUSTRATIVE" for AI clips |
| Headline | `headline(t, a, b, kicker, line1, line2, pos, {dim})` | over the 3D room; `dim` darkens for a question |
| Glass readout | `gcard(t, a, b, 'left'|'right'|'top', {kick, big, unit, label, note})` | alternate sides; `buildOff(READ)` moves the model to the free side |
| List card | `glist(t, a, b, pos, kicker, [[name, sub], …])` | rows with red dots |
| Stamp | `pill(text, x, y, alpha, {col})` | position with `projP([x,y,z])` |
| Name tag | `nameTag(projP(p), alpha, name, sub)` | under a block |
| End | `dipBlack(t, a, b)` | ~0.7 s dip to black |

3D pieces (model units; `root` is scaled by `S`):
- `rmk(x,y,z,w,h,d,mat,root,r)`: a rounded block.
- `redLink(a, b, lift, r, root)`: a link; drive it with `.set(grow 0..1, glow, flow, speed)`. `.mid` is its midpoint, for stamps.
- `floorRing(x, z, rad, root)`: `.set(k, pulse)`, and `.at(x, z)` to follow a walker.
- `human(root, {color, legs, hair, tie})` returns `{G, pose()}`.
  - Place and turn the figure with `G.position` and `G.rotation.y`; it faces +z.
  - `pose({walk: phase, amp, sit: 0..1, armL/armR: [forward°, side°, elbow°], head: yaw°, nod, lean})`.
  - Walk phase = distance / 120 × π. Seated arms on a table: `[22, ±6, 68]`. Hand up: `[168, -8, 6]`. Pointing sideways: `armL: [18, -82, 8]`.

## Make a new film
1. Copy a sample from `opuscar-films/_src/`:
   - `sampleAiCircleMix.js`: mixed beats, with a 3D clock that holds still under flat beats (`M = track(...)`, `cover(t)`).
   - `sampleAiCircle.js`: all 3D.
   - `sampleMeeting.js`: people.

   Name it `<name>.js`. Keep the markers `{{HEAD}} {{GEOM}} {{GUTIL}} {{C2D}} {{RG}}`.
2. Clips: list them in `opuscar-films/_src/<name>.clips`, one `<dir> <video path from repo root>` per line, e.g. `c4 references/clips/C4_powerline-flight.mp4`. The film reads frames with `clipFrame({dir, n, a: 0}, seconds)`.
3. Time it. With narration, cue on words with `T('word', n)` from `audio/<act>.words.json` (see `narration-audio`). Without narration, keep beats at 4–6 s.
4. Check stills at every beat: `scripts/opuscar_film.sh still <name> 3 7.5 12 …` writes `output/stills/<name>/`. Check that nothing overlaps or is cut off, that red is only on the accents, and that labels are present.
5. Render:
   ```
   scripts/opuscar_film.sh video <name> [out.mp4] [--audio narration.mp3] [--music references/background_music/<track>.mp3 --music-start 8]
   ```
   The output is a 1080p 30 fps MP4, checked with ffprobe at the end. The first run sets up the renderer in `.opuscar/` (lemo-opuscar at commit 439b98a, `npm ci`). It needs node, python3, ffmpeg and Chrome.

## Rules that keep it YouTube-safe
- Fact-check every on-screen figure (`fact-check-script`). Label estimates and say "as reported" with a source.
- News cards are generated summaries of real reporting with the outlet and date in the footer, never fake quotes or screenshots.
- Label AI clips on screen and tick YouTube's altered/synthetic content box when a clip looks realistic. No AI likeness of real people.
- Vary the beat order between episodes: templated, repetitive videos are what gets channels demonetised.
- Music: credit the track in the description (`references/background_music/README.md`). Track files are not in git, so don't commit them.
- Mobile legibility: keep source notes at 22 px or more and labels at 28 px or more on the 1920×1080 canvas.
