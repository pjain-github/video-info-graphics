"""Generate one act's narration with ElevenLabs (eleven_v4, the default 'narrator' voice: George, expressive settings from src/elevenlabs_audio/voices.py) and save word times.

Usage: python3 scripts/act_narration.py 2
Reads the **VO:** lines of "## Act N" in the script, sends only that text, writes audio/actN.mp3 and audio/actN.words.json.
"""
import json, os, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "src"))
from elevenlabs_audio.elevenlabs_client import ElevenLabsClient  # noqa: E402
from elevenlabs_audio.voices import default_settings, resolve_voice  # noqa: E402

n = int(sys.argv[1])
for line in (ROOT / ".env").read_text().splitlines():
    if "=" in line and not line.startswith("#"):
        k, v = line.split("=", 1); os.environ.setdefault(k.strip(), v.strip().strip('"\''))
script = next((ROOT / "inputs").glob("Bytesplained Script*.md")).read_text()
m = re.search(rf"^## Act {n}\b.*?(?=^## Act {n + 1}\b|\Z)", script, re.S | re.M)
paras = [re.sub(r"\s+", " ", p).strip().replace("*", "") for p in re.findall(r"\*\*VO:\*\*\s*(.+)", m.group(0))]
text = " ".join(paras)
out = ROOT / "audio" / f"act{n}.mp3"
words = ElevenLabsClient().text_to_speech_with_timestamps(text, resolve_voice("narrator"), out, model_id="eleven_v4", voice_settings=default_settings("narrator"))
import re as _re
is_tag = lambda w: "[" in w["text"] or "]" in w["text"]   # audio tags such as [short pause] arrive as two tokens
tags = [w for w in words if is_tag(w)]
for w in tags: print("tag token", w["text"], round(w["start"], 2), round(w["end"] - w["start"], 2), "s (near 0 = not spoken)")
res, i = [], 0
for k, p in enumerate(paras):
    c = len(p.split()); seg = [w for w in words[i:i + c] if not is_tag(w)]; i += c
    res.append({"id": f"VO{k + 1:02d}", "text": _re.sub(r"\[[^\]]+\]\s*", "", p).strip(), "start": seg[0]["start"], "end": seg[-1]["end"]})
words = [w for w in words if not is_tag(w)]
(ROOT / "audio" / f"act{n}.words.json").write_text(json.dumps({"voice": "narrator", "model": "eleven_v4", "paragraphs": res, "words": words}, indent=1))
print(len(paras), "paragraphs,", len(words), "words, ends", round(words[-1]["end"], 2), "s")
for r in res: print(r["id"], round(r["start"], 2), round(r["end"], 2), r["text"][:60])
