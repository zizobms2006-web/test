import React from "react";
import { AbsoluteFill, Img, interpolate, Easing, staticFile, useCurrentFrame } from "remotion";
import { Video } from "@remotion/media";
import type { PlateBox, Shot } from "../types";
import { FPS, COLORS } from "../brand/brand";
import { PLATE_TRACKS } from "../plates";
import { ShieldMark } from "./ShieldMark";

const EASE = Easing.bezier(0.45, 0, 0.2, 1);

export const coverScale = (shot: Shot, w: number, h: number) =>
  Math.max(w / shot.nativeW, h / shot.nativeH);

// Largest pixel magnification used by this shot in a w x h frame (must be <= 1: never upscale past native).
export const maxNativeScale = (shot: Shot, w: number, h: number) =>
  coverScale(shot, w, h) * Math.max(shot.zoomFrom ?? 1, shot.zoomTo ?? 1);

const pad = (b: PlateBox, k = 0.22): PlateBox => [b[0] - b[2] * k, b[1] - b[3] * k, b[2] * (1 + 2 * k), b[3] * (1 + 2 * k)];

const PlatePatch: React.FC<{ box: PlateBox; boxW: number }> = ({ box, boxW }) => {
  const [x, y, w, h] = pad(box);
  const pw = w * boxW;
  return (
    <div
      style={{
        position: "absolute",
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        width: `${w * 100}%`,
        height: `${h * 100}%`,
        background: COLORS.navy,
        borderRadius: Math.max(3, pw * 0.12),
        boxShadow: "0 0 0 1px rgba(0,174,239,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ShieldMark size={Math.min(pw * 0.55, h * boxW * 1.2)} />
    </div>
  );
};

const BlurPatch: React.FC<{ box: PlateBox }> = ({ box }) => {
  const [x, y, w, h] = pad(box, 0.3);
  return (
    <div
      style={{
        position: "absolute",
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        width: `${w * 100}%`,
        height: `${h * 100}%`,
        backdropFilter: "blur(18px)",
        borderRadius: 12,
      }}
    />
  );
};

/**
 * Renders a shot cover-fitted into a w x h frame with a gentle weighted move,
 * plus licence-plate patches that ride the same transform.
 */
export const ShotView: React.FC<{ shot: Shot; w: number; h: number; durFrames: number }> = ({ shot, w, h, durFrames }) => {
  const frame = useCurrentFrame();
  const s = coverScale(shot, w, h);
  const bw = shot.nativeW * s;
  const bh = shot.nativeH * s;
  // photos move linearly so the camera never settles into a frozen frame; video moves are weighted
  const t = interpolate(frame, [0, Math.max(1, durFrames)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: shot.kind === "image" ? Easing.linear : EASE });
  const z = (shot.zoomFrom ?? 1) + ((shot.zoomTo ?? 1) - (shot.zoomFrom ?? 1)) * t;
  const ax = shot.anchorX ?? 0.5;
  const ay = shot.anchorY ?? 0.5;
  // keep the anchor point fixed while scaling; box is centered on the frame
  const left = (w - bw) / 2;
  const top = (h - bh) / 2;
  const dx = (shot.driftX ?? 0) * t;
  const dy = (shot.driftY ?? 0) * t;
  const rate = shot.rate ?? 1;

  let boxes: PlateBox[] = shot.plateStatic ?? [];
  if (shot.plateTrack) {
    const tr = PLATE_TRACKS[shot.plateTrack];
    const srcFrame = Math.round(((shot.startSec ?? 0) + (frame / FPS) * rate) * tr.fps);
    const b = tr.boxes[String(srcFrame)] ?? tr.boxes[String(srcFrame - 1)] ?? tr.boxes[String(srcFrame + 1)];
    if (b) boxes = [...boxes, b];
  }
  const black = shot.fadeFromBlack
    ? interpolate(frame, [0, shot.fadeFromBlack * FPS], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.6, 0, 0.4, 1) })
    : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden", width: w, height: h }}>
      <div
        style={{
          position: "absolute",
          left,
          top,
          width: bw,
          height: bh,
          transformOrigin: `${ax * 100}% ${ay * 100}%`,
          scale: String(z),
          translate: `${dx}px ${dy}px`,
        }}
      >
        {shot.kind === "video" ? (
          <Video
            src={staticFile(shot.src)}
            trimBefore={Math.round((shot.startSec ?? 0) * FPS)}
            playbackRate={rate}
            muted
            style={{ width: "100%", height: "100%", display: "block" }}
          />
        ) : (
          <Img src={staticFile(shot.src)} style={{ width: "100%", height: "100%", display: "block" }} />
        )}
        {(shot.blurStatic ?? []).map((b, i) => (
          <BlurPatch key={`b${i}`} box={b} />
        ))}
        {boxes.map((b, i) => (
          <PlatePatch key={i} box={b} boxW={bw} />
        ))}
      </div>
      {black > 0 ? <AbsoluteFill style={{ background: "#000", opacity: black }} /> : null}
    </AbsoluteFill>
  );
};
