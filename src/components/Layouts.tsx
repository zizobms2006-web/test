import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import type { Cue, Scene, Shot } from "../types";
import { COLORS, FONT_EN, FONT_TITLE, FPS, H, W } from "../brand/brand";
import { ShotView } from "./Shot";
import { HexGrid, HexOutline, hexClip } from "./Hex";
import { WordLine } from "./Text";

const EASE = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const f = (s: number) => Math.round(s * FPS);

type P<T extends Scene["type"]> = Extract<Scene, { type: T }>;

/** A shot inside a flat-top hexagon at (cx, cy) with circumradius r. */
const HexCell: React.FC<{ shot: Shot; cx: number; cy: number; r: number; durFrames: number; popFrames?: number }> = ({ shot, cx, cy, r, durFrames, popFrames = 14 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, popFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  const bw = 2 * r;
  const bh = Math.sqrt(3) * r;
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - bh / 2, width: bw, height: bh, scale: String(0.82 + 0.18 * p), opacity: p }}>
      <div style={{ position: "absolute", inset: 0, clipPath: hexClip(r, bh / 2, r) }}>
        <ShotView shot={shot} w={bw} h={bh} durFrames={durFrames} />
      </div>
      <HexOutline cx={r} cy={bh / 2} r={r} w={bw} h={bh} stroke={4} opacity={0.85} />
    </div>
  );
};

const NavyBg: React.FC<{ drift?: number }> = ({ drift = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 70% at 50% 40%, #13203a 0%, ${COLORS.navy} 60%, #05080f 100%)` }}>
      <HexGrid w={W} h={H} r={90} opacity={0.12} offsetY={-frame * drift} />
    </AbsoluteFill>
  );
};

export const HeroFull: React.FC<{ s: P<"heroFull"> }> = ({ s }) => {
  const d = f(s.to - s.from);
  return (
    <AbsoluteFill>
      <ShotView shot={s.shot} w={W} h={H} durFrames={d} />
      {s.title ? <WordLine t={s.title} variant="title" frameOffset={f(s.from)} /> : null}
    </AbsoluteFill>
  );
};

export const HexReveal: React.FC<{ s: P<"hexReveal"> }> = ({ s }) => {
  const frame = useCurrentFrame();
  const rv = f(s.revealAt - s.from);
  const rd = f(s.revealDur);
  const p = interpolate(frame, [rv, rv + rd], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
  const r = 30 + p * 1250;
  const cx = W / 2;
  const cy = H * 0.48;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence durationInFrames={rv + rd + 1} layout="none">
        <ShotView shot={s.before} w={W} h={H} durFrames={rv + rd} />
      </Sequence>
      <Sequence from={rv} layout="none">
        <AbsoluteFill style={{ clipPath: hexClip(cx, cy, r) }}>
          <ShotView shot={s.after} w={W} h={H} durFrames={f(s.to - s.revealAt)} />
        </AbsoluteFill>
        <HexOutline cx={cx} cy={cy} r={r} w={W} h={H} stroke={7} opacity={interpolate(p, [0, 0.1, 0.75, 1], [0, 1, 1, 0])} />
      </Sequence>
      {s.title ? <WordLine t={s.title} variant="title" frameOffset={f(s.from)} /> : null}
    </AbsoluteFill>
  );
};

