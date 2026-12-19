import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";
import { FONT_FILES } from "./fontFiles";

// Fonts are bundled locally (public/fonts) and loaded before rendering (loadFont blocks the render until ready).
for (const f of FONT_FILES) {
  loadFont({ family: f.family, url: staticFile(f.file), weight: f.weight, unicodeRange: f.unicodeRange, format: "woff2" });
}
export const FONT_TITLE = "Cairo";
export const FONT_CAPTION = "Tajawal";
export const FONT_EN = "Montserrat";

export const COLORS = {
  accent: "#00AEEF",
  text: "#FFFFFF",
  navy: "#0A0F1D",
};

// Safe zones for 1080x1920 (px)
export const SAFE = { top: 250, bottom: 380, side: 120 };
export const W = 1080;
export const H = 1920;
export const FPS = 30;
