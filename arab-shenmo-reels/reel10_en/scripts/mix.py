"""Builds the Reel 10 soundtrack: voice + ducked music + original synthesized SFX.

Run from reel10_en/:  python3 scripts/mix.py
Writes build/mix_raw.wav (pre-loudness) and build/vo_track.wav (voice only, on the timeline).
All SFX are synthesized here (no samples). Timings come from src/vo_timestamps.json and
mirror src/timeline.ts.
"""
import json, subprocess, numpy as np

SR = 48000
TS = json.load(open('src/vo_timestamps.json'))['lines']

# --- timeline (must match src/timeline.ts) ---
beats = [  # (line, dur, voOff)
    ('V1', 2.8, 0.15), ('V2', 2.9, 0.1), ('V3', 4.25, 0.1), ('V4', 3.9, 0.15),
    ('V5', 6.4, 0.03), ('V6', 4.5, 0.1), ('V7', 5.45, 0.35),
]
starts = np.concatenate([[0], np.cumsum([b[1] for b in beats])[:-1]])
TOTAL = sum(b[1] for b in beats)
N = int(round(TOTAL * SR))
B = {b[0]: (s, b[2]) for b, s in zip(beats, starts)}

def word(line, w, nth=0):
    s, off = B[line]
    hits = [x for x in TS[line]['words'] if ''.join(c for c in x[0] if c.isalnum() or c == "'").lower() == w.lower()]
    return s + off + hits[nth][1]

def decode(path, ch):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, dtype=np.float32)
    return a.reshape(-1, ch) if ch > 1 else a

def db(x):
    return 10 ** (x / 20)

# --- voice on the timeline ---
vo = np.zeros(N, np.float32)
active = []
for line, dur, off in beats:
    a = decode(f'build/vo/{line}.mp3', 1)
    i = int(round((B[line][0] + off) * SR))
    n = min(len(a), N - i)
    vo[i:i + n] += a[:n]
    for _, ws, we in TS[line]['words']:
        active.append((B[line][0] + off + ws, B[line][0] + off + we))

# --- music, ducked 17 dB under the voice ---
mus = decode('build/music.mp3', 2)[:N]
if len(mus) < N:
    mus = np.vstack([mus, np.zeros((N - len(mus), 2), np.float32)])
# merge spoken regions with small gaps, pad a little
active.sort()
regions = []
for s, e in active:
    s, e = s - 0.06, e + 0.12
    if regions and s - regions[-1][1] < 0.35:
        regions[-1][1] = max(regions[-1][1], e)
    else:
        regions.append([s, e])
duck = np.zeros(N, np.float32)
for s, e in regions:
    duck[max(0, int(s * SR)):min(N, int(e * SR))] = 1
# smooth: ~80 ms attack, ~250 ms release (one-pole both directions)
# fast path: compute envelope on a 1 kHz control rate, then upsample
CR = 1000
duck_c = duck[:: SR // CR].astype(np.float64)
env = np.zeros_like(duck_c); acc = 0.0
att, rel = np.exp(-1 / (CR * 0.08)), np.exp(-1 / (CR * 0.25))
for i, v in enumerate(duck_c):
    a = att if v > acc else rel
    acc = a * acc + (1 - a) * v
    env[i] = acc
env = np.interp(np.arange(N) / SR, np.arange(len(env)) / CR, env).astype(np.float32)
DUCK_DB = 17.0
mus_gain = db(-env * DUCK_DB)
# fade the music out over the last 0.7 s, fade in over 30 ms
fade = np.ones(N, np.float32)
fo = int(0.7 * SR); fade[-fo:] = np.linspace(1, 0, fo) ** 1.5
fade[: int(0.03 * SR)] = np.linspace(0, 1, int(0.03 * SR))
mus = mus * (mus_gain * fade)[:, None]

# --- synthesized SFX ---
rng = np.random.default_rng(10)
t = lambda d: np.arange(int(d * SR)) / SR
sfx = np.zeros(N, np.float32)

def place(sig, at, gain_db=0.0):
    i = int(round(at * SR))
    if i >= N: return
    n = min(len(sig), N - i)
    sfx[i:i + n] += sig[:n] * db(gain_db)

def beep():  # stopwatch start beep, two short square-ish pips
    x = t(0.09); s = np.sign(np.sin(2 * np.pi * 2600 * x)) * 0.25 + np.sin(2 * np.pi * 2600 * x) * 0.5
    s *= np.minimum(1, x / 0.004) * np.exp(-x / 0.06)
    return s

def tick(pitch=1.0):  # woodblock tick
    x = t(0.06)
    s = np.sin(2 * np.pi * 1800 * pitch * x) * np.exp(-x / 0.012) + 0.4 * np.sin(2 * np.pi * 3300 * pitch * x) * np.exp(-x / 0.006)
    return s * 0.6

def pop():  # soft bubbly pop for headlines
    x = t(0.12); f = 900 * np.exp(-x / 0.03) + 300
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x / 0.035) * 0.55

