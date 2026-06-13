"use client";

import { type RefObject, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function IntelligenceCore({ mouse }: { mouse: RefObject<{ x: number; y: number }> }) {
  const outerRef = useRef<THREE.Mesh>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const t = useRef(0);

  useFrame((_, delta) => {
    t.current += delta;
    const mx = mouse.current?.x ?? 0;
    const my = mouse.current?.y ?? 0;

    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 0.08 + my * 0.0004;
      outerRef.current.rotation.y += delta * 0.12 + mx * 0.0004;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x -= delta * 0.1;
      innerRef.current.rotation.y -= delta * 0.07 + mx * 0.0003;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 2 + Math.sin(t.current * 0.3) * 0.3;
      ring1Ref.current.rotation.z += delta * 0.05;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.04;
      ring2Ref.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <group>
      {/* Outer wireframe icosahedron */}
      <mesh ref={outerRef} scale={2.4}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Inner distorted sphere via drei Float */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh ref={innerRef}>
          <sphereGeometry args={[1.2, 48, 48]} />
          <MeshDistortMaterial
            color="#1D4ED8"
            distort={0.55}
            speed={1.2}
            roughness={0.15}
            metalness={0.8}
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>

      {/* Orange accent torus ring 1 */}
      <mesh ref={ring1Ref} scale={[2.2, 2.2, 2.2]}>
        <torusGeometry args={[1, 0.015, 8, 120]} />
        <meshBasicMaterial color="#F97316" transparent opacity={0.5} />
      </mesh>

      {/* Blue torus ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 6, 0]} scale={[2.4, 2.4, 2.4]}>
        <torusGeometry args={[1, 0.01, 8, 120]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.3} />
      </mesh>

      {/* Lights */}
      <pointLight color="#3B82F6" intensity={8} position={[3, 3, 2]} />
      <pointLight color="#F97316" intensity={5} position={[-3, -2, -2]} />
      <pointLight color="#60A5FA" intensity={4} position={[0, -3, 3]} />
      <ambientLight intensity={0.3} />
    </group>
  );
}

function ParticleField() {
  const count = 280;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const blue = new THREE.Color("#3B82F6");
    const orange = new THREE.Color("#F97316");
    const white = new THREE.Color("#BFDBFE");
    for (let i = 0; i < count; i++) {
      const r = Math.random();
      const c = r < 0.6 ? blue : r < 0.8 ? white : orange;
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, []);

  const ref = useRef<THREE.Points>(null!);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.04;
      ref.current.rotation.x += delta * 0.015;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.75} sizeAttenuation />
    </points>
  );
}

interface MorphingCoreProps {
  mouse: RefObject<{ x: number; y: number }>;
  className?: string;
}

export default function MorphingCore({ mouse, className }: MorphingCoreProps) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6.5], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className={className}
      style={{ width: "100%", height: "100%" }}
    >
      <IntelligenceCore mouse={mouse} />
      <ParticleField />
    </Canvas>
  );
}
