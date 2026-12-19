import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import type { ReelConfig, Scene } from "./types";
import { FPS } from "./brand/brand";
import { HeroFull, HexCluster, HexReveal, OfferStage, Orbit, SplitStack } from "./components/Layouts";
import { LogoCTA } from "./components/LogoCTA";
import { WordLine } from "./components/Text";

const f = (s: number) => Math.round(s * FPS);

const SceneView: React.FC<{ s: Scene }> = ({ s }) => {
  switch (s.type) {
    case "orbit":
      return <Orbit s={s} />;
    case "heroFull":
      return <HeroFull s={s} />;
    case "hexReveal":
      return <HexReveal s={s} />;
    case "hexCluster":
      return <HexCluster s={s} />;
    case "splitStack":
      return <SplitStack s={s} />;
    case "offerStage":
      return <OfferStage s={s} />;
    case "logoCTA":
      return <LogoCTA s={s} />;
  }
};

export const Reel: React.FC<{ config: ReelConfig }> = ({ config }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    {config.scenes.map((s, i) => (
      <Sequence key={i} name={`${i + 1}. ${s.type}`} from={f(s.from)} durationInFrames={f(s.to) - f(s.from)}>
        <SceneView s={s} />
      </Sequence>
    ))}
    {(config.titles ?? []).map((t, i) => (
      <WordLine key={`t${i}`} t={t} variant="title" />
    ))}
    {config.captions.map((c, i) => (
      <WordLine key={`cap${i}`} t={c} variant="caption" plate />
    ))}
    <Audio src={staticFile(config.mixSrc)} />
  </AbsoluteFill>
);
