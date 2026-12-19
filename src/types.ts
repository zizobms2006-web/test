// All per-reel data lives in src/reels/*.ts. Components read only from these types.

export type PlateBox = [x: number, y: number, w: number, h: number]; // normalized to source frame

export type Shot = {
  src: string; // path under public/
  kind: "video" | "image";
  nativeW: number; // source size after rotation
  nativeH: number;
  srcFps?: number; // video only
  startSec?: number; // in-point in the source (seconds)
  rate?: number; // playback rate (Yukon >= 0.5, Lexus >= 0.85)
  zoomFrom?: number; // 1 = cover-fit in its frame
  zoomTo?: number;
  anchorX?: number; // 0..1 transform origin inside the source
  anchorY?: number;
  driftX?: number; // px over the shot, gentle camera move
  driftY?: number;
  fadeFromBlack?: number; // seconds of exposure ramp at the head
  plateTrack?: string; // key into src/plates registry (tracked boxes)
  plateStatic?: PlateBox[]; // fixed boxes (photos)
  blurStatic?: PlateBox[]; // fixed blur patches (reflections of other plates)
};

export type TimedText = {
  text: string;
  at: number; // seconds
  until: number;
  highlight?: string; // single word shown in accent color
  y?: number; // px from top for the line's center
  size?: number;
};

export type Cue = { shot: Shot; at: number; until?: number };

export type Scene =
  | { type: "orbit"; from: number; to: number; shots: Cue[] } // camera-orbit montage around the car
  | { type: "heroFull"; from: number; to: number; shot: Shot; title?: TimedText }
  | { type: "hexReveal"; from: number; to: number; before: Shot; after: Shot; revealAt: number; revealDur: number; title?: TimedText }
  | { type: "hexCluster"; from: number; to: number; main: Cue[]; cells: Cue[]; title?: TimedText }
  | { type: "splitStack"; from: number; to: number; bands: Cue[]; titles: TimedText[] }
  | {
      type: "offerStage";
      from: number;
      to: number;
      background: Shot;
      title: TimedText;
      cards: { label: string; price: number; currency: string; at: number; countAt: number }[];
    }
  | {
      type: "logoCTA";
      from: number;
      to: number;
      finish: "matte" | "gloss";
      faceAt: number; // seconds (absolute) when the logo faces the camera
      offerLine: TimedText;
      button: { text: string; at: number; pulseAt: number };
    };

export type AudioCue = { src: string; at: number; gainDb: number };

export type ReelConfig = {
  id: string;
  durationSec: number;
  mixSrc: string; // pre-mixed final audio (VO + ducked music + SFX), see scripts/mix.mjs
  vo: { src: string; tempo: number };
  music: { src: string; gainDb: number; duckDb: number };
  sfx: AudioCue[];
  speech: [number, number][]; // VO speech intervals for ducking (seconds, after tempo)
  captions: TimedText[];
  titles?: TimedText[]; // reel-level titles that span scene cuts
  scenes: Scene[];
};
