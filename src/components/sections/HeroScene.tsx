"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

function Blob({
  position,
  color,
  scale,
  distort,
  speed,
}: {
  position: [number, number, number];
  color: string;
  scale: number;
  distort: number;
  speed: number;
}) {
  return (
    <Float speed={speed} rotationIntensity={1.1} floatIntensity={1.3}>
      <mesh position={position} scale={scale}>
        <icosahedronGeometry args={[1, 24]} />
        <MeshDistortMaterial
          color={color}
          roughness={0.18}
          metalness={0.4}
          distort={distort}
          speed={1.6}
        />
      </mesh>
    </Float>
  );
}

/**
 * Subtle WebGL ambience behind the hero — drifting, distorted glassy orbs lit
 * with coloured point lights. Rendered behind content at low opacity.
 */
export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.6} />
      <pointLight position={[-5, -2, 3]} intensity={40} color="#A855F7" />
      <pointLight position={[5, 3, -2]} intensity={28} color="#6366F1" />

      <Blob position={[2.6, 0.6, -1]} color="#7C3AED" scale={1.5} distort={0.35} speed={1.4} />
      <Blob position={[-2.8, -0.8, -1.5]} color="#A855F7" scale={1.15} distort={0.45} speed={1.8} />
      <Blob position={[0.2, -2.2, -2]} color="#818CF8" scale={0.8} distort={0.5} speed={2.2} />
    </Canvas>
  );
}
