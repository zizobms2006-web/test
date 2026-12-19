import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, AbsoluteFill} from 'remotion';
import {C, f} from '../timeline';

export const AR_HEAD = '"Baloo Bhaijaan 2", sans-serif';
export const AR_BODY = '"Cairo", sans-serif';
export const LATIN = '"Montserrat", sans-serif';

export const usePop = (atSec: number, opts: {damping?: number; stiffness?: number; mass?: number} = {}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - f(atSec), fps, config: {damping: 11, stiffness: 170, mass: 0.8, ...opts}});
};

/* ---------------- paint-brush stroke behind a word ---------------- */
export const Brush: React.FC<{color: string; progress: number; seed?: number}> = ({color, progress, seed = 0}) => {
  const w = 100;
  const wobble = (i: number) => Math.sin(i * 1.7 + seed) * 2.2;
  // a rough, slightly tilted brush blob in a 100x40 box
  const d = `M2,${22 + wobble(1)} C10,${8 + wobble(2)} 30,${9 + wobble(3)} 50,${8 + wobble(4)} S88,${6 + wobble(5)} 98,${12 + wobble(6)}
    C100,${20 + wobble(7)} 97,${30 + wobble(8)} 90,${33 + wobble(9)} S60,${35 + wobble(10)} 40,${36 + wobble(11)} S6,${38 + wobble(12)} 2,${22 + wobble(1)} Z`;
  return (
    <svg
      viewBox={`0 0 ${w} 40`}
      preserveAspectRatio="none"
      style={{position: 'absolute', left: '-9%', right: '-9%', top: '18%', bottom: '2%', width: '118%', height: '84%', zIndex: 0, overflow: 'visible'}}
    >
      <defs>
        <clipPath id={`bc${seed}`}>
          {/* RTL: the stroke paints from right to left */}
          <rect x={w - w * progress} y={-10} width={w * progress + 1} height={60} />
        </clipPath>
      </defs>
      <g clipPath={`url(#bc${seed})`} transform="rotate(-2 50 20)">
        <path d={d} fill={color} />
        <path d={`M8,14 L40,12 M55,28 L92,26`} stroke="rgba(255,255,255,0.35)" strokeWidth={2.5} strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
};

/* ---------------- outlined Arabic headline word ---------------- */
export type HWord = {t: string; color: string; brush?: string; at: number; arrow?: boolean};

const Outlined: React.FC<{text: string; color: string; size: number; stroke: number}> = ({text, color, size, stroke}) => (
  <span style={{position: 'relative', display: 'inline-block', fontFamily: AR_HEAD, fontWeight: 800, fontSize: size, lineHeight: 1.35}}>
    <span aria-hidden style={{position: 'absolute', inset: 0, color: C.dark, WebkitTextStroke: `${stroke}px ${C.dark}`, zIndex: 1}}>
      {text}
    </span>
    <span style={{position: 'relative', color, zIndex: 2, textShadow: `0 ${stroke * 0.7}px 0 ${C.dark}`}}>{text}</span>
  </span>
);

export const Headline: React.FC<{words: HWord[]; size?: number; top?: number; slam?: boolean; brushAt?: number}> = ({
  words,
  size = 128,
  top = 250,
  slam,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div
      dir="rtl"
      style={{
        position: 'absolute',
        top,
        left: 80,
        right: 80,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        columnGap: size * 0.22,
        rowGap: 0,
      }}
    >
      {words.map((w, i) => {
        const s = spring({frame: frame - f(w.at), fps, config: slam ? {damping: 9, stiffness: 260, mass: 0.7} : {damping: 10, stiffness: 180, mass: 0.7}});
        if (frame < f(w.at)) return <span key={i} style={{visibility: 'hidden'}}><Outlined text={w.t} color={w.color} size={size} stroke={size * 0.11} /></span>;
        const scale = slam ? interpolate(s, [0, 1], [2.4, 1]) : interpolate(s, [0, 1], [0.2, 1]);
        const wig = Math.sin((frame - f(w.at)) / 5) * Math.max(0, 1 - (frame - f(w.at)) / 25) * 6;
        const brushP = interpolate(frame - f(w.at), [2, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <span key={i} style={{position: 'relative', display: 'inline-flex', alignItems: 'center', transform: `scale(${scale}) rotate(${wig}deg)`, opacity: Math.min(1, s * 3)}}>
            {w.brush ? <Brush color={w.brush} progress={brushP} seed={i + 1} /> : null}
            <span style={{position: 'relative', zIndex: 2}}>
              {w.arrow ? <Outlined text="←" color={C.dark} size={size * 0.7} stroke={0} /> : <Outlined text={w.t} color={w.color} size={size} stroke={size * 0.11} />}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/* ---------------- subtitle ---------------- */
export const Subtitle: React.FC<{text: string; from: number; to: number; top?: number}> = ({text, from, to, top = 1370}) => {
  const frame = useCurrentFrame();
  if (frame < f(from) || frame >= f(to)) return null;
  const o = interpolate(frame, [f(from), f(from) + 4, f(to) - 3, f(to)], [0, 1, 1, 0], {extrapolateRight: 'clamp'});
  const y = interpolate(frame, [f(from), f(from) + 6], [16, 0], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${y}px)`}}>
      <div
        dir="rtl"
        style={{
          fontFamily: AR_BODY,
          fontWeight: 700,
          fontSize: 42,
          lineHeight: 1.5,
          color: 'white',
          background: 'rgba(53,44,77,0.86)',
          borderRadius: 28,
          padding: '10px 30px 14px',
          textAlign: 'center',
          maxWidth: 860,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/* ---------------- white-bordered rounded card for landscape clips ---------------- */
export const Card: React.FC<{children: React.ReactNode; top: number; width?: number; height?: number; enterAt?: number; tilt?: number; minScale?: number}> = ({
  children,
  top,
  width = 980,
  height = 740,
  enterAt = 0,
  tilt = -1.5,
  minScale = 0.7,
}) => {
  const s = usePop(enterAt, {damping: 13, stiffness: 160});
  return (
    <div
      style={{
        position: 'absolute',
        left: (1080 - width) / 2,
        top,
        width,
        height,
        borderRadius: 44,
        background: 'white',
        padding: 12,
        boxSizing: 'border-box',
        boxShadow: '0 18px 0 rgba(53,44,77,0.12), 0 10px 40px rgba(53,44,77,0.18)',
        transform: `scale(${interpolate(s, [0, 1], [minScale, 1])}) rotate(${interpolate(s, [0, 1], [tilt * 3, tilt])}deg)`,
      }}
    >
      <div style={{width: '100%', height: '100%', borderRadius: 34, overflow: 'hidden', position: 'relative'}}>{children}</div>
    </div>
  );
};

/* ---------------- cream background with small coloured rings ---------------- */
export const CreamBg: React.FC<{seed?: number}> = ({seed = 0}) => {
  const frame = useCurrentFrame();
  const rings = [
    [90, 180, 46, C.orange],
    [990, 300, 34, C.teal],
    [70, 1560, 40, C.sky],
    [1000, 1480, 52, C.pink],
    [960, 1800, 30, C.yellow],
    [150, 1830, 26, C.teal],
    [540, 120, 22, C.yellow],
  ] as const;
  return (
    <AbsoluteFill style={{background: C.cream}}>
      {rings.map(([x, y, r, c], i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x - r,
            top: y - r + Math.sin((frame + i * 13 + seed * 7) / 22) * 8,
            width: r * 2,
            height: r * 2,
            borderRadius: '50%',
            border: `${Math.max(8, r / 3.5)}px solid ${c}`,
            opacity: 0.55,
            boxSizing: 'border-box',
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/* ---------------- stickers (max 3 on screen) ---------------- */
type StickerKind = 'star' | 'heart' | 'arrow';
export const Sticker: React.FC<{kind: StickerKind; x: number; y: number; size?: number; at: number; color?: string; rot?: number}> = ({
  kind,
  x,
  y,
  size = 110,
  at,
  color,
  rot = 0,
}) => {
  const frame = useCurrentFrame();
  const s = usePop(at, {damping: 8, stiffness: 220});
  if (frame < f(at)) return null;
  const wig = Math.sin((frame - f(at)) / 6) * 7 + rot;
  const fill = color ?? (kind === 'star' ? C.yellow : kind === 'heart' ? C.pink : C.sky);
  const path =
    kind === 'star'
      ? 'M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z'
      : kind === 'heart'
        ? 'M50 88 C20 66 6 48 10 30 C14 12 38 8 50 26 C62 8 86 12 90 30 C94 48 80 66 50 88 Z'
        : 'M8 46 L62 46 L62 24 L94 52 L62 80 L62 58 L8 58 Z';
  return (
    <svg
      viewBox="0 0 100 100"
      style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${s}) rotate(${wig}deg)`, overflow: 'visible'}}
    >
      <path d={path} fill={fill} stroke={C.dark} strokeWidth={6} strokeLinejoin="round" />
      <path d={path} fill="none" stroke="white" strokeOpacity={0.5} strokeWidth={2} strokeLinejoin="round" transform="translate(4 -3) scale(0.92) translate(4 4)" />
    </svg>
  );
};

/* ---------------- hand-drawn teal check mark ---------------- */
export const CheckMark: React.FC<{x: number; y: number; size?: number; at: number}> = ({x, y, size = 240, at}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [f(at), f(at) + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const s = usePop(at, {damping: 9, stiffness: 200});
  if (frame < f(at)) return null;
  const len = 220;
  return (
    <svg viewBox="0 0 120 120" style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${0.8 + 0.2 * s}) rotate(-6deg)`}}>
      <circle cx={60} cy={60} r={54} fill="white" stroke={C.dark} strokeWidth={5} />
      <path d="M26 62 C34 68 42 78 50 88 C62 64 78 42 98 26" fill="none" stroke={C.dark} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
      <path d="M26 62 C34 68 42 78 50 88 C62 64 78 42 98 26" fill="none" stroke={C.teal} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    </svg>
  );
};

/* ---------------- WhatsApp glyph ---------------- */
export const WhatsAppIcon: React.FC<{size?: number}> = ({size = 52}) => (
  <svg viewBox="0 0 32 32" width={size} height={size}>
    <circle cx={16} cy={16} r={16} fill="#25D366" />
    <path
      fill="white"
      d="M16 6.4a9.5 9.5 0 0 0-8.2 14.3L6.6 25.4l4.8-1.2A9.5 9.5 0 1 0 16 6.4zm0 17.3a7.8 7.8 0 0 1-4-1.1l-.3-.2-2.8.7.8-2.7-.2-.3a7.8 7.8 0 1 1 6.5 3.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8.9-.3.2-.5.1a6.4 6.4 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.2-.2-.5-.3z"
    />
  </svg>
);
