import tl from "./timeline.json";

export const TL = tl;
export const FPS = tl.fps;

export const C = {
  cream: "#FFF6E5",
  orange: "#F58220",
  yellow: "#FFC83D",
  teal: "#1F9E8F",
  sky: "#4FB3E8",
  pink: "#F06C8B",
  dark: "#352C4D",
  white: "#FFFFFF",
};

export const FONT_HEAD = "'Baloo Bhaijaan 2', sans-serif";
export const FONT_SUB = "'Cairo', sans-serif";
export const FONT_LATIN = "'Montserrat', sans-serif";

export type BeatKey = "b1" | "b2" | "b3" | "b4" | "b5" | "b6";
export const beat = (k: BeatKey) => tl.beats[k];
/** headline reveal frames, relative to the beat start */
export const heads = (k: BeatKey) => tl.heads[k].map((g) => g - tl.beats[k].from);
/** a voice word's start frame, relative to the beat start */
export const wordAt = (k: BeatKey, i: number) => tl.beats[k].words[i].start - tl.beats[k].from;
