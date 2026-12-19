// Every time is in seconds. Beat lengths come from the real voiceover (see vo_timestamps.json).
import ts from './vo_timestamps.json';

export const FPS = 30;
export const f = (s: number) => Math.round(s * FPS);

export const C = {
  cream: '#FFF6E5',
  orange: '#F58220',
  yellow: '#FFC83D',
  teal: '#1F9E8F',
  sky: '#4FB3E8',
  pink: '#F06C8B',
  dark: '#352C4D',
};

type Line = keyof typeof ts.lines;

export type Beat = {
  id: number;
  start: number;
  dur: number;
  vo: Line;
  voOff: number; // voice start inside the beat
  sub: string;
};

const B = (id: number, dur: number, vo: Line, voOff: number, sub: string) => ({id, dur, vo, voOff, sub});

const raw = [
  B(1, 2.8, 'V1', 0.15, 'جاهزين؟ شغّلوا التايمر!'),
  B(2, 2.9, 'V2', 0.1, 'بس التحدّي ده مش سباق بنضغط بيه على الطفل'),
  B(3, 4.25, 'V3', 0.1, 'ده تدريب إنه ياخد باله من السؤال، ويركّز في الخطوة، ويجاوب بهدوء'),
  B(4, 3.9, 'V4', 0.15, 'كل طفل بيبدأ بسرعته، وده عادي جدًا'),
  B(5, 6.4, 'V5', 0.03, 'ومع التدريب المستمر، وخطوات واضحة، وأدوات زي الأباكس، الطفل بيتعامل مع الأرقام بثقة أكبر'),
  B(6, 4.5, 'V6', 0.1, 'في عرب شينمو، السرعة مش البداية.. البداية إنه يفهم ويركّز'),
  B(7, 5.45, 'V7', 0.35, 'كلّمونا على واتساب واحجزوا حصة تجريبية مجانية'),
];

export const BEATS: Beat[] = (() => {
  let t = 0;
  return raw.map((b) => {
    const out = {...b, start: t};
    t += b.dur;
    return out;
  });
})();

export const TOTAL = BEATS.reduce((a, b) => a + b.dur, 0);
export const TOTAL_FRAMES = f(TOTAL);

/** Time (in seconds, relative to its beat) at which a spoken word starts. nth = which occurrence. */
export const wordAt = (beat: Beat, word: string, nth = 0) => {
  const words = ts.lines[beat.vo].words as [string, number, number][];
  const hits = words.filter((w) => w[0].replace(/[^\w']/g, '').toLowerCase() === word.toLowerCase());
  if (!hits[nth]) throw new Error(`word ${word} not in ${beat.vo}`);
  return beat.voOff + hits[nth][1];
};

export const voEnd = (beat: Beat) => beat.voOff + ts.lines[beat.vo].dur;
