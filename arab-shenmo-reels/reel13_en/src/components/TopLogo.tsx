import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";

/** The Arab Shenmo logo, unchanged, small at the top centre.
 *  `showFrom` fades it in (not at the very start); `hideFrom` fades it out (the end card shows the big logo). */
export const TopLogo: React.FC<{ showFrom?: number; hideFrom?: number }> = ({ showFrom, hideFrom }) => {
  const frame = useCurrentFrame();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const fadeIn = showFrom === undefined ? 1 : interpolate(frame, [showFrom, showFrom + 8], [0, 1], clamp);
  const fadeOut = hideFrom === undefined ? 1 : interpolate(frame, [hideFrom - 4, hideFrom + 2], [1, 0], clamp);
  const o = Math.min(fadeIn, fadeOut);
  if (o <= 0) return null;
  const H = 140;
  const W = Math.round((H * 960) / 898);
  return (
    <Img
      src={staticFile("img/logo_ar.png")}
      style={{ position: "absolute", top: 52, left: (1080 - W) / 2, width: W, height: H, opacity: o, transform: `translateY(${(1 - fadeIn) * -16}px)` }}
    />
  );
};
