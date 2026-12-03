# video-info-graphics

Animated YouTube explainer videos, made in code with [Motion Canvas](https://motioncanvas.io). The repo has the channel's own 2D characters, reusable backgrounds, diagram pieces and Claude Code skills that cover the path from script to MP4. Everything is TypeScript and Node, so no Python environment is needed.

The style is inspired by the clarity of explainers such as Kurzgesagt, but simpler and with original art.

## From script to YouTube video

| Step | What happens | Skill |
|---|---|---|
| 1. Script | Save it as `inputs/<topic>.md` | `youtube-video` |
| 2. Fact check | Verify claims and propose corrected narration | `fact-check-script` |
| 3. Plan | Choose a style and approve a beat sheet | `youtube-video` |
| 4. Test shot | Approve the look on 10–20 seconds | `animate-scene` |
| 5. Audio | Time the narration and add music | `narration-audio` |
| 6. Animate | Build the scenes to the narration | `animate-scene`, `dark-mechanics-animation` for system diagrams |
| 7. Export | Render in 1080p or 4K and check the result | `render-video` |

### Use the skills

The skills are in [`.claude/skills/`](.claude/skills/). Open this folder in [Claude Code](https://claude.com/claude-code) and ask in plain words, or type the skill's name:

```text
/youtube-video make a video from inputs/my-topic.md
/fact-check-script inputs/my-topic.md
/animate-scene add a scene where the two teens discuss the idea in the school background
/dark-mechanics-animation show how my topic works as one continuous diagram
/render-video export unified-memory in 4K
```

`youtube-video` runs the whole process and pauses for your approval of the script, the beat sheet and the test shot. If a new skill doesn't appear, start a new Claude Code session.

### Before publishing

- Replace temporary narration. The macOS system voice is only for timing; don't upload it.
- Use only music you have the right to publish, and record its source and license.
- Resolve or remove unverified claims.
- Watch the whole video with sound. Frame checks don't show motion or audio sync.

## Quick start

You need Node.js (tested with 23.6). `npm run render` also needs Google Chrome.

```bash
npm install
npm start
```

Open <http://localhost:9000>. Saving a file updates the preview.

## Export

```bash
npm run render -- characters          # output/characters.mp4 (1920x1080)
npm run render -- characters --4k     # output/characters-4k.mp4 (3840x2160)
```

The included videos render at 60 FPS. FFmpeg for exporting is installed by `npm install`. You can also export from the editor: open a video, then **Video Settings** and **Render** (choose **Video (FFmpeg)**; for 4K set the **Rendering** scale to **2.0x**). The editor uses the same filename for both sizes.

## Commands

| Command | What it does |
|---|---|
| `npm start` | Preview and edit videos |
| `npm run typecheck` | Check types |
| `npm run render -- <project> [--4k]` | Export an MP4 |
| `npm run sheet -- <video> [--count 12]` | Make an image of sample frames in `output/sheets/` |
| `npm run mix -- <voice> <music> <out.wav>` | Add music under a voiceover, quieter during speech |
| `npm run voice:scratch` / `voice:unified` | Rebuild temporary narration (macOS with a system `ffmpeg`) |

## Videos

| Project | What it shows |
|---|---|
| `why-is-the-sky-blue` | Simple three-scene starter |
| `agentMechanics` | About 78 s of continuous system diagrams for an AI-agent story, one camera, draggable voiceover markers ([fact check](docs/AGENT_STORY_FACT_CHECK.md)) |
| `agentMechanicsV2` | About 74 s: mazes, a wall of runs, message card, board hub, attack route, stop wave ([techniques](docs/REFERENCE_ANIMATIONS.md)) |
| `agentMechanicsV3` | `agentMechanics` without the grid: mood glow, the channel's agents, larger text |
| `howChannelEarns` | About 50 s sample with the channel's cast: how a made-up channel's money comes in and goes out |
| `whiteboardBridge` | The meeting room zooming into its board, which becomes a system diagram |
| `characters` | The channel's cast, solo showcases and two group scenes ([guide](docs/CHARACTERS.md)) |
| `unified-memory` | 19.5 s diagram test: two memory pools become one ([fact check](docs/APPLE_FACT_CHECK.md)) |
| `sky-blue-dive` | 10 s continuous shot with depth layers, camera moves and an expressive mascot |

Guides: [style](docs/STYLE_GUIDE.md) and [characters](docs/CHARACTERS.md).

## Layout

```text
.claude/skills/        step-by-step workflows for Claude Code
inputs/                scripts for videos
docs/                  style guide, character guide, fact checks
src/
  projects/            one .ts file per video, plus its .meta (editor settings)
  scenes/<video>/      the scenes for that video, numbered in order
  lib/
    characters/        the cast: rig, looks, emotions, poses
    backgrounds/       reusable backgrounds with a shared floor line
    components/        diagram and scenery pieces, captions
  components/money/    pieces and all wording for howChannelEarns
  components/mechanics/  dark system-diagram pieces, camera fix, whiteboard zoom
  components/mechanicsV2/ animations for the second mechanics version
  components/mechanicsV3/ restyled copies of the first mechanics pieces
  theme/               the mechanics theme
    theme.ts           colors and text style
    fonts.ts           bundled Nunito font
    animations.ts      popIn, popOut, float
audio/                 audio used by projects
references/
  videos/              exports kept for reference
  background_music/    music to mix under narration
scripts/               render, frame sheet, audio mix, temporary narration
output/                renders (not committed)
```

Files in `references/` are **not** ignored by Git. Check their size and license before committing them.

## Make a new video

1. Create `src/scenes/my-story/01-intro.tsx`:

   ```tsx
   import {makeScene2D} from '@motion-canvas/2d';
   import {waitFor} from '@motion-canvas/core';

   import {Backdrop} from '../../lib/components/Backdrop';
   import {createCaption} from '../../lib/components/Caption';
   import {loadFonts} from '../../lib/fonts';

   export default makeScene2D(function* (view) {
     yield loadFonts();

     const caption = createCaption();
     view.add(
       <>
         <Backdrop />
         {caption.node}
       </>,
     );

     yield* caption.say('Once upon a time...', 2);
     yield* waitFor(0.5);
   });
   ```

2. Create `src/projects/my-story.ts`:

   ```ts
   import {makeProject} from '@motion-canvas/core';

   import '../lib/fonts';
   import intro from '../scenes/my-story/01-intro?scene';

   export default makeProject({
     scenes: [intro],
   });
   ```

3. Restart `npm start`. With two or more videos, the home page lists them all.
4. Choose **Video (FFmpeg)** under **Rendering** (new projects default to an image sequence).

Commit the `.meta` files that Motion Canvas creates: they hold render settings and timing.

> **Gotcha:** Motion Canvas flattens child lists only one level and silently drops deeper nesting. Inside `.map()`, return a `<Node>`, not a `<>...</>` fragment, and use `flatMap` for lists of lists.

## Add a voiceover

Put the file in the top-level `audio/` folder (not `public/`, which causes a Vite path warning), then pass it to the project:

```ts
import voice from '../../audio/my-story.mp3';

export default makeProject({scenes: [intro], audio: voice});
```

To line animations up with the narration, use `yield* waitUntil('event-name')` in a scene and drag the event on the editor timeline.
