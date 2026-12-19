import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { useThree } from "@react-three/fiber";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { LOGO_SVG } from "../brand/logoSvg";

const VB_W = 1234;
const VB_H = 1280;

const buildGeometries = () => {
  const data = new SVGLoader().parse(LOGO_SVG);
  const out: Record<string, THREE.Shape[]> = {};
  for (const p of data.paths) {
    const id = (p.userData?.node as Element | undefined)?.getAttribute("id") ?? "x";
    out[id] = SVGLoader.createShapes(p);
  }
  const shield = new THREE.ExtrudeGeometry(out.shield, { depth: 70, bevelEnabled: true, bevelThickness: 14, bevelSize: 9, bevelSegments: 6, curveSegments: 24 });
  const text = new THREE.ExtrudeGeometry(out.text, { depth: 22, bevelEnabled: true, bevelThickness: 4, bevelSize: 2.2, bevelSegments: 3, curveSegments: 16 });
  // vertical gradient #31a9e6 (top) -> #1b7ccb (bottom); SVG y grows downward
  const top = new THREE.Color("#31a9e6");
  const bot = new THREE.Color("#1b7ccb");
  const pos = shield.getAttribute("position");
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    c.copy(top).lerp(bot, THREE.MathUtils.clamp(pos.getY(i) / VB_H, 0, 1));
    col.set([c.r, c.g, c.b], i * 3);
  }
  shield.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return { shield, text };
};

/** Local studio environment: emissive hexagon light tubes like the KMQ ceiling (no HDRI download). */
const HexStudioEnv: React.FC = () => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const env = new THREE.Scene();
    env.background = new THREE.Color("#060a14");
    const tube = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 6, 6.4) });
    const blue = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.0, 0.9, 2.2) });
    const ring = (r: number, w: number) => new THREE.RingGeometry(r - w, r, 6, 1);
    const add = (geo: THREE.BufferGeometry, m: THREE.Material, pos: [number, number, number], rot: [number, number, number]) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(...pos);
      mesh.rotation.set(...rot);
      env.add(mesh);
    };
    for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) add(ring(2.2, 0.12), tube, [i * 3.6, 6, j * 3.2 + (i % 2 ? 1.6 : 0)], [Math.PI / 2, 0, 0]);
    add(ring(5, 0.25), tube, [0, 0, 9], [0, Math.PI, 0]);
    add(ring(4, 0.3), blue, [-9, 1, 0], [0, Math.PI / 2, 0]);
    add(ring(4, 0.3), blue, [9, -1, 0], [0, -Math.PI / 2, 0]);
    add(new THREE.PlaneGeometry(30, 3), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.05, 0.12, 0.25) }), [0, -6, 0], [-Math.PI / 2, 0, 0]);
    const pmrem = new THREE.PMREMGenerator(gl);
    const rt = pmrem.fromScene(env, 0.02);
    scene.environment = rt.texture;
    return () => {
      rt.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
};

export const Logo3D: React.FC<{ finish: "matte" | "gloss"; faceFrame: number; width: number }> = ({ finish, faceFrame, width }) => {
  const frame = useCurrentFrame();
  const { shield, text } = useMemo(buildGeometries, []);
  const turn = interpolate(frame, [0, faceFrame], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0.05, 0.25, 1) });
  // gentle idle sway once the logo faces the camera and the shine has passed, so the end card never freezes
  const idle = Math.max(0, frame - faceFrame - 30);
  const swayIn = interpolate(idle, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const rotY = (-70 * Math.PI) / 180 * turn + swayIn * 0.07 * Math.sin(idle / 22);
  const scale = (width / VB_W) * (0.86 + 0.14 * (1 - turn));
  // one shine pass right after the logo faces the camera
  const shine = interpolate(frame, [faceFrame + 2, faceFrame + 26], [-1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.55, 1) });
  const shineOn = interpolate(frame, [faceFrame, faceFrame + 4, faceFrame + 24, faceFrame + 30], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const gloss = finish === "gloss";
  return (
    <>
      <HexStudioEnv />
      <ambientLight intensity={0.15} />
      <directionalLight position={[2, 4, 6]} intensity={1.1} />
      <directionalLight position={[-5, -2, 3]} intensity={0.35} color="#7fd6ff" />
      <spotLight position={[shine * 4, 1.5, 3.5]} angle={0.5} penumbra={0.6} intensity={60 * shineOn} distance={12} decay={1.4} />
      <group rotation={[0, rotY, 0]} scale={[scale, -scale, scale]}>
        <group position={[-VB_W / 2, -VB_H / 2, 0]}>
          <mesh geometry={shield}>
            <meshPhysicalMaterial
              vertexColors
              metalness={0.8}
              roughness={gloss ? 0.18 : 0.42}
              clearcoat={gloss ? 1 : 0.15}
              clearcoatRoughness={gloss ? 0.04 : 0.6}
              envMapIntensity={gloss ? 1.4 : 0.9}
            />
          </mesh>
          <mesh geometry={text} position={[0, 0, 76]}>
            <meshPhysicalMaterial color="#f4f7fb" emissive="#e8eef6" emissiveIntensity={0.22} metalness={0.15} roughness={gloss ? 0.3 : 0.5} clearcoat={gloss ? 0.6 : 0} envMapIntensity={0.8} />
          </mesh>
        </group>
      </group>
    </>
  );
};
