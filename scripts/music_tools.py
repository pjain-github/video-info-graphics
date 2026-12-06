"""Sound analysis and background-music mixing with librosa.

Setup (once):  python3 -m venv .venv && .venv/bin/pip install -r requirements.txt

  .venv/bin/python scripts/music_tools.py analyze references/background_music/quiet-bounce-aventure.mp3
      tempo, beat grid, loudness, and the calm/busy sections of a track.

  .venv/bin/python scripts/music_tools.py score output/fullVideo.mp4 output/fullVideoMusic.mp4 <acts 1-2 track> <acts 3-4 track> <acts 5-7 track>
      fits the track to the video: finds the beat grid and the track's sections with librosa, builds a bed that
      lasts the whole video, lands the track's biggest section on the start of the last act, joins sections on
      beats with crossfades, nudges the tempo of one section so the timing is exact, sets the level from the
      narration's loudness and ducks under speech.

  .venv/bin/python scripts/music_tools.py mix output/fullVideo.mp4 references/background_music/quiet-bounce-aventure.mp3 output/fullVideoMusic.mp4 [--db -22] [--duck 9]
      loops/crossfades the track under the video's narration, ducks it while someone is speaking
      (driven by the narration's loudness), fades it in and out, and muxes the result.
"""
import argparse, subprocess, sys, tempfile
from pathlib import Path
import numpy as np, librosa, soundfile as sf

SR = 44100


def analyze(path):
    y, sr = librosa.load(path, sr=SR, mono=True)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    tempo = float(np.atleast_1d(tempo)[0]); bt = librosa.frames_to_time(beats, sr=sr)
    rms = librosa.feature.rms(y=y)[0]; t = librosa.times_like(rms, sr=sr)
    db = librosa.amplitude_to_db(rms, ref=np.max)
    print(f"{path}\n  length {len(y)/sr:.1f}s   tempo {tempo:.1f} BPM   beats {len(bt)}   first beat {bt[0]:.2f}s" if len(bt) else f"{path}\n  tempo {tempo:.1f}")
    print(f"  average level {db.mean():.1f} dB below peak   dynamic range {np.percentile(db,95)-np.percentile(db,5):.1f} dB")
    seg = max(1, int(round(len(y) / sr / 12)))                        # about 12 sections
    print("  energy by section (higher = busier):")
    for a in range(0, int(len(y) / sr), seg):
        m = (t >= a) & (t < a + seg)
        if m.any(): print(f"    {a:4d}s  {'#' * int(max(0, 40 + db[m].mean()) // 2)}")
    return y, sr, bt


def load_audio(path):
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / "a.wav"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(SR), str(w)], check=True)
        y, _ = sf.read(w, dtype="float32"); return y


def loop_to(y, n, xf):
    if len(y) >= n: return y[:n]
    out = y.copy()
    while len(out) < n:
        k = min(xf, len(y), len(out)); fade = np.linspace(0, 1, k, dtype=np.float32)
        out = np.concatenate([out[:-k], out[-k:] * (1 - fade) + y[:k] * fade, y[k:]])
    return out[:n]


def mix(video, music, out, level_db, duck_db, fade_s):
    voice = load_audio(video); n = len(voice)
    bed, _ = librosa.load(music, sr=SR, mono=True)
    bed = loop_to(bed, n, SR * 4); bed /= max(1e-6, np.abs(bed).max())
    hop = 512                                                          # narration loudness -> ducking curve
    rms = librosa.feature.rms(y=voice, frame_length=2048, hop_length=hop)[0]
    speaking = (librosa.amplitude_to_db(rms, ref=1.0) > -42).astype(np.float32)
    k = int(0.35 * SR / hop) | 1; env = np.convolve(speaking, np.ones(k) / k, mode="same")      # smooth, so the music breathes
    env = np.clip(env * 2, 0, 1)
    gain = 10 ** ((level_db - duck_db * env) / 20)
    g = np.interp(np.arange(n), np.arange(len(gain)) * hop, gain).astype(np.float32)
    edge = np.minimum(np.linspace(0, n / SR, n) / fade_s, (n / SR - np.linspace(0, n / SR, n)) / fade_s).clip(0, 1)
    music_track = bed * g * edge
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / "music.wav"; sf.write(w, music_track, SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-i", str(w), "-filter_complex",
                        "[0:a][1:a]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[a]", "-map", "0:v", "-map", "[a]",
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", out], check=True)
    print(f"wrote {out}  (music {level_db} dB, ducked a further {duck_db} dB under speech)")


import os
ACTS = [os.environ.get("ACT_FILES", "output/act{}Projection.mp4").format(i) for i in range(1, 8)]; PAD = 0.6   # set ACT_FILES="output/alt/act{}George.mp4" for another cut                  # act files and the pause the join script adds after each


def act_starts():
    d = [float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a]).strip()) for a in ACTS]
    return [sum(d[:i]) + PAD * i for i in range(len(d))]


