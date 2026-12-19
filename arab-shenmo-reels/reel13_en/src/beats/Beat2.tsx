import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, heads } from "../theme";
import { Headline } from "../components/Headline";
import { Card } from "../components/Card";
import { PhotoPan } from "../components/PhotoPan";
import { CircleArrow, Scribble, Star } from "../components/Stickers";
import { pop } from "../components/anim";

const X = 40, Y = 560, W = 1000, H = 760, IW = W - 28, IH = H - 28;

/** One cut per verb: tries / gets it wrong / fixes it / tries again. */
export const Beat2: React.FC = () => {
  const frame = useCurrentFrame();
  const h = heads("b2"); // tries, gets, fixes, tries(again)
  const cuts = [0, h[1], h[2], h[3], 156];
  const bump = (at: number) => 0.92 + 0.08 * pop(frame, at, 12, 240);
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <Sequence from={cuts[0]} durationInFrames={cuts[1] - cuts[0]} layout="none">
        <Card x={X} y={Y} w={W} h={H}>
          <PhotoPan src="img/boy_writing.jpg" iw={960} ih={1280} bw={IW} bh={IH} f0={[0.55, 0.66]} f1={[0.57, 0.71]} z0={1.0} z1={1.25} to={cuts[1]} />
        </Card>
      </Sequence>
      <Sequence from={cuts[1]} durationInFrames={cuts[2] - cuts[1]} layout="none">
        <Card x={X} y={Y} w={W} h={H} scale={bump(cuts[1])}>
          <OffthreadVideo src={staticFile("clips/wrong.mp4")} muted style={{ width: IW, height: IH, objectFit: "cover" }} />
        </Card>
        <Scribble x={X + 200} y={Y + 190} size={230} at={2} rot={-8} />
      </Sequence>
      <Sequence from={cuts[2]} durationInFrames={cuts[3] - cuts[2]} layout="none">
        <Card x={X} y={Y} w={W} h={H} scale={bump(cuts[2])}>
          <OffthreadVideo src={staticFile("clips/fixes.mp4")} muted style={{ width: IW, height: IH, objectFit: "cover" }} />
        </Card>
        <Star x={X + W - 120} y={Y + 110} size={150} at={3} rot={12} />
      </Sequence>
      <Sequence from={cuts[3]} durationInFrames={cuts[4] - cuts[3]} layout="none">
        <Card x={X} y={Y} w={W} h={H} scale={bump(cuts[3])}>
          <OffthreadVideo src={staticFile("clips/again.mp4")} muted style={{ width: IW, height: IH, objectFit: "cover" }} />
        </Card>
        <CircleArrow x={X + W - 130} y={Y + 130} size={190} at={2} />
      </Sequence>
      <Headline
        size={82}
        words={[
          { text: "Tries", color: C.orange, at: h[0] },
          { text: "→", color: C.dark, at: h[1], plain: true },
          { text: "Gets it wrong", color: C.pink, at: h[1], br: true },
          { text: "→", color: C.dark, at: h[2], plain: true },
          { text: "Fixes it", color: C.teal, at: h[2] },
          { text: "→", color: C.dark, at: h[3], plain: true },
          { text: "Tries again", color: C.sky, at: h[3], brush: C.yellow },
        ]}
      />
    </AbsoluteFill>
  );
};
