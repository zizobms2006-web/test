import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";

/** The Arab Shenmo logo, unchanged, small at the top centre. `hideFrom` fades it out (the end card shows the big logo). */
export const TopLogo: React.FC<{ hideFrom?: number }> = ({ hideFrom }) => {
  const frame = useCurrentFrame();
  const o = hideFrom === undefined ? 1 : interpolate(frame, [hideFrom - 4, hideFrom + 2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0) return null;
  const H = 140;
  const W = Math.round((H * 960) / 898);
  return <Img src={staticFile("img/logo_ar.png")} style={{ position: "absolute", top: 52, left: (1080 - W) / 2, width: W, height: H, opacity: o }} />;
};
