import React from "react";
import { AbsoluteFill, Freeze, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, heads, wordAt } from "../theme";
import { Headline } from "../components/Headline";
import { pop, ramp } from "../components/anim";

// Three camera "snapshots": clip plays ~0.45 s, freezes, white flash, becomes a polaroid. On "one shot" they scatter.
const SLOT = 19;
const PLAY = 13;
const CLIPS = ["clips/snap1.mp4", "clips/snap2.mp4", "clips/snap3.mp4"];
const CARD = { x: 52, y: 560, w: 976, h: 732 };
const PW = 540, PH = 405; // polaroid photo
const STACK = [
  { x: 300, y: 820, r: -9 },
  { x: 790, y: 900, r: 7 },
  { x: 540, y: 1060, r: -3 },
];
const SCATTER = [
  { x: 250, y: 700, r: -17, s: 0.86 },
  { x: 840, y: 860, r: 15, s: 0.86 },
  { x: 430, y: 1130, r: 8, s: 0.8 },
];

const Polaroid: React.FC<{ i: number }> = ({ i }) => {
  const frame = useCurrentFrame();
  const born = i * SLOT + PLAY + 2;
  if (frame < born) return null;
  const k = pop(frame, born, 12, 160); // card → polaroid
  const sc = ramp(frame, wordAt("b1", 4), wordAt("b1", 4) + 14); // scatter on "one"
  const scS = pop(frame, wordAt("b1", 4), 9, 140);
  const p0 = { x: CARD.x + CARD.w / 2, y: CARD.y + CARD.h / 2, r: 0, s: CARD.w / PW };
  const st = { ...STACK[i], s: 1 };
  const x0 = p0.x + (st.x - p0.x) * k, y0 = p0.y + (st.y - p0.y) * k;
  const r0 = p0.r + (st.r - p0.r) * k, s0 = p0.s + (st.s - p0.s) * k;
  const T = SCATTER[i];
  const x = sc > 0 ? x0 + (T.x - x0) * scS : x0;
  const y = sc > 0 ? y0 + (T.y - y0) * scS : y0;
  const r = sc > 0 ? r0 + (T.r - r0) * scS : r0;
  const s = sc > 0 ? s0 + (T.s - s0) * scS : s0;
  const frameW = 1 - Math.min(1, k * 1.4); // white frame grows in as it becomes a polaroid
  return (
    <div
      style={{
        position: "absolute",
        left: x - (PW + 36) / 2,
        top: y - (PH + 110) / 2,
        width: PW + 36,
        height: PH + 110,
        background: "#fff",
        borderRadius: 10 + 20 * frameW,
        padding: "18px 18px 92px",
        boxSizing: "border-box",
        transform: `rotate(${r}deg) scale(${s})`,
        boxShadow: "0 18px 30px rgba(53,44,77,0.28), 0 6px 0 rgba(53,44,77,0.12)",
      }}
    >
      <div style={{ width: PW, height: PH, overflow: "hidden", borderRadius: 6 }}>
        <Freeze frame={PLAY}>
          <OffthreadVideo src={staticFile(CLIPS[i])} muted style={{ width: PW, height: PH, objectFit: "cover" }} />
        </Freeze>
      </div>
    </div>
  );
};

export const Beat1: React.FC = () => {
  const frame = useCurrentFrame();
  const h = heads("b1");
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      {CLIPS.map((c, i) => (
        <Sequence key={c} from={i * SLOT} durationInFrames={PLAY + 3} layout="none">
          <div
            style={{
              position: "absolute", left: CARD.x - 14, top: CARD.y - 14, width: CARD.w + 28, height: CARD.h + 28,
              background: "#fff", borderRadius: 46, padding: 14, boxSizing: "border-box",
              boxShadow: "0 14px 0 rgba(53,44,77,0.16)",
              transform: `scale(${i === 0 ? 1 : 0.94 + 0.06 * pop(frame, i * SLOT, 14, 220)})`,
            }}
          >
            <div style={{ width: CARD.w, height: CARD.h, borderRadius: 34, overflow: "hidden" }}>
              {frame - i * SLOT < PLAY ? (
                <OffthreadVideo src={staticFile(c)} muted style={{ width: CARD.w, height: CARD.h }} />
              ) : (
                <Freeze frame={PLAY}>
                  <OffthreadVideo src={staticFile(c)} muted style={{ width: CARD.w, height: CARD.h }} />
                </Freeze>
              )}
            </div>
          </div>
        </Sequence>
      ))}
      {[0, 1, 2].map((i) => (
        <Polaroid key={i} i={i} />
      ))}
      {/* white camera flash */}
      {[0, 1, 2].map((i) => {
        const a = i * SLOT + PLAY;
        const o = frame >= a && frame < a + 6 ? [0.9, 1, 0.7, 0.4, 0.18, 0.06][frame - a] : 0;
        return o ? <AbsoluteFill key={i} style={{ background: "#fff", opacity: o }} /> : null;
      })}
      <Headline
        size={88}
        words={[
          { text: "Progress", color: C.orange, at: h[0], brush: C.yellow, br: true },
          { text: "comes with practice", color: C.teal, at: h[0] + 4 },
        ]}
      />
    </AbsoluteFill>
  );
};
