import React from "react";
import { Composition } from "remotion";
import { Reel } from "./Reel";
import { matteYukon } from "./reels/matte-yukon";
import { glossLexus } from "./reels/gloss-lexus";
import { FPS, H, W } from "./brand/brand";

export const RemotionRoot: React.FC = () => (
  <>
    {[matteYukon, glossLexus].map((c) => (
      <Composition
        key={c.id}
        id={c.id}
        component={Reel}
        durationInFrames={Math.round(c.durationSec * FPS)}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ config: c }}
      />
    ))}
  </>
);
