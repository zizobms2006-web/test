import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT_LATIN, TL } from "../theme";
import { ramp } from "./anim";

/** English subtitles, global timeline. Centred about y = 1400, max two lines, inside x 80–940. */
export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = TL.subsEn.find((s) => frame >= s.from && frame < s.to);
  if (!cue) return null;
  const a = ramp(frame, cue.from, cue.from + 5) * (1 - ramp(frame, cue.to - 4, cue.to));
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        width: 860,
        top: 1400,
        transform: `translateY(-50%) translateY(${(1 - a) * 12}px)`,
        display: "flex",
        justifyContent: "center",
        opacity: a,
      }}
    >
      <div
        style={{
          direction: "ltr",
          fontFamily: FONT_LATIN,
          fontWeight: 700,
          fontSize: 44,
          lineHeight: 1.45,
          color: "#FFFFFF",
          background: "rgba(53,44,77,0.9)",
          borderRadius: 28,
          padding: "10px 34px 14px",
          textAlign: "center",
          maxWidth: 860,
          boxShadow: "0 8px 0 rgba(53,44,77,0.25)",
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};
