import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, heads, wordAt } from "../theme";
import { Headline } from "../components/Headline";
import { Card } from "../components/Card";
import { PhotoPan } from "../components/PhotoPan";
import { Heart, Star } from "../components/Stickers";
import { pop } from "../components/anim";

const STK = { src: "img/boy_stickers.jpg", iw: 960, ih: 1280 };

export const Beat4: React.FC = () => {
  const frame = useCurrentFrame();
  const h = heads("b4");
  const CUT1 = 37; // teacher clip is 1.23 s
  const CUT2 = wordAt("b4", 14); // "cheers"
  const END = 145;
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <Sequence from={0} durationInFrames={CUT1} layout="none">
        <Card x={40} y={520} w={1000} h={760}>
          <OffthreadVideo src={staticFile("clips/teacher.mp4")} muted style={{ width: 972, height: 732, objectFit: "cover" }} />
        </Card>
      </Sequence>
      <Sequence from={CUT1} durationInFrames={CUT2 - CUT1} layout="none">
        <Card x={150} y={470} w={780} h={1030} scale={0.95 + 0.05 * pop(frame, CUT1, 14, 220)}>
          <PhotoPan {...STK} bw={752} bh={1002} f0={[0.48, 0.42]} f1={[0.48, 0.4]} z0={1.0} z1={1.07} to={CUT2 - CUT1} />
        </Card>
      </Sequence>
      <Sequence from={CUT2} durationInFrames={END - CUT2} layout="none">
        <Card x={150} y={470} w={780} h={1030} scale={0.96 + 0.04 * pop(frame, CUT2, 14, 220)}>
          <PhotoPan {...STK} bw={752} bh={1002} f0={[0.48, 0.34]} f1={[0.48, 0.32]} z0={1.2} z1={1.26} to={END - CUT2} />
        </Card>
        <Star x={118} y={660} size={160} at={1} rot={-10} phase={1} />
        <Star x={966} y={820} size={150} at={6} rot={14} color={C.orange} phase={2} />
        <Heart x={120} y={1180} size={140} at={11} rot={-6} phase={3} />
      </Sequence>
      <Headline
        size={96}
        words={[
          { text: "One", color: C.orange, at: h[0] },
          { text: "step", color: C.teal, at: h[0] + 4, brush: C.yellow },
          { text: "at a time", color: C.sky, at: h[0] + 8 },
        ]}
      />
    </AbsoluteFill>
  );
};
