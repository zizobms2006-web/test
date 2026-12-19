import React from "react";
import { C } from "../theme";

/** Rounded white-bordered card on the cream background. */
export const Card: React.FC<{
  x: number; y: number; w: number; h: number; radius?: number; border?: number; rot?: number; scale?: number;
  children: React.ReactNode; style?: React.CSSProperties;
}> = ({ x, y, w, h, radius = 44, border = 14, rot = 0, scale = 1, children, style }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: radius,
      background: C.white,
      padding: border,
      boxSizing: "border-box",
      boxShadow: `0 14px 0 rgba(53,44,77,0.16), 0 22px 40px rgba(53,44,77,0.18)`,
      transform: `rotate(${rot}deg) scale(${scale})`,
      ...style,
    }}
  >
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: radius - border * 0.6, overflow: "hidden" }}>
      {children}
    </div>
  </div>
);
