"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Float } from "@react-three/drei";
import * as THREE from "three";

type ShapeKind = "icosahedron" | "torus" | "octahedron" | "box" | "cone";

function Doodad({
  position,
  color,
  kind,
  scale = 1,
  speed = 1,
}: {
  position: [number, number, number];
  color: string;
  kind: ShapeKind;
  scale?: number;
  speed?: number;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime() * speed;
    mesh.current.rotation.x = t * 0.3;
    mesh.current.rotation.y = t * 0.4;
  });

  const geometry = (() => {
    switch (kind) {
      case "torus":
        return <torusGeometry args={[0.7, 0.28, 8, 16]} />;
      case "octahedron":
        return <octahedronGeometry args={[1, 0]} />;
      case "box":
        return <boxGeometry args={[1.3, 1.3, 1.3]} />;
      case "cone":
        return <coneGeometry args={[0.9, 1.6, 5]} />;
      default:
        return <icosahedronGeometry args={[1, 0]} />;
    }
  })();

  return (
    <Float speed={1.6} rotationIntensity={0.5} floatIntensity={1.4}>
      <mesh ref={mesh} position={position} scale={scale}>
        {geometry}
        <meshStandardMaterial
          color={color}
          flatShading
          roughness={1}
          metalness={0}
        />
        <Edges linewidth={2} threshold={15} color="#232016" />
      </mesh>
    </Float>
  );
}

function PointerRig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (!group.current) return;
    const x = (state.pointer.x * viewport.width) / 26;
    const y = (state.pointer.y * viewport.height) / 26;
    group.current.rotation.y += (x - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-y - group.current.rotation.x) * 0.04;
  });

  return <group ref={group}>{children}</group>;
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 6, 5]} intensity={1.1} />
        <directionalLight position={[-4, -2, 3]} intensity={0.4} />

        <PointerRig>
          <Doodad position={[-2.6, 0.7, 0]} color="#e8b93d" kind="icosahedron" scale={1.05} speed={0.6} />
          <Doodad position={[2.7, -0.3, -1]} color="#c1401f" kind="torus" scale={1.5} speed={0.5} />
          <Doodad position={[0.5, 1.7, -2]} color="#2b5b73" kind="octahedron" scale={0.85} speed={0.8} />
          <Doodad position={[-1.3, -1.7, -1.4]} color="#4f6b3a" kind="box" scale={0.65} speed={1} />
          <Doodad position={[2.9, 1.9, -2.4]} color="#e8b93d" kind="cone" scale={0.6} speed={0.9} />
        </PointerRig>
      </Suspense>
    </Canvas>
  );
}
