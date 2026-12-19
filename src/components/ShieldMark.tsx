import React from "react";
import { LOGO_SVG } from "../brand/logoSvg";

const shieldD = /id="shield"[^>]*\sd="([^"]+)"/.exec(LOGO_SVG)![1];
const textD = /id="text"[^>]*\sd="([^"]+)"/.exec(LOGO_SVG)![1];

// Flat vector logo (used on plate patches and small marks).
export const ShieldMark: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 1234 1280" width={size} height={(size * 1280) / 1234}>
    <defs>
      <linearGradient id="kmqg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#31a9e6" />
        <stop offset="1" stopColor="#1b7ccb" />
      </linearGradient>
    </defs>
    <path d={shieldD} fill="url(#kmqg)" fillRule="evenodd" />
    <path d={textD} fill="#fff" stroke="#fff" strokeWidth={3} fillRule="evenodd" />
  </svg>
);