export const HexCluster: React.FC<{ s: P<"hexCluster"> }> = ({ s }) => {
  const frame = useCurrentFrame();
  const end = s.to;
  // full-bleed hero footage; detail shots arrive as a tight honeycomb (touching cells, like the ceiling lights)
  const r = 200;
  const g = 1.05;
  const baseY = 1240;
  const pos: [number, number][] = [
    [W / 2 + 1.5 * r * g, baseY],
    [W / 2, baseY + 0.866 * r * g],
    [W / 2 - 1.5 * r * g, baseY],
  ];
  const firstCell = s.cells.length ? f(s.cells[0].at - s.from) : 1e9;
  const dim = interpolate(frame, [firstCell, firstCell + 12], [0, 0.45], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {s.main.map((c, i) => {
        const until = c.until ?? s.main[i + 1]?.at ?? end;
        return (
          <Sequence key={i} from={f(c.at - s.from)} durationInFrames={f(until - c.at)} layout="none">
            <ShotView shot={c.shot} w={W} h={H} durFrames={f(until - c.at)} />
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: COLORS.navy, opacity: dim }} />
      {s.cells.map((c, i) => (
        <Sequence key={`c${i}`} from={f(c.at - s.from)} durationInFrames={f((c.until ?? end) - c.at)} layout="none">
          <HexCell shot={c.shot} cx={pos[i % 3][0]} cy={pos[i % 3][1]} r={r} durFrames={f((c.until ?? end) - c.at)} />
        </Sequence>
      ))}
      {s.title ? <WordLine t={s.title} variant="title" frameOffset={f(s.from)} /> : null}
    </AbsoluteFill>
  );
};

export const SplitStack: React.FC<{ s: P<"splitStack"> }> = ({ s }) => {
  const n = s.bands.length;
  const bh = H / n;
  return (
    <AbsoluteFill>
      <NavyBg />
      {s.bands.map((c, i) => {
        const dur = f((c.until ?? s.to) - c.at);
        return (
          <Sequence key={i} from={f(c.at - s.from)} durationInFrames={dur} layout="none">
            <Band shot={c.shot} y={i * bh} h={bh} dir={i % 2 ? -1 : 1} dur={dur} />
          </Sequence>
        );
      })}
      {s.titles.map((t, i) => (
        <WordLine key={i} t={t} variant="title" frameOffset={f(s.from)} plate />
      ))}
    </AbsoluteFill>
  );
};

const Band: React.FC<{ shot: Shot; y: number; h: number; dir: number; dur: number }> = ({ shot, y, h, dir, dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: W, height: h, overflow: "hidden", clipPath: `inset(0 ${dir > 0 ? (1 - p) * 100 : 0}% 0 ${dir < 0 ? (1 - p) * 100 : 0}%)` }}>
      <ShotView shot={shot} w={W} h={h} durFrames={dur} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 4, background: "#EAF8FF", boxShadow: "0 0 18px #9fe3ff" }} />
    </div>
  );
};

const fmt = (n: number) => n.toLocaleString("en-US");

/** Stacked hard shadows = extruded (3D) lettering, plus a soft cast shadow. Vector, no raster effects. */
export const extrude = (depth: number, from = [0, 120, 175], to = [4, 30, 60]) => {
  const out: string[] = [];
  for (let k = 1; k <= depth; k++) {
    const m = k / depth;
    const c = from.map((v, i) => Math.round(v + (to[i] - v) * m));
    out.push(`${k * 0.6}px ${k}px 0 rgb(${c.join(",")})`);
  }
  out.push(`0 ${depth + 10}px 30px rgba(0,0,0,0.65)`);
  return out.join(", ");
};

