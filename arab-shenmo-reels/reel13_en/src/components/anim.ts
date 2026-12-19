import { interpolate, spring } from "remotion";
import { FPS } from "../theme";

/** 0 → 1 springy pop that starts at frame `at` */
export const pop = (frame: number, at: number, damping = 11, stiffness = 170) =>
  spring({ frame: frame - at, fps: FPS, config: { damping, stiffness, mass: 0.7 } });

/** smooth 0 → 1 with ease over [a, b] */
export const ramp = (frame: number, a: number, b: number) =>
  interpolate(frame, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => t * t * (3 - 2 * t),
  });

/** gentle looping wiggle in degrees */
export const wiggle = (frame: number, amp = 3, speed = 0.18, phase = 0) =>
  Math.sin(frame * speed + phase) * amp;
