---
name: dark-mechanics-animation
description: Build dark "under the hood" system animations in Motion Canvas, with glowing diagrams, one continuous camera, mazes, hubs, routes, particle swarms, agents, typed message cards and live counters. Use when asked for dark mechanics, system mechanics or "how it works" animation, a diagram-driven scene for a tech, finance or investigative video, or another version of agentMechanics.
---

# Dark mechanics animation

The diagram layer of the channel's explainers (about 80% of a tech or finance video; characters take the rest). Read `animate-scene` for the repo-wide rules and pitfalls.

## 1. Plan beats before code
- Take the story from the user's script. Run `fact-check-script` if it makes claims about real people or companies.
- For each beat write: what the viewer should understand, what moves, and its marker name.
- Show change through motion (draw, travel, fill, spread, take over, stop), not a new slide.

## 2. Invent the picture; don't recreate someone else's
A reference video may teach **techniques** (draw-ons, zoom-outs, typing, staggered timing). It must not supply this video's:
- visual metaphors (what stands for a task, a hub, an attack)
- signature shapes, screen layouts or effects
- beat order, wording, characters or logos

Test: would a viewer of the reference recognize the scene? If so, redesign it. Say plainly how close any result is; own drawings alone don't make it original.

`agentMechanicsV2` is a **practice piece that fails this test**: its mazes, hexagon hub, three-stop route and stop flashes follow its reference closely. Reuse its code and motion skills, not its pictures. `docs/reference/REFERENCE_ANIMATIONS.md` records where they came from.

## 3. Look
| Item | Rule |
|---|---|
| Tokens | `src/theme/mechanicsTheme.ts`: `mech` and `mechText` (Nunito) |
| Color meaning | cyan = working, violet = oversight, amber = shared or rewarded, coral = breach or failure. Keep it fixed within a video |
| Background | `Atmosphere`: a glow that changes color with the mood, plus drifting bits |
| Text | Short labels, a few words each. Fixed captions live on `view`, outside the camera, on a soft dark panel |
| Size | At 1080p keep important text at 28 px or more on screen: `fontSize × camera zoom` |
| Agents | `Bot` (tones `calm`, `busy`, `shared`, `breach`). Don't invent another design |
| Honesty | Label invented numbers, messages and counts as illustrative. Keep every on-screen string in one copy file |

## 4. One continuous world
- One `<Camera scene={createCameraScene(() => camera())}>`. Without `createCameraScene`, glows and faded shapes are clipped.
- Lay beats out at separate world positions and travel between them. No cuts.
- Move and zoom together, using `zoomLerp` for the zoom:
  `all(camera().centerOn(to, t, easeInOutCubic), camera().zoom(z, t, easeInOutCubic, zoomLerp))`
- Give each move a reason: follow a packet, pull back to show scale, or shrink one thing into a part of a bigger one.
- Fade or remove what the camera has left behind.
- To enter from a character scene, use `zoomFromWhiteboard` (see `whiteboardBridge`).

## 5. Pieces to reuse
Check these before writing new ones. "Adapt" means it has this story's layout or text built in.

| Need | Piece | Reuse |
|---|---|---|
| Labels, cards, tags, counters, packets, icons | `components/mechanics/primitives.tsx` | as is |
| Many particles along a path | `mechanics/ParticleSwarm.ts` | as is; put it on a dim track so it shows |
| Agent, background | `mechanicsV2/Bot.tsx`, `Atmosphere.tsx` | as is |
| Seeded randomness | `mechanicsV2/random.ts` | as is. Never `Math.random()` |
| Typed message | `mechanicsV2/TypeCard.tsx` | adapt: reads `copy2.card` |
| Generated maze, wall of copies | `mechanicsV2/Maze.tsx`, `mazeGen.ts`, `MazeWall.tsx` | adapt |
| Hub, route, staggered grid | `mechanicsV2/BoardHub.tsx`, `AttackRoute.tsx`, `StopWave.tsx` | technique only (see section 2) |
| Agent loop, scorer, sandbox grid, pipeline | `components/mechanics/*.tsx` | adapt |

(`components/mechanics2/` is a different folder that this skill doesn't cover.)

## 6. Component pattern
- A class extending `Node`. Private signals hold state; generator methods (`*wake()`, `*fill()`) are the beats the scene calls.
- Never-ending motion starts in the background (`yield component().live()`), driven by one scene `clock` signal.
- Strict TypeScript, no `any`. Don't name members after `Node` built-ins such as `draw`.
- Hundreds of dots: one `Shape` overriding `getPath()`, with **no shadow** (it would be clipped to nothing). Hundreds of static outlines: combine into a few `Path` strings.
- Glows (`shadowBlur`) are best kept to what the eye should follow. They are a likely, unmeasured, cause of slow renders.

## 7. Markers and timing
1. Start each beat with `yield* waitUntil('name');`, on its own line. End with an `end` marker and a short `waitFor`.
2. Markers add no pause by themselves. Measure the real section lengths:
   `node .claude/skills/dark-mechanics-animation/measure-markers.mjs <project>`
3. Write `timeEvents` (`{name, targetTime}`, absolute seconds) in `src/scenes/<project>.meta`: each time = its measured start + all pauses so far. Pauses of 1–1.5 s are a good start. With a voiceover, place each marker on its line instead.
4. Measure again after changing any duration.

## 8. Register, render, check
1. `src/projects/<name>.ts`, plus a copy of an existing project `.meta` (1080p, 60 fps, FFmpeg).
2. `npm run typecheck`. Report errors in files you didn't write; don't silently fix them.
3. Preview with `npm start` while iterating. Render when the preview looks right: `npm run render -- <name>`. On the M1 it has taken 2.3–5.4× the video length. Set `RENDER_TIMEOUT_MINUTES` for renders over 20 minutes.
4. `npm run sheet -- output/<name>.mp4 --count 24`, and add `--times` for key moments. Look for: clipped or missing shapes, effects that vanish into same-colored backgrounds, overlaps, text under captions, tiny labels, paths that break the diagram's own logic.
5. Fix, render and look again.
6. Frames don't show motion. Say so, and ask the user to watch pacing and camera moves.
