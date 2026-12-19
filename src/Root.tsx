import React from "react";
import { Composition } from "remotion";
import { Reel } from "./Reel";
import { matteYukon } from "./reels/matte-yukon";
import { FPS, H, W } from "./brand/brand";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id={matteYukon.id}
      component={Reel}
      durationInFrames={Math.round(matteYukon.durationSec * FPS)}
      fps={FPS}
      width={W}
      height={H}
      defaultProps={{ config: matteYukon }}
    />
  </>
);
