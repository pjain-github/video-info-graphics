---
name: narration-audio
description: Time a voiceover, create temporary narration, add a recorded voice, or mix background music for a video in this repo. Use for anything about audio, voice, narration, music or syncing animation to speech.
---

# Narration and music

## Files
| Path | Contents |
|---|---|
| `references/background_music/` | Music the user provides |
| `audio/` | Audio used by projects |
| `audio/*.scratch.wav` | Temporary voice, ignored by Git, rebuilt by a script |

## Time first
Get the length of each narration line before animating, and set beat times from those lengths. If the final voice differs, retime the animation.

## Temporary voice (macOS only)
Copy `scripts/scratch-voice-unified-memory.sh`. It needs a system `ffmpeg`. It generates one file per line with `say`, then places each with `adelay` at its start time (milliseconds). Add an npm script for it, and load it optionally so a fresh clone still opens (see `src/projects/unified-memory.ts`).

**The system voice is a stand-in. Never present it as publishable:** Apple's license limits its use. Ask the user for a recording or a voice licensed for publishing.

## Add music
```bash
npm run mix -- audio/<voice>.wav references/background_music/<track> audio/<video>-mix.wav
```
The output matches the voice length; music loops, fades out, and gets quieter under speech. Adjust with `--music-volume` (default 0.18). Then use the mix as the project's `audio`:

```ts
import soundtrack from '../../audio/my-video-mix.wav';
export default makeProject({scenes: [intro], audio: soundtrack});
```

- Use only music the user has the right to publish on YouTube. Ask where a track came from, and record its source and license in `references/background_music/CREDITS.md`.
- You cannot hear the result. Say so, and ask the user to listen to the balance.
