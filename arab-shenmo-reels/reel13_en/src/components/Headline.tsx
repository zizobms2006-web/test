import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT_HEAD } from "../theme";
import { Brush } from "./Brush";
import { pop, ramp, wiggle } from "./anim";

export type HeadWord = {
  text: string;
  color: string;
  at: number; // frame (beat-relative) when this word appears
  brush?: string; // brush colour behind the main word
  plain?: boolean; // separators such as ← and + : dark, smaller
  br?: boolean; // force a line break after this word
};

/** Arabic headline in the upper third. Words in reading order (right to left). */
export const Headline: React.FC<{ words: HeadWord[]; top?: number; size?: number; out?: number }> = ({
  words,
  top = 236,
  size = 112,
  out,
}) => {
  const frame = useCurrentFrame();
  const exit = out === undefined ? 0 : ramp(frame, out, out + 8);
  const lines: HeadWord[][] = [[]];
  words.forEach((w) => {
    lines[lines.length - 1].push(w);
    if (w.br) lines.push([]);
  });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        width: 860,
        direction: "rtl",
        textAlign: "center",
        opacity: 1 - exit,
        transform: `translateY(${-40 * exit}px)`,
      }}
    >
      {lines.map((line, li) => (
        <div key={li} style={{ display: "flex", justifyContent: "center", alignItems: "center", columnGap: size * 0.32, flexDirection: "row", whiteSpace: "nowrap" }}>
          {line.map((w, i) => {
            const s = pop(frame, w.at);
            if (frame < w.at) return <span key={i} style={{ visibility: "hidden", fontFamily: FONT_HEAD, fontSize: w.plain ? size * 0.7 : size, fontWeight: 800 }}>{w.text}</span>;
            const rot = (1 - s) * (i % 2 ? 12 : -12) + wiggle(frame, 1.2, 0.12, i);
            return (
              <span
                key={i}
                style={{
                  position: "relative",
                  display: "inline-block",
                  fontFamily: FONT_HEAD,
                  fontWeight: 800,
                  fontSize: w.plain ? size * 0.7 : size,
                  lineHeight: 1.12,
                  whiteSpace: "nowrap",
                  transform: `scale(${0.4 + 0.6 * s}) rotate(${rot}deg)`,
                  opacity: Math.min(1, s * 2),
                }}
              >
                {w.brush ? <Brush color={w.brush} p={ramp(frame, w.at + 2, w.at + 12)} seed={li * 7 + i} /> : null}
                <span
                  style={{
                    position: "relative",
                    zIndex: 1,
                    color: w.plain ? C.dark : w.color,
                    WebkitTextStroke: w.plain ? "0px" : `${size * 0.11}px ${C.dark}`,
                    paintOrder: "stroke fill",
                    textShadow: w.plain ? "none" : `0 ${size * 0.06}px 0 ${C.dark}`,
                  }}
                >
                  {w.text}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
