import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, FONT_LATIN, heads, wordAt } from "../theme";
import { Headline } from "../components/Headline";
import { Card } from "../components/Card";
import { PhotoPan } from "../components/PhotoPan";
import { pop, ramp } from "../components/anim";
import { Abacus3D } from "../three/Abacus3D";

const RED = { src: "img/girl_red_desk.jpg", iw: 2160, ih: 3464 };
// cut points (beat-relative frames)
const A = 0, B = 57, CUT_TIMER = 107, CUT_FOCUS = 173, END = 207;
// printed digits on the worksheet (screen px) — overlay layers, the photo itself is untouched
const DIGITS = [
  { d: "3", x: 330, y: 1150 },
  { d: "7", x: 470, y: 1190 },
  { d: "2", x: 610, y: 1150 },
  { d: "5", x: 750, y: 1190 },
];
const MORPH = 74; // digit → bead

const Digits: React.FC = () => {
  const frame = useCurrentFrame();
  const appear = wordAt("b3", 4); // "number"
  if (frame < appear || frame > MORPH + 4) return null;
  return (
    <AbsoluteFill style={{ perspective: 900 }}>
      {DIGITS.map((g, i) => {
        const inP = ramp(frame, appear + i * 2, appear + i * 2 + 6);
        const lift = pop(frame, appear + 9 + i * 3, 12, 120);
        const fade = 1 - ramp(frame, MORPH + i, MORPH + i + 4);
        const y = g.y - lift * (150 + i * 12);
        return (
          <React.Fragment key={i}>
            {/* soft shadow left on the paper */}
            <div style={{ position: "absolute", left: g.x - 40, top: g.y + 30, width: 80, height: 22, borderRadius: "50%", background: "rgba(53,44,77,0.35)", filter: "blur(8px)", opacity: lift * fade * 0.8, transform: `scale(${1 - 0.4 * lift})` }} />
            <div
              style={{
                position: "absolute",
                left: g.x - 60,
                top: y - 70,
                width: 120,
                textAlign: "center",
                fontFamily: FONT_LATIN,
                fontWeight: 700,
                fontSize: 120,
                lineHeight: "140px",
                color: C.dark,
                opacity: inP * fade,
                transform: `rotateX(${(1 - lift) * 58}deg) translateZ(${lift * 120}px) scale(${0.75 + 0.35 * lift}) rotate(${(i % 2 ? 1 : -1) * 6 * lift}deg)`,
                textShadow: `0 ${10 * lift}px ${16 * lift}px rgba(53,44,77,${0.35 * lift})`,
                WebkitTextStroke: `${3 * lift}px #fff`,
                paintOrder: "stroke fill",
              }}
            >
              {g.d}
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

export const Beat3: React.FC = () => {
  const frame = useCurrentFrame();
  const h = heads("b3"); // see, move, focus
  const flies = DIGITS.map((g, i) => ({
    from: { x: g.x, y: g.y - (150 + i * 12) },
    start: MORPH + i,
    land: MORPH + 18 + i * 4,
    rod: i < 2 ? i : i + 1,
  }));
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      {/* 3a: wide on the worksheet */}
      <Sequence from={A} durationInFrames={B - A} layout="none">
        <Card x={40} y={470} w={1000} h={1030}>
          <PhotoPan {...RED} bw={972} bh={1002} f0={[0.45, 0.62]} f1={[0.45, 0.65]} z0={1.62} z1={1.74} to={B} />
        </Card>
      </Sequence>
      {/* 3b: closer push-in while the beads fly */}
      <Sequence from={B} durationInFrames={CUT_TIMER - B} layout="none">
        <Card x={40} y={470} w={1000} h={1030} scale={0.96 + 0.04 * pop(frame, B, 14, 220)}>
          <PhotoPan {...RED} bw={972} bh={1002} f0={[0.47, 0.68]} f1={[0.47, 0.7]} z0={2.05} z1={2.2} to={CUT_TIMER - B} />
        </Card>
      </Sequence>
      {frame < CUT_TIMER ? (
        <>
          <Digits />
          <Abacus3D appear={wordAt("b3", 2) - 2} flies={flies} />
        </>
      ) : null}
      {/* 3c: the real abacus — timer_class 17.0–19.2 */}
      <Sequence from={CUT_TIMER} durationInFrames={CUT_FOCUS - CUT_TIMER} layout="none">
        <Card x={46} y={410} w={988} h={1324} radius={48}>
          <OffthreadVideo src={staticFile("clips/timer.mp4")} muted style={{ width: 960, height: 1296 }} />
        </Card>
      </Sequence>
      {/* 3d: back to the girl's own abacus on "focus" */}
      <Sequence from={CUT_FOCUS} durationInFrames={END - CUT_FOCUS} layout="none">
        <Card x={40} y={470} w={1000} h={850} scale={0.95 + 0.05 * pop(frame, CUT_FOCUS, 14, 220)}>
          <PhotoPan {...RED} bw={972} bh={822} f0={[0.5, 0.53]} f1={[0.5, 0.52]} z0={2.4} z1={2.55} to={END - CUT_FOCUS} />
        </Card>
      </Sequence>
      {frame >= CUT_TIMER ? (
        <Headline
          size={94}
          words={[
            { text: "يشوف", color: C.orange, at: h[0] },
            { text: "+", color: C.dark, at: h[1], plain: true },
            { text: "يحرّك", color: C.teal, at: h[1] },
            { text: "+", color: C.dark, at: h[2], plain: true },
            { text: "يركّز", color: C.pink, at: h[2], brush: C.yellow },
          ]}
        />
      ) : null}
    </AbsoluteFill>
  );
};
