import React from "react";
import { AbsoluteFill, Composition, Sequence } from "remotion";
import "./fonts";
import { C, TL } from "./theme";
import { Beat1 } from "./beats/Beat1";
import { Beat2 } from "./beats/Beat2";
import { Beat3 } from "./beats/Beat3";
import { Beat4 } from "./beats/Beat4";
import { Beat5 } from "./beats/Beat5";
import { Beat6 } from "./beats/Beat6";
import { Subtitles } from "./components/Subtitles";
import { TopLogo } from "./components/TopLogo";
import { Cover } from "./Cover";

const BEATS = [
  ["b1", Beat1], ["b2", Beat2], ["b3", Beat3], ["b4", Beat4], ["b5", Beat5], ["b6", Beat6],
] as const;

export const Reel: React.FC = () => (
  <AbsoluteFill style={{ background: C.cream }}>
    {BEATS.map(([k, B]) => (
      <Sequence key={k} from={TL.beats[k].from} durationInFrames={TL.beats[k].dur} name={k}>
        <B />
      </Sequence>
    ))}
    <TopLogo showFrom={TL.fps} hideFrom={TL.beats.b6.from} />
    <Subtitles />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Reel13" component={Reel} durationInFrames={TL.total} fps={TL.fps} width={TL.width} height={TL.height} />
    <Composition id="Cover" component={Cover} durationInFrames={1} fps={TL.fps} width={1080} height={1920} />
  </>
);
