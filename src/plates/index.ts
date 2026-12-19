import IMG_5123 from "./IMG_5123.json";
import IMG_5108 from "./IMG_5108.json";

export type PlateTrack = { fps: number; boxes: Record<string, [number, number, number, number]> };

// Tracked licence-plate boxes (OpenCV CSRT, see work/plates/csrt.py), keyed by source frame.
export const PLATE_TRACKS: Record<string, PlateTrack> = {
  IMG_5123: IMG_5123 as unknown as PlateTrack,
  IMG_5108: IMG_5108 as unknown as PlateTrack,
};
