#!/usr/bin/env python3
"""Merge an act's part word-times into one words file (absolute seconds in the joined actN.mp3, 0.35 s gaps).
  python3 scripts/act_words.py N [--episode builder-ai] [--out opuscar-films/<film>/words.json] [--print]
Writes [{w, s, e}] (w lowercased, punctuation stripped). Film code looks up cues with T('word', n)."""
import json, re, subprocess, sys, argparse
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument("act", type=int); ap.add_argument("--episode", default="builder-ai"); ap.add_argument("--out"); ap.add_argument("--print", action="store_true"); a = ap.parse_args()
d = ROOT / "output" / "audio" / a.episode; off = 0.0; out = []; parts = sorted(d.glob(f"act{a.act}_VO??.mp3"))
for mp in parts:
    j = json.loads(mp.with_suffix(".json").read_text()); dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp)]))
    for w in j["words"]: out.append({"w": re.sub(r"[^\w$%'.-]", "", w["text"].lower()).strip(".-"), "raw": w["text"], "s": round(off + w["start"], 2), "e": round(off + w["end"], 2)})
    print(f"part {mp.stem} starts {off:.2f}s, {dur:.1f}s", file=sys.stderr); off += dur + 0.35
print(f"act {a.act}: {len(out)} words, total {off - .35:.1f}s", file=sys.stderr)
if a.out: Path(a.out).parent.mkdir(parents=True, exist_ok=True); Path(a.out).write_text(json.dumps(out))
if a.print:
    line = []; 
    for w in out:
        line.append(f"{w['raw']}@{w['s']:.1f}")
        if w["raw"].endswith((".", "?", "!")): print(" ".join(line)); line = []
    if line: print(" ".join(line))
