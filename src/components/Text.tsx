import React from "react";
import { interpolate, Easing, useCurrentFrame } from "remotion";
import type { TimedText } from "../types";
import { COLORS, FONT_TITLE, FONT_CAPTION, FPS, SAFE, W } from "../brand/brand";

const extrudeShadow = (depth: number) => {
  const out: string[] = [];
  for (let k = 1; k <= depth; k++) {
    const m = k / depth;
    out.push(`${k * 0.6}px ${k}px 0 rgb(${Math.round(0 + 4 * m)},${Math.round(120 - 90 * m)},${Math.round(175 - 115 * m)})`);
  }
  out.push(`0 ${depth + 10}px 30px rgba(0,0,0,0.65)`);
  return out.join(", ");
};

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

/** Word-by-word RTL line(s). `frame` is absolute (composition) frame. Lines split on "\n", max 5 words each. */
export const WordLine: React.FC<{ t: TimedText; variant: "title" | "caption"; frameOffset?: number; plate?: boolean; extruded?: boolean }> = ({ t, variant, frameOffset = 0, plate = false, extruded = false }) => {
  const frame = useCurrentFrame() + frameOffset;
  const start = t.at * FPS;
  const end = t.until * FPS;
  if (frame < start - 1 || frame > end + 12) return null;
  const lines = t.text.split("\n").map((l) => l.trim().split(/\s+/));
  for (const l of lines) if (l.length > 5) throw new Error(`More than 5 words in a line: ${t.text}`);
  const isTitle = variant === "title";
  const size = t.size ?? (isTitle ? 96 : 54);
  const out = interpolate(frame, [end, end + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  let idx = 0;
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: "absolute",
        left: SAFE.side,
        right: SAFE.side,
        top: (t.y ?? 1100) - size * 0.75,
        textAlign: "center",
        fontFamily: isTitle ? FONT_TITLE : FONT_CAPTION,
        fontWeight: isTitle ? 700 : 500,
        fontSize: size,
        lineHeight: 1.35,
        color: COLORS.text,
        opacity: out,
        textShadow: extruded ? extrudeShadow(10) : isTitle ? "0 0 34px rgba(0,0,0,0.75), 0 4px 14px rgba(0,0,0,0.6)" : "0 0 20px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.7)",
        width: W - SAFE.side * 2,
      }}
    >
      {lines.map((words, li) => (
        <div
          key={li}
          style={
            plate
              ? {
                  display: "inline-block",
                  padding: `${size * 0.08}px ${size * 0.45}px`,
                  borderRadius: size * 0.3,
                  background: `rgba(10,15,29,${0.82 * interpolate(frame, [start, start + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
                }
              : undefined
          }
        >
          {words.map((w, wi) => {
            const k = idx++;
            const p = interpolate(frame, [start + k * 3, start + k * 3 + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
            const hl = t.highlight && w.replace(/[؟!.,،]/g, "") === t.highlight;
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  opacity: p,
                  translate: `0px ${(1 - p) * 26}px`,
                  color: hl ? COLORS.accent : COLORS.text,
                  marginInline: size * 0.12,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
