import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";

/** Photo that covers its box, centred on a focus point (0–1 of the image), with a slow push-in.
 *  Only scales and moves the photo: never alters it. */
export const PhotoPan: React.FC<{
  src: string; iw: number; ih: number; bw: number; bh: number;
  f0: [number, number]; f1?: [number, number]; z0?: number; z1?: number; from?: number; to?: number;
}> = ({ src, iw, ih, bw, bh, f0, f1, z0 = 1, z1 = 1.06, from = 0, to = 90 }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [from, to], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const e = 1 - Math.pow(1 - t, 2);
  const z = z0 + (z1 - z0) * e;
  const fx = f0[0] + ((f1 ?? f0)[0] - f0[0]) * e;
  const fy = f0[1] + ((f1 ?? f0)[1] - f0[1]) * e;
  const s = Math.max(bw / iw, bh / ih) * z;
  const w = iw * s, h = ih * s;
  const left = Math.min(0, Math.max(bw - w, bw / 2 - fx * w));
  const top = Math.min(0, Math.max(bh - h, bh / 2 - fy * h));
  return <Img src={staticFile(src)} style={{ position: "absolute", left, top, width: w, height: h, maxWidth: "none" }} />;
};
