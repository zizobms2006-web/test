import React, { useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { interpolate, spring, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { FPS } from "../theme";

/** Screen px → world units (orthographic camera, 1 unit = 1 px, origin at frame centre). */
const W = (x: number, y: number) => [x - 540, 960 - y] as const;

export const ABACUS = { x: 540, y: 330, rods: 5, gap: 140, w: 820, h: 230 };
const TILT = -0.6;

/** Landing slot (screen px) for flying bead i: top part of rod i+1, resting just under the bar. */
export const slotScreen = (i: number) => {
  const rodX = ABACUS.x + (i - (ABACUS.rods - 1) / 2) * ABACUS.gap;
  return { x: rodX, y: ABACUS.y + 22 };
};

type Fly = { from: { x: number; y: number }; start: number; land: number; rod: number };

const beadGeom = () => {
  // soroban bead: a soft bicone, axis along the rod (y)
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const y = (t - 0.5) * 44;
    const r = 6 + 40 * Math.pow(1 - Math.abs(t - 0.5) * 2, 0.75);
    pts.push(new THREE.Vector2(r, y));
  }
  return new THREE.LatheGeometry(pts, 48);
};

const Bead: React.FC<{ pos: [number, number, number]; geom: THREE.BufferGeometry; scale?: number; spin?: number; tumble?: number }> = ({ pos, geom, scale = 1, spin = 0, tumble = 0 }) => (
  <mesh position={pos} geometry={geom} scale={[scale, scale, scale]} rotation={[tumble, spin, 0]}>
    <meshPhysicalMaterial color="#F58220" roughness={0.18} metalness={0.05} clearcoat={1} clearcoatRoughness={0.08} sheen={0.3} />
  </mesh>
);

export const Abacus3D: React.FC<{ appear: number; flies: Fly[] }> = ({ appear, flies }) => {
  const frame = useCurrentFrame();
  const geom = useMemo(beadGeom, []);
  const s = spring({ frame: frame - appear, fps: FPS, config: { damping: 11, stiffness: 140, mass: 0.8 } });
  const sway = Math.sin(frame * 0.06) * 0.14;
  const [gx, gy] = W(ABACUS.x, ABACUS.y);
  const rodXs = Array.from({ length: ABACUS.rods }, (_, i) => (i - (ABACUS.rods - 1) / 2) * ABACUS.gap);
  const barY = 40; // reckoning bar (local)
  const cos = Math.cos(TILT);
  return (
    <ThreeCanvas width={1080} height={1920} orthographic camera={{ position: [0, 0, 1000], near: 1, far: 4000, zoom: 1 }} gl={{ alpha: true, antialias: true, preserveDrawingBuffer: true }} style={{ position: "absolute", inset: 0 }}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[-400, 700, 900]} intensity={2.2} />
      <directionalLight position={[500, -200, 600]} intensity={0.7} color="#FFE6C7" />
      <pointLight position={[-200, 300, 500]} intensity={1.2} distance={0} decay={0} />
      {frame >= appear ? (
        <group position={[gx, gy, 0]} rotation={[TILT, sway, 0]} scale={[s, s, s]}>
          {/* frame */}
          {[ABACUS.h / 2, -ABACUS.h / 2].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <boxGeometry args={[ABACUS.w, 26, 40]} />
              <meshStandardMaterial color="#352C4D" roughness={0.5} />
            </mesh>
          ))}
          {[ABACUS.w / 2, -ABACUS.w / 2].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <boxGeometry args={[26, ABACUS.h + 26, 40]} />
              <meshStandardMaterial color="#352C4D" roughness={0.5} />
            </mesh>
          ))}
          {/* reckoning bar */}
          <mesh position={[0, barY, 0]}>
            <boxGeometry args={[ABACUS.w, 14, 30]} />
            <meshStandardMaterial color="#4A3F66" roughness={0.45} />
          </mesh>
          {/* rods */}
          {rodXs.map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <cylinderGeometry args={[4, 4, ABACUS.h, 16]} />
              <meshStandardMaterial color="#C9C2D9" metalness={0.6} roughness={0.3} />
            </mesh>
          ))}
          {/* resting beads: one heaven bead above the bar, two earth beads at the bottom of each rod */}
          {rodXs.map((x, i) => (
            <React.Fragment key={i}>
              <Bead geom={geom} pos={[x, ABACUS.h / 2 - 34, 0]} />
              <Bead geom={geom} pos={[x, -ABACUS.h / 2 + 34, 0]} />
              <Bead geom={geom} pos={[x, -ABACUS.h / 2 + 80, 0]} />
            </React.Fragment>
          ))}
          {/* flying beads, in the abacus' local space */}
          {flies.map((f, i) => {
            if (frame < f.start) return null;
            const t = interpolate(frame, [f.start, f.land], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const e = t < 1 ? 1 - Math.pow(1 - t, 3) : 1;
            const [sx, sy] = W(f.from.x, f.from.y);
            const lx0 = sx - gx, ly0 = (sy - gy) / cos;
            const lx1 = rodXs[f.rod], ly1 = barY - 30;
            const arc = Math.sin(e * Math.PI) * 180; // swoop up over the paper
            const x = lx0 + (lx1 - lx0) * e;
            const y = ly0 + (ly1 - ly0) * e + arc;
            const z = 120 * Math.sin(e * Math.PI);
            const born = spring({ frame: frame - f.start, fps: FPS, config: { damping: 10, stiffness: 200 } });
            const settle = frame >= f.land ? 1 + 0.12 * Math.exp(-(frame - f.land) / 3) * Math.sin((frame - f.land) * 1.6) : 1;
            return <Bead key={i} geom={geom} pos={[x, y, z]} scale={(0.6 + 0.4 * born) * (1 + 0.45 * Math.sin(e * Math.PI)) * settle} spin={e * 6} tumble={Math.sin(e * Math.PI) * 1.1} />;
          })}
        </group>
      ) : null}
    </ThreeCanvas>
  );
};
