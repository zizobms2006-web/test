import React from "react";

// Flat-top regular hexagon (like the KMQ ceiling light cells) centered at (cx, cy) with circumradius r.
export const hexPts = (cx: number, cy: number, r: number): [number, number][] =>
  [0, 60, 120, 180, 240, 300].map((a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]);

export const hexClip = (cx: number, cy: number, r: number) =>
  `polygon(${hexPts(cx, cy, r)
    .map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`)
    .join(", ")})`;

/** Glowing hex outline, like the LED tubes on the studio ceiling. */
export const HexOutline: React.FC<{ cx: number; cy: number; r: number; w: number; h: number; opacity?: number; stroke?: number; color?: string }> = ({
  cx,
  cy,
  r,
  w,
  h,
  opacity = 1,
  stroke = 6,
  color = "#EAF8FF",
}) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, opacity, overflow: "visible" }}>
    <defs>
      <filter id="hexglow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <polygon
      points={hexPts(cx, cy, r)
        .map(([x, y]) => `${x},${y}`)
        .join(" ")}
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinejoin="round"
      filter="url(#hexglow)"
    />
  </svg>
);

/** Faint hex grid for navy backgrounds. */
export const HexGrid: React.FC<{ w: number; h: number; r: number; opacity: number; offsetY?: number }> = ({ w, h, r, opacity, offsetY = 0 }) => {
  const cells: [number, number][] = [];
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);
  for (let i = -1; i * dx < w + r; i++) for (let j = -1; j * dy < h + r * 2; j++) cells.push([i * dx, j * dy + (i % 2 ? dy / 2 : 0) + offsetY]);
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, opacity }}>
      {cells.map(([x, y], k) => (
        <polygon key={k} points={hexPts(x, y, r * 0.96).map((p) => p.join(",")).join(" ")} fill="none" stroke="#00AEEF" strokeWidth={1.5} />
      ))}
    </svg>
  );
};
