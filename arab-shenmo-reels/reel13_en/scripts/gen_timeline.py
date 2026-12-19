"""Builds src/timeline.json: every beat, voice placement, word time, headline,
subtitle cue and sound effect, in frames at 30 fps. Read by Remotion and by mix.py."""
import json, pathlib
FPS = 30
root = pathlib.Path(__file__).resolve().parent.parent
vo = json.loads((root / "src/vo_timestamps.json").read_text())

# beat length (s), voice offset inside the beat (s), voice line
BEATS = [("b1", 3.40, 0.80, "V1"), ("b2", 5.20, 0.10, "V2"), ("b3", 6.90, 0.15, "V3"),
         ("b4", 4.85, 0.15, "V4"), ("b5", 5.35, 0.30, "V5"), ("b6", 8.64, 0.30, "V6")]
f = lambda s: int(round(s * FPS))

beats, t = {}, 0.0
for name, length, off, line in BEATS:
    start = f(t); end = f(t + length)
    vstart = t + off
    words = [{"w": w, "start": f(vstart + a), "end": f(vstart + b)} for w, a, b in vo[line]["words"]]
    use = vo[line].get("use_until", vo[line]["duration"])
    beats[name] = {"from": start, "dur": end - start, "line": line, "voFrom": f(vstart),
                   "voStartSec": round(vstart, 4), "voUseSec": use, "words": words}
    t += length
total = f(t)

def word(b, i):  # global frame of the i-th word of beat b
    return beats[b]["words"][i]["start"]

# Arabic subtitle cues: (beat, first word index, last word index, text). Text is the exact script, split at phrase breaks.
SUBS = [
    ("b1", 0, 5, "التطوّر مش بيحصل في لقطة واحدة"),
    ("b2", 0, 5, "بيحصل لما الطفل يحاول،"),
    ("b2", 6, 13, "ويغلط، ويصحّح، ويرجع يجرّب تاني"),
    ("b3", 0, 10, "مع الأباكس، الرقم مش بس مكتوب على ورقة.."),
    ("b3", 11, 19, "ده حاجة بيشوفها ويحرّكها ويركّز فيها"),
    ("b4", 0, 9, "في عرب شينمو، الطفل بيتعلّم خطوة خطوة،"),
    ("b4", 10, 16, "في جو بيشجّعه"),
    ("b5", 0, 6, "كل طفل بيبدأ من نقطة.."),
    ("b5", 7, 13, "والمهم إن الرحلة تبقى صح"),
    ("b6", 0, 5, "حابين تشوفوا التجربة؟"),
    ("b6", 6, 15, "كلّمونا على واتساب واحجزوا حصة تجريبية مجانية"),
]
subs = []
for b, i0, i1, text in SUBS:
    ws = beats[b]["words"]
    subs.append({"text": text, "from": ws[i0]["start"] - 2, "to": ws[i1]["end"] + 8})
# keep cues from overlapping
for a, b2 in zip(subs, subs[1:]):
    a["to"] = min(a["to"], b2["from"])
# English cues for the .srt, same split points
EN = {
    "b1": [(0, 5)], "b2": [(0, 5), (6, 13)], "b3": [(0, 10), (11, 19)],
    "b4": [(0, 9), (10, 16)], "b5": [(0, 6), (7, 13)], "b6": [(0, 5), (6, 15)],
}
subs_en = []
for b, ranges in EN.items():
    ws = beats[b]["words"]
    for i0, i1 in ranges:
        subs_en.append({"text": " ".join(w["w"] for w in ws[i0:i1 + 1]).replace("...", "."),
                        "from": ws[i0]["start"] - 2, "to": ws[i1]["end"] + 8})
for a, b2 in zip(subs_en, subs_en[1:]):
    a["to"] = min(a["to"], b2["from"])

# headline word reveals: global frame each headline word appears (on the spoken word, never before)
heads = {
    "b1": [word("b1", 0)],                                   # Progress
    "b2": [word("b2", 5), word("b2", 6), word("b2", 9), word("b2", 12)],  # tries / gets / fixes / tries again
    "b3": [word("b3", 15), word("b3", 16), word("b3", 18)],  # see / move / focus
    "b4": [word("b4", 5)],                                   # one (step)
    "b5": [word("b5", 7)],                                   # What (matters)
    "b6": [word("b6", 11)],                                  # book
}

timeline = {"fps": FPS, "width": 1080, "height": 1920, "total": total,
            "beats": beats, "subs": subs, "subsEn": subs_en, "heads": heads}
(root / "src/timeline.json").write_text(json.dumps(timeline, ensure_ascii=False, indent=1))
print("total", total, "frames =", round(total / FPS, 3), "s")
for k, v in beats.items():
    print(k, v["from"], v["dur"], "vo@", v["voFrom"], "heads", heads[k])
