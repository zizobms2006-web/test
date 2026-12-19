"""Pre-mix VO + ducked music + SFX into public/<mixSrc>, loudness-normalized (-14 LUFS, TP <= -1.5 dB).
Usage: python3 scripts/mix.py matte-yukon"""
import json, subprocess, sys, re
name = sys.argv[1]
cfg = json.loads(subprocess.check_output(["node", "--experimental-strip-types", "--no-warnings", "scripts/dump-config.mjs", name]))
dur = cfg["durationSec"]
inputs = ["-i", "public/" + cfg["vo"]["src"], "-i", "public/" + cfg["music"]["src"]]
for s in cfg["sfx"]:
    inputs += ["-i", "public/" + s["src"]]
mg = cfg["music"]["gainDb"]
fc = [
    "[0:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:%.3f,asplit=2[vo][vosc]" % dur,
    # music: gain, fade out at end, duck under VO with a sidechain compressor
    "[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=%.1fdB,afade=t=in:d=0.4,afade=t=out:st=%.3f:d=1.6,apad,atrim=0:%.3f[mus]" % (mg, dur - 1.6, dur),
    "[mus][vosc]sidechaincompress=threshold=0.02:ratio=6:attack=25:release=350:makeup=1[duck]",
]
labels = ["[vo]", "[duck]"]
for i, s in enumerate(cfg["sfx"]):
    ms = int(s["at"] * 1000)
    fc.append("[%d:a]aresample=48000,aformat=channel_layouts=stereo,volume=%.1fdB,adelay=%d|%d,apad,atrim=0:%.3f[s%d]" % (i + 2, s["gainDb"], ms, ms, dur, i))
    labels.append("[s%d]" % i)
fc.append("%samix=inputs=%d:normalize=0:duration=first[mix]" % ("".join(labels), len(labels)))
base = ["ffmpeg", "-y", "-hide_banner"] + inputs + ["-filter_complex"]
# pass 1: measure
g1 = ";".join(fc + ["[mix]loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json[out]"])
r = subprocess.run(base + [g1, "-map", "[out]", "-f", "null", "-"], capture_output=True, text=True)
m = json.loads(re.findall(r"\{[^{}]+\}", r.stderr)[-1])
g2 = ";".join(fc + ["[mix]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true,aresample=48000[out]" % (m["input_i"], m["input_tp"], m["input_lra"], m["input_thresh"], m["target_offset"])])
out = "public/" + cfg["mixSrc"]
subprocess.run(base + [g2, "-map", "[out]", "-c:a", "pcm_s24le", "-ar", "48000", out], check=True, capture_output=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True)
print(out, "\n".join(l for l in r.stderr.splitlines()[-12:] if l.strip()))