def bead():  # bead click: two quick wooden knocks
    out = np.zeros(int(0.07 * SR))
    for k, d in enumerate([0.0, 0.018]):
        x = t(0.04); n = rng.standard_normal(len(x))
        s = (np.sin(2 * np.pi * (2300 + 400 * k) * x) * 0.7 + n * 0.25) * np.exp(-x / 0.007)
        i = int(d * SR); out[i:i + len(s)] += s[: len(out) - i]
    return out * 0.6

def sparkle():  # check mark / stars
    x = t(0.45); s = np.zeros_like(x)
    for k, fr in enumerate([1568, 2093, 2637]):
        xs = np.clip(x - k * 0.06, 0, None)
        s += np.sin(2 * np.pi * fr * xs) * np.exp(-xs / 0.12) * (x >= k * 0.06)
    return s * 0.3

# beat 1: beep on the first frame
place(beep(), 0.0, -6)
# ticking: steady tick-tock, slows and softens under "isn't about rushing", stops at beat 6
slow_from, slow_to = word('V2', "isn't"), word('V2', 'child') + 0.4
b6 = B['V6'][0]
tt, k = 0.5, 0
while tt < b6 - 0.05:
    if tt < slow_from:
        iv, g = 0.5, -15
    else:
        p = min(1, (tt - slow_from) / (slow_to - slow_from))
        iv, g = 0.5 + 0.5 * p, -15 - 11 * p
    place(tick(1.0 if k % 2 == 0 else 0.8), tt, g)
    tt += iv; k += 1

# headline pops (on the spoken word)
pops = [word('V1', 'Ready'), word('V2', 'rushing'), word('V3', 'question'), word('V3', 'step'), word('V3', 'answering'),
        word('V4', 'Every'), word('V4', 'own'), word('V5', 'steps'), word('V6', 'understanding'),
        word('V7', 'WhatsApp'), word('V7', 'free')]
for p in pops:
    place(pop(), p, -12)
place(pop(), word('V1', 'timer'), -16)  # star sticker

# bead clicks: beat 5 cuts + 3D abacus moves
s5 = B['V5'][0]
for c in [0.9, 1.9, 2.9, 5.4]:
    place(bead(), s5 + c, -9)
for m in [0.2, 0.5, 0.8, 1.1, 1.4]:
    place(bead(), s5 + 2.9 + m, -11)
# beat 4 bead bars (orange row, light)
b4 = word('V4', 'starts')
for i in range(10):
    place(bead(), b4 + 0.2 + i * 0.2, -20)

# beat 6: check mark draws on the freeze, stars pop
fr = B['V6'][0] + 69 / 30
place(sparkle(), fr, -10)
place(pop(), fr + 0.15, -16)
place(pop(), fr + 0.3, -16)

# end card bounce pops
e = B['V7'][0]
for d in [0.05, 0.25]:
    place(pop(), e + d, -16)

# --- sum ---
mix = mus * db(-4.0) + (vo * db(0.0))[:, None] + (sfx * db(-3.0))[:, None]
peak = np.abs(mix).max()
if peak > 0.95:
    mix *= 0.95 / peak

def write(path, arr):
    arr = np.ascontiguousarray(arr, dtype=np.float32)
    ch = 1 if arr.ndim == 1 else arr.shape[1]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-c:a', 'pcm_f32le', path],
                   input=arr.tobytes(), check=True)

write('build/mix_raw.wav', mix)
write('build/vo_track.wav', vo)
# report the duck depth actually applied
print(f'total {TOTAL:.2f}s, duck {DUCK_DB} dB, voice regions {len(regions)}, peak {peak:.3f}')