def sections(y, sr, k=10):
    """Beats, bar starts (every 4th beat, phase picked from the onset strength) and k sections snapped to bars."""
    mono = y.mean(0) if y.ndim > 1 else y
    oenv = librosa.onset.onset_strength(y=mono, sr=sr)
    tempo, beats = librosa.beat.beat_track(onset_envelope=oenv, sr=sr, start_bpm=100); beats = np.atleast_1d(beats)
    phase = int(np.argmax([oenv[beats[o::4]].sum() for o in range(4)]))
    feat = np.vstack([librosa.feature.chroma_cqt(y=mono, sr=sr), librosa.feature.mfcc(y=mono, sr=sr, n_mfcc=13)])
    sync = librosa.util.sync(librosa.util.normalize(feat, axis=1), beats, aggregate=np.median)
    bounds = librosa.segment.agglomerative(sync, k)
    # (sections shorter than ~14 s are merged into the previous one below)                                      # section starts, in beat numbers
    bars = np.arange(phase, len(beats), 4); bounds = sorted({int(bars[np.argmin(np.abs(bars - b))]) for b in bounds} | {int(bars[0])})
    bt = librosa.frames_to_time(beats, sr=sr, hop_length=512); n = len(mono) / sr
    rms = librosa.feature.rms(y=mono)[0]; rt = librosa.times_like(rms, sr=sr); db = librosa.amplitude_to_db(rms, ref=np.max)
    out = []
    for i, b in enumerate(bounds):
        a = bt[b]; e = bt[bounds[i + 1]] if i + 1 < len(bounds) else n
        m = (rt >= a) & (rt < e); out.append(dict(a=float(a), b=float(e), db=float(db[m].mean()) if m.any() else -60.0))
    merged = []
    for c in out:
        if merged and (c['b'] - c['a'] < 14 or merged[-1]['b'] - merged[-1]['a'] < 14):
            m = merged[-1]; w1, w2 = m['b'] - m['a'], c['b'] - c['a']; m['db'] = (m['db'] * w1 + c['db'] * w2) / (w1 + w2); m['b'] = c['b']
        else: merged.append(dict(c))
    return float(np.atleast_1d(tempo)[0]), bt, merged


def _stereo(path):
    y, _ = librosa.load(path, sr=SR, mono=False); y = np.atleast_2d(y)
    return np.vstack([y, y]) if y.shape[0] == 1 else y


def make_bed(path, L, climax_at=None, xf_s=2.5):
    """A bed of L seconds from one track. With climax_at, the track's loudest section starts at that second."""
    y = _stereo(path); tempo, bt, sec = sections(y, SR); beat = 60 / tempo; n = int(L * SR); xf = int(xf_s * SR)
    top = int(np.argmax([c["db"] for c in sec])); calm = [i for i in range(len(sec)) if sec[i]["db"] <= np.median([c["db"] for c in sec]) and i < top] or [0]
    plan = []; t = 0.0; stretch = None
    if climax_at is not None:
        build = max(0, top - 1); need = climax_at - (sec[build]["b"] - sec[build]["a"])
        for i in range(build):
            Ls = sec[i]["b"] - sec[i]["a"]
            if t + Ls > need: break
            plan.append([sec[i]["a"], sec[i]["b"]]); t += Ls
        j = 0
        while need - t > beat * 2:
            c = sec[calm[j % len(calm)]]; j += 1; take = min(c["b"] - c["a"], need - t); take = int(take / beat) * beat
            if take < beat * 4: break
            plan.append([c["a"], c["a"] + take]); t += take
        plan.append([sec[build]["a"], sec[build]["b"]]); t += sec[build]["b"] - sec[build]["a"]
        slack = climax_at - t
        if abs(slack) > 0.02 and len(plan) > 1:
            a, b = plan[-2]; Lc = b - a; rate = Lc / (Lc + slack)
            stretch = (len(plan) - 2, librosa.effects.time_stretch(y[:, int(a * SR):int(b * SR)], rate=rate)); print(f"    nudged one section by {100 * (1 / rate - 1):+.1f}% to land the climax exactly")
        plan.append([sec[top]["a"], sec[top]["a"] + (L - climax_at) + 8])
    else:
        order = list(range(max(1, len(sec) - 1))); k = 0
        while t < L + 4:
            c = sec[order[k]] if k < len(order) else sec[calm[(k - len(order)) % len(calm)]]; k += 1
            plan.append([c["a"], c["b"]]); t += c["b"] - c["a"]
    bed = np.zeros((2, n + xf), dtype=np.float32); pos = 0
    for k, (a, b) in enumerate(plan):
        if stretch and stretch[0] == k: seg = np.hstack([stretch[1], y[:, int(b * SR):int(b * SR) + xf]]); adv = stretch[1].shape[1]
        else: seg = y[:, int(a * SR):min(int(b * SR) + xf, y.shape[1])].copy(); adv = int(round((b - a) * SR))
        m = seg.shape[1]; w = np.ones(m, dtype=np.float32)
        if k > 0: w[:xf] *= np.sin(np.linspace(0, np.pi / 2, xf)).astype(np.float32)
        if m > xf: w[-xf:] *= np.cos(np.linspace(0, np.pi / 2, xf)).astype(np.float32)
        e = min(pos + m, bed.shape[1]); bed[:, pos:e] += (seg * w)[:, :e - pos]; pos += adv
        if pos >= n: break
    bed = bed[:, :n]; bed /= (np.sqrt((bed ** 2).mean()) + 1e-9)                              # every track at the same loudness
    print(f"    {Path(path).name}: {tempo:.0f} BPM, {len(sec)} sections, {len(plan)} pieces for {L:.0f}s")
    return bed


