import React from "react";

/** Hand-painted brush stroke drawn behind a word. `p` 0→1 paints it in from the right (RTL). */
export const Brush: React.FC<{ color: string; p: number; seed?: number }> = ({ color, p, seed = 0 }) => {
  const j = (n: number) => Math.sin(seed * 9.7 + n * 3.1) * 4;
  const d = `M ${8 + j(1)} ${30 + j(2)}
    C 60 ${14 + j(3)}, 140 ${18 + j(4)}, 200 ${12 + j(5)}
    C 260 ${8 + j(6)}, 330 ${16 + j(7)}, ${392 + j(8)} ${22 + j(9)}
    C ${398} ${44 + j(10)}, ${396} ${70 + j(11)}, ${388 + j(12)} ${86 + j(13)}
    C 320 ${94 + j(14)}, 240 ${88 + j(15)}, 170 ${94 + j(16)}
    C 100 ${100 + j(17)}, 40 ${92 + j(18)}, ${12 + j(19)} ${84 + j(20)}
    C ${2} ${66 + j(21)}, ${4} ${44 + j(22)}, ${8 + j(1)} ${30 + j(2)} Z`;
  return (
    <svg
      viewBox="0 0 400 110"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        left: "-7%",
        width: "114%",
        top: "34%",
        height: "56%",
        zIndex: 0,
        clipPath: `inset(0 0 0 ${(1 - p) * 100}%)`,
      }}
    >
      <path d={d} fill={color} />
      <path d="M 30 40 C 120 34, 260 36, 370 44" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={5} fill="none" strokeLinecap="round" />
    </svg>
  );
};
