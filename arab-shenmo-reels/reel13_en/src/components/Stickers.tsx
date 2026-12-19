import React from "react";
import { useCurrentFrame } from "remotion";
import { C } from "../theme";
import { pop, ramp, wiggle } from "./anim";

type P = { x: number; y: number; size: number; at: number; rot?: number; phase?: number };

/** Wrapper: pops in with a spring and keeps a soft wiggle. White sticker outline via drop-shadows. */
const Sticker: React.FC<P & { children: React.ReactNode }> = ({ x, y, size, at, rot = 0, phase = 0, children }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = pop(frame, at, 9, 190);
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        transform: `scale(${s}) rotate(${rot + (1 - s) * -25 + wiggle(frame, 4, 0.2, phase)}deg)`,
        filter:
          "drop-shadow(0 0 0 #fff) drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff) drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff) drop-shadow(0 8px 6px rgba(53,44,77,0.3))",
      }}
    >
      {children}
    </div>
  );
};

export const Star: React.FC<P & { color?: string }> = ({ color = C.yellow, ...p }) => (
  <Sticker {...p}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <path
        d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z"
        fill={color}
        stroke={C.dark}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <circle cx="40" cy="44" r="4" fill={C.dark} />
      <circle cx="60" cy="44" r="4" fill={C.dark} />
      <path d="M40 56 Q50 64 60 56" stroke={C.dark} strokeWidth={4} fill="none" strokeLinecap="round" />
    </svg>
  </Sticker>
);

export const Heart: React.FC<P> = (p) => (
  <Sticker {...p}>
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <path d="M50 88 C10 60 4 34 22 20 C36 10 48 18 50 30 C52 18 64 10 78 20 C96 34 90 60 50 88 Z" fill={C.pink} stroke={C.dark} strokeWidth={5} strokeLinejoin="round" />
      <path d="M28 32 Q30 24 38 24" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
    </svg>
  </Sticker>
);

/** Teal circular "try again" arrow. */
export const CircleArrow: React.FC<P> = (p) => {
  const frame = useCurrentFrame();
  const spin = ramp(frame, p.at, p.at + 18) * 360;
  return (
    <Sticker {...p}>
      <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ transform: `rotate(${spin}deg)` }}>
        <circle cx="50" cy="50" r="46" fill={C.teal} stroke={C.dark} strokeWidth={4} />
        <path d="M70 34 A 24 24 0 1 0 74 58" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M62 22 L76 34 L60 42 Z" fill="#fff" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      </svg>
    </Sticker>
  );
};

/** Pink hand-drawn scribble ("oops"), drawn on with the stroke. */
export const Scribble: React.FC<P> = (p) => {
  const frame = useCurrentFrame();
  const draw = ramp(frame, p.at, p.at + 12);
  const d = "M12 60 C 20 20, 40 20, 34 54 C 30 80, 56 82, 52 46 C 48 18, 74 18, 70 52 C 66 80, 90 76, 88 40";
  return (
    <Sticker {...p}>
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <path d={d} stroke={C.pink} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <path d="M18 84 L84 16" stroke={C.pink} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ramp(frame, p.at + 8, p.at + 16)} />
      </svg>
    </Sticker>
  );
};

/** Small coloured outline rings floating on the cream background. */
export const Rings: React.FC<{ seed?: number; count?: number; appear?: number }> = ({ seed = 1, count = 9, appear = 0 }) => {
  const frame = useCurrentFrame();
  const cols = [C.orange, C.yellow, C.teal, C.sky, C.pink];
  const r = (n: number) => {
    const v = Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  return (
    <>
      {Array.from({ length: count }).map((_, i) => {
        const size = 34 + r(i * 3) * 60;
        // keep rings in the margins, clear of the logo, text and pills (x 160–920, y 180–1280)
        const side = i % 3;
        const x = side === 0 ? 30 + r(i * 3 + 1) * 110 : side === 1 ? 950 + r(i * 3 + 1) * 110 : 120 + r(i * 3 + 1) * 840;
        const y0 = side === 2 ? 1560 + r(i * 3 + 2) * 300 : 120 + r(i * 3 + 2) * 1700;
        const y = side !== 2 && y0 > 560 && y0 < 800 ? y0 + 280 : y0; // keep clear of the headline row
        const s = pop(frame, appear + i * 3, 10, 150);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - size / 2,
              top: y - size / 2 + Math.sin(frame * 0.05 + i) * 10,
              width: size,
              height: size,
              borderRadius: "50%",
              border: `${Math.max(8, size * 0.2)}px solid ${cols[i % cols.length]}`,
              boxSizing: "border-box",
              opacity: 0.85,
              transform: `scale(${s})`,
            }}
          />
        );
      })}
    </>
  );
};

/** Soft confetti burst for the group card. */
export const Confetti: React.FC<{ at: number; cx: number; cy: number }> = ({ at, cx, cy }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const t = (frame - at) / 30;
  const cols = [C.orange, C.yellow, C.teal, C.sky, C.pink];
  return (
    <>
      {Array.from({ length: 34 }).map((_, i) => {
        const ang = (i / 34) * Math.PI * 2 + i;
        const v = 520 + ((i * 37) % 260);
        const x = cx + Math.cos(ang) * v * Math.min(t, 0.6) * 1.3;
        const y = cy + Math.sin(ang) * v * Math.min(t, 0.6) * 0.9 + 260 * t * t;
        const o = Math.max(0, 1 - t / 1.6);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: i % 3 ? 16 : 12,
              height: i % 3 ? 26 : 12,
              borderRadius: i % 3 ? 5 : 6,
              background: cols[i % 5],
              opacity: o * 0.9,
              transform: `rotate(${frame * (6 + (i % 5)) + i * 40}deg)`,
            }}
          />
        );
      })}
    </>
  );
};

/** Simple chat-bubble phone icon (generic messaging glyph). */
export const WaIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 100 100" width={size} height={size}>
    <path d="M50 8 C26 8 8 26 8 49 C8 57 10 64 14 70 L9 91 L31 86 C37 89 43 91 50 91 C74 91 92 73 92 49 C92 26 74 8 50 8 Z" fill="#25D366" stroke="#fff" strokeWidth={5} />
    <path d="M36 30 C33 30 30 33 30 38 C30 52 46 68 61 70 C66 70 70 67 70 64 L70 60 L61 56 L56 61 C50 59 42 51 40 45 L45 40 L41 31 Z" fill="#fff" />
  </svg>
);
