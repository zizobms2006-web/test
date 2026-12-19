"""Writes out/reel10_en.srt and out/reel10_ar.srt from the real voice timings (mirrors src/timeline.ts)."""
import json

TS = json.load(open('src/vo_timestamps.json'))['lines']
beats = [  # line, dur, voOff, english, arabic chunks [(text, from_word or None)]
    ('V1', 2.8, 0.15, 'Ready? Start the timer!', [('جاهزين؟ شغّلوا التايمر!', None)]),
    ('V2', 2.9, 0.1, "But this challenge isn't about rushing your child.", [('بس التحدّي ده مش سباق بنضغط بيه على الطفل', None)]),
    ('V3', 4.25, 0.1, "It's about reading the question, focusing on each step, and answering calmly.",
     [('ده تدريب إنه ياخد باله من السؤال، ويركّز في الخطوة، ويجاوب بهدوء', None)]),
    ('V4', 3.9, 0.15, "Every child starts at their own pace, and that's okay.", [('كل طفل بيبدأ بسرعته، وده عادي جدًا', None)]),
    ('V5', 6.4, 0.03, 'With steady practice, clear steps, and tools like the abacus, kids can grow more confident with numbers.',
     [('ومع التدريب المستمر، وخطوات واضحة،', None), ('وأدوات زي الأباكس، الطفل بيتعامل مع الأرقام بثقة أكبر', 'tools')]),
    ('V6', 4.5, 0.1, "At Arab Shenmo, we don't start with speed. We start with understanding and focus.",
     [('في عرب شينمو، السرعة مش البداية.. البداية إنه يفهم ويركّز', None)]),
    ('V7', 5.45, 0.35, 'Message us on WhatsApp and book a free trial class.', [('كلّمونا على واتساب واحجزوا حصة تجريبية مجانية', None)]),
]

def ts(s):
    ms = int(round(s * 1000))
    return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'

en, ar, start = [], [], 0.0
for line, dur, off, text, chunks in beats:
    a = start + off
    b = min(start + dur, a + TS[line]['dur'] + 0.3)
    en.append((a, b, text))
    for i, (txt, w) in enumerate(chunks):
        ca = a if w is None else start + off + next(x[1] for x in TS[line]['words'] if x[0].lower().startswith(w))
        nxt = chunks[i + 1][1] if i + 1 < len(chunks) else None
        cb = b if nxt is None else start + off + next(x[1] for x in TS[line]['words'] if x[0].lower().startswith(nxt))
        ar.append((ca, cb, txt))
    start += dur

for path, items in [('out/reel10_en.srt', en), ('out/reel10_ar.srt', ar)]:
    with open(path, 'w', encoding='utf-8') as fh:
        for i, (a, b, t) in enumerate(items, 1):
            fh.write(f'{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n')
print(open('out/reel10_en.srt').read()[:400])
