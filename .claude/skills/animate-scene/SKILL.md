---
name: animate-scene
description: Create or edit Motion Canvas animations in this repo, including new videos, scenes, diagrams, characters, backgrounds, camera moves and captions. Use whenever writing or changing anything in src/.
---

# Animate with Motion Canvas

## Reuse before drawing
Check `src/lib/` first.
- Characters and backgrounds: the cast lives in `src/scenes/characters` (its guide is archived). Place a character at `y={FLOOR}`, and start `yield person().live()` once per scene.
- Look and motion rules: the 2D Motion Canvas styles are archived. New documentaries use the `red-glass-documentary` skill. Colors for Motion Canvas scenes come from `lib/theme.ts`.
- Helpers: `popIn`, `popOut`, `float` (`lib/animations.ts`), `createCaption`, and `lib/components/`.

Put drawings that more than one video could use in `src/lib/`.

## Mechanics layer (dark "under the hood" views)
Use the `dark-mechanics-animation` skill to build these.
Mix characters (hooks, decisions, reactions) with diagrams (how it works). Theme: `src/theme/mechanicsTheme.ts`. Pieces: `src/components/mechanics/`. Examples: `agentMechanics` (one world, one camera) and `whiteboardBridge` (hand-over from a character room using `zoomFromWhiteboard`). Keep on-screen strings in one copy file so they can be fact-checked.

## Add a video
1. Scenes go in `src/scenes/<video>/NN-name.tsx`; the project is `src/projects/<video>.ts`. The "Make a new video" section of `README.md` has templates.
2. To default to MP4, copy an existing `.meta` to `src/projects/<video>.meta`.
3. Restart `npm start` after adding a project.

Examples: `characters` (acting, groups), `unified-memory` (diagram timed to narration), `sky-blue-dive` (one continuous shot with camera moves).

## Timing to narration
For a shot with fixed narration, run beats in one `all(...)` with `delay(startSeconds, action)`, and include `waitFor(DURATION)`. Document the beat times at the top of the file.
- A `chain` that runs past `DURATION` silently lengthens the video. Check the rendered length.
- A caption lasts `hold + 0.6` seconds. Don't let two overlap.
- To tune timing in the editor instead, use `waitUntil('name')`.

## Pitfalls that have broken videos here
| Symptom | Cause and fix |
|---|---|
| Shapes silently missing; type check passes | Children are flattened only one level. In `.map()` return a `<Node>`, not `<>...</>`. Use `flatMap` for lists of lists. |
| Glows, faded or shadowed shapes are cut in half inside a `<Camera>` | Motion Canvas 3.17 bug. Always pass `scene={createCameraScene(() => camera())}` (`src/components/mechanics/createCameraScene.ts`). |
| `waitUntil` beats run together with no pause | Markers default to no delay. Set `timeEvents` in the scene's `.meta`, or drag them in the editor. Run ambient loops in the background (`yield tween`) so they don't freeze during pauses. |
| Text spills out of its box | Text was measured before the font loaded. Start each scene with `yield loadFonts()`. |
| Vite warns about an audio path | Keep audio in the top-level `audio/`, not `public/`. |
| TypeScript error about a method on a class | A custom `Node` subclass reused a built-in name such as `draw`. |
| "The scene is not available in the current context" on first load | Seen once after dependencies were re-bundled. Reload before debugging. |

## Verify
Run `npm run typecheck`, then render and look at frames (`render-video`). A passing type check does not show that anything is visible, labeled correctly or inside the frame. After a visual fix, render and look again.
- A custom `Shape` that only overrides `getPath()` has no size, so `shadowBlur` (or anything else that caches it) clips it away. Leave shadows off such shapes.