const PriceCard: React.FC<{ label: string; price: number; currency: string; inF: number; countF: number; dimF?: number; y: number }> = ({ label, price, currency, inF, countF, dimF, y }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [inF, inF + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  const c = interpolate(frame, [countF, countF + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 0.8, 0.2, 1) });
  const value = Math.round(price * (0.9 + 0.1 * c));
  const land = interpolate(frame, [countF + 12, countF + 16, countF + 24], [1, 1.06, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const numOn = interpolate(frame, [countF, countF + 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dim = dimF !== undefined ? interpolate(frame, [dimF, dimF + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  // the card flips up towards the camera and keeps a slight 3D tilt
  const rx = (1 - p) * -75 + 6;
  const ry = -7 * (1 - 0.4 * (1 - dim));
  if (frame < inF) return null;
  return (
    <div style={{ position: "absolute", left: 90, width: W - 180, top: y, height: 400, perspective: 1300 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 40,
          transformOrigin: "50% 100%",
          rotate: `1 0 0 ${rx}deg`,
          transform: `rotateY(${ry}deg)`,
          background: "linear-gradient(160deg, #16233f 0%, #0A0F1D 55%, #070b16 100%)",
          border: "3px solid rgba(0,174,239,0.8)",
          // slab edge: stacked shadows read as card thickness
          boxShadow: "0 2px 0 #0d3a57, 0 5px 0 #0b2f47, 0 9px 0 #092537, 0 14px 0 #071b29, 0 40px 90px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.15), 0 0 40px rgba(0,174,239,0.25)",
          opacity: p * (0.45 + 0.55 * dim),
          scale: String(0.92 + 0.08 * dim),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div dir="rtl" lang="ar" style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 64, color: COLORS.text, lineHeight: 1.15, textShadow: extrude(5, [40, 60, 90], [10, 15, 29]) }}>
          {label}
        </div>
        <div style={{ width: 120, height: 6, borderRadius: 3, background: COLORS.accent, margin: "8px 0 4px", boxShadow: "0 0 16px rgba(0,174,239,0.8)" }} />
        <div dir="rtl" lang="ar" style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
          <span
            dir="ltr"
            style={{
              fontFamily: FONT_EN,
              fontWeight: 700,
              fontSize: 196,
              color: COLORS.text,
              lineHeight: 1.05,
              scale: String(land),
              display: "inline-block",
              fontVariantNumeric: "tabular-nums",
              opacity: numOn,
              textShadow: extrude(14),
            }}
          >
            {fmt(value)}
          </span>
          <span style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 64, color: COLORS.text, textShadow: extrude(6) }}>{currency}</span>
        </div>
      </div>
    </div>
  );
};

export const OfferStage: React.FC<{ s: P<"offerStage"> }> = ({ s }) => {
  const frame = useCurrentFrame();
  const d = f(s.to - s.from);
  const veil = interpolate(frame, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  const ys = [600, 1070];
  return (
    <AbsoluteFill>
      <ShotView shot={s.background} w={W} h={H} durFrames={d} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,15,29,0.82) 0%, rgba(10,15,29,0.62) 45%, rgba(10,15,29,0.85) 100%)", opacity: veil }} />
      <WordLine t={s.title} variant="title" frameOffset={f(s.from)} extruded />
      {s.cards.map((c, i) => (
        <PriceCard
          key={i}
          label={c.label}
          price={c.price}
          currency={c.currency}
          inF={f(c.at - s.from)}
          countF={f(c.countAt - s.from)}
          dimF={s.cards[i + 1] ? f(s.cards[i + 1].at - s.from) : undefined}
          y={ys[i]}
        />
      ))}
    </AbsoluteFill>
  );
};

export const sceneDur = (s: Scene) => f(s.to - s.from);
export const sceneFrom = (s: Scene) => f(s.from);
export type { Cue };

/**
 * Orbit: consecutive angles of the car (front 3/4 -> rear 3/4 -> rear -> front) linked by a
 * weighted lateral swing with a little perspective, so the cuts read as one camera circling the car.
 */
export const Orbit: React.FC<{ s: P<"orbit"> }> = ({ s }) => {
  const frame = useCurrentFrame();
  const T = 8; // swing frames
  return (
    <AbsoluteFill style={{ background: "#000", perspective: 1600, overflow: "hidden" }}>
      {s.shots.map((c, i) => {
        const a = f(c.at - s.from);
        const b = f((c.until ?? s.shots[i + 1]?.at ?? s.to) - s.from);
        const first = i === 0;
        const last = i === s.shots.length - 1;
        const inP = first ? 1 : interpolate(frame, [a - T / 2, a + T / 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
        const outP = last ? 0 : interpolate(frame, [b - T / 2, b + T / 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
        // slow drift inside the shot (camera keeps circling), plus the swing in/out
        const drift = interpolate(frame, [a, b], [40, -40], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const x = (1 - inP) * W * 0.85 - outP * W * 0.85 + drift;
        const ry = (1 - inP) * -14 + outP * 14;
        const start = first ? a : a - T / 2;
        const end = last ? b : b + T / 2;
        return (
          <Sequence key={i} from={Math.round(start)} durationInFrames={Math.round(end - start)} layout="none">
            <AbsoluteFill style={{ translate: `${x}px 0px`, rotate: `0 1 0 ${ry}deg`, scale: "1.12" }}>
              <ShotView shot={c.shot} w={W} h={H} durFrames={Math.round(end - start)} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
