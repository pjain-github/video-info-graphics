---
name: red-glass-documentary
description: The channel's documentary format from Dec 2026 on. White 3D blocks in a dark room with red/glass text (red values, keywords and stamps on dark glass cards) and colourful animation (amber, cyan, orange and violet by meaning), mixed with flat beats (plain text, generated news cards, framed video clips). Includes money and power links, flows that show a mechanism, block people that walk, sit, point and vote, plus two Opuscar-inspired formats - Caption News (captions-first, hard cuts) and Briefing Board (one dark slate wall, ink, stamps, judgement frames). Use when making a new Bytesplained episode, sample, short or scene, adding a text/news/video beat, showing money or deal flows, explaining a mechanism in 3D, putting people on screen, making a caption-news cut or a deadline/limit comparison, or rendering an opuscar film with scripts/opuscar_film.sh.
---

# Red-glass documentary

The format: the projection-room 3D block world (base rules in `projection-room-style`: readout alternation, pins, calm camera, no hard cuts), with **red-glass text** on top, **colourful animation** underneath, and **flat beats** in between. Not every beat needs blocks: alternate 3D with plain text, news cards and video so the picture changes every few seconds.

## Watch first (silent references in `references/videos/red-glass/`, 1080p; figures and links in `SOURCES.md` there)
| Video | What it shows | Source |
|---|---|---|
| `projectionRoomStyle.mp4` (54 s) | **The look and the colour rule.** Nine beats: money, power line, the wait, steel crystals, supply pipe, order book, loop, imports, factory map | `_src/sampleProjectionRoom.js` |
| `aiCircle_mixed.mp4` (40 s) | **The pacing:** text → news card → 3D money loop → framed clip → 3D web → question | `_src/sampleAiCircleMix.js` |
| `aiCircle_3d.mp4` (30 s) | The same story all in 3D: company blocks, money links, glass cards | `_src/sampleAiCircle.js` |
| `captionNews.mp4` (30 s) | Caption News: captions lead, hard cuts between 3D sets | `_src/sampleCaptionNews.js` |
| `briefingBoard.mp4` (36 s) | Briefing Board: one wall, ink, judgement frames, stamps, pull-back | `_src/sampleBriefing.js` |
| `blockPeopleMeeting.mp4` (20 s) | Block people: walk cycle, seated meeting, pointing, a vote with a holdout | `_src/sampleMeeting.js` |

## Theme tokens (defined once at the top of `redglass.js`, used by every kit)
- **Red is for text.** `RED2` `#ff3b4a` covers:
  - big values, headline second lines and caption keyword blocks;
  - kickers, the short card dash, stamps (`pill`) and the highlighter band (`rgba(255,59,74,.38)`).

  Red is what you read, not what moves.
- **The animation is colourful.** 3D models, links, rings, particles, glows and pin dots use colour by meaning, two or three colours per scene. All-red animation looks flat. Red appears in 3D only by rare exception. The default 3D glow (`RED_D`) is amber.

  | Token | Hex | Means | Examples from the references |
  |---|---|---|---|
  | `AMBER2` | `#e9a23b` | electricity, money flowing, demand | money links into data centers, power-line wires, demand blocks in the pipe, real orders, the loop's links |
  | `CYAN2` | `#3fb8c9` | working, delivered, efficient, domestic | data-center strips, the "~1 year" wait, aligned GOES steel, domestic crates, new US factories |
  | `ORANGE2` | `#ff8a3d` | delay, shortage, heat, risk | the 160+ week bar, hot steel and its heat, imported crates, overrun lines on the board |
  | `VIOLET2` | `#8f83f0` | materials, fields, ghosts, speculative | the steel "straw", ghost orders, the inflated-backlog node, the steel mill on the map |

  White `#f4f5f6` and grey (`MUTED`, `INK_B` on the board) are for everything else, and the blocks stay matte white.
- **Type:** one family, Helvetica Neue (`FN`), in fixed roles:
  - `BOLD` (800): headlines, captions, verdicts, tags.
  - `SEMI` (600): tracked kickers.
  - `F.thin`: big values.
  - `F.light` / `F.med`: labels and body.
  - `F.mono`: notes, sources, credits.

  No serif, no marker or handwriting, no 900 black.
- **Cards:** every text block is `glass()`: a dark rounded panel, a faint cool edge, a short red dash and a red kicker (`gcard`, `glist`, `newsCard`, `docPage`, `boardTag`, `boardCard`). Stamps are always the red `pill`.

## Quality bar (what makes the references enjoyable and professional)
- **Show the mechanism, not just the objects.** A viewer with the sound off must understand what's happening. Make the cause visible as motion and colour, and label cause → effect. Patterns that worked:
  - **Flow:** packets along `redLink`/`redPath` (money, electricity). Particles that stream straight (works) versus zig-zag and die out (loss).
  - **Change of state:** arrows swinging into line (aligned crystals); a bar growing from cyan "normal" into an orange "delay".
  - **Cost made visible:** heat rising off a plate; ghost blocks among real orders; a red-ringed holdout in a vote.
  - **Cycles:** nodes in a ring, joined by flowing links, that speed up when the loop closes.
  - **Place:** an extruded map with coloured sites and spread-out pins.

  Two coloured slabs with tiny parts explain nothing.
