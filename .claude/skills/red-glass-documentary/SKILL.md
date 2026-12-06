---
name: red-glass-documentary
description: The channel's documentary format from Dec 2026 on. White 3D blocks in a dark room (projection-room look) merged with red/glass graphics, mixed with flat beats (plain text, generated news cards, framed video clips). Includes glowing red money links, floor rings and block people that walk, sit, point and vote, plus two red variants of Opuscar formats - Caption News (captions-first, hard cuts, red keyword blocks) and Briefing Board (one dark slate wall, ink, stamps, judgement frames). Use when making a caption-news cut or short, an engineering briefing or deadline comparison, or when making a new Bytesplained episode, sample or scene in this look, adding a text/news/video beat, showing money or deal flows between companies, putting people (a meeting, a presenter) on screen, or rendering an opuscar film with scripts/opuscar_film.sh.
---

# Red-glass documentary

The format: the projection-room 3D block world (see `projection-room-style` for the base rules: colour meaning, readout alternation, pins, calm camera, no hard cuts), plus the red/glass graphic language, plus **flat beats**. Not every beat needs blocks: alternate 3D with plain text, news cards and video so the picture changes every few seconds.

Watch first (silent references, 1080p):
- `references/videos/red-glass/aiCircle_mixed.mp4`: **the target format**, 40 s: text → news card → 3D money loop → framed video → 3D web → question.
- `references/videos/red-glass/aiCircle_3d.mp4`: the same story, all 3D (30 s).
- `references/videos/red-glass/projectionRoomStyle.mp4`: the projection-room look in this theme (54 s, nine beats, source `_src/sampleProjectionRoom.js`). It is the best example of the colour rule (red text, colourful animation) and of showing the mechanism (the steel beat).
- `references/videos/red-glass/blockPeopleMeeting.mp4`: block people: walk cycle, seated meeting, pointing at a projected screen, a vote with a holdout (20 s).

## Theme tokens (one system for every format)
Defined once at the top of `redglass.js` and used by every kit. Never add a second red, a second font or a different card style in a kit or a film.
- **Red is for text.** `RED2` `#ff3b4a` is used for big values, headline keywords, kickers, stamps and the highlighter. It is the emphasis on what you read.
- **The animation is colourful.** 3D models, links, rings, particles and glows use the colours below by meaning, two or three per scene. All-red animation looks flat. Red in 3D only by rare exception. The default 3D glow (`RED_D`, used by `redLink` / `redPath` / `floorRing` / `rackRows`) is amber; pass a colour (last argument, or `{col}`) to choose. It covers big values, keywords, kickers, stamps, links, rings, glows (`RED_D` = the same red) and highlighter bands (`rgba(255,59,74,.38)`). Everything else is white `#f4f5f6`, grey (`MUTED`, or `INK_B` on the board) or the white blocks.
- **Colours by meaning (animation):**
  - `AMBER2` `#e9a23b`: electricity, money flowing, demand.
  - `ORANGE2` `#ff8a3d`: delay, shortage, heat, risk.
  - `CYAN2` `#3fb8c9`: working, delivered, efficient, domestic.
  - `VIOLET2` `#8f83f0`: materials, fields, ghosts, speculative.

  Use them at full strength on links, flows, rings, models and pin dots. Red stays in the text layer.
- **Type:** one family, Helvetica Neue (`FN`), in fixed roles:
  - `BOLD` (800): headlines, captions, verdicts, tags.
  - `SEMI` (600): tracked kickers.
  - `F.thin`: big values.
  - `F.light` / `F.med`: labels and body.
  - `F.mono`: notes, sources, credits.

  No serif, no marker or handwriting, no 900 black.
- **Cards:** every text block is `glass()`: a dark rounded panel with a faint cool edge, a short red dash and a red kicker (`gcard`, `glist`, `newsCard`, `docPage`, `boardTag`, `boardCard`). Stamps are always the red `pill`.

