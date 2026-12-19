import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, heads } from "../theme";
import { Headline } from "../components/Headline";
import { Card } from "../components/Card";
import { Confetti } from "../components/Stickers";
import { pop, ramp } from "../components/anim";

type Pt = [number, number];
// the journey path (screen px), cubic segments
const SEGS: [Pt, Pt, Pt, Pt][] = [
  [[1010, 500], [960, 560], [900, 600], [780, 700]],
  [[780, 700], [640, 820], [430, 860], [330, 1000]],
  [[330, 1000], [230, 1140], [330, 1260], [540, 1300]],
];
const bez = (s: [Pt, Pt, Pt, Pt], t: number): Pt => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * s[0][k] + 3 * u * u * t * s[1][k] + 3 * u * t * t * s[2][k] + t * t * t * s[3][k]) as Pt;
};
// evenly spaced beads along the path
const BEADS: Pt[] = (() => {
  const dense: Pt[] = [];
  SEGS.forEach((s) => { for (let i = 0; i < 200; i++) dense.push(bez(s, i / 200)); });
  const out: Pt[] = [dense[0]];
  let acc = 0;
  for (let i = 1; i < dense.length; i++) {
    acc += Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]);
    if (acc >= 46) { out.push(dense[i]); acc = 0; }
  }
  return out;
})();
const COLS = [C.orange, C.yellow, C.teal, C.sky, C.pink];

const RoundPhoto: React.FC<{ src: string; x: number; y: number; size: number; at: number; pos: string; zoom: number; ring: string }> = ({ src, x, y, size, at, pos, zoom, ring }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = pop(frame, at, 9, 170);
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: "50%", background: "#fff", padding: 12, boxSizing: "border-box", boxShadow: `0 0 0 8px ${ring}, 0 16px 24px rgba(53,44,77,0.28)`, transform: `scale(${s}) rotate(${(1 - s) * 20 + Math.sin(frame * 0.1) * 2}deg)` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: pos }} />
      </div>
    </div>
  );
};

export const Beat5: React.FC = () => {
  const frame = useCurrentFrame();
  const h = heads("b5");
  const CUT1 = 51, CUT2 = 96;
  const shown = Math.floor(ramp(frame, 0, CUT2) * BEADS.length);
  // 5b: re-frame (push toward the second sticker)
  const z = frame >= CUT1 ? 1 + 0.12 * pop(frame, CUT1, 14, 120) : 1;
  const card = pop(frame, CUT2, 11, 150);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "330px 1060px", opacity: frame >= CUT2 ? 1 - 0.65 * card : 1 }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {BEADS.slice(0, shown + 1).map(([x, y], i) => {
            const s = Math.min(1, (frame - (i / BEADS.length) * CUT2) / 4 + 0.2);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`}>
                <ellipse rx={19} ry={13} fill={COLS[i % 5]} stroke={C.dark} strokeWidth={4} />
                <ellipse rx={7} ry={3.5} cx={-5} cy={-5} fill="#fff" opacity={0.6} />
              </g>
            );
          })}
        </svg>
        <RoundPhoto src="img/boy_writing.jpg" x={780} y={700} size={270} at={10} pos="55% 40%" zoom={1.25} ring={C.orange} />
        <RoundPhoto src="img/boy_stickers.jpg" x={320} y={1030} size={270} at={CUT1 + 4} pos="48% 22%" zoom={1.35} ring={C.teal} />
      </AbsoluteFill>
      {frame >= CUT2 ? (
        <>
          <Card x={52} y={500} w={976} h={795} scale={0.6 + 0.4 * card} rot={(1 - card) * -6}>
            <Img src={staticFile("img/group_award.jpg")} style={{ width: 948, height: 767, objectFit: "cover" }} />
          </Card>
          <Confetti at={CUT2 + 4} cx={540} cy={560} />
        </>
      ) : null}
      <Headline
        size={98}
        words={[
          { text: "المهم إن", color: C.sky, at: h[0] },
          { text: "الرحلة", color: C.orange, at: h[0] + 4, brush: C.yellow, br: true },
          { text: "تبقى صح", color: C.teal, at: h[0] + 8 },
        ]}
      />
    </AbsoluteFill>
  );
};
