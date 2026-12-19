import React from "react";
import { AbsoluteFill, Freeze, OffthreadVideo, staticFile } from "remotion";
import { C } from "./theme";
import { Headline } from "./components/Headline";
import { Card } from "./components/Card";
import { Star } from "./components/Stickers";
import { TopLogo } from "./components/TopLogo";
import "./fonts";

/** Cover: a real frame from the reel (beat 2, girl writing beside her abacus) under the headline. */
export const Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.cream }}>
    <Card x={40} y={520} w={1000} h={760} rot={-2}>
      <Freeze frame={18}>
        <OffthreadVideo src={staticFile("clips/wrong.mp4")} muted style={{ width: 972, height: 732, objectFit: "cover" }} />
      </Freeze>
    </Card>
    <Star x={150} y={1330} size={150} at={-30} rot={-12} />
    <Headline size={96} top={250} words={[
      { text: "Progress", color: C.orange, at: -30, brush: C.yellow, br: true },
      { text: "comes with practice", color: C.teal, at: -30 },
    ]} />
    <TopLogo />
  </AbsoluteFill>
);