## Quality bar (what makes the reference enjoyable, and ours professional)
- **Something moves every 1–2 s:** a card lands, a number rolls, a line draws, a stamp hits. Nothing sits still unless it's a deliberate hold, and the camera never jumps.
- **Show the mechanism, not just the objects.** A viewer with the sound off must understand what the model is doing. Make the cause visible as motion: flow, heat, things blocked, things lining up. Label both sides as cause → effect, e.g. "crystals point every way → energy lost as heat". Two coloured slabs with tiny parts explain nothing. (Example: the steel beat in `sampleProjectionRoom.js`.)
- **One idea per screen,** said in at most about eight words on screen. A number always arrives with its source.
- **Change the picture often:** switch between 3D, text, card and clip every few seconds, and change the format at each act.
- **Pay off every setup:** a question gets its answer, and each act ends on a verdict line (red keyword).
- **Rhythm:** cut and land on the music's beat; leave a short silence before the key line.
- **Finish:** no overlaps, nothing cut off, text at least 22 px, labels on AI clips, every figure fact-checked.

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
| News card | `newsCard(t, a, b, x, y, w, {src, date, head, hlHead, deck, body, hlBody, link})` | red-glass card, a generated summary and never a screenshot; the highlight phrases must match whole words incl. punctuation. (`article()` in common2d is the old serif card for Acts 1–7 only) |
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

## Two more formats in the same theme (grammar borrowed from Opuscar styles, rebuilt in red)
Both use our blocks, our red, our fonts and our glass cards: they change the structure, never the look. Pick one per episode or per act, and don't mix them inside one beat.

**Caption News** (`_shared/capnews.js`, marker `{{CN}}`; sample `_src/sampleCaptionNews.js`; reference `references/videos/red-glass/captionNews.mp4`). News that reads with the sound off. Use it for shorts, cold opens and fast fact-runs.
- **Captions lead.** `capLine(t, a, b, [{s, at, key, roll}], sub)` slams one line in chunks, bottom-left, with the keyword on a red block and a smaller context line under it.
- **Furniture:**
  - `capBug` is the channel bug.
  - `sourceTag` appears whenever a number is on screen.
  - `creditChip` labels clips.
  - `lowerThird` is for a place or date only, never the main sentence.
  - `capGrads` draws the gradients that keep type readable.
- **Hard cuts between 3D sets** (`SH` shot table, each cut on a multiple of 0.5 s). Captions cross cuts and change at most every ~2.5 s.
- **Formats.** Spend each once, each on a new fact:
  - hook number rolling in the first 0.15 s;
  - `sting` (a red ruled page that becomes the bug);
  - `freezeFx` (grey the 3D with `stage.style.filter`, punch the camera);
  - `docPage` (a generated page with a red highlighter);
  - split screen (`splitDivider` plus two counters);
  - punch-in with `callout`;
  - a full-bleed clip with a lower third;
  - a two-part verdict at 1.2× size;
  - `endCard` with every source.

**Briefing Board** (`_shared/briefing.js`, marker `{{BB}}`; sample `_src/sampleBriefing.js`; reference `references/videos/red-glass/briefingBoard.mp4`). An engineering briefing on one dark slate wall. Use it for comparisons against a limit, such as deadlines, budgets or capacity.
- **One continuous camera:** no cuts. It rides the lines, and each tested item gets a judgement frame held ≥ 2.5 s, wider each time. The whole wall is shown only once, in the final pull-back, so design that last frame as a poster first.
- **Ink meanings:**
  - `INK_W` white = names and facts.
  - `INK_B` theme grey = measurement (axes, dimension lines, measured numbers).
  - `RED2` = the decision only (overrun, stamp, the verdict's key word).

  Draw with `inkPath` (supports dashes), `inkText` (written on glyph by glyph in the theme fonts; `bold` for titles and verdicts, `ghost` for erased ideas), `arrowHead` and `inkTick`.
- **Objects:** our block models on `ledge`s, lowered with `landZ` and pinned with `magnet`s.
- **Printed pieces:** `boardTag`, `boardCard` (the secondary layer), and `boardStamp` ("LATE", "NO") with a camera jolt.
- `buildBoard` gives the wall: slate, ghosts of earlier work, frame and marker tray.

Shared props (in `redglass.js`): `blockTransformer(par, {s})`, and `rackRows(par, x, z, rows, cols)` for data-hall racks with red strips.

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