def score(video, tracks, out, duck_db, fade_s):
    """tracks: three files for acts 1-2, acts 3-4 and acts 5-7 (the last one carries the climax into the final act)."""
    voice = load_audio(video); N = len(voice); total = N / SR; st = act_starts(); xs = 2.5
    cuts = [0.0, st[2], st[4], total]; print("music plan (changes land on the fades between acts):")
    bed = np.zeros((2, N), dtype=np.float32)
    for i, tr in enumerate(tracks):
        a, b = cuts[i], cuts[i + 1]; a0 = max(0, a - xs / 2); b0 = min(total, b + xs / 2)
        print(f"  acts {['1-2', '3-4', '5-7'][i]}  {a:.0f}-{b:.0f}s  {Path(tr).name}")
        piece = make_bed(tr, b0 - a0, climax_at=(st[6] - a0) if i == len(tracks) - 1 else None)
        m = piece.shape[1]; w = np.ones(m, dtype=np.float32); f = int(xs * SR)
        if i > 0: w[:f] *= np.sin(np.linspace(0, np.pi / 2, f)).astype(np.float32)
        if i < len(tracks) - 1: w[-f:] *= np.cos(np.linspace(0, np.pi / 2, f)).astype(np.float32)
        o = int(a0 * SR); e = min(o + m, N); bed[:, o:e] += (piece * w)[:, :e - o]
    hop = 512; rms = librosa.feature.rms(y=voice, frame_length=2048, hop_length=hop)[0]; vdb = librosa.amplitude_to_db(rms, ref=1.0)
    speaking = (vdb > -42).astype(np.float32); voice_db = float(np.median(vdb[speaking > 0]))
    k = int(0.35 * SR / hop) | 1; env = np.clip(np.convolve(speaking, np.ones(k) / k, mode="same") * 2, 0, 1)
    target = voice_db - 18 + duck_db * (1 - env); gain = 10 ** ((target - 0) / 20)                    # beds are normalised to 0 dB rms
    g = np.interp(np.arange(N), np.arange(len(gain)) * hop, gain).astype(np.float32)
    tt = np.arange(N) / SR; edge = np.minimum(tt / fade_s, (total - tt) / fade_s).clip(0, 1)
    music_track = (bed * g * edge).T
    print(f"narration {voice_db:.1f} dB while speaking; music about {voice_db - 18:.1f} dB under speech, rising {duck_db:.0f} dB in pauses")
    with tempfile.TemporaryDirectory() as d:
        w = Path(d) / "music.wav"; sf.write(w, music_track, SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-i", str(w), "-filter_complex",
                        "[0:a]aformat=channel_layouts=stereo[v];[v][1:a]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[a]",
                        "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", out], check=True)
    print("wrote", out)


if __name__ == "__main__":
    p = argparse.ArgumentParser(); s = p.add_subparsers(dest="cmd", required=True)
    a = s.add_parser("analyze"); a.add_argument("track")
    m = s.add_parser("mix"); m.add_argument("video"); m.add_argument("music"); m.add_argument("out")
    m.add_argument("--db", type=float, default=-22, help="music level with no speech, dB (default -22)")
    m.add_argument("--duck", type=float, default=9, help="extra dB to drop while narration speaks (default 9)")
    m.add_argument("--fade", type=float, default=3, help="fade in/out seconds (default 3)")
    c = s.add_parser("score"); c.add_argument("video"); c.add_argument("out"); c.add_argument("tracks", nargs=3, help="music for acts 1-2, acts 3-4, acts 5-7")
    c.add_argument("--duck", type=float, default=8, help="dB the music rises in pauses between sentences (default 8)")
    c.add_argument("--fade", type=float, default=3)
    r = p.parse_args()
    if r.cmd == "analyze": analyze(r.track)
    elif r.cmd == "mix": mix(r.video, r.music, r.out, r.db, r.duck, r.fade)
    else: score(r.video, r.tracks, r.out, r.duck, r.fade)
