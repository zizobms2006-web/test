import type { ReelConfig, Shot } from "../types";

// Gloss PPF on a black Lexus ES. Fast, shiny, water and reflections.
// Times are seconds from the ElevenLabs word alignment of public/audio/gloss_vo.wav (natural speed, tempo 1.0).
// Lexus clips are HLG -> SDR converted (scripts/hlg2sdr.sh); playback never below 0.85x.

const L = (name: string, o: Partial<Shot> = {}): Shot => ({
  src: `media/lexus/${name}.mp4`,
  kind: "video",
  nativeW: 1080,
  nativeH: 1920,
  srcFps: 29.97,
  rate: 0.85,
  ...o,
});
const L4K = (name: string, o: Partial<Shot> = {}): Shot => L(name, { nativeW: 2160, nativeH: 3840, ...o });
const P = (name: string, o: Partial<Shot> = {}): Shot => ({
  src: `media/lexus/${name}.jpg`,
  kind: "image",
  nativeW: 4284,
  nativeH: 5712,
  zoomFrom: 1.0,
  zoomTo: 1.06,
  ...o,
});

export const glossLexus: ReelConfig = {
  id: "KMQ-Gloss-Lexus",
  durationSec: 31,
  mixSrc: "audio/gloss_mix.wav",
  vo: { src: "audio/gloss_vo.wav", tempo: 1 },
  music: { src: "audio/gloss_music.wav", gainDb: -14, duckDb: -10 },
  sfx: [
    { src: "audio/sfx_water.wav", at: 0.0, gainDb: -18 },
    { src: "audio/sfx_whoosh.wav", at: 1.2, gainDb: -15 },
    { src: "audio/sfx_whoosh.wav", at: 4.9, gainDb: -16 },
    { src: "audio/sfx_water.wav", at: 7.7, gainDb: -17 },
    { src: "audio/sfx_whoosh.wav", at: 12.85, gainDb: -16 },
    { src: "audio/sfx_impact.wav", at: 16.16, gainDb: -12 },
    { src: "audio/sfx_impact.wav", at: 18.88, gainDb: -12 },
    { src: "audio/sfx_whoosh.wav", at: 21.3, gainDb: -16 },
    { src: "audio/sfx_whoosh.wav", at: 24.7, gainDb: -16 },
    { src: "audio/sfx_boom.wav", at: 26.0, gainDb: -10 },
  ],
  speech: [
    [0.1, 4.96],
    [5.04, 12.88],
    [13.09, 21.44],
    [21.52, 24.8],
    [24.88, 29.04],
  ],
  titles: [
    { text: "هذي مو بوية", at: 1.6, until: 2.95, y: 1380, size: 104 },
    { text: "فيلم حماية لامع", at: 3.44, until: 4.96, highlight: "لامع", y: 1380, size: 104 },
    { text: "ضمان 10 سنين", at: 23.32, until: 24.8, highlight: "10", y: 330, size: 88 },
  ],
  captions: [
    { text: "شايف هاللمعة؟", at: 0.16, until: 1.3, y: 1420 },
    { text: "يخلي سيارتك كأنها\nطالعة من الوكالة", at: 5.04, until: 7.7, y: 1380 },
    { text: "والخدوش الخفيفة تروح\nلحالها مع الحرارة", at: 10.24, until: 12.88, y: 1380 },
  ],
  scenes: [
    {
      type: "hexReveal",
      from: 0,
      to: 2.28,
      before: L4K("IMG_3341", { fadeFromBlack: 0.6, zoomFrom: 1.0, zoomTo: 1.08 }),
      after: L4K("IMG_3338", { startSec: 0.3, zoomFrom: 1.12, zoomTo: 1.0 }),
      revealAt: 1.36, // "ترى"
      revealDur: 0.6,
    },
    {
      // orbit around the car: front 3/4 -> front -> rear -> hood reflections
      type: "orbit",
      from: 2.28, // "جديدة"
      to: 5.04,
      shots: [
        { shot: P("IMG_3360", { plateStatic: [[0.115, 0.633, 0.14, 0.105]] }), at: 2.28 },
        { shot: P("IMG_3363", { plateStatic: [[0.731, 0.608, 0.139, 0.093]], blurStatic: [[0.54, 0.255, 0.045, 0.055]] }), at: 3.04 }, // "هذا"
        { shot: P("IMG_3365", { plateStatic: [[0.4, 0.588, 0.205, 0.09]] }), at: 3.92 }, // "حماية"
        { shot: L4K("IMG_3344", { startSec: 2, zoomFrom: 1.0, zoomTo: 1.08 }), at: 4.36 }, // "لامع!"
      ],
    },
    {
      type: "heroFull",
      from: 5.04, // "يخلي"
      to: 7.8,
      shot: L4K("IMG_3342", { startSec: 1, zoomFrom: 1.0, zoomTo: 1.1, anchorY: 0.4 }),
    },
    {
      type: "splitStack",
      from: 7.8, // "ويحمي"
      to: 12.95,
      bands: [
        { shot: L("IMG_3337", { rate: 1 }), at: 7.8 },
        { shot: L4K("IMG_3343", { startSec: 4, zoomFrom: 1.0, zoomTo: 1.06 }), at: 8.72 }, // "الحصى"
        { shot: L4K("IMG_3344", { startSec: 8, zoomFrom: 1.25, zoomTo: 1.35, anchorX: 0.5, anchorY: 0.6 }), at: 9.32 }, // "والخدوش"
      ],
      titles: [{ text: "حماية من الحصى والخدوش", at: 8.72, until: 10.2, highlight: "الحصى", y: 640, size: 84 }],
    },
    {
      type: "offerStage",
      from: 12.95, // "وعرض"
      to: 21.44,
      background: P("IMG_3359", { zoomFrom: 1.0, zoomTo: 1.07, anchorX: 0.45, anchorY: 0.55, plateStatic: [[0.192, 0.644, 0.135, 0.097]] }),
      title: { text: "عرض نهاية السنة", at: 13.09, until: 21.34, highlight: "السنة", y: 400, size: 96 },
      cards: [
        { label: "السيدان", price: 5199, currency: "ريال", at: 15.2, countAt: 15.76 },
        { label: "الكبيرة", price: 5699, currency: "ريال", at: 17.96, countAt: 18.48 },
      ],
    },
    {
      type: "hexCluster",
      from: 21.44, // "ومعها"
      to: 24.85,
      main: [{ shot: L4K("IMG_3340", { startSec: 1, zoomFrom: 1.3, zoomTo: 1.4, anchorX: 0.25, anchorY: 0.6 }), at: 21.44 }],
      cells: [
        { shot: L("IMG_3339", { startSec: 2 }), at: 21.92 }, // "سبع"
        { shot: L("IMG_3331", { startSec: 1 }), at: 22.16 }, // "خدمات"
        { shot: L("IMG_3333", { startSec: 2 }), at: 22.6 }, // "مجانية"
      ],
      title: { text: "7 خدمات مجانية", at: 21.92, until: 23.26, highlight: "مجانية", y: 330, size: 88 },
    },
    {
      type: "logoCTA",
      from: 24.85, // "العرض"
      to: 31,
      finish: "gloss",
      faceAt: 26.05,
      offerLine: { text: "العرض لين نهاية ديسمبر 2026", at: 25.0, until: 31, y: 1290, size: 50 },
      button: { text: "أرسل موديل سيارتك", at: 26.6, pulseAt: 27.96 },
    },
  ],
};
