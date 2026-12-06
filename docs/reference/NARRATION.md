# Narration: voice, style and how to regenerate

## Default voice

The channel narrator is **George** (ElevenLabs voice ID `JBFqnCBsd6RMkjVDRZzb`), model `eleven_v4`, delivered expressively:
stability 0.3 and style 0.5. Both are set in `src/elevenlabs_audio/voices.py`, where the name `narrator` (and `george`) resolve
to this voice. The previous voice is still there as `narrator-classic`.

## How the script is written

Narration lines (`**VO:**` in `inputs/Bytesplained Script ….md`) carry ElevenLabs audio tags and pauses, so the voice varies:

- Mood and delivery: `[serious]`, `[curious]`, `[dramatic]`, `[whispers]`, `[shocked]`, `[gasps]`, `[emphasis]`
- Pauses: `[short pause]`, `[long pause]`, plus `...` in the text
- Numbers that matter are written out ("one hundred and twenty-eight weeks") so they are read cleanly

Tags are not spoken. They are stripped from the word-timing files. A copy of the final expressive narration, one file per act,
is kept in `docs/narration-george/` (the `inputs/` folder is git-ignored).

## Regenerating

```bash
python3 scripts/act_narration.py 3        # one act: audio/act3.mp3 + audio/act3.words.json, default voice and settings
python3 scripts/alt_narration.py <text file> <name> [--voice ID] [--stability 0.3] [--style 0.5]   # an alternative take, under audio/alt/
```

`audio/` is git-ignored, so generated audio is not stored in the repository.

## Re-timing a finished film to new narration

When narration changes length, the film does not need to be rebuilt: `scripts/make_george_film.py` copies a built film,
aligns the old and new word timings, and wraps the film's render so every scene follows the new audio.
The Act 3 lead-in (“And there it is… our first suspect”) plays before the transformer appears.

## Music

See `references/background_music/README.md` for the tracks and credits, and `scripts/music_tools.py` for beat analysis and the
`score` command that fits the music to the finished video (needs the Python environment: `python3 -m venv .venv && .venv/bin/pip install -r requirements.txt`).
