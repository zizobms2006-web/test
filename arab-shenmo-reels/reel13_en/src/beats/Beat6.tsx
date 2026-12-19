import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, FONT_HEAD, FONT_LATIN, heads } from "../theme";
import { Headline } from "../components/Headline";
import { Rings, WaIcon } from "../components/Stickers";
import { pop } from "../components/anim";

const Pill: React.FC<{ n: string; y: number; at: number }> = ({ n, y, at }) => {
  const frame = useCurrentFrame();
  const s = pop(frame, at, 10, 170);
  return (
    <div style={{ position: "absolute", left: 200, top: y, width: 680, height: 106, borderRadius: 53, background: C.dark, display: "flex", alignItems: "center", justifyContent: "center", gap: 22, direction: "ltr", transform: `scale(${s})`, boxShadow: "0 10px 0 rgba(53,44,77,0.22)" }}>
      <WaIcon size={66} />
      <span style={{ fontFamily: FONT_LATIN, fontWeight: 700, fontSize: 50, color: "#fff", letterSpacing: 1, unicodeBidi: "isolate", direction: "ltr" }}>{n}</span>
    </div>
  );
};

export const Beat6: React.FC = () => {
  const frame = useCurrentFrame();
  const h = heads("b6");
  const logo = pop(frame, 2, 10, 140);
  const line = pop(frame, 12, 11, 170);
  const web = pop(frame, 30, 11, 170);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <Rings seed={6} count={10} appear={0} />
      <Img src={staticFile("img/logo_ar.png")} style={{ position: "absolute", left: 330, top: 200, width: 420, height: 393, transform: `scale(${logo}) translateY(${Math.sin(frame * 0.07) * 6}px)` }} />
      <Headline top={636} size={76} words={[
        { text: "Book a", color: C.orange, at: h[0] },
        { text: "free", color: C.pink, at: h[0] + 4, brush: C.yellow },
        { text: "trial class", color: C.teal, at: h[0] + 8 },
      ]} />
      <div style={{ position: "absolute", top: 780, left: 80, width: 920 - 80, textAlign: "center", direction: "ltr", fontFamily: FONT_HEAD, fontWeight: 800, fontSize: 66, color: C.dark, transform: `scale(${line})` }}>
        Message us on WhatsApp
      </div>
      <Pill n="+218915551207" y={900} at={18} />
      <Pill n="+201041634203" y={1030} at={24} />
      <div style={{ position: "absolute", top: 1170, left: 80, width: 860, textAlign: "center", direction: "ltr", fontFamily: FONT_LATIN, fontWeight: 700, fontSize: 52, color: C.teal, transform: `scale(${web})` }}>
        arabshenmo.com/schools
      </div>
    </AbsoluteFill>
  );
};
