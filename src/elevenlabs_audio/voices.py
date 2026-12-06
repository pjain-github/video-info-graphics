"""Named ElevenLabs voices so scripts and CLIs can say `--voice-id narrator`.

"narrator" is the channel's default narration voice: George (JBFqnCBsd6RMkjVDRZzb), delivered expressively
(low stability, some style) with ElevenLabs audio tags and pauses written into the script. The previous
narrator voice stays available as "narrator-classic".
"""

from __future__ import annotations

VOICES: dict[str, str] = {
    "narrator": "JBFqnCBsd6RMkjVDRZzb",  # George (default)
    "george": "JBFqnCBsd6RMkjVDRZzb",
    "narrator-classic": "D9Thk1W7FRMgiOhy3zVI",  # the voice used before George
    "energetic": "TX3LPaxmHKxFdv7VOQHJ",  # Liam
}

# Voice settings that go with a voice name (eleven_v4: lower stability = more expressive, higher style = more exaggerated)
VOICE_SETTINGS: dict[str, dict[str, float]] = {
    "narrator": {"stability": 0.3, "style": 0.5},
    "george": {"stability": 0.3, "style": 0.5},
}


def resolve_voice(name_or_id: str) -> str:
    """Return the voice ID for a registered name, or the input unchanged if it is a raw ID."""
    return VOICES.get(name_or_id.strip().lower(), name_or_id)


def default_settings(name_or_id: str) -> dict[str, float] | None:
    """Voice settings registered for a voice name (or for a raw ID that matches one), else None."""
    key = name_or_id.strip().lower()
    if key in VOICE_SETTINGS:
        return dict(VOICE_SETTINGS[key])
    for name, vid in VOICES.items():
        if vid == name_or_id and name in VOICE_SETTINGS:
            return dict(VOICE_SETTINGS[name])
    return None
