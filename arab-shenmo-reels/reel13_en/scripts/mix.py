"""Builds the soundtrack from src/timeline.json.
Voice lines placed at their beat offsets (never stretched), original music ducked 17 dB
under the voice, synthesised soft pops / bead clicks / shutter clicks, then loudness
normalised to -14 LUFS with true peak <= -1 dBTP (ffmpeg loudnorm, two-pass)."""
import json, subprocess, sys, pathlib
import numpy as np

SR = 48000
root = pathlib.Path(__file__).resolve().parent.parent
tl = json.loads((root / "src/timeline.json").read_text())
FPS, TOTAL = tl["fps"], tl["total"]
N = int(round(TOTAL / FPS * SR))
build = root / "build/audio"; build.mkdir(parents=True, exist_ok=True)

def load(path, ch=1):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    return a.reshape(-1, ch) if ch > 1 else a

def place(buf, clip, t):
    i = int(round(t * SR)); j = min(len(buf), i + len(clip))
    if j > i: buf[i:j] += clip[: j - i]

# ---------- voice ----------
voice = np.zeros(N, np.float32)
active = []
for k, b in tl["beats"].items():
    line = b["line"]
    clip = load(root / f"build/vo/{line}_take1.wav")
    use = int(b["voUseSec"] * SR)
    clip = clip[:use].copy()
    fade = int(0.06 * SR); clip[-fade:] *= np.linspace(1, 0, fade)
    place(voice, clip, b["voStartSec"])
    w = b["words"]
    active.append((w[0]["start"] / FPS - 0.05, w[-1]["end"] / FPS + 0.1))

# ---------- music + ducking ----------
mus = load(root / "build/audio/music_take1.mp3", 2)[:N]
mus = np.pad(mus, ((0, max(0, N - len(mus))), (0, 0)))
tail = int(1.2 * SR); mus[N - tail:] *= np.linspace(1, 0, tail)[:, None]
# merge speech intervals that sit less than 1.2 s apart, so the bed stays down between lines
merged = []
for a, b in sorted(active):
    if merged and a - merged[-1][1] < 1.2: merged[-1][1] = max(merged[-1][1], b)
    else: merged.append([a, b])
DUCK = -17.0
target = np.zeros(N, np.float32)
for a, b in merged:
    target[max(0, int(a * SR)):min(N, int(b * SR))] = DUCK
# smooth: 120 ms attack (gain falls before speech), 350 ms release
g = np.empty(N, np.float32); cur = 0.0
att, rel = np.exp(-1 / (0.12 * SR)), np.exp(-1 / (0.35 * SR))
look = int(0.12 * SR)
tgt = np.concatenate([target[look:], np.zeros(look, np.float32)])  # look-ahead so the duck lands before the first syllable
for i in range(N):
    c = att if tgt[i] < cur else rel
    cur = tgt[i] + (cur - tgt[i]) * c
    g[i] = cur
music_gain_db = -1.5  # music and voice sit at about the same loudness before ducking
mus = mus * (10 ** ((g + music_gain_db) / 20))[:, None]

# ---------- sound effects (synthesised, original) ----------
rng = np.random.default_rng(13)
def env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / d)
def pop():
    n = int(0.12 * SR); t = np.arange(n) / SR
    f = 380 + 900 * np.exp(-t / 0.018)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.03)).astype(np.float32)
def click(pitch=1.0):
    n = int(0.08 * SR); t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * 2300 * pitch * t) * 0.6 + np.sin(2 * np.pi * 3500 * pitch * t) * 0.4) * env(n, 0.0005, 0.008)
    s += rng.normal(0, 1, n) * env(n, 0.0003, 0.003) * 0.5
    return s.astype(np.float32)
def shutter():
    n = int(0.1 * SR)
    s = rng.normal(0, 1, n) * (env(n, 0.0005, 0.006) + 0.6 * np.roll(env(n, 0.0005, 0.01), int(0.045 * SR)))
    return np.convolve(s, np.ones(6) / 6, "same").astype(np.float32)
def swish():
    n = int(0.35 * SR); t = np.arange(n) / SR
    s = rng.normal(0, 1, n); s = np.convolve(s, np.ones(30) / 30, "same")
    return (s * np.sin(np.pi * t / t[-1]) ** 2).astype(np.float32)

sfx = np.zeros(N, np.float32)
fr = lambda f: f / FPS
def add(clip, frame, db):
    place(sfx, clip * 10 ** (db / 20), fr(frame))
for k, frames in tl["heads"].items():
    for f in frames: add(pop(), f, -20)
b6 = tl["beats"]["b6"]["from"]
for off in (2, 18, 24): add(pop(), b6 + off, -26)          # end card bounce-ins
b1 = tl["beats"]["b1"]["from"]
for f in (13, 32, 51): add(shutter(), b1 + f, -24)          # camera snapshots
add(swish(), b1 + tl["beats"]["b1"]["words"][4]["start"] - 2, -26)  # polaroids scatter on "one"
b3 = tl["beats"]["b3"]["from"]
for i, f in enumerate((92, 96, 100, 104)): add(click(1 + 0.04 * i), b3 + f, -18)  # beads land on the rods
for f in (tl["heads"]["b3"][1], tl["heads"]["b3"][1] + 5): add(click(0.9), f, -22)  # "move"

# ---------- mix + loudness ----------
mix = mus + (voice + sfx)[:, None]
pre = build / "mix_pre.wav"; out = root / "build/audio/mix_final.wav"
def wav(path, arr, ch):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", str(ch), "-i", "-", "-c:a", "pcm_s24le", str(path)],
                   input=arr.astype(np.float32).tobytes(), check=True)
wav(pre, mix, 2)
wav(root / "out/reel13_en_voice.wav", voice, 1)
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(pre), "-af", "loudnorm=I=-13.6:TP=-1.3:LRA=11:print_format=json", "-f", "null", "-"],
                   capture_output=True, text=True).stderr
js = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = (f"loudnorm=I=-13.6:TP=-1.3:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:"
      f"measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(pre), "-af", af, "-ar", str(SR), "-c:a", "pcm_s24le", str(out)], check=True)
print("speech regions:", [(round(a, 2), round(b, 2)) for a, b in merged])
print("wrote", out)
