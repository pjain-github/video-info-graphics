"""Generate narration one part at a time (one **VO:** paragraph = one part) so a single line can be redone without touching the rest.

Reads the **VO:** lines of the 'Bytesplained Script*.md' in inputs/, voice = default narrator (George), eleven_v4.
Writes output/audio/<episode>/actN_VOkk.mp3 + actN_VOkk.json (clean text, tags, duration, word times) and a parts.json index.
A part that already exists is skipped, so re-running is free; use --force to redo parts.

  python3 scripts/narration_parts.py                    # every part that is missing
  python3 scripts/narration_parts.py 2:1 4:3            # only act 2 part 1 and act 4 part 3 (use --force to redo)
  python3 scripts/narration_parts.py 5                  # every missing part of act 5
  python3 scripts/narration_parts.py --list             # show the parts and which exist
  python3 scripts/narration_parts.py --concat           # also join each act's parts into output/audio/<episode>/actN.mp3 (ffmpeg, 0.35 s gap)
"""
import argparse, json, os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "src"))
from elevenlabs_audio.elevenlabs_client import ElevenLabsClient  # noqa: E402
from elevenlabs_audio.voices import default_settings, resolve_voice  # noqa: E402

ap = argparse.ArgumentParser(); ap.add_argument("parts", nargs="*", help="N (a whole act) or N:K (act N, part K)")
ap.add_argument("--force", action="store_true"); ap.add_argument("--list", action="store_true"); ap.add_argument("--concat", action="store_true")
ap.add_argument("--episode", default="builder-ai"); ap.add_argument("--voice", default="narrator")
a = ap.parse_args()

script = next((ROOT / "inputs").glob("Bytesplained Script*.md")).read_text()
acts = {}
for m in re.finditer(r"^## Act (\d+)\b.*?(?=^## Act \d+\b|^## Fact-check|\Z)", script, re.S | re.M):
    acts[int(m.group(1))] = [re.sub(r"\s+", " ", p).strip().replace("*", "") for p in re.findall(r"\*\*VO:\*\*\s*(.+)", m.group(0))]
out = ROOT / "output" / "audio" / a.episode; out.mkdir(parents=True, exist_ok=True)
want = set()
for s in a.parts: n, _, k = s.partition(":"); want |= {(int(n), int(k))} if k else {(int(n), j) for j in range(1, len(acts[int(n)]) + 1)}
if not want: want = {(n, j) for n, ps in acts.items() for j in range(1, len(ps) + 1)}
name = lambda n, k: f"act{n}_VO{k:02d}"
if a.list:
    for n, ps in acts.items():
        for k, p in enumerate(ps, 1): print(name(n, k), "done" if (out / (name(n, k) + ".mp3")).exists() else "missing", len(p), "chars")
    sys.exit()

for line in (ROOT / ".env").read_text().splitlines():
    if "=" in line and not line.startswith("#"):
        k, v = line.split("=", 1); os.environ.setdefault(k.strip(), v.strip().strip("\"'"))
vid, st = resolve_voice(a.voice), default_settings(a.voice); api = ElevenLabsClient()
is_tag = lambda w: "[" in w["text"] or "]" in w["text"]
for n, k in sorted(want):
    f = out / (name(n, k) + ".mp3")
    if f.exists() and not a.force: print("skip", f.name); continue
    text = acts[n][k - 1]
    words = api.text_to_speech_with_timestamps(text, vid, f, model_id="eleven_v4", voice_settings=st)
    spoken = [w for w in words if not is_tag(w)]
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout or 0)
    (out / (name(n, k) + ".json")).write_text(json.dumps({"act": n, "part": k, "text": re.sub(r"\[[^\]]+\]\s*", "", text).strip(), "tagged": text, "duration": dur, "words": spoken, "tag_tokens": [w for w in words if is_tag(w)]}, indent=1))
    print("done", f.name, round(dur, 1), "s", len(spoken), "words", "| tag tokens:", len(words) - len(spoken))

idx = []
for n, ps in acts.items():
    for k in range(1, len(ps) + 1):
        j = out / (name(n, k) + ".json")
        if j.exists(): d = json.loads(j.read_text()); idx.append({"id": name(n, k), "duration": d["duration"], "text": d["text"][:80]})
(out / "parts.json").write_text(json.dumps(idx, indent=1))
if a.concat:
    for n, ps in acts.items():
        fs = [out / (name(n, k) + ".mp3") for k in range(1, len(ps) + 1)]
        if not all(f.exists() for f in fs): print("act", n, "incomplete, not joined"); continue
        ins = sum([["-i", str(f)] for f in fs], []); gap = "".join(f"[{i}:a]apad=pad_dur=0.35[a{i}];" for i in range(len(fs) - 1)) + f"[{len(fs) - 1}:a]anull[a{len(fs) - 1}];" + "".join(f"[a{i}]" for i in range(len(fs))) + f"concat=n={len(fs)}:v=0:a=1[o]"
        subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", gap, "-map", "[o]", str(out / f"act{n}.mp3")], check=True); print("joined", f"act{n}.mp3")
