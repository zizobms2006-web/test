import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {C} from '../timeline';

// A simple, original soroban-style abacus. Beads slide in sequence: "step by step".
const RODS = 5;
const ROD_X = (r: number) => (r - (RODS - 1) / 2) * 1.15;
const COLORS = [C.orange, C.teal, C.pink, C.sky, C.yellow];

const Bead: React.FC<{x: number; y: number; color: string}> = ({x, y, color}) => (
  <mesh position={[x, y, 0]} scale={[1, 0.62, 1]}>
    <sphereGeometry args={[0.42, 40, 24]} />
    <meshStandardMaterial color={color} roughness={0.35} metalness={0.05} />
  </mesh>
);

export const Abacus3D: React.FC<{width: number; height: number; moveTimes: number[]}> = ({width, height, moveTimes}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rotY = interpolate(frame, [0, 75], [-0.42, 0.18]);
  const rotX = interpolate(frame, [0, 75], [0.28, 0.16]);
  const enter = spring({frame, fps, config: {damping: 12, stiffness: 140}});
  // lower beads rest at y=-2.3.. and move up toward the bar at y=0.55
  return (
    <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 9.2], fov: 40}} style={{background: 'transparent'}}>
      <ambientLight intensity={1.0} />
      <directionalLight position={[3, 5, 6]} intensity={1.6} />
      <directionalLight position={[-4, -2, 3]} intensity={0.5} />
      <group rotation={[rotX, rotY, 0]} scale={0.6 + 0.4 * enter}>
        {/* frame */}
        {[
          [0, 3.15, 6.7, 0.42],
          [0, -3.15, 6.7, 0.42],
        ].map(([x, y, w, h], i) => (
          <mesh key={`h${i}`} position={[x, y, 0]}>
            <boxGeometry args={[w, h, 0.7]} />
            <meshStandardMaterial color={C.dark} roughness={0.6} />
          </mesh>
        ))}
        {[-3.15, 3.15].map((x, i) => (
          <mesh key={`v${i}`} position={[x, 0, 0]}>
            <boxGeometry args={[0.42, 6.7, 0.7]} />
            <meshStandardMaterial color={C.dark} roughness={0.6} />
          </mesh>
        ))}
        {/* reckoning bar */}
        <mesh position={[0, 1.25, 0]}>
          <boxGeometry args={[6, 0.22, 0.5]} />
          <meshStandardMaterial color="#F4E7CC" roughness={0.5} />
        </mesh>
        {Array.from({length: RODS}).map((_, r) => {
          const x = ROD_X(r);
          const t = moveTimes[r] ?? 99;
          const m = spring({frame: frame - Math.round(t * fps), fps, config: {damping: 10, stiffness: 210, mass: 0.6}});
          const lowerCount = 1 + (r % 4); // how many lower beads move up on this rod
          return (
            <group key={r}>
              <mesh position={[x, 0, 0]}>
                <cylinderGeometry args={[0.06, 0.06, 6, 12]} />
                <meshStandardMaterial color="#B9A98A" />
              </mesh>
              {/* heaven bead */}
              <Bead x={x} y={2.35} color={COLORS[r]} />
              {/* earth beads */}
              {[0, 1, 2, 3].map((b) => {
                const rest = -2.45 + b * 0.56;
                const up = 0.75 - (3 - b) * 0.56 + 0.0;
                const moves = b >= 4 - lowerCount;
                const y = moves ? rest + (up - rest + (b - (4 - lowerCount)) * 0) * m : rest;
                return <Bead key={b} x={x} y={moves ? Math.min(y, up) : y} color={COLORS[r]} />;
              })}
            </group>
          );
        })}
      </group>
    </ThreeCanvas>
  );
};
