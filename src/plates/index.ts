import IMG_5123 from "./IMG_5123.json";
import IMG_5108 from "./IMG_5108.json";
import IMG_5122 from "./IMG_5122.json";
import IMG_5121 from "./IMG_5121.json";
import IMG_5119 from "./IMG_5119.json";

export type PlateTrack = { fps: number; boxes: Record<string, [number, number, number, number]> };

// Tracked licence-plate boxes (OpenCV CSRT, see work/plates/csrt.py), keyed by source frame.
const t = (x: unknown) => x as PlateTrack;
export const PLATE_TRACKS: Record<string, PlateTrack> = {
  IMG_5123: t(IMG_5123),
  IMG_5108: t(IMG_5108),
  IMG_5122: t(IMG_5122),
  IMG_5121: t(IMG_5121),
  IMG_5119: t(IMG_5119),
};