- **Something moves every 1–2 s:** a card lands, a number rolls, a line draws, a stamp hits. The camera holds and drifts; it never jumps (dip to black between beats).
- **One idea per screen,** said in at most about eight words. A number always arrives with its source.
- **Change the picture often:** switch between 3D, text, card and clip every few seconds, and change the format at each act.
- **Pay off every setup:** each beat or act ends on a verdict line with a red keyword.
- **Rhythm:** cut and land on the music's beat; leave a short silence before the key line.
- **Finish:**
  - no overlaps and nothing cut off;
  - text at least 22 px and labels at least 28 px;
  - AI clips labelled;
  - every figure fact-checked.

## Layout lessons (from fixing the references)
- **Wide models** (towers and wires, two plates, a pipe, a long bar) take a `top` headline or card. Use side readouts only for compact models, and keep the side order alternating (e.g. right, top, left, right, top, …).
- **Make the far end fit.** If a model runs under a card, move the camera target (`tx`) or pull back (`d`). Check the end that's furthest from the text.
- **Clustered anchors** (sites close together on a map) need spread pins. Use different `dx`, and a **negative `len`** to drop a label below. Leader lines must not cross.
- **Size a card to its contents:** set a card's `w` so a `big` value plus its `unit` fits inside it.

## Beat types (`opuscar-films/_shared/redglass.js`, marker `{{RG}}`)
| Beat | Call | Notes |
|---|---|---|
| Plain text | `textBeat(t, a, b, kicker, lines, {red:[i], at:[…], px})` | centred, lines land one by one; `flatBg(k)` under it hides the room |
| News card | `newsCard(t, a, b, x, y, w, {src, date, head, hlHead, deck, body, hlBody, link})` | a generated summary (or a real article screenshot, see the YouTube-safe rules); highlight phrases must match whole words incl. punctuation (`article()` in common2d is the old serif card for Acts 1–7 only) |
| Video | `videoCard(t, a, b, img, caption, sub, label)` | clip in a glass frame, slow push-in, "AI-GENERATED · ILLUSTRATIVE" on AI clips |
| Video background | `videoBg(t, a, b, img, {dim, push})` | full-bleed clip + dark layer, vignette, cool tint; draw `headline`/`textBeat`/`gcard` over it (centre or top). First run light clips through `scripts/grade_clip.sh in out [target]` (darkens to ~48/255, blue-black, vignette, 1080p) |
| Headline | `headline(t, a, b, kicker, line1, line2, pos, {px, d2, dim})` | bold white line, red second line; `dim` for a question |
| Glass readout | `gcard(t, a, b, 'left'\|'right'\|'top', {kick, big, unit, label, note, w})` | `buildOff(READ)` moves the model to the free side |
| List card | `glist(t, a, b, pos, kicker, [[name, sub], …])` | rows with red dots |
| Stamp | `pill(text, x, y, alpha, {col})` | red text stamp on a link or above a person |
| Pin | `pin(t, a, b, projP(p), {text, sub, col, dx, len, left})` | `col` = the dot and leader colour (the object's meaning colour) |
| Name tag | `nameTag(projP(p), alpha, name, sub)` | under a block |
| End | `dipBlack(t, a, b)` | ~0.7 s dip to black; also between beats |

3D pieces (model units; `root` is scaled by `S`):
- **`rmk(x, y, z, w, h, d, mat, root, r)`:** a rounded block.
- **`glowMat(COL, base)` + `setG(mat, k, COL)`:** a block that glows in a meaning colour.
- **Links and paths:**
  - `redLink(a, b, lift, r, root, col)`: an arc between two points.
  - `redPath(pts, r, root, {col, packets})`: a Catmull-Rom path, e.g. wires or pipes.

  Drive either with `.set(grow, glow, flow, speed)`; packets travel along it. `.mid` is the midpoint, for stamps.
- **`floorRing(x, z, rad, root, col)`:** `.set(k, pulse)`, and `.at(x, z)` to follow a walker.
- **Props:**
  - `blockTransformer(par, {s})`;
  - `rackRows(par, x, z, rows, cols)` (`.strips` to recolour);
  - `latticeTower(par, x, z, h)` (returns `.arms` for wires);
  - US map: `fetch('us.json')`, copied in by `build.py` (see `sampleProjectionRoom.js` beat 9).
- **`human(root, {color, legs, hair, tie})`** returns `{G, pose()}`. Place it with `G.position` / `G.rotation.y`; it faces +z.
  - `pose({walk, amp, sit, armL/armR: [forward°, side°, elbow°], head, nod, lean})`.
  - Walk phase = distance / 120 × π.
  - Seated arms `[22, ±6, 68]`; hand up `[168, -8, 6]`; pointing sideways `armL: [18, -82, 8]`.

## Two more formats in the same theme (Opuscar grammar, our look)
They change the structure, never the look: the same text, cards, fonts and colour rule. Pick one per episode or act.

**Caption News** (`_shared/capnews.js`, marker `{{CN}}`). News that reads with the sound off, for shorts, cold opens and fact-runs.
- **Captions lead.** `capLine(t, a, b, [{s, at, key, roll}], sub)` slams a line in chunks, bottom-left, with the keyword on a red block and a context line under it.
- **Furniture:** `capBug`, `sourceTag` (whenever a number is on screen), `creditChip` on clips, `lowerThird` (place or date only), `capGrads`.
- **Hard cuts between 3D sets** (`SH` table, cuts on multiples of 0.5 s). Captions cross cuts and change at most every ~2.5 s. The 3D sets follow the colour rule: orange for delay and imports, cyan for domestic.
- **Formats.** Spend each once, each on a new fact:
  - a rolling hook number;
  - `sting`;
  - `freezeFx` (grey via `stage.style.filter`);
  - `docPage` (glass page, red highlighter);
  - split screen;
  - `callout`;
  - a full-bleed clip with a lower third;
  - a two-part verdict;
  - `endCard`.

**Briefing Board** (`_shared/briefing.js`, marker `{{BB}}`). One dark slate wall, for comparisons against a limit (deadlines, budgets, capacity).
- **One continuous camera** that rides the lines. Each tested item gets a judgement frame held ≥ 2.5 s, wider each time. The whole wall is shown once, in the final pull-back; design it as a poster first.
- **Ink:**
  - `INK_W` white = names and facts.
  - `INK_B` grey = measurement.
  - `ORANGE2` = overrun lines.
  - Red = text only: "+24 wk late", the `LATE` stamp, the verdict keyword.

  Draw with `inkPath`, `inkText` (`bold`, `ghost`), `arrowHead` and `inkTick`.
- **Objects:** block models on `ledge`s, lowered with `landZ`, pinned with `magnet`s. `boardTag` and `boardCard` are glass, and `boardStamp` uses the red pill with a camera jolt.

## Make a new film
1. Copy the closest sample in `opuscar-films/_src/` to `<name>.js`:
   - `sampleProjectionRoom.js`: nine beats, stage per beat;
   - `sampleAiCircleMix.js`: mixed flat and 3D beats on a 3D clock `M(t)`;
   - `sampleCaptionNews.js`;
   - `sampleBriefing.js`;
   - `sampleMeeting.js`.

   Keep the markers it uses: `{{HEAD}} {{GEOM}} {{GUTIL}} {{C2D}} {{RG}}`, plus `{{CN}}` or `{{BB}}`.
2. **Clips:** add `_src/<name>.clips` with one `<dir> <video path from repo root>` per line. The film reads frames with `clipFrame({dir, n, a: 0}, seconds)`.
3. **Time it:**
   - With narration, cue on words with `T('word', n)` from `audio/<act>.words.json` (`narration-audio`).
   - Without narration, keep beats at 4–6 s.
4. **Check stills at every beat:** `scripts/opuscar_film.sh still <name> 3 7.5 12 …` writes to `output/stills/<name>/`. Check for:
   - overlaps and cut-off models;
   - red only in text, and two or three meaning colours in the animation;
   - mechanisms readable with the sound off;
   - labels present.
5. **Render:**
   ```
   scripts/opuscar_film.sh video <name> [out.mp4] [--audio narration.mp3] [--music references/background_music/<track>.mp3 --music-start 8]
   ```
   The output is a 1080p 30 fps MP4, checked with ffprobe. The first run sets up the renderer in `.opuscar/` (lemo-opuscar at commit 439b98a). It needs node, python3, ffmpeg and Chrome. Don't run stills of a film while its video is rendering, because both use the same work folder.

## Rules that keep it YouTube-safe
- Fact-check every on-screen figure (`fact-check-script`). Label estimates and say "as reported" with a source.
- News cards are generated summaries of real reporting, with the outlet and date in the footer. **Prefer recreating the article as a red-glass `newsCard` with the source (and the outlet's real logo, unaltered) in the footer**; it gives control over what is highlighted and keeps the look. Real logos from Wikimedia Commons and free stock video (Mixkit licence) are fine. Real article screenshots are also fine as insets (capture with `scripts/capture_articles.mjs <urls.json> <outDir>`): keep the outlet name visible, hold 4–5 s, highlight the cited sentence, crop faces and ads, and fall back to a generated card for paywalled or bot-blocked pages. Never use fake quotes or edit a screenshot's text.
- Label AI clips on screen, and tick YouTube's altered/synthetic content box for realistic clips. No AI likeness of real people.
- Vary the beat order between episodes: templated, repetitive videos are what gets channels demonetised.
- Music: credit the track in the description (`references/background_music/README.md`). Track files and `.env` are never committed, and `output/` is ignored.
