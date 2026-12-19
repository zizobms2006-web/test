import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import type { Scene } from "../types";
import { COLORS, FONT_TITLE, FPS, H, W } from "../brand/brand";
import { HexGrid } from "./Hex";
import { Logo3D } from "./Logo3D";
import { WordLine } from "./Text";

const f = (s: number) => Math.round(s * FPS);
const OUT = Easing.bezier(0.16, 1, 0.3, 1);

const WhatsAppIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 32 32">
    <path
      fill="#fff"
      d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-2 0-3.9-.6-5.5-1.6l-.4-.2-4.1 1.3 1.3-4-.3-.4a10.4 10.4 0 0 1-1.7-5.6C5.3 9.8 10.1 5.1 16 5.1s10.7 4.7 10.7 10.5S21.9 26.1 16 26.1zm5.9-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.3z"
    />
  </svg>
);

export const LogoCTA: React.FC<{ s: Extract<Scene, { type: "logoCTA" }> }> = ({ s }) => {
  const frame = useCurrentFrame();
  const faceF = f(s.faceAt - s.from);
  const btnF = f(s.button.at - s.from);
  const pulseF = f(s.button.pulseAt - s.from);
  const bp = interpolate(frame, [btnF, btnF + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const pulse = interpolate(frame, [pulseF, pulseF + 6, pulseF + 14], [1, 1.07, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bgIn = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  const canvasH = 1100;
  return (
    <AbsoluteFill style={{ background: COLORS.navy }}>
      <AbsoluteFill style={{ opacity: bgIn, background: `radial-gradient(80% 45% at 50% 38%, #16294a 0%, ${COLORS.navy} 70%)` }}>
        <HexGrid w={W} h={H} r={110} opacity={0.1} offsetY={-frame * 0.3} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 230, width: W, height: canvasH }}>
        <ThreeCanvas width={W} height={canvasH} camera={{ fov: 30, position: [0, 0, 10] }} gl={{ antialias: true }}>
          <Logo3D finish={s.finish} faceFrame={faceF} width={2.9} />
        </ThreeCanvas>
      </div>
      <WordLine t={s.offerLine} variant="caption" frameOffset={f(s.from)} />
      <div
        dir="rtl"
        lang="ar"
        style={{
          position: "absolute",
          left: W / 2 - 330,
          top: 1400,
          width: 660,
          height: 130,
          borderRadius: 65,
          background: COLORS.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          opacity: bp > 0 ? 1 : 0,
          scale: String(Math.max(0, bp) * pulse),
          boxShadow: "0 18px 50px rgba(0,174,239,0.35)",
        }}
      >
        <WhatsAppIcon size={60} />
        <span style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 54, color: "#fff", lineHeight: 1 }}>{s.button.text}</span>
      </div>
    </AbsoluteFill>
  );
};
