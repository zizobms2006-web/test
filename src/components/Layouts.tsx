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

const PriceCard: React.FC<{ label: string; price: number; currency: string; inF: number; countF: number; dimF?: number; y: number }> = ({ label, price, currency, inF, countF, dimF, y }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [inF, inF + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  const c = interpolate(frame, [countF, countF + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 0.8, 0.2, 1) });
  const value = Math.round(price * (0.9 + 0.1 * c));
  const land = interpolate(frame, [countF + 12, countF + 16, countF + 24], [1, 1.04, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dim = dimF !== undefined ? interpolate(frame, [dimF, dimF + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  if (frame < inF) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        width: W - 240,
        top: y,
        height: 360,
        borderRadius: 36,
        background: "rgba(10,15,29,0.92)",
        border: "2px solid rgba(0,174,239,0.55)",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        opacity: p * (0.5 + 0.5 * dim),
        translate: `0px ${(1 - p) * 60}px`,
        scale: String(0.94 + 0.06 * dim),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div dir="rtl" lang="ar" style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 58, color: COLORS.text, lineHeight: 1.2 }}>
        {label}
      </div>
      <div dir="rtl" lang="ar" style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 6 }}>
        <span dir="ltr" style={{ fontFamily: FONT_EN, fontWeight: 700, fontSize: 168, color: COLORS.text, lineHeight: 1, scale: String(land), display: "inline-block", fontVariantNumeric: "tabular-nums", opacity: interpolate(frame, [countF, countF + 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          {fmt(value)}
        </span>
        <span style={{ fontFamily: FONT_TITLE, fontWeight: 700, fontSize: 54, color: COLORS.text }}>{currency}</span>
      </div>
    </div>
  );
};

export const OfferStage: React.FC<{ s: P<"offerStage"> }> = ({ s }) => {
  const frame = useCurrentFrame();
  const d = f(s.to - s.from);
  const veil = interpolate(frame, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });
  const ys = [640, 1060];
  return (
    <AbsoluteFill>
      <ShotView shot={s.background} w={W} h={H} durFrames={d} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,15,29,0.82) 0%, rgba(10,15,29,0.62) 45%, rgba(10,15,29,0.85) 100%)", opacity: veil }} />
      <WordLine t={s.title} variant="title" frameOffset={f(s.from)} />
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
