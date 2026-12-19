import type { ReelConfig, Shot } from "../types";

// Matte PPF on a black GMC Yukon. Heavy, calm, imposing.
// All times are seconds, taken from the ElevenLabs word alignment of public/audio/matte_vo.wav (tempo 1.0).

const Y = (name: string, o: Partial<Shot> = {}): Shot => ({
  src: `media/yukon/${name}.mp4`,
  kind: "video",
  nativeW: 1584,
  nativeH: 2816,
  srcFps: 60,
  rate: 0.5,
  ...o,
});
const Y4K = (name: string, o: Partial<Shot> = {}): Shot => Y(name, { nativeW: 2160, nativeH: 3840, ...o });

export const matteYukon: ReelConfig = {
  id: "KMQ-Matte-Yukon",
  durationSec: 26.5,
  mixSrc: "audio/matte_mix.wav",
  vo: { src: "audio/matte_vo.wav", tempo: 1 },
  music: { src: "audio/matte_music.wav", gainDb: -15, duckDb: -10 },
  sfx: [
    { src: "audio/sfx_whoosh.wav", at: 1.2, gainDb: -14 },
    { src: "audio/sfx_whoosh.wav", at: 4.6, gainDb: -16 },
    { src: "audio/sfx_impact.wav", at: 11.52, gainDb: -12 },
    { src: "audio/sfx_impact.wav", at: 14.56, gainDb: -12 },
    { src: "audio/sfx_whoosh.wav", at: 16.8, gainDb: -16 },
    { src: "audio/sfx_whoosh.wav", at: 20.3, gainDb: -16 },
    { src: "audio/sfx_boom.wav", at: 21.6, gainDb: -10 },
  ],
  speech: [
    [0.1, 4.55],
    [4.75, 8.4],
    [8.55, 16.95],
    [16.9, 20.45],
    [20.45, 24.7],
  ],
  titles: [
    { text: "هذي مو بوية", at: 1.68, until: 2.75, y: 1380, size: 104 },
    { text: "فيلم حماية مطفي", at: 3.2, until: 4.65, highlight: "مطفي", y: 1380, size: 104 },
  ],
  captions: [
    { text: "شايف هالهيبة؟", at: 0.16, until: 1.25, y: 1420 },
    { text: "يغيّر شكل سيارتك", at: 4.8, until: 6.15, y: 330 },
  ],
  scenes: [
    {
      type: "hexReveal",
      from: 0,
      to: 2.12,
      before: Y("IMG_5108", { plateTrack: "IMG_5108", fadeFromBlack: 0.9, zoomFrom: 1.0, zoomTo: 1.06, anchorX: 0.6, anchorY: 0.45 }),
      after: Y4K("IMG_5123", { zoomFrom: 1.1, zoomTo: 1.0, plateTrack: "IMG_5123" }),
      revealAt: 1.36, // "ترى"
      revealDur: 0.6,
    },
    {
      // camera circles the car: front-left 3/4 -> rear-left 3/4 -> rear -> front 3/4 hero
      type: "orbit",
      from: 2.12, // "بوية"
      to: 4.75,
      shots: [
        { shot: Y4K("IMG_5122", { startSec: 0.3, plateTrack: "IMG_5122" }), at: 2.12 },
        { shot: Y4K("IMG_5121", { startSec: 0.2, plateTrack: "IMG_5121" }), at: 2.8 }, // "هذا"
        { shot: Y4K("IMG_5119", { startSec: 0.4, plateTrack: "IMG_5119" }), at: 3.45 },
        { shot: Y("IMG_5109", { zoomFrom: 1.0, zoomTo: 1.06, anchorX: 0.55, anchorY: 0.45 }), at: 4.0 }, // "مطفي"
      ],
    },
    {
      type: "hexCluster",
      from: 4.75, // "يغيّر"
      to: 8.55,
      main: [
        { shot: Y4K("IMG_5125", { zoomFrom: 1.0, zoomTo: 1.08 }), at: 4.75 },
        // anchored to the top and zoomed >= 1.1 so the bottom 9% (plate) stays out of frame
        { shot: Y4K("IMG_5126", { zoomFrom: 1.12, zoomTo: 1.2, anchorY: 0 }), at: 6.28 }, // "ويحمي"
      ],
      cells: [
        { shot: Y("IMG_5107", { zoomFrom: 2.0, zoomTo: 2.2, anchorX: 0.42, anchorY: 0.56 }), at: 7.2 }, // "الحصى"
        { shot: Y("IMG_5106", { zoomFrom: 1.3, zoomTo: 1.4, anchorX: 0.5, anchorY: 0.4 }), at: 7.4 },
        { shot: Y("IMG_5105", { zoomFrom: 1.0, zoomTo: 1.08 }), at: 7.6 }, // "والخدوش"
      ],
      title: { text: "حماية من الحصى والخدوش", at: 6.28, until: 8.45, y: 330, size: 84 },
    },
    {
      type: "offerStage",
      from: 8.55, // "وعرض"
      to: 16.95,
      background: {
        src: "media/yukon/IMG_3674.jpg",
        kind: "image",
        nativeW: 4284,
        nativeH: 5712,
        zoomFrom: 1.0,
        zoomTo: 1.07,
        anchorX: 0.55,
        anchorY: 0.55,
        plateStatic: [[0.689, 0.585, 0.127, 0.078]],
        blurStatic: [[0.5, 0.035, 0.14, 0.05]],
      },
      title: { text: "عرض نهاية السنة", at: 8.61, until: 16.85, highlight: "السنة", y: 400, size: 96 },
      cards: [
        { label: "السيدان", price: 5599, currency: "ريال", at: 10.56, countAt: 11.12 },
        { label: "الكبيرة", price: 5999, currency: "ريال", at: 13.44, countAt: 14.16 },
      ],
    },
    {
      type: "splitStack",
      from: 16.95, // "ومعها"
      to: 20.45,
      // one band per service: body film, wheels, headlights/body sides
      bands: [
        { shot: { src: "media/yukon/IMG_5060.mp4", kind: "video", nativeW: 1080, nativeH: 1920, srcFps: 30, rate: 1, startSec: 6 }, at: 16.95 },
        { shot: { src: "media/yukon/wheel.mp4", kind: "video", nativeW: 1080, nativeH: 1920, srcFps: 30, rate: 1, startSec: 0.5 }, at: 17.44 }, // "سبع"
        { shot: { src: "media/yukon/IMG_5101.mp4", kind: "video", nativeW: 2816, nativeH: 1584, srcFps: 60, rate: 0.5, startSec: 0, zoomFrom: 1.0, zoomTo: 1.06 }, at: 18.2 },
      ],
      titles: [
        { text: "7 خدمات مجانية", at: 17.44, until: 20.35, highlight: "مجانية", y: 640, size: 88 },
        { text: "ضمان 7 سنين", at: 19.44, until: 20.35, y: 1280, size: 88 },
      ],
    },
    {
      type: "logoCTA",
      from: 20.45, // "العرض"
      to: 26.5,
      finish: "matte",
      faceAt: 21.65,
      offerLine: { text: "العرض لين نهاية ديسمبر 2026", at: 20.6, until: 26.5, y: 1290, size: 50 },
      button: { text: "أرسل موديل سيارتك", at: 22.2, pulseAt: 23.56 },
    },
  ],
};
